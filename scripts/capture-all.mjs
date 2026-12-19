import { spawn } from "child_process";
import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { PDFDocument } from "pdf-lib";

const TARGET_URL = "http://localhost:3000";
const OUTPUT_DIR = path.resolve("EduNova_Homepage_Final_Review");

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

async function triggerFullPageScrollAndLoad(cdp) {
  console.log("Triggering scroll to load all lazy images & activate Framer Motion...");
  await cdp.send("Runtime.evaluate", {
    expression: `(async () => {
      const step = 450;
      let pos = 0;
      const h = () => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      while (pos < h()) {
        window.scrollTo(0, pos);
        pos += step;
        await new Promise(r => setTimeout(r, 60));
      }
      window.scrollTo(0, h());
      await new Promise(r => setTimeout(r, 200));

      // Wait for all images
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(imgs.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(res => {
          img.onload = () => res();
          img.onerror = () => res();
        });
      }));

      // Return to top
      window.scrollTo(0, 0);
      await new Promise(r => setTimeout(r, 300));
    })()`,
    awaitPromise: true,
  });
  await sleep(1000);
}

async function verifyResponsiveState(cdp, width, label) {
  const result = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const docW = document.documentElement.scrollWidth;
      const winW = window.innerWidth;
      const imgs = Array.from(document.querySelectorAll('img'));
      const brokenImgs = imgs.filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
      return {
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
  console.log(`[VERIFY ${label} @ ${width}px]:`, JSON.stringify(result.result.value));
  return result.result.value;
}

async function captureElement(cdp, selector, filename) {
  const rectRes = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const el = document.querySelector("${selector}");
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x + window.scrollX),
        y: Math.round(r.y + window.scrollY),
        width: Math.round(r.width),
        height: Math.round(r.height)
      };
    })()`,
    returnByValue: true,
  });

  const rect = rectRes.result.value;
  if (!rect || rect.height <= 0) {
    console.warn(`Could not find bounding rect for ${selector}`);
    return;
  }

  // Scroll into view first to ensure rendered
  await cdp.send("Runtime.evaluate", {
    expression: `window.scrollTo(0, ${rect.y});`,
  });
  await sleep(400);

  console.log(`Capturing clip for ${filename} at rect:`, rect);
  const shotRes = await cdp.send("Page.captureScreenshot", {
    format: "png",
    clip: {
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      scale: 1,
    },
    captureBeyondViewport: true,
    fromSurface: true,
  });

  const buffer = Buffer.from(shotRes.data, "base64");
  fs.writeFileSync(path.join(OUTPUT_DIR, filename), buffer);
  console.log(`Saved: ${filename} (${buffer.length} bytes)`);
}

async function captureSpan(cdp, selStart, selEnd, filename) {
  const rectRes = await cdp.send("Runtime.evaluate", {
    expression: `(() => {
      const el1 = document.querySelector("${selStart}");
      const el2 = document.querySelector("${selEnd}");
      if (!el1 || !el2) return null;
      const r1 = el1.getBoundingClientRect();
      const r2 = el2.getBoundingClientRect();
      const top = Math.round(Math.min(r1.top, r2.top) + window.scrollY);
      const bottom = Math.round(Math.max(r1.bottom, r2.bottom) + window.scrollY);
      const left = Math.round(Math.min(r1.left, r2.left) + window.scrollX);
      const right = Math.round(Math.max(r1.right, r2.right) + window.scrollX);
      return {
        x: left,
        y: top,
        width: right - left,
        height: bottom - top
      };
    })()`,
    returnByValue: true,
  });

  const rect = rectRes.result.value;
  if (!rect || rect.height <= 0) {
    console.warn(`Could not find span bounding rect for ${selStart} -> ${selEnd}`);
    return;
  }

  await cdp.send("Runtime.evaluate", {
    expression: `window.scrollTo(0, ${rect.y});`,
  });
  await sleep(400);

  console.log(`Capturing span clip for ${filename} at rect:`, rect);
  const shotRes = await cdp.send("Page.captureScreenshot", {
    format: "png",
    clip: {
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      scale: 1,
    },
    captureBeyondViewport: true,
    fromSurface: true,
  });

  const buffer = Buffer.from(shotRes.data, "base64");
  fs.writeFileSync(path.join(OUTPUT_DIR, filename), buffer);
  console.log(`Saved: ${filename} (${buffer.length} bytes)`);
}

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-chrome-"));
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

  console.log("Navigating to", TARGET_URL);
  await cdp.send("Page.navigate", { url: TARGET_URL });
  await sleep(2500);

  // 1. Audit viewports for responsive tests
  const testWidths = [
    { w: 320, h: 640, m: true, label: "Mobile-320" },
    { w: 375, h: 667, m: true, label: "Mobile-375" },
    { w: 390, h: 844, m: true, label: "Mobile-390" },
    { w: 430, h: 932, m: true, label: "Mobile-430" },
    { w: 768, h: 1024, m: true, label: "Tablet-768" },
    { w: 820, h: 1180, m: true, label: "Tablet-820" },
    { w: 1024, h: 1366, m: false, label: "Tablet-1024" },
    { w: 1440, h: 900, m: false, label: "Desktop-1440" },
  ];

  for (const item of testWidths) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: item.w,
      height: item.h,
      deviceScaleFactor: 1,
      mobile: item.m,
    });
    await sleep(200);
    await verifyResponsiveState(cdp, item.w, item.label);
  }

  // ==========================================
  // CAPTURE 1: Desktop Full-Page Screenshot (1440px)
  // ==========================================
  console.log("\n--- Capturing 01_desktop_full_page.png (1440px) ---");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await triggerFullPageScrollAndLoad(cdp);

  const desktopFullShot = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    fromSurface: true,
  });
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "01_desktop_full_page.png"),
    Buffer.from(desktopFullShot.data, "base64")
  );
  console.log("Saved: 01_desktop_full_page.png");

  // ==========================================
  // CAPTURE 2: Mobile Full-Page Screenshot (390px)
  // ==========================================
  console.log("\n--- Capturing 02_mobile_full_page.png (390px) ---");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await triggerFullPageScrollAndLoad(cdp);

  const mobileFullShot = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    fromSurface: true,
  });
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "02_mobile_full_page.png"),
    Buffer.from(mobileFullShot.data, "base64")
  );
  console.log("Saved: 02_mobile_full_page.png");

  // ==========================================
  // CAPTURE 3: Tablet Full-Page Screenshot (768px)
  // ==========================================
  console.log("\n--- Capturing 03_tablet_full_page.png (768px) ---");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 768,
    height: 1024,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await triggerFullPageScrollAndLoad(cdp);

  const tabletFullShot = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    fromSurface: true,
  });
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "03_tablet_full_page.png"),
    Buffer.from(tabletFullShot.data, "base64")
  );
  console.log("Saved: 03_tablet_full_page.png");

  // ==========================================
  // CAPTURE 4: Desktop Hero Screenshot (1440px)
  // ==========================================
  console.log("\n--- Capturing 04_desktop_hero.png ---");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Runtime.evaluate", { expression: "window.scrollTo(0, 0);" });
  await sleep(400);

  const desktopHeroShot = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
    fromSurface: true,
  });
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "04_desktop_hero.png"),
    Buffer.from(desktopHeroShot.data, "base64")
  );
  console.log("Saved: 04_desktop_hero.png");

  // ==========================================
  // CAPTURE 5: Mobile Hero Screenshot (390px)
  // ==========================================
  console.log("\n--- Capturing 05_mobile_hero.png ---");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await cdp.send("Runtime.evaluate", { expression: "window.scrollTo(0, 0);" });
  await sleep(400);

  const mobileHeroShot = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
    fromSurface: true,
  });
  fs.writeFileSync(
    path.join(OUTPUT_DIR, "05_mobile_hero.png"),
    Buffer.from(mobileHeroShot.data, "base64")
  );
  console.log("Saved: 05_mobile_hero.png");

  // Switch to Desktop 1440px for section closeups
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await sleep(300);

  // ==========================================
  // CAPTURE 6: Welcome and Principal Sections
  // ==========================================
  console.log("\n--- Capturing 06_welcome_principal.png ---");
  // Span from Welcome section to Principal section
  await captureSpan(
    cdp,
    "main > section:nth-of-type(2)",
    "main > section:nth-of-type(4)",
    "06_welcome_principal.png"
  );

  // ==========================================
  // CAPTURE 7: Academic Programs and Facilities
  // ==========================================
  console.log("\n--- Capturing 07_academics_facilities.png ---");
  await captureSpan(
    cdp,
    "main > section:nth-of-type(6)",
    "main > section:nth-of-type(7)",
    "07_academics_facilities.png"
  );

  // ==========================================
  // CAPTURE 8: Gallery and Events
  // ==========================================
  console.log("\n--- Capturing 08_gallery_events.png ---");
  await captureSpan(
    cdp,
    "main > section:nth-of-type(9)",
    "main > section:nth-of-type(10)",
    "08_gallery_events.png"
  );

  // ==========================================
  // CAPTURE 9: Admission CTA, Contact and Footer
  // ==========================================
  console.log("\n--- Capturing 09_cta_contact_footer.png ---");
  await captureSpan(
    cdp,
    "main > div",
    "footer",
    "09_cta_contact_footer.png"
  );

  await cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}

  console.log("\nAll 9 screenshots captured successfully!");

  // Generate PDF
  console.log("\nGenerating EduNova_Homepage_Final_Review.pdf ...");
  const pdfDoc = await PDFDocument.create();
  const screenshotFiles = [
    "01_desktop_full_page.png",
    "02_mobile_full_page.png",
    "03_tablet_full_page.png",
    "04_desktop_hero.png",
    "05_mobile_hero.png",
    "06_welcome_principal.png",
    "07_academics_facilities.png",
    "08_gallery_events.png",
    "09_cta_contact_footer.png",
  ];

  for (const fileName of screenshotFiles) {
    const filePath = path.join(OUTPUT_DIR, fileName);
    if (!fs.existsSync(filePath)) {
      console.warn(`File ${fileName} missing for PDF generation.`);
      continue;
    }
    const imgBytes = fs.readFileSync(filePath);
    const pngImage = await pdfDoc.embedPng(imgBytes);

    // Keep aspect ratio within standard page boundaries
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
  const pdfPath = path.resolve("EduNova_Homepage_Final_Review.pdf");
  fs.writeFileSync(pdfPath, pdfBytes);
  console.log(`Saved PDF: ${pdfPath} (${pdfBytes.length} bytes)`);
}

main().catch((err) => {
  console.error("FATAL ERROR:", err);
  process.exit(1);
});
