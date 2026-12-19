import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { spawn } from "child_process";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve(JSON.parse(data)));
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

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-diag-content-"));
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--user-data-dir=" + tempProfileDir,
    "about:blank",
  ]);

  await sleep(1500);

  const list = await getJson("http://127.0.0.1:9222/json/list");
  const pageTarget = list.find((t) => t.type === "page");
  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");

  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(1500);

  // Check all sections on the page: tag, id, className, boundingClientRect, opacity, visibility
  const sectionsDiag = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const sections = Array.from(document.querySelectorAll('section'));
        return sections.map((sec, idx) => {
          const rect = sec.getBoundingClientRect();
          const comp = window.getComputedStyle(sec);
          const h2 = sec.querySelector('h2')?.innerText;
          const h1 = sec.querySelector('h1')?.innerText;
          const images = Array.from(sec.querySelectorAll('img')).map(img => ({
            src: img.src?.slice(-30),
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
            opacity: window.getComputedStyle(img).opacity,
            visibility: window.getComputedStyle(img).visibility
          }));
          return {
            index: idx,
            id: sec.id || null,
            h1: h1 || null,
            h2: h2 || null,
            top: Math.round(rect.top + window.scrollY),
            height: Math.round(rect.height),
            opacity: comp.opacity,
            visibility: comp.visibility,
            display: comp.display,
            transform: comp.transform,
            imagesCount: images.length,
            images
          };
        });
      })()
    `,
    returnByValue: true,
  });

  console.log("Sections Diagnosis on initial load:\n", JSON.stringify(sectionsDiag.result.value, null, 2));

  // Now scroll through the page progressively and re-check
  console.log("\nScrolling progressively down to bottom...");
  await cdp.send("Runtime.evaluate", {
    expression: `
      (async () => {
        const totalHeight = document.documentElement.scrollHeight;
        const step = 400;
        for (let y = 0; y <= totalHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 100));
        }
      })()
    `,
    awaitPromise: true,
  });

  await sleep(1000);

  const sectionsAfterScroll = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const sections = Array.from(document.querySelectorAll('section'));
        return sections.map((sec, idx) => {
          const rect = sec.getBoundingClientRect();
          const comp = window.getComputedStyle(sec);
          return {
            index: idx,
            id: sec.id || null,
            h2: sec.querySelector('h2')?.innerText || sec.querySelector('h1')?.innerText,
            top: Math.round(rect.top + window.scrollY),
            height: Math.round(rect.height),
            opacity: comp.opacity,
            visibility: comp.visibility,
            transform: comp.transform
          };
        });
      })()
    `,
    returnByValue: true,
  });

  console.log("Sections Diagnosis AFTER progressive scroll:\n", JSON.stringify(sectionsAfterScroll.result.value, null, 2));

  await cdp.close();
  chrome.kill();
}

main().catch(console.error);
