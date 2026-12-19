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
        await new Promise(r => setTimeout(r, 40));
      }
      window.scrollTo(0, h());
      await new Promise(r => setTimeout(r, 120));

      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(imgs.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(res => {
          img.onload = () => res();
          img.onerror = () => res();
        });
      }));

      window.scrollTo(0, 0);
      await new Promise(r => setTimeout(r, 150));
    })()`,
    awaitPromise: true,
  });
  await sleep(400);
}

async function verifyPage(cdp, route, width) {
  const result = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const docW = document.documentElement.scrollWidth;
      const winW = window.innerWidth;
      const bodyW = document.body.scrollWidth;
      const imgs = Array.from(document.querySelectorAll('img'));
      const brokenImgs = imgs.filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
      
      const allElements = Array.from(document.querySelectorAll('*'));
      let overflowingCount = 0;
      const topOverflowing = [];
      for (const el of allElements) {
        const r = el.getBoundingClientRect();
        if (r.right > winW + 0.5) {
          overflowingCount++;
          if (topOverflowing.length < 5) {
            topOverflowing.push({
              tag: el.tagName,
              className: (el.className || '').toString().slice(0, 50),
              right: Math.round(r.right),
              width: Math.round(r.width)
            });
          }
        }
      }

      return {
        route: "${route}",
        width: ${width},
        docW,
        winW,
        bodyW,
        hasHorizontalOverflow: docW > winW,
        overflowAmount: Math.max(0, docW - winW),
        overflowingElementsCount: overflowingCount,
        topOverflowing,
        totalImgs: imgs.length,
        brokenImgsCount: brokenImgs.length,
        brokenImgs
      };
    })()`,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    console.error("Runtime.evaluate exception:", result.exceptionDetails);
    throw new Error(result.exceptionDetails.text);
  }
  return result.result.value;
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

async function captureViewport(cdp, filename, scrollY = 0) {
  if (scrollY > 0) {
    await cdp.send("Runtime.evaluate", {
      expression: `window.scrollTo(0, ${scrollY});`,
    });
    await sleep(300);
  } else {
    await cdp.send("Runtime.evaluate", {
      expression: `window.scrollTo(0, 0);`,
    });
    await sleep(200);
  }
  const shotRes = await cdp.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
  });
  const buffer = Buffer.from(shotRes.data, "base64");
  const savePath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(savePath, buffer);
  console.log(`Saved viewport screenshot: ${filename} (${buffer.length} bytes)`);
}

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-quality-"));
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

  const breakpoints = [320, 375, 390, 430, 768, 1024, 1440];
  const pages = ["/academics", "/faculty", "/facilities", "/infrastructure"];
  const verificationGrid = [];

  console.log("\n=======================================================");
  console.log("1. MULTI-BREAKPOINT OVERFLOW & INTEGRITY AUDIT");
  console.log("=======================================================");

  for (const route of pages) {
    const url = BASE_URL + route;
    console.log(`\nAuditing route: ${route}`);
    for (const width of breakpoints) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width,
        height: 800,
        deviceScaleFactor: 1,
        mobile: width < 1024,
      });
      await cdp.send("Page.navigate", { url });
      await sleep(1200);

      const check = await verifyPage(cdp, route, width);
      verificationGrid.push(check);
      const statusStr = check.hasHorizontalOverflow ? "FAIL (OVERFLOW)" : "PASS (OK)";
      console.log(
        `  Width ${width.toString().padStart(4)}px: docW=${check.docW} winW=${check.winW} -> ${statusStr} | BrokenImgs: ${check.brokenImgsCount}`
      );
      if (check.hasHorizontalOverflow) {
        console.error("  OVERFLOW DETAILS:", check.topOverflowing);
      }
    }
  }

  console.log("\n=======================================================");
  console.log("2. CAPTURING FULL-PAGE DESKTOP & MOBILE SCREENSHOTS");
  console.log("=======================================================");

  const pageCaptures = [
    { route: "/academics", desk: "01_academics_desktop_full.png", mob: "02_academics_mobile_full.png" },
    { route: "/faculty", desk: "03_faculty_desktop_full.png", mob: "04_faculty_mobile_full.png" },
    { route: "/facilities", desk: "05_facilities_desktop_full.png", mob: "06_facilities_mobile_full.png" },
    { route: "/infrastructure", desk: "07_infrastructure_desktop_full.png", mob: "08_infrastructure_mobile_full.png" },
  ];

  for (const pc of pageCaptures) {
    const url = BASE_URL + pc.route;
    // Desktop (1440px)
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url });
    await sleep(1500);
    await captureFullPage(cdp, pc.desk);

    // Mobile (390px)
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await cdp.send("Page.navigate", { url });
    await sleep(1500);
    await captureFullPage(cdp, pc.mob);
  }

  console.log("\n=======================================================");
  console.log("3. CAPTURING FOCUSED FACULTY VIEWPORTS (320px & 390px)");
  console.log("=======================================================");

  const facultyUrl = BASE_URL + "/faculty";

  // 320px viewports
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 320,
    height: 600,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: facultyUrl });
  await sleep(1500);

  // 320px full page
  await captureFullPage(cdp, "09_faculty_320px_full.png");

  // 320px Hero
  await captureViewport(cdp, "10_faculty_320px_hero.png", 0);

  // 320px Profile Cards (scroll down to cards area around y=1100)
  await captureViewport(cdp, "11_faculty_320px_cards.png", 1000);

  // 320px Footer
  const footerScroll320 = await cdp.send("Runtime.evaluate", {
    expression: "document.documentElement.scrollHeight - window.innerHeight",
  });
  await captureViewport(cdp, "12_faculty_320px_footer.png", footerScroll320.result.value);

  // 390px viewports
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 700,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: facultyUrl });
  await sleep(1500);

  // 390px Hero
  await captureViewport(cdp, "13_faculty_390px_hero.png", 0);

  // 390px Profile Cards
  await captureViewport(cdp, "14_faculty_390px_cards.png", 950);

  // 390px Footer
  const footerScroll390 = await cdp.send("Runtime.evaluate", {
    expression: "document.documentElement.scrollHeight - window.innerHeight",
  });
  await captureViewport(cdp, "15_faculty_390px_footer.png", footerScroll390.result.value);

  await cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}

  console.log("\n=======================================================");
  console.log("4. COMPILING UPDATED PDF REVIEW DOCUMENT");
  console.log("=======================================================");

  const pdfDoc = await PDFDocument.create();
  const pdfScreenshots = [
    "01_academics_desktop_full.png",
    "02_academics_mobile_full.png",
    "03_faculty_desktop_full.png",
    "04_faculty_mobile_full.png",
    "05_facilities_desktop_full.png",
    "06_facilities_mobile_full.png",
    "07_infrastructure_desktop_full.png",
    "08_infrastructure_mobile_full.png",
    "09_faculty_320px_full.png",
    "10_faculty_320px_hero.png",
    "11_faculty_320px_cards.png",
    "12_faculty_320px_footer.png",
    "13_faculty_390px_hero.png",
    "14_faculty_390px_cards.png",
    "15_faculty_390px_footer.png",
  ];

  for (const fileName of pdfScreenshots) {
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
  console.log(`Updated PDF saved at: ${pdfPath} (${pdfBytes.length} bytes)`);

  // Write detailed verification summary JSON
  const summaryJsonPath = path.join(OUTPUT_DIR, "quality_corrections_report.json");
  fs.writeFileSync(summaryJsonPath, JSON.stringify(verificationGrid, null, 2));
  console.log(`Saved audit report to: ${summaryJsonPath}`);
}

main().catch((err) => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
