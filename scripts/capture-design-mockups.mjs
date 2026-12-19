import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { spawn } from "child_process";

const OUTPUT_DIR = path.resolve("docs/phase-03-3/mockup-captures");
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on("error", reject);
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.pending = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };
  }

  send(method, params = {}, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const curId = this.id++;
      const timer = setTimeout(() => {
        if (this.pending.has(curId)) {
          this.pending.delete(curId);
          reject(new Error(`CDP command ${method} timed out`));
        }
      }, timeoutMs);

      this.pending.set(curId, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });

      this.ws.send(JSON.stringify({ id: curId, method, params }));
    });
  }

  async close() {
    if (this.ws) {
      try {
        this.ws.close();
      } catch (e) {}
    }
  }
}

async function captureViewport(cdp, filename, scrollY = 0) {
  if (scrollY > 0) {
    await cdp.send("Runtime.evaluate", {
      expression: `window.scrollTo(0, ${scrollY});`,
    });
    await sleep(200);
  } else {
    await cdp.send("Runtime.evaluate", {
      expression: `window.scrollTo(0, 0);`,
    });
    await sleep(100);
  }
  const shotRes = await cdp.send(
    "Page.captureScreenshot",
    {
      format: "png",
      fromSurface: true,
    },
    10000
  );
  const buffer = Buffer.from(shotRes.data, "base64");
  const savePath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(savePath, buffer);
  console.log(`Saved mockup capture: ${filename} (${buffer.length} bytes)`);
  return buffer;
}

// Simple local static file server on port 3005 for mockup preview
function startMockupServer() {
  const server = http.createServer((req, res) => {
    let filePath = path.join(process.cwd(), "docs/phase-03-3/mockup-preview", req.url.split("?")[0]);
    if (req.url.startsWith("/images/")) {
      filePath = path.join(process.cwd(), "public", req.url);
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentTypes = {
      ".html": "text/html",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".svg": "image/svg+xml",
      ".css": "text/css",
    };
    res.writeHead(200, { "Content-Type": contentTypes[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
  server.listen(3005);
  return server;
}

async function main() {
  console.log("Starting temporary mockup static server on port 3005...");
  const server = startMockupServer();

  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-mockup-cap-"));
  console.log("Launching Headless Chrome for mockup captures...");

  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--user-data-dir=" + tempProfileDir,
    "about:blank",
  ]);

  await sleep(1500);

  const list = await getJson("http://127.0.0.1:9222/json/list");
  const pageTarget = list.find((t) => t.type === "page");
  if (!pageTarget) throw new Error("No page target found");

  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("DOM.enable");

  const MOCKUPS = [
    { file: "concept-a.html", name: "01_concept_a_desktop.png", width: 1440, height: 900, mobile: false },
    { file: "concept-a-mobile.html", name: "02_concept_a_mobile.png", width: 390, height: 844, mobile: true },
    { file: "concept-b.html", name: "03_concept_b_desktop.png", width: 1440, height: 900, mobile: false },
    { file: "concept-b-mobile.html", name: "04_concept_b_mobile.png", width: 390, height: 844, mobile: true },
    { file: "concept-c.html", name: "05_concept_c_desktop.png", width: 1440, height: 900, mobile: false },
    { file: "concept-c-mobile.html", name: "06_concept_c_mobile.png", width: 390, height: 844, mobile: true },
    { file: "inner-facilities.html", name: "07_inner_facilities_desktop.png", width: 1440, height: 900, mobile: false },
    { file: "component-board.html", name: "08_component_board_desktop.png", width: 1440, height: 900, mobile: false },
  ];

  for (const m of MOCKUPS) {
    console.log(`Capturing ${m.name} (${m.width}x${m.height})...`);
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: m.width,
      height: m.height,
      deviceScaleFactor: 1,
      mobile: m.mobile,
    });

    await cdp.send("Page.navigate", { url: `http://localhost:3005/${m.file}` });
    await sleep(800);
    await captureViewport(cdp, m.name, 0);
  }

  await cdp.close();
  chrome.kill();
  server.close();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}

  console.log("All 8 design exploration mockups captured successfully!");
}

main().catch((err) => {
  console.error("FATAL ERROR in mockup capture:", err);
  process.exit(1);
});
