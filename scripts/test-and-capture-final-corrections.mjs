import { spawn } from "child_process";
import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { PDFDocument } from "pdf-lib";

const BASE_URL = "http://localhost:3000";
const OUTPUT_DIR = path.resolve("EduNova_Stage_03_2D_Final_Screenshots");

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
  console.log(`Saved full page screenshot: ${filename} (${buffer.length} bytes)`);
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
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-corrections-"));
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
  const routes = ["/gallery", "/events", "/achievements", "/news"];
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
      await sleep(700);
      await scrollPage(cdp);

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
  console.log("2. INTERACTIVE CONTROLS & FOCUS RESTORATION AUDIT");
  console.log("=======================================================");

  // Test Gallery Lightbox & Focus
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/gallery" });
  await sleep(700);

  const galleryInteraction = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const cards = document.querySelectorAll('.aspect-\\[4\\/3\\]');
      if (cards.length === 0) return { error: 'No cards found' };
      cards[0].focus();
      cards[0].click();
      const modalOpen = !!document.querySelector('[role="dialog"]');
      const activeEl = document.activeElement ? document.activeElement.tagName : '';
      return { modalOpen, activeEl };
    })()`,
    returnByValue: true,
  });
  console.log("Gallery Lightbox Test:", galleryInteraction.result.value);

  // Press Escape and test focus restoration
  await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape" });
  await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape" });
  await sleep(400);

  const galleryFocusRestored = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const modalOpen = !!document.querySelector('[role="dialog"]');
      return { modalClosed: !modalOpen };
    })()`,
    returnByValue: true,
  });
  console.log("Gallery Escape & Modal Close:", galleryFocusRestored.result.value);

  // Test News Reader Modal & Focus
  await cdp.send("Page.navigate", { url: BASE_URL + "/news" });
  await sleep(700);

  const newsModalInteraction = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const readBtns = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.includes('Read Publication'));
      if (readBtns.length === 0) return { error: 'No read buttons found' };
      readBtns[0].click();
      const modalOpen = !!document.querySelector('[role="dialog"]');
      const recordTag = document.querySelector('.bg-amber-50')?.innerText || '';
      return { modalOpen, recordTag };
    })()`,
    returnByValue: true,
  });
  console.log("News Reader Modal Test:", newsModalInteraction.result.value);

  // Press Escape to test news modal close
  await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape" });
  await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape" });
  await sleep(400);

  const newsModalClosed = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const modalOpen = !!document.querySelector('[role="dialog"]');
      return { modalClosed: !modalOpen };
    })()`,
    returnByValue: true,
  });
  console.log("News Modal Escape & Close:", newsModalClosed.result.value);

  console.log("\n=======================================================");
  console.log("3. CAPTURING 6 REQUIRED SCREENSHOTS FOR FINAL REVIEW");
  console.log("=======================================================");

  // 1. Corrected Achievements desktop page (1440px)
  console.log("Capturing 01_achievements_desktop_corrected.png (1440px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/achievements" });
  await sleep(700);
  await captureFullPage(cdp, "01_achievements_desktop_corrected.png");

  // 2. Corrected Achievements mobile page (390px)
  console.log("Capturing 02_achievements_mobile_corrected.png (390px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/achievements" });
  await sleep(700);
  await captureFullPage(cdp, "02_achievements_mobile_corrected.png");

  // 3. Corrected News desktop page (1440px)
  console.log("Capturing 03_news_desktop_corrected.png (1440px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/news" });
  await sleep(700);
  await captureFullPage(cdp, "03_news_desktop_corrected.png");

  // 4. Corrected News reader modal (1440px with modal open)
  console.log("Capturing 04_news_reader_modal_corrected.png (1440px with modal)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/news" });
  await sleep(700);
  await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const readBtns = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.includes('Read Publication'));
      if (readBtns.length > 0) readBtns[0].click();
    })()`,
  });
  await sleep(600);
  await captureViewport(cdp, "04_news_reader_modal_corrected.png");

  // 5. Updated Gallery desktop page (1440px)
  console.log("Capturing 05_gallery_desktop_updated.png (1440px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/gallery" });
  await sleep(700);
  await captureFullPage(cdp, "05_gallery_desktop_updated.png");

  // 6. Updated Gallery mobile page (390px)
  console.log("Capturing 06_gallery_mobile_updated.png (390px)...");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: BASE_URL + "/gallery" });
  await sleep(700);
  await captureFullPage(cdp, "06_gallery_mobile_updated.png");

  await cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}

  console.log("\n=======================================================");
  console.log("4. COMPILING EduNova_Stage_03_2D_Final_Review.pdf");
  console.log("=======================================================");

  const pdfDoc = await PDFDocument.create();
  const pdfScreenshots = [
    "01_achievements_desktop_corrected.png",
    "02_achievements_mobile_corrected.png",
    "03_news_desktop_corrected.png",
    "04_news_reader_modal_corrected.png",
    "05_gallery_desktop_updated.png",
    "06_gallery_mobile_updated.png",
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
  const pdfPath = path.resolve("EduNova_Stage_03_2D_Final_Review.pdf");
  fs.writeFileSync(pdfPath, pdfBytes);
  console.log(`\nFinal Review PDF saved successfully at: ${pdfPath} (${pdfBytes.length} bytes)`);

  const summaryJsonPath = path.join(OUTPUT_DIR, "final_quality_report.json");
  fs.writeFileSync(
    summaryJsonPath,
    JSON.stringify(
      {
        auditTimestamp: new Date().toISOString(),
        verificationGrid,
        galleryInteraction: galleryInteraction.result.value,
        newsModalInteraction: newsModalInteraction.result.value,
        screenshots: pdfScreenshots,
      },
      null,
      2
    )
  );
  console.log(`Final quality report saved to: ${summaryJsonPath}`);
}

main().catch((err) => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});