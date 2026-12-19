import http from "http";
import fs from "fs";
import path from "path";
import os from "os";
import { spawn } from "child_process";

const OUTPUT_DIR = path.resolve("docs/phase-03-3/stage-02-captures");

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

  send(method, params = {}, timeoutMs = 25000) {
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

async function captureElement(cdp, selector, filename) {
  const clip = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const el = document.querySelector('${selector}');
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          x: Math.max(0, rect.left),
          y: Math.max(0, window.scrollY + rect.top),
          width: rect.width,
          height: rect.height,
          scale: 1
        };
      })()
    `,
    returnByValue: true,
  });

  if (!clip.result.value) {
    throw new Error(`Element ${selector} not found`);
  }

  const shotRes = await cdp.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    clip: clip.result.value,
  });

  const buffer = Buffer.from(shotRes.data, "base64");
  const savePath = path.join(OUTPUT_DIR, filename);
  fs.writeFileSync(savePath, buffer);
  console.log(`Saved screenshot: ${filename} (${buffer.length} bytes)`);
  return buffer;
}

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-pillars-"));
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9224",
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    `--user-data-dir=${tempProfileDir}`,
  ]);

  await sleep(1500);
  const version = await getJson("http://127.0.0.1:9224/json/version");
  const cdp = new CDPClient(version.webSocketDebuggerUrl);
  await cdp.connect();

  const target = await cdp.send("Target.createTarget", { url: "about:blank" });
  const pageWsUrl = `ws://127.0.0.1:9224/devtools/page/${target.targetId}`;
  const pageCdp = new CDPClient(pageWsUrl);
  await pageCdp.connect();

  await pageCdp.send("Page.enable");
  await pageCdp.send("DOM.enable");
  await pageCdp.send("CSS.enable");

  // 1. Desktop 1440px
  console.log("Capturing Desktop 1440px Pillars section...");
  await pageCdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await pageCdp.send("Page.navigate", { url: "http://localhost:3000" });
  await sleep(2000);

  // Scroll to Chapter II
  await pageCdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const h2 = Array.from(document.querySelectorAll('h2')).find(h => h.innerText.includes('Why EduNova Stands Apart'));
        if (h2) {
          const sec = h2.closest('section');
          sec.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
      })()
    `,
  });
  await sleep(600);

  // Capture desktop section
  await pageCdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const h2 = Array.from(document.querySelectorAll('h2')).find(h => h.innerText.includes('Why EduNova Stands Apart'));
        const sec = h2.closest('section');
        sec.id = 'pillars-section-target';
      })()
    `,
  });

  await captureElement(pageCdp, "#pillars-section-target", "04-pillars-desktop-1440.png");

  // 2. Mobile 390px
  console.log("Capturing Mobile 390px Pillars section...");
  await pageCdp.send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true,
  });

  await pageCdp.send("Page.navigate", { url: "http://localhost:3000" });
  await sleep(2000);

  await pageCdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const h2 = Array.from(document.querySelectorAll('h2')).find(h => h.innerText.includes('Why EduNova Stands Apart'));
        if (h2) {
          const sec = h2.closest('section');
          sec.id = 'pillars-section-target-mobile';
          sec.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
      })()
    `,
  });
  await sleep(600);

  await captureElement(pageCdp, "#pillars-section-target-mobile", "04-pillars-mobile-390.png");

  pageCdp.close();
  cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch {}
  console.log("Done capturing fresh desktop and mobile Pillars section screenshots.");
}

main().catch(console.error);
