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
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-diag-"));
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
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(1000);

  const diag = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const clientW = document.documentElement.clientWidth;
        const all = document.querySelectorAll('*');
        const overflowing = [];

        for (const el of all) {
          const rect = el.getBoundingClientRect();
          if (rect.right > clientW + 1) {
            overflowing.push({
              tag: el.tagName,
              className: (el.className && typeof el.className === 'string') ? el.className.slice(0, 100) : '',
              id: el.id || '',
              left: Math.round(rect.left),
              right: Math.round(rect.right),
              width: Math.round(rect.width),
              text: el.innerText ? el.innerText.slice(0, 50).replace(/\\n/g, ' ') : ''
            });
          }
        }
        return {
          clientW,
          scrollW: document.documentElement.scrollWidth,
          overflowCount: overflowing.length,
          topOverflowing: overflowing.slice(0, 15)
        };
      })()
    `,
    returnByValue: true,
  });

  console.log("Diagnostic Results:", JSON.stringify(diag.result.value, null, 2));

  await cdp.close();
  chrome.kill();
}

main().catch(console.error);
