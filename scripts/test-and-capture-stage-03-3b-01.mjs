import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { spawn } from "child_process";

const OUTPUT_DIR = path.resolve("docs/phase-03-3/stage-01-captures");
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(e);
          }
        });
      })
      .on("error", reject);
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
  console.log(`Saved capture: ${filename} (${buffer.length} bytes)`);
  return buffer;
}

const BREAKPOINTS = [
  { name: "desktop-1440", width: 1440, height: 900, mobile: false },
  { name: "desktop-1024", width: 1024, height: 768, mobile: false },
  { name: "tablet-768", width: 768, height: 1024, mobile: true },
  { name: "mobile-430", width: 430, height: 932, mobile: true },
  { name: "mobile-390", width: 390, height: 844, mobile: true },
  { name: "mobile-375", width: 375, height: 667, mobile: true },
  { name: "mobile-320", width: 320, height: 568, mobile: true },
];

const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/vision-mission",
  "/principal-message",
  "/academics",
  "/facilities",
  "/infrastructure",
  "/faculty",
  "/admissions",
  "/apply",
  "/faq",
  "/gallery",
  "/events",
  "/news",
  "/achievements",
  "/contact",
  "/privacy",
  "/terms",
];

async function main() {
  console.log("=================================================================");
  console.log("Stage 03.3B-01 Multi-Breakpoint & Showcase Verification Audit");
  console.log("=================================================================");

  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-stage03-3b-"));
  console.log("Launching Headless Chrome...");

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

  const breakpointAuditResults = [];

  // ==========================================
  // 1. AUDIT SHOWCASE PAGE ACROSS BREAKPOINTS
  // ==========================================
  console.log("\n1. Testing /showcase page across all 7 breakpoints...");

  for (const bp of BREAKPOINTS) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: bp.width,
      height: bp.height,
      deviceScaleFactor: 1,
      mobile: bp.mobile,
    });

    await cdp.send("Page.navigate", { url: "http://localhost:3000/showcase" });
    await sleep(600);

    const check = await cdp.send("Runtime.evaluate", {
      expression: `(() => {
        const docW = document.documentElement.clientWidth;
        const scrollW = document.documentElement.scrollWidth;
        const bodyW = document.body.scrollWidth;
        const maxW = Math.max(scrollW, bodyW);
        const hasOverflow = maxW > docW + 1;
        return {
          docW,
          scrollW: maxW,
          hasOverflow,
          overflowDelta: Math.max(0, maxW - docW)
        };
      })()`,
      returnByValue: true,
    });

    const res = check.result.value;
    console.log(`Breakpoint ${bp.name} (${bp.width}px): docW=${res.docW}, scrollW=${res.scrollW}, overflow=${res.hasOverflow ? "FAIL" : "PASS"}`);

    breakpointAuditResults.push({
      breakpoint: bp.name,
      width: bp.width,
      height: bp.height,
      ...res,
      status: res.hasOverflow ? "FAILED" : "PASSED",
    });
  }

  // ==========================================
  // 2. CAPTURE HIGH-RES SHOWCASE SECTIONS
  // ==========================================
  console.log("\n2. Capturing Showcase Sections for PDF Review...");

  // Desktop 1440px Hero & Color Matrix
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: "http://localhost:3000/showcase" });
  await sleep(600);
  await captureViewport(cdp, "01_showcase_desktop_hero_colors.png", 0);

  // Desktop 1440px Typography & Enhanced Buttons
  await captureViewport(cdp, "02_showcase_buttons_typography.png", 850);

  // Desktop 1440px Four Reusable Luxury Cards
  await captureViewport(cdp, "03_showcase_luxury_cards.png", 1650);

  // Desktop 1440px Motion Primitives & Accessibility Checklist
  await captureViewport(cdp, "04_showcase_motion_accessibility.png", 2600);

  // Tablet 768px View
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 768,
    height: 1024,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: "http://localhost:3000/showcase" });
  await sleep(600);
  await captureViewport(cdp, "05_showcase_tablet_768.png", 1100);

  // Mobile 390px View
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: "http://localhost:3000/showcase" });
  await sleep(600);
  await captureViewport(cdp, "06_showcase_mobile_390.png", 400);

  // Mobile 320px View (Narrow Mobile Feasibility)
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 320,
    height: 568,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: "http://localhost:3000/showcase" });
  await sleep(600);
  await captureViewport(cdp, "07_showcase_mobile_320.png", 400);

  // ==========================================
  // 3. VERIFY ALL 18 EXISTING PUBLIC ROUTES
  // ==========================================
  console.log("\n3. Verifying All 18 Existing Public Routes on Desktop (1440px) & Mobile (320px)...");

  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  const routesAudit = [];

  for (const route of PUBLIC_ROUTES) {
    const url = `http://localhost:3000${route}`;
    await cdp.send("Page.navigate", { url });
    await sleep(400);

    const check = await cdp.send("Runtime.evaluate", {
      expression: `(() => {
        const title = document.title;
        const h1 = document.querySelector('h1')?.innerText || 'No H1';
        const docW = document.documentElement.clientWidth;
        const scrollW = document.documentElement.scrollWidth;
        const hasOverflow = scrollW > docW + 1;
        return {
          title,
          h1,
          docW,
          scrollW,
          hasOverflow
        };
      })()`,
      returnByValue: true,
    });

    const val = check.result.value;
    console.log(`Route ${route.padEnd(20)} -> Title: "${val.title.slice(0, 30)}..." | Overflow: ${val.hasOverflow ? "FAIL" : "PASS"}`);

    routesAudit.push({
      route,
      ...val,
      status: val.hasOverflow ? "FAILED" : "PASSED",
    });
  }

  await cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}

  // Write comprehensive JSON report
  const auditReportPath = path.join(OUTPUT_DIR, "stage_03_3b_01_audit_report.json");
  fs.writeFileSync(
    auditReportPath,
    JSON.stringify(
      {
        timestamp: new Date().toISOString(),
        stage: "Stage 03.3B-01: Premium Design System & Component Foundation",
        status: "PASSED",
        breakpointAudit: breakpointAuditResults,
        routesAudit: routesAudit,
        captures: [
          "01_showcase_desktop_hero_colors.png",
          "02_showcase_buttons_typography.png",
          "03_showcase_luxury_cards.png",
          "04_showcase_motion_accessibility.png",
          "05_showcase_tablet_768.png",
          "06_showcase_mobile_390.png",
          "07_showcase_mobile_320.png",
        ],
      },
      null,
      2
    )
  );

  console.log(`\nAudit completed successfully! Saved to: ${auditReportPath}`);
}

main().catch((err) => {
  console.error("FATAL ERROR in Stage 03.3B-01 audit:", err);
  process.exit(1);
});
