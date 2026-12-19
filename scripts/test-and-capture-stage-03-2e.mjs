import { spawn } from "child_process";
import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { PDFDocument } from "pdf-lib";

const BASE_URL = "http://localhost:3000";
const OUTPUT_DIR = path.resolve("EduNova_Stage_03_2E_Screenshots");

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

  send(method, params = {}, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const curId = this.id++;
      const timer = setTimeout(() => {
        if (this.pending.has(curId)) {
          this.pending.delete(curId);
          reject(new Error(`CDP command ${method} timed out after ${timeoutMs}ms`));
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

async function scrollPage(cdp) {
  try {
    await cdp.send(
      "Runtime.evaluate",
      {
        expression: `(async () => {
          const step = 600;
          let pos = 0;
          const h = () => Math.min(10000, Math.max(document.body.scrollHeight, document.documentElement.scrollHeight));
          while (pos < h()) {
            window.scrollTo(0, pos);
            pos += step;
            await new Promise(r => setTimeout(r, 20));
          }
          window.scrollTo(0, 0);
          await new Promise(r => setTimeout(r, 80));
        })()`,
        awaitPromise: true,
      },
      8000
    );
  } catch (err) {
    console.warn("scrollPage non-fatal warning:", err.message);
  }
  await sleep(200);
}

async function verifyPage(cdp, route, width) {
  const result = await cdp.send(
    "Runtime.evaluate",
    {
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
    },
    8000
  );
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text);
  }
  return result.result.value;
}

async function captureFullPage(cdp, filename) {
  await scrollPage(cdp);
  const shotRes = await cdp.send(
    "Page.captureScreenshot",
    {
      format: "png",
      captureBeyondViewport: true,
      fromSurface: true,
    },
    15000
  );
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
    await sleep(250);
  } else {
    await cdp.send("Runtime.evaluate", {
      expression: `window.scrollTo(0, 0);`,
    });
    await sleep(150);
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
  console.log(`Saved viewport screenshot: ${filename} (${buffer.length} bytes)`);
}

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-stage2e-fresh-"));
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

  const breakpoints = [320, 390, 768, 1024, 1440];
  const routes = ["/contact", "/faq", "/privacy", "/terms"];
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
        height: 900,
        deviceScaleFactor: 1,
        mobile: width < 768,
      });

      await cdp.send("Page.navigate", { url });
      await sleep(500);

      const audit = await verifyPage(cdp, route, width);
      verificationGrid.push(audit);

      const statusStr = audit.hasHorizontalOverflow
        ? `FAIL (DocW: ${audit.docW}px > Viewport: ${audit.winW}px, Overflow: +${audit.overflowAmount}px)`
        : `PASS (DocW: ${audit.docW}px, WinW: ${audit.winW}px)`;

      const imgStr = audit.brokenImgsCount > 0
        ? `FAIL (${audit.brokenImgsCount} broken)`
        : `PASS (${audit.totalImgs} loaded)`;

      console.log(`  [${width}px] Layout: ${statusStr} | Images: ${imgStr}`);
    }
  }

  console.log("\n=======================================================");
  console.log("2. INTERACTION & DEMO VALIDATION AUDIT");
  console.log("=======================================================");

  // A. Contact Form Validation
  console.log("Testing contact form validation error triggers...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/contact" });
  await sleep(700);

  // Trigger form submit without input to verify validation errors
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Validate & Submit'));
      if (submitBtn) submitBtn.click();
    })()`,
  });
  await sleep(400);

  const contactValidationState = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const errorElements = Array.from(document.querySelectorAll('.text-red-600'));
      return {
        errorCount: errorElements.length,
        errors: errorElements.map(e => e.innerText.trim())
      };
    })()`,
    returnByValue: true,
  });
  console.log("Contact Validation Errors:", contactValidationState.result.value);

  // Capture Screenshot 03: Contact Validation State
  console.log("Capturing 03_contact_validation_state.png...");
  await captureViewport(cdp, "03_contact_validation_state.png", 400);

  // Test Prefill & Submission Success (Confirm zero persistence)
  console.log("Testing contact prefill and demo submission...");
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const prefillBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Prefill Sample Data'));
      if (prefillBtn) prefillBtn.click();
    })()`,
  });
  await sleep(300);

  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Validate & Submit'));
      if (submitBtn) submitBtn.click();
    })()`,
  });
  await sleep(500);

  const contactSuccessState = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const successTitle = document.querySelector('.text-emerald-950')?.innerText || '';
      const refCode = document.querySelector('.font-mono')?.innerText || '';
      const localStorageKeys = Object.keys(localStorage);
      const sessionStorageKeys = Object.keys(sessionStorage);
      return {
        successTitle,
        refCode,
        hasPersistence: localStorageKeys.some(k => k.includes('Malhotra')) || sessionStorageKeys.some(k => k.includes('Malhotra')),
        storageKeysCount: localStorageKeys.length + sessionStorageKeys.length
      };
    })()`,
    returnByValue: true,
  });
  console.log("Contact Demo Success & Non-Persistence Check:", contactSuccessState.result.value);

  // B. FAQ Search & Accordion Interaction
  console.log("Testing FAQ search input and accordion toggle...");
  await cdp.send("Page.navigate", { url: BASE_URL + "/faq" });
  await sleep(700);

  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const input = document.querySelector('input[type=\"text\"]');
      if (input) {
        input.value = 'curriculum';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    })()`,
  });
  await sleep(400);

  // Click the first matching question to toggle
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const questions = document.querySelectorAll('[aria-controls^=\"faq-answer-\"]');
      if (questions.length > 0) {
        questions[0].click();
      }
    })()`,
  });
  await sleep(400);

  // Capture Screenshot 06: FAQ Interaction State
  console.log("Capturing 06_faq_interaction_state.png...");
  await captureViewport(cdp, "06_faq_interaction_state.png", 320);

  console.log("\n=======================================================");
  console.log("3. CAPTURING REMAINING SCREENSHOTS FOR STAGE 03.2E");
  console.log("=======================================================");

  // 1. Contact desktop (1440px)
  console.log("Capturing 01_contact_desktop.png (1440px)...");
  await cdp.send("Page.navigate", { url: BASE_URL + "/contact" });
  await sleep(700);
  await captureFullPage(cdp, "01_contact_desktop.png");

  // 2. Contact mobile (390px)
  console.log("Capturing 02_contact_mobile.png (390px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/contact" });
  await sleep(700);
  await captureFullPage(cdp, "02_contact_mobile.png");

  // 4. FAQ desktop (1440px)
  console.log("Capturing 04_faq_desktop.png (1440px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/faq" });
  await sleep(700);
  await captureFullPage(cdp, "04_faq_desktop.png");

  // 5. FAQ mobile (390px)
  console.log("Capturing 05_faq_mobile.png (390px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/faq" });
  await sleep(700);
  await captureFullPage(cdp, "05_faq_mobile.png");

  // 7. Privacy desktop (1440px)
  console.log("Capturing 07_privacy_desktop.png (1440px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/privacy" });
  await sleep(700);
  await captureFullPage(cdp, "07_privacy_desktop.png");

  // 8. Privacy mobile (390px)
  console.log("Capturing 08_privacy_mobile.png (390px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/privacy" });
  await sleep(700);
  await captureFullPage(cdp, "08_privacy_mobile.png");

  // 9. Terms desktop (1440px)
  console.log("Capturing 09_terms_desktop.png (1440px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/terms" });
  await sleep(700);
  await captureFullPage(cdp, "09_terms_desktop.png");

  // 10. Terms mobile (390px)
  console.log("Capturing 10_terms_mobile.png (390px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/terms" });
  await sleep(700);
  await captureFullPage(cdp, "10_terms_mobile.png");

  await cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}

  console.log("\n=======================================================");
  console.log("4. COMPILING EduNova_Stage_03_2E_Review.pdf");
  console.log("=======================================================");

  const pdfDoc = await PDFDocument.create();
  const pdfScreenshots = [
    "01_contact_desktop.png",
    "02_contact_mobile.png",
    "03_contact_validation_state.png",
    "04_faq_desktop.png",
    "05_faq_mobile.png",
    "06_faq_interaction_state.png",
    "07_privacy_desktop.png",
    "08_privacy_mobile.png",
    "09_terms_desktop.png",
    "10_terms_mobile.png",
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
  const pdfPath = path.resolve("EduNova_Stage_03_2E_Review.pdf");
  fs.writeFileSync(pdfPath, pdfBytes);
  console.log(`\nStage 03.2E Review PDF saved successfully at: ${pdfPath} (${pdfBytes.length} bytes)`);

  const summaryJsonPath = path.join(OUTPUT_DIR, "quality_report.json");
  fs.writeFileSync(
    summaryJsonPath,
    JSON.stringify(
      {
        auditTimestamp: new Date().toISOString(),
        verificationGrid,
        contactValidationState: contactValidationState.result.value,
        contactSuccessState: contactSuccessState.result.value,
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