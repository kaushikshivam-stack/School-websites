import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { spawn } from "child_process";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve(JSON.parse(data)));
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

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-inspect-"));
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--user-data-dir=" + tempProfileDir,
    "about:blank",
  ]);

  await sleep(1500);

  const list = await getJson("http://127.0.0.1:9222/json/list");
  const pageTarget = list.find((t) => t.type === "page");
  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(1500);

  // Check section 6 (Facilities / Chapter V)
  console.log("Scrolling to Chapter V...");
  const scrollRes = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const h2 = Array.from(document.querySelectorAll('h2')).find(e => e.innerText.includes('Living Architecture') || e.innerText.includes('World-Class Learning'));
        if (!h2) return { found: false };
        h2.scrollIntoView({ behavior: 'instant', block: 'start' });
        return { found: true, y: window.scrollY };
      })()
    `,
    returnByValue: true,
  });
  console.log("Scroll result for Chapter V:", scrollRes.result.value);

  // Wait 1.5s for Next.js lazy images to load
  await sleep(1500);

  const imgDiag = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const sec = document.querySelectorAll('section')[6];
        const imgs = Array.from(sec.querySelectorAll('img')).map(img => ({
          src: img.src?.slice(-35),
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          visible: img.getBoundingClientRect().height > 0
        }));
        return { count: imgs.length, imgs };
      })()
    `,
    returnByValue: true,
  });
  console.log("Facilities Images status:", imgDiag.result.value);

  const shotRes = await cdp.send("Page.captureScreenshot", { format: "png", fromSurface: true });
  const buffer = Buffer.from(shotRes.data, "base64");
  console.log("Screenshot size of Chapter V after waiting for images:", buffer.length);
  fs.writeFileSync("docs/phase-03-3/stage-02-captures/test-ch5-facilities.png", buffer);

  await cdp.close();
  chrome.kill();
}

main().catch(console.error);
