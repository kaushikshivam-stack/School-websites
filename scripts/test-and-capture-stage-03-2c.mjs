import { spawn } from "child_process";
import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { PDFDocument } from "pdf-lib";

const BASE_URL = "http://localhost:3000";
const OUTPUT_DIR = path.resolve("EduNova_Stage_03_2C_Screenshots");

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
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-stage2c-"));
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
  const routes = ["/admissions", "/apply"];
  const verificationGrid = [];

  console.log("\n=======================================================");
  console.log("1. MULTI-BREAKPOINT OVERFLOW & INTEGRITY AUDIT");
  console.log("=======================================================");

  for (const route of routes) {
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
  console.log("2. CAPTURING ADMISSIONS OVERVIEW SCREENSHOTS");
  console.log("=======================================================");

  // 1. Admissions Desktop Full Page (1440px)
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/admissions" });
  await sleep(1500);
  await captureFullPage(cdp, "01_admissions_desktop_full.png");

  // 2. Admissions Mobile Full Page (390px)
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/admissions" });
  await sleep(1500);
  await captureFullPage(cdp, "02_admissions_mobile_full.png");

  console.log("\n=======================================================");
  console.log("3. TESTING FORM VALIDATION & ADVANCING MULTI-STEP FLOW");
  console.log("=======================================================");

  // Navigate to /apply on Desktop (1440px)
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/apply" });
  await sleep(1500);

  // 1. Trigger Validation Errors by clicking Next without input
  console.log("Testing Step 1 validation errors...");
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toUpperCase().includes('STEP 02'));
      if (btn) btn.click();
    })()`,
  });
  await sleep(400);

  // Capture Screenshot 09: Form validation errors
  await captureViewport(cdp, "09_apply_validation_errors.png", 350);

  // 2. Prefill demonstration data via Prefill button
  console.log("Prefilling demonstration data...");
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const prefillBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toUpperCase().includes('PREFILL SAMPLE DATA'));
      if (prefillBtn) prefillBtn.click();
    })()`,
  });
  await sleep(400);

  // Capture 03: Apply page desktop — Step 1
  await captureViewport(cdp, "03_apply_desktop_step1.png", 320);

  // Also capture 04: Apply page mobile — Step 1 (at 390px)
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await sleep(300);
  await captureViewport(cdp, "04_apply_mobile_step1.png", 260);

  // Switch back to desktop for remaining steps
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await sleep(300);

  // Advance to Step 2
  console.log("Advancing to Step 2...");
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toUpperCase().includes('STEP 02'));
      if (btn) btn.click();
    })()`,
  });
  await sleep(500);

  // Capture 05: Apply page — Step 2
  await captureViewport(cdp, "05_apply_desktop_step2.png", 320);

  // Advance to Step 3
  console.log("Advancing to Step 3...");
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toUpperCase().includes('STEP 03'));
      if (btn) btn.click();
    })()`,
  });
  await sleep(500);

  // Capture 06: Apply page — Step 3
  await captureViewport(cdp, "06_apply_desktop_step3.png", 320);

  // Advance to Step 4
  console.log("Advancing to Step 4...");
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toUpperCase().includes('STEP 04'));
      if (btn) btn.click();
    })()`,
  });
  await sleep(500);

  // Capture 07: Apply page — Step 4
  await captureViewport(cdp, "07_apply_desktop_step4.png", 320);

  // Advance to Step 5
  console.log("Advancing to Step 5...");
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toUpperCase().includes('STEP 05'));
      if (btn) btn.click();
    })()`,
  });
  await sleep(500);

  // Capture 08: Apply page — Step 5
  await captureViewport(cdp, "08_apply_desktop_step5.png", 320);

  // Click Complete Demo Validation
  console.log("Triggering final demo submission action...");
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toUpperCase().includes('COMPLETE DEMO VALIDATION'));
      if (btn) btn.click();
    })()`,
  });
  await sleep(600);

  // Verify non-persistence (check localStorage and sessionStorage)
  const persistenceCheck = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      return {
        localStorageKeys: Object.keys(localStorage),
        sessionStorageKeys: Object.keys(sessionStorage),
        hasApplicantStored: JSON.stringify(localStorage).includes('Aarav') || JSON.stringify(sessionStorage).includes('Aarav'),
        headingText: document.querySelector('h2')?.innerText || '',
        demoNoticeText: document.querySelector('.bg-amber-50\\/90')?.innerText || '',
        referenceCode: document.querySelector('.font-mono')?.innerText || ''
      };
    })()`,
    returnByValue: true,
  });
  console.log("Persistence Audit:", JSON.stringify(persistenceCheck.result.value, null, 2));

  // Capture 10: Demo completion state
  await captureViewport(cdp, "10_apply_demo_completion.png", 260);

  await cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}

  console.log("\n=======================================================");
  console.log("4. COMPILING EduNova_Stage_03_2C_Review.pdf");
  console.log("=======================================================");

  const pdfDoc = await PDFDocument.create();
  const pdfScreenshots = [
    "01_admissions_desktop_full.png",
    "02_admissions_mobile_full.png",
    "03_apply_desktop_step1.png",
    "04_apply_mobile_step1.png",
    "05_apply_desktop_step2.png",
    "06_apply_desktop_step3.png",
    "07_apply_desktop_step4.png",
    "08_apply_desktop_step5.png",
    "09_apply_validation_errors.png",
    "10_apply_demo_completion.png",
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
  const pdfPath = path.resolve("EduNova_Stage_03_2C_Review.pdf");
  fs.writeFileSync(pdfPath, pdfBytes);
  console.log(`\nReview PDF saved successfully at: ${pdfPath} (${pdfBytes.length} bytes)`);

  // Write verification report
  const summaryJsonPath = path.join(OUTPUT_DIR, "quality_report.json");
  fs.writeFileSync(
    summaryJsonPath,
    JSON.stringify(
      {
        auditTimestamp: new Date().toISOString(),
        verificationGrid,
        persistenceCheck: persistenceCheck.result.value,
        screenshots: pdfScreenshots,
      },
      null,
      2
    )
  );
  console.log(`Quality report saved to: ${summaryJsonPath}`);
}

main().catch((err) => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
