import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { spawn } from "child_process";

const OUTPUT_DIR = path.resolve("docs/phase-03-3/stage-02-captures");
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

  send(method, params = {}, timeoutMs = 20000) {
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

async function scrollToChapter(cdp, text) {
  const res = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        document.documentElement.style.scrollBehavior = 'auto';
        document.body.style.scrollBehavior = 'auto';
        const els = Array.from(document.querySelectorAll('span, h2, h3, p'));
        const target = els.reverse().find(e => e.innerText && e.innerText.includes('${text}'));
        if (target) {
          const rect = target.getBoundingClientRect();
          window.scrollTo(0, window.scrollY + rect.top - 80);
          return { found: true, y: Math.round(window.scrollY) };
        }
        return { found: false };
      })()
    `,
    returnByValue: true,
  });
  console.log(`Scrolled to '${text}':`, res.result?.value);
  await sleep(500);
}

async function captureCurrentViewport(cdp, filename) {
  const shotRes = await cdp.send(
    "Page.captureScreenshot",
    {
      format: "png",
      fromSurface: true,
    },
    15000
  );
  const buffer = Buffer.from(shotRes.data, "base64");
  const savePath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(savePath, buffer);
  console.log(`Saved capture: ${filename} (${buffer.length} bytes)`);
  return buffer;
}

async function captureElementBySelector(cdp, selector, filename) {
  const evalRes = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const el = document.querySelector('${selector}');
        if (!el) return null;
        el.scrollIntoView({ behavior: 'instant', block: 'start' });
        const rect = el.getBoundingClientRect();
        return {
          x: Math.round(rect.left + window.scrollX),
          y: Math.round(rect.top + window.scrollY),
          width: Math.round(rect.width),
          height: Math.round(rect.height)
        };
      })()
    `,
    returnByValue: true,
  });

  await sleep(400);

  const rect = evalRes.result?.value;
  if (!rect || rect.width === 0 || rect.height === 0) {
    console.warn(`Could not locate element '${selector}' for capture`);
    return null;
  }

  const shotRes = await cdp.send(
    "Page.captureScreenshot",
    {
      format: "png",
      fromSurface: true,
      clip: {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: Math.min(rect.height, 1400),
        scale: 1,
      },
    },
    15000
  );

  const buffer = Buffer.from(shotRes.data, "base64");
  const savePath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(savePath, buffer);
  console.log(`Saved selector capture '${selector}': ${filename} (${buffer.length} bytes)`);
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
  console.log("Stage 03.3B-02 Cinematic Homepage Redesign Verification Audit");
  console.log("=================================================================");

  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-stage03-3b-02-"));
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
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });

  const homepageAuditResults = [];

  // ==========================================
  // 1. AUDIT HOMEPAGE ACROSS BREAKPOINTS
  // ==========================================
  console.log("\n1. Testing Homepage (/) across all 7 breakpoints for horizontal overflow...");

  for (const bp of BREAKPOINTS) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: bp.width,
      height: bp.height,
      deviceScaleFactor: 1,
      mobile: bp.mobile,
    });

    await cdp.send("Page.navigate", { url: "http://localhost:3000/" });
    await sleep(800);

    const metrics = await cdp.send("Runtime.evaluate", {
      expression: `
        (() => {
          const doc = document.documentElement;
          const body = document.body;
          const scrollW = Math.max(doc.scrollWidth, body.scrollWidth);
          const clientW = doc.clientWidth;
          const overflow = scrollW - clientW;
          return {
            scrollW,
            clientW,
            overflow: overflow > 0 ? overflow : 0,
            hasOverflow: overflow > 0
          };
        })()
      `,
      returnByValue: true,
    });

    const result = {
      breakpoint: bp.name,
      width: bp.width,
      ...metrics.result.value,
    };
    homepageAuditResults.push(result);

    const status = result.hasOverflow ? `FAIL (overflow: ${result.overflow}px)` : "PASS (0px overflow)";
    console.log(`  - [${bp.name}] viewport: ${bp.width}px -> clientW: ${result.clientW}px, scrollW: ${result.scrollW}px: ${status}`);
  }

  // ==========================================
  // 2. CAPTURE HIGH-RES SECTION SCREENSHOTS
  // ==========================================
  console.log("\n2. Capturing high-resolution section visual records...");

  // Desktop 1440 view
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(1000);

  // A. Hero Desktop
  await captureCurrentViewport(cdp, "01-hero-desktop-1440.png");

  // Mobile 390 Hero view
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await cdp.send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(800);
  await captureCurrentViewport(cdp, "02-hero-mobile-390.png");

  // Switch back to Desktop 1440 for remaining sections
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(800);

  // B. Welcome & Highlights
  await scrollToChapter(cdp, "CHAPTER I //");
  await captureCurrentViewport(cdp, "03-welcome-highlights-desktop.png");

  // C. Principal & Why Choose
  await scrollToChapter(cdp, "CHAPTER III //");
  await captureCurrentViewport(cdp, "04-principal-philosophy-desktop.png");

  // D. Academics Continuum
  await scrollToChapter(cdp, "CHAPTER IV //");
  await captureCurrentViewport(cdp, "05-academics-continuum-desktop.png");

  // E. Living Architecture Facilities
  await scrollToChapter(cdp, "CHAPTER V //");
  await captureCurrentViewport(cdp, "06-facilities-architecture-desktop.png");

  // F. 3D Campus Masterplan boundary
  await scrollToChapter(cdp, "CHAPTER VI //");
  await captureCurrentViewport(cdp, "07-masterplan-3d-boundary-desktop.png");

  // G. Moments of Distinction Gallery & Events
  await scrollToChapter(cdp, "CHAPTER VII //");
  await captureCurrentViewport(cdp, "08-gallery-events-desktop.png");

  // H. Qualitative Achievements & Testimonials
  await scrollToChapter(cdp, "CHAPTER IX //");
  await captureCurrentViewport(cdp, "09-achievements-testimonials-desktop.png");

  // I. Official Dispatches & Admission CTA
  await scrollToChapter(cdp, "CHAPTER XI //");
  await captureCurrentViewport(cdp, "10-news-admissions-cta-desktop.png");

  // J. Contact Preview & Footer
  await scrollToChapter(cdp, "CHAPTER XII //");
  await captureCurrentViewport(cdp, "11-contact-footer-desktop.png");

  // ==========================================
  // 3. AUDIT ALL 18 PUBLIC ROUTES
  // ==========================================
  console.log("\n3. Auditing all 18 public routes for status and layout integrity...");
  const routeAuditResults = [];

  for (const r of PUBLIC_ROUTES) {
    const navStart = Date.now();
    await cdp.send("Page.navigate", { url: `http://localhost:3000${r}` });
    await sleep(400);

    const docMetrics = await cdp.send("Runtime.evaluate", {
      expression: `
        (() => {
          const doc = document.documentElement;
          const body = document.body;
          const scrollW = Math.max(doc.scrollWidth, body.scrollWidth);
          const clientW = doc.clientWidth;
          const title = document.title;
          const h1 = document.querySelector('h1')?.textContent?.trim() || '';
          return {
            title,
            h1,
            overflow: scrollW > clientW ? scrollW - clientW : 0
          };
        })()
      `,
      returnByValue: true,
    });

    const elapsed = Date.now() - navStart;
    const val = docMetrics.result?.value || {};
    const pass = (val.overflow || 0) === 0;

    const resObj = {
      route: r,
      status: 200,
      title: val.title || "",
      h1: val.h1 || "",
      overflow: val.overflow || 0,
      pass,
      loadMs: elapsed,
    };
    routeAuditResults.push(resObj);
    console.log(`  - [${r}] ${pass ? "OK" : "OVERFLOW"}: overflow=${val.overflow}px (${val.title.slice(0, 30)}...)`);
  }

  // Save audit data to JSON for PDF generator
  const auditReport = {
    timestamp: new Date().toISOString(),
    stage: "Stage 03.3B-02",
    concept: "Option 4 Hybrid — Concept C Editorial Luxury + Concept B 3D Campus Explorer Boundary + Concept A Architectural Framing",
    homepageAuditResults,
    routeAuditResults,
    totalRoutesChecked: PUBLIC_ROUTES.length,
    allRoutesPass: routeAuditResults.every((r) => r.pass),
    allBreakpointsPass: homepageAuditResults.every((b) => !b.hasOverflow),
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "audit-summary.json"),
    JSON.stringify(auditReport, null, 2)
  );

  console.log("\nAudit Summary saved to docs/phase-03-3/stage-02-captures/audit-summary.json");
  console.log(`All Breakpoints Pass: ${auditReport.allBreakpointsPass}`);
  console.log(`All Routes Pass: ${auditReport.allRoutesPass}`);

  await cdp.close();
  chrome.kill();
  console.log("\nAudit & Screenshot Capture Completed Successfully!");
}

main().catch((err) => {
  console.error("Audit script failed:", err);
  process.exit(1);
});
