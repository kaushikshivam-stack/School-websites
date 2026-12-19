import { spawn } from "child_process";
import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { PDFDocument } from "pdf-lib";

const BASE_URL = "http://localhost:3000";
const OUTPUT_DIR = path.resolve("EduNova_Stage_03_2B_Screenshots");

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
    this.consoleLogs = [];
    this.exceptions = [];
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === "Runtime.consoleAPICalled") {
        this.consoleLogs.push(msg.params);
      } else if (msg.method === "Runtime.exceptionThrown") {
        this.exceptions.push(msg.params);
      }

      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const curId = this.id++;
      this.pending.set(curId, { resolve, reject });
      this.ws.send(JSON.stringify({ id: curId, method, params }));
    });
  }

  async close() {
    if (this.ws) {
      this.ws.close();
    }
  }
}

async function scrollPage(cdp) {
  await cdp.send("Runtime.evaluate", {
    expression: `(async () => {
      const step = 450;
      let pos = 0;
      const h = () => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      while (pos < h()) {
        window.scrollTo(0, pos);
        pos += step;
        await new Promise(r => setTimeout(r, 45));
      }
      window.scrollTo(0, h());
      await new Promise(r => setTimeout(r, 150));

      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(imgs.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(res => {
          img.onload = () => res();
          img.onerror = () => res();
        });
      }));

      window.scrollTo(0, 0);
      await new Promise(r => setTimeout(r, 200));
    })()`,
    awaitPromise: true,
  });
  await sleep(500);
}

async function verifyPage(cdp, route, width, label) {
  const result = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const docW = document.documentElement.scrollWidth;
      const winW = window.innerWidth;
      const imgs = Array.from(document.querySelectorAll('img'));
      const brokenImgs = imgs.filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
      return {
        route: "${route}",
        label: "${label}",
        docW,
        winW,
        hasHorizontalOverflow: docW > winW,
        totalImgs: imgs.length,
        brokenImgsCount: brokenImgs.length,
        brokenImgs: brokenImgs.slice(0, 5)
      };
    })()`,
    returnByValue: true,
  });
  const data = result.result.value;
  console.log(`[VERIFY ${route} @ ${label} (${width}px)]:`, JSON.stringify(data));
  return data;
}

async function captureFullPage(cdp, filename) {
  await scrollPage(cdp);
  const shotRes = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    fromSurface: true,
  });
  const buffer = Buffer.from(shotRes.data, "base64");
  const savePath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(savePath, buffer);
  console.log(`Saved screenshot: ${filename} (${buffer.length} bytes)`);
}

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-stage2b-"));
  console.log("Launching Headless Chrome instance...");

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

  const pagesToTest = [
    {
      route: "/academics",
      desktopFile: "01_academics_desktop_full.png",
      mobileFile: "02_academics_mobile_full.png",
    },
    {
      route: "/faculty",
      desktopFile: "03_faculty_desktop_full.png",
      mobileFile: "04_faculty_mobile_full.png",
    },
    {
      route: "/facilities",
      desktopFile: "05_facilities_desktop_full.png",
      mobileFile: "06_facilities_mobile_full.png",
    },
    {
      route: "/infrastructure",
      desktopFile: "07_infrastructure_desktop_full.png",
      mobileFile: "08_infrastructure_mobile_full.png",
    },
  ];

  const verificationResults = [];

  for (const p of pagesToTest) {
    const url = BASE_URL + p.route;
    console.log(`\n========================================`);
    console.log(`Testing & Capturing: ${p.route} (${url})`);
    console.log(`========================================`);

    // 1. Desktop Test & Capture (1440px)
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url });
    await sleep(2000);

    const deskCheck = await verifyPage(cdp, p.route, 1440, "Desktop-1440");
    verificationResults.push(deskCheck);
    await captureFullPage(cdp, p.desktopFile);

    // 2. Responsive viewports checks (1024px, 768px, 430px, 320px)
    const viewports = [
      { w: 1024, h: 768, m: false, l: "Tablet-1024" },
      { w: 768, h: 1024, m: true, l: "Tablet-768" },
      { w: 430, h: 932, m: true, l: "Mobile-430" },
      { w: 320, h: 568, m: true, l: "Mobile-320" },
    ];
    for (const vp of viewports) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: vp.w,
        height: vp.h,
        deviceScaleFactor: 1,
        mobile: vp.m,
      });
      await sleep(150);
      const resCheck = await verifyPage(cdp, p.route, vp.w, vp.l);
      verificationResults.push(resCheck);
    }

    // 3. Mobile Test & Capture (390px)
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await sleep(300);
    const mobCheck = await verifyPage(cdp, p.route, 390, "Mobile-390");
    verificationResults.push(mobCheck);
    await captureFullPage(cdp, p.mobileFile);
  }

  await cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}

  console.log("\nAll 8 full-page screenshots captured successfully!");

  // Compile into PDF: EduNova_Stage_03_2B_Review.pdf
  console.log("\nGenerating EduNova_Stage_03_2B_Review.pdf ...");
  const pdfDoc = await PDFDocument.create();
  const screenshotFiles = [
    "01_academics_desktop_full.png",
    "02_academics_mobile_full.png",
    "03_faculty_desktop_full.png",
    "04_faculty_mobile_full.png",
    "05_facilities_desktop_full.png",
    "06_facilities_mobile_full.png",
    "07_infrastructure_desktop_full.png",
    "08_infrastructure_mobile_full.png",
  ];

  for (const fileName of screenshotFiles) {
    const filePath = path.join(OUTPUT_DIR, fileName);
    if (!fs.existsSync(filePath)) {
      console.warn(`File ${fileName} missing for PDF generation.`);
      continue;
    }
    const imgBytes = fs.readFileSync(filePath);
    const pngImage = await pdfDoc.embedPng(imgBytes);

    const { width, height } = pngImage.scale(1);
    const page = pdfDoc.addPage([width, height]);
    page.drawImage(pngImage, {
      x: 0,
      y: 0,
      width,
      height,
    });
    console.log(`Added ${fileName} to PDF (${width}x${height})`);
  }

  const pdfBytes = await pdfDoc.save();
  const pdfPath = path.resolve("EduNova_Stage_03_2B_Review.pdf");
  fs.writeFileSync(pdfPath, pdfBytes);
  console.log(`Saved PDF: ${pdfPath} (${pdfBytes.length} bytes)`);

  // Write verification report json
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "verification-summary.json"),
    JSON.stringify(verificationResults, null, 2)
  );
  console.log("Saved verification summary to verification-summary.json");
}

main().catch((err) => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
