import http from "http";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-debug-"));
  const port = 9295;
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
    await new Promise((r) => setTimeout(r, 1500));
    const list = await new Promise((resolve, reject) => {
      http.get(`http://127.0.0.1:${port}/json/list`, (res) => {
        let d = "";
        res.on("data", (c) => (d += c));
        res.on("end", () => resolve(JSON.parse(d)));
      }).on("error", reject);
    });

    const pageTarget = list.find((t) => t.type === "page") || list[0];
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));

    let id = 1;
    const send = (m, p = {}) =>
      new Promise((resolve) => {
        const cur = id++;
        const handler = (e) => {
          const msg = JSON.parse(e.data);
          if (msg.id === cur) {
            ws.removeEventListener("message", handler);
            resolve(msg.result);
          }
        };
        ws.addEventListener("message", handler);
        ws.send(JSON.stringify({ id: cur, method: m, params: p }));
      });

    await send("Page.enable");
    await send("DOM.enable");
    await send("CSS.enable");

    // ================================================================
    // 1. DESKTOP 1440x900 - Check Top-Left HUD for "blank rectangular element"
    // ================================================================
    console.log("=== 1. DESKTOP 1440x900 HUD INSPECTION ===");
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send("Page.navigate", { url: "http://localhost:3000" });
    await new Promise((r) => setTimeout(r, 3500));

    // Scroll to masterplan
    await send("Runtime.evaluate", {
      expression: `(() => {
        const el = document.querySelector('#campus-masterplan');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`,
    });
    await new Promise((r) => setTimeout(r, 1000));

    const topHudElements = await send("Runtime.evaluate", {
      expression: `(() => {
        const boundary = document.querySelector('#campus-3d-boundary');
        if (!boundary) return 'No boundary';
        const bRect = boundary.getBoundingClientRect();
        
        // Find all elements near the top of the container
        const all = Array.from(boundary.querySelectorAll('*'));
        return all.map(el => {
          const r = el.getBoundingClientRect();
          const relX = r.x - bRect.x;
          const relY = r.y - bRect.y;
          const cs = window.getComputedStyle(el);
          return {
            tag: el.tagName,
            id: el.id,
            className: el.className ? el.className.toString().slice(0, 80) : '',
            text: el.innerText ? el.innerText.trim() : '',
            relX: Math.round(relX),
            relY: Math.round(relY),
            w: Math.round(r.width),
            h: Math.round(r.height),
            bg: cs.backgroundColor,
            border: cs.border,
            opacity: cs.opacity,
            visibility: cs.visibility,
            display: cs.display,
          };
        }).filter(item => item.relY < 120 && item.w > 0 && item.h > 0);
      })()`,
      returnByValue: true,
    });
    console.log("Top HUD Elements (relY < 120):");
    console.log(JSON.stringify(topHudElements.result.value, null, 2));

    // ================================================================
    // 2. MOBILE 390px - Check Dock and Reset Button Clipping
    // ================================================================
    console.log("\n=== 2. MOBILE 390px DOCK INSPECTION ===");
    await send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await new Promise((r) => setTimeout(r, 1000));

    // Scroll to masterplan
    await send("Runtime.evaluate", {
      expression: `(() => {
        const el = document.querySelector('#campus-masterplan');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      })()`,
    });
    await new Promise((r) => setTimeout(r, 800));

    const dock390Metrics = await send("Runtime.evaluate", {
      expression: `(() => {
        const boundary = document.querySelector('#campus-3d-boundary');
        const dock = boundary ? boundary.querySelector('[role="region"][aria-label*="Hotspots"]') : null;
        if (!dock) return 'No dock';
        const dRect = dock.getBoundingClientRect();
        const bRect = boundary.getBoundingClientRect();
        
        const buttons = Array.from(dock.querySelectorAll('button'));
        const btnData = buttons.map(b => {
          const r = b.getBoundingClientRect();
          return {
            text: b.innerText.trim().replace(/\\n/g, ' '),
            w: Math.round(r.width),
            h: Math.round(r.height),
            relX: Math.round(r.x - dRect.x),
            relRight: Math.round(r.right - dRect.x),
            isClippedByDock: r.right > dRect.right,
            isClippedByScreen: r.right > 390,
          };
        });

        return {
          dockWidth: Math.round(dRect.width),
          dockHeight: Math.round(dRect.height),
          dockScrollWidth: dock.scrollWidth,
          dockClientWidth: dock.clientWidth,
          dockHasHorizontalScroll: dock.scrollWidth > dock.clientWidth,
          boundaryWidth: Math.round(bRect.width),
          screenWidth: window.innerWidth,
          buttons: btnData,
        };
      })()`,
      returnByValue: true,
    });
    console.log("390px Dock Metrics:");
    console.log(JSON.stringify(dock390Metrics.result.value, null, 2));

    // ================================================================
    // 3. MOBILE 320px - Check Blueprint Mode Typography & Overlap
    // ================================================================
    console.log("\n=== 3. MOBILE 320px BLUEPRINT MODE INSPECTION ===");
    await send("Emulation.setDeviceMetricsOverride", {
      width: 320,
      height: 568,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await new Promise((r) => setTimeout(r, 1000));

    // Switch to Blueprint mode
    await send("Runtime.evaluate", {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll('#campus-masterplan button'));
        const bpBtn = btns.find(b => b.textContent.includes('Blueprint'));
        if (bpBtn) bpBtn.click();
      })()`,
    });
    await new Promise((r) => setTimeout(r, 800));

    const bp320Metrics = await send("Runtime.evaluate", {
      expression: `(() => {
        const bp = document.querySelector('#campus-3d-boundary');
        if (!bp) return 'No blueprint container';
        
        const headings = Array.from(bp.querySelectorAll('h1, h2, h3, h4, span, p')).map(el => {
          const r = el.getBoundingClientRect();
          return {
            tag: el.tagName,
            text: el.innerText ? el.innerText.slice(0, 40) : '',
            w: Math.round(r.width),
            h: Math.round(r.height),
            x: Math.round(r.x),
            y: Math.round(r.y),
          };
        }).filter(item => item.w > 0 && item.h > 0 && item.text.length > 0);

        return {
          bpScrollWidth: bp.scrollWidth,
          bpClientWidth: bp.clientWidth,
          bpHasOverflow: bp.scrollWidth > bp.clientWidth,
          elementCount: headings.length,
          sampleElements: headings.slice(0, 10),
        };
      })()`,
      returnByValue: true,
    });
    console.log("320px Blueprint Metrics:");
    console.log(JSON.stringify(bp320Metrics.result.value, null, 2));

    ws.close();
  } finally {
    chrome.kill();
    try {
      fs.rmSync(tempProfileDir, { recursive: true, force: true });
    } catch {}
  }
}

main().catch(console.error);
