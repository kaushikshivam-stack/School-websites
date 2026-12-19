import fs from "fs";
import http from "http";
import path from "path";
import { spawn } from "child_process";
import os from "os";

const CAPTURE_DIR = path.resolve("docs/phase-03-3/stage-03b-02-captures");
if (!fs.existsSync(CAPTURE_DIR)) {
  fs.mkdirSync(CAPTURE_DIR, { recursive: true });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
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

function checkHttpRoute(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    }).on("error", (err) => {
      resolve({ url, status: 0, error: err.message });
    });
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

  send(method, params = {}, timeoutMs = 30000) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timeout ${method}`));
      }, timeoutMs);

      this.pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });

      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

const AUTHORITATIVE_PUBLIC_ROUTES = [
  "/",
  "/about",
  "/academics",
  "/achievements",
  "/admissions",
  "/apply",
  "/contact",
  "/events",
  "/facilities",
  "/faculty",
  "/faq",
  "/gallery",
  "/infrastructure",
  "/news",
  "/principal-message",
  "/privacy",
  "/terms",
  "/vision-mission",
];

const ZONE_SPECS = [
  { id: 0, key: "1", name: "Rotunda", title: "Central Knowledge Rotunda", badge: "ZONE 01 • SCHOLARLY HEART" },
  { id: 1, key: "2", name: "STEM", title: "Composite STEM & Robotics Pavilion", badge: "ZONE 02 • INNOVATION & RESEARCH" },
  { id: 2, key: "3", name: "Wings", title: "Academic Learning Wings", badge: "ZONE 03 • TUTORIAL SUITES" },
  { id: 3, key: "4", name: "Dome", title: "Aquatics & Performing Arts Dome", badge: "ZONE 04 • ATHLETICS & CULTURE" },
];

async function captureExplorerScreenshot(pageCdp, filename) {
  // Capture the #campus-3d-boundary container or whole viewport
  const rect = await pageCdp.send("Runtime.evaluate", {
    expression: `(() => {
      const el = document.querySelector('#campus-3d-boundary');
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x + window.scrollX),
        y: Math.round(r.y + window.scrollY),
        width: Math.round(r.width),
        height: Math.round(r.height),
      };
    })()`,
    returnByValue: true,
  });

  let clip = null;
  if (rect.result.value && rect.result.value.width > 0 && rect.result.value.height > 0) {
    clip = {
      x: rect.result.value.x,
      y: rect.result.value.y,
      width: rect.result.value.width,
      height: rect.result.value.height,
      scale: 1,
    };
  }

  const shot = await pageCdp.send("Page.captureScreenshot", {
    format: "png",
    clip: clip || undefined,
    captureBeyondViewport: true,
  });

  const buf = Buffer.from(shot.data, "base64");
  const savePath = path.join(CAPTURE_DIR, filename);
  fs.writeFileSync(savePath, buf);
  console.log(`Saved screenshot: ${filename} (${buf.length} bytes)`);
  return buf;
}

async function captureViewportScreenshot(pageCdp, filename) {
  const shot = await pageCdp.send("Page.captureScreenshot", {
    format: "png",
  });
  const buf = Buffer.from(shot.data, "base64");
  const savePath = path.join(CAPTURE_DIR, filename);
  fs.writeFileSync(savePath, buf);
  console.log(`Saved viewport screenshot: ${filename} (${buf.length} bytes)`);
  return buf;
}

async function main() {
  console.log("=================================================================");
  console.log("Stage 03.3B-03B-02 Cinematic Lighting Verification & Capture");
  console.log("=================================================================");

  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-03b-02-"));
  const port = 9289;
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    `--remote-debugging-port=${port}`,
    "--headless=new",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-webgl",
    "--no-sandbox",
    `--user-data-dir=${tempProfileDir}`,
  ]);

  try {
    await sleep(1500);
    const targets = await getJson(`http://127.0.0.1:${port}/json/list`);
    const pageTarget = targets.find((t) => t.type === "page") || targets[0];
    console.log("Connected to Chrome Page target:", pageTarget.webSocketDebuggerUrl);

    const pageCdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await pageCdp.connect();

    await pageCdp.send("Page.enable");
    await pageCdp.send("DOM.enable");
    await pageCdp.send("CSS.enable");

    // -------------------------------------------------------------
    // 1. Desktop 1440x900 Setup
    // -------------------------------------------------------------
    await pageCdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    console.log("Navigating to http://localhost:3000...");
    await pageCdp.send("Page.navigate", { url: "http://localhost:3000" });
    await sleep(3500);

    // Scroll to masterplan
    await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const el = document.querySelector('#campus-masterplan');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`,
    });

    console.log("Waiting for 3D Canvas WebGL context initialization...");
    let canvasReady = false;
    for (let attempt = 0; attempt < 30; attempt++) {
      const chk = await pageCdp.send("Runtime.evaluate", {
        expression: `(() => {
          const c = document.querySelector('#campus-3d-boundary canvas');
          return c && c.width > 0 && c.height > 0;
        })()`,
        returnByValue: true,
      });
      if (chk.result.value) {
        canvasReady = true;
        console.log(`Canvas ready in ${attempt * 400 + 400}ms!`);
        break;
      }
      await sleep(400);
    }

    if (!canvasReady) {
      throw new Error("3D Canvas failed to mount within 12 seconds.");
    }
    await sleep(1500);

    // -------------------------------------------------------------
    // TASK 0: BASELINE VERIFICATION
    // -------------------------------------------------------------
    console.log("\n--- TASK 0: BASELINE MOBILE & DOCK VERIFICATION ---");
    const baselineCheck = await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const boundary = document.querySelector('#campus-3d-boundary');
        const dock = boundary ? boundary.querySelector('[role="region"][aria-label*="Hotspots"]') : null;
        const buttons = dock ? Array.from(dock.querySelectorAll('button')) : [];
        const lightingGroup = boundary ? boundary.querySelector('[role="radiogroup"]') : null;
        const lightingButtons = lightingGroup ? Array.from(lightingGroup.querySelectorAll('button')) : [];
        
        return {
          hasDock: Boolean(dock),
          buttonCount: buttons.length,
          all44px: buttons.every(b => b.offsetHeight >= 44 && b.offsetWidth >= 44),
          hasLightingGroup: Boolean(lightingGroup),
          lightingButtonCount: lightingButtons.length,
          allLighting44px: lightingButtons.every(b => b.offsetHeight >= 44 && b.offsetWidth >= 44),
        };
      })()`,
      returnByValue: true,
    });
    console.log("Baseline Check Result:", baselineCheck.result.value);

    // -------------------------------------------------------------
    // TASK 1: CAPTURE 3 FULL MASTERPLAN PRESETS (1440x900)
    // -------------------------------------------------------------
    console.log("\n--- TASK 1: FULL CAMPUS MASTERPLAN LIGHTING PRESETS ---");

    // 1. Daylight (Default)
    console.log("1. Capturing Preset A — Academic Daylight...");
    await captureExplorerScreenshot(pageCdp, "masterplan_daylight.png");

    // 2. Golden Hour (Switch via keyboard G or click)
    console.log("2. Switching to Preset B — Golden Hour (Key G)...");
    await pageCdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "g", code: "KeyG", text: "g" });
    await pageCdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "g", code: "KeyG" });
    await sleep(1200); // Wait for smooth 900ms lerp transition
    await captureExplorerScreenshot(pageCdp, "masterplan_golden.png");

    // 3. Twilight Prestige (Switch via keyboard T)
    console.log("3. Switching to Preset C — Twilight Prestige (Key T)...");
    await pageCdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "t", code: "KeyT", text: "t" });
    await pageCdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "t", code: "KeyT" });
    await sleep(1200); // Wait for smooth 900ms lerp transition
    await captureExplorerScreenshot(pageCdp, "masterplan_twilight.png");

    // -------------------------------------------------------------
    // TASK 2: ALL 4 ZONES COMPARATIVE LIGHTING MATRIX
    // -------------------------------------------------------------
    console.log("\n--- TASK 2: 4-ZONE LIGHTING COMPARATIVE MATRIX ---");
    const zoneCaptures = {};

    for (const zone of ZONE_SPECS) {
      console.log(`\nFocusing on Zone ${zone.id + 1}: ${zone.name}...`);
      zoneCaptures[zone.name] = {};

      // Select Zone via Key (1, 2, 3, 4)
      await pageCdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: zone.key, code: `Digit${zone.key}`, text: zone.key });
      await pageCdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: zone.key, code: `Digit${zone.key}` });
      await sleep(1400); // Wait for camera interpolation

      // Daylight
      await pageCdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "d", code: "KeyD", text: "d" });
      await pageCdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "d", code: "KeyD" });
      await sleep(1000);
      const dayFile = `zone_0${zone.id + 1}_${zone.name.toLowerCase()}_daylight.png`;
      await captureExplorerScreenshot(pageCdp, dayFile);
      zoneCaptures[zone.name].daylight = dayFile;

      // Golden Hour
      await pageCdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "g", code: "KeyG", text: "g" });
      await pageCdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "g", code: "KeyG" });
      await sleep(1000);
      const goldFile = `zone_0${zone.id + 1}_${zone.name.toLowerCase()}_golden.png`;
      await captureExplorerScreenshot(pageCdp, goldFile);
      zoneCaptures[zone.name].golden = goldFile;

      // Twilight Prestige
      await pageCdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "t", code: "KeyT", text: "t" });
      await pageCdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "t", code: "KeyT" });
      await sleep(1000);
      const twiFile = `zone_0${zone.id + 1}_${zone.name.toLowerCase()}_twilight.png`;
      await captureExplorerScreenshot(pageCdp, twiFile);
      zoneCaptures[zone.name].twilight = twiFile;

      // Reset camera before next zone
      await pageCdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "r", code: "KeyR", text: "r" });
      await pageCdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: "r", code: "KeyR" });
      await sleep(1200);
    }

    // -------------------------------------------------------------
    // TASK 3: MOBILE LAYOUT & OVERFLOW AUDIT
    // -------------------------------------------------------------
    console.log("\n--- TASK 3: MOBILE VIEWPORT VERIFICATION ---");

    // 390px (iPhone 12/13/14)
    await pageCdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await sleep(1000);

    // Scroll to masterplan at 390px
    await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const el = document.querySelector('#campus-masterplan');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`,
    });
    await sleep(800);

    const mobile390Metrics = await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const boundary = document.querySelector('#campus-3d-boundary');
        const dock = boundary ? boundary.querySelector('[role="region"][aria-label*="Hotspots"]') : null;
        const buttons = dock ? Array.from(dock.querySelectorAll('button')) : [];
        const lightGroup = boundary ? boundary.querySelector('[role="radiogroup"]') : null;
        const lightButtons = lightGroup ? Array.from(lightGroup.querySelectorAll('button')) : [];
        
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          dockHeight: dock ? dock.offsetHeight : 0,
          buttonCount: buttons.length,
          all44px: buttons.every(b => b.offsetHeight >= 44 && b.offsetWidth >= 44),
          lightButtonCount: lightButtons.length,
          allLight44px: lightButtons.every(b => b.offsetHeight >= 44 && b.offsetWidth >= 44),
        };
      })()`,
      returnByValue: true,
    });
    console.log("Mobile 390px Metrics:", mobile390Metrics.result.value);
    await captureExplorerScreenshot(pageCdp, "mobile_390_3d_lighting.png");

    // 320px (iPhone SE)
    await pageCdp.send("Emulation.setDeviceMetricsOverride", {
      width: 320,
      height: 568,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await sleep(1000);

    // Scroll to masterplan at 320px
    await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const el = document.querySelector('#campus-masterplan');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`,
    });
    await sleep(800);

    const mobile320Metrics = await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        };
      })()`,
      returnByValue: true,
    });
    console.log("Mobile 320px 3D Metrics:", mobile320Metrics.result.value);
    await captureExplorerScreenshot(pageCdp, "mobile_320_3d_lighting.png");

    // Switch to 2D Blueprint at 320px to verify fallback & zero overlap
    await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll('#campus-masterplan button'));
        const bpBtn = btns.find(b => b.textContent.includes('Blueprint'));
        if (bpBtn) bpBtn.click();
      })()`,
    });
    await sleep(800);

    const blueprint320Metrics = await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const bp = document.querySelector('#campus-3d-boundary');
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          bpVisible: Boolean(bp && bp.offsetHeight > 0),
        };
      })()`,
      returnByValue: true,
    });
    console.log("Mobile 320px Blueprint Metrics:", blueprint320Metrics.result.value);

    // 1. Capture Top Viewport: Chapter VI Header + Responsive 3-Column Mode Switcher
    await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const el = document.querySelector('#campus-masterplan');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`,
    });
    await sleep(600);
    await captureViewportScreenshot(pageCdp, "mobile_320_blueprint_top.png");
    await captureViewportScreenshot(pageCdp, "mobile_320_blueprint.png");

    // 2. Capture Viewport 2: Zone 01 & Zone 02 Cards (Knowledge Rotunda & STEM Pavilion)
    await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const bp = document.querySelector('#campus-3d-boundary');
        const cards = bp ? bp.querySelectorAll('.rounded-2xl') : [];
        if (cards[0]) cards[0].scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`,
    });
    await sleep(600);
    await captureViewportScreenshot(pageCdp, "mobile_320_blueprint_zones_1_2.png");

    // 3. Capture Viewport 3: Zone 03 & Zone 04 Cards (Academic Wings & Aquatics Dome)
    await pageCdp.send("Runtime.evaluate", {
      expression: `(() => {
        const bp = document.querySelector('#campus-3d-boundary');
        const cards = bp ? bp.querySelectorAll('.rounded-2xl') : [];
        if (cards[2]) cards[2].scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`,
    });
    await sleep(600);
    await captureViewportScreenshot(pageCdp, "mobile_320_blueprint_zones_3_4.png");

    // -------------------------------------------------------------
    // TASK 4: 5-BREAKPOINT OVERFLOW AUDIT
    // -------------------------------------------------------------
    console.log("\n--- TASK 4: 5-BREAKPOINT OVERFLOW AUDIT ---");
    const breakpoints = [1440, 1024, 768, 390, 320];
    const overflowResults = [];

    for (const bp of breakpoints) {
      await pageCdp.send("Emulation.setDeviceMetricsOverride", {
        width: bp,
        height: 900,
        deviceScaleFactor: 1,
        mobile: bp < 768,
      });
      await sleep(400);

      const res = await pageCdp.send("Runtime.evaluate", {
        expression: `(() => {
          return {
            bp: ${bp},
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
            overflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
          };
        })()`,
        returnByValue: true,
      });

      console.log(`Breakpoint ${bp}px: ScrollWidth=${res.result.value.scrollWidth}, ClientWidth=${res.result.value.clientWidth}, Overflow=${res.result.value.overflow}px`);
      overflowResults.push(res.result.value);
    }

    // -------------------------------------------------------------
    // TASK 5: 18 PUBLIC ROUTES AUDIT
    // -------------------------------------------------------------
    console.log("\n--- TASK 5: ALL 18 PUBLIC ROUTES HTTP 200 AUDIT ---");
    const routeResults = [];
    for (const r of AUTHORITATIVE_PUBLIC_ROUTES) {
      const res = await checkHttpRoute(`http://localhost:3000${r}`);
      console.log(`Route ${r.padEnd(22)}: HTTP ${res.status}`);
      routeResults.push(res);
    }

    // Save summary telemetry
    const telemetry = {
      timestamp: new Date().toISOString(),
      baselineCheck: baselineCheck.result.value,
      mobile390Metrics: mobile390Metrics.result.value,
      mobile320Metrics: mobile320Metrics.result.value,
      blueprint320Metrics: blueprint320Metrics.result.value,
      overflowResults,
      routeResults,
      zoneCaptures,
    };

    fs.writeFileSync(
      path.join(CAPTURE_DIR, "stage_03b_02_telemetry.json"),
      JSON.stringify(telemetry, null, 2)
    );
    console.log("\nSaved telemetry to stage_03b_02_telemetry.json!");

    pageCdp.close();
  } finally {
    chrome.kill();
    try {
      fs.rmSync(tempProfileDir, { recursive: true, force: true });
    } catch {}
    console.log("Cleaned up headless Chrome instance.");
  }
}

main().catch((err) => {
  console.error("Execution error:", err);
  process.exit(1);
});
