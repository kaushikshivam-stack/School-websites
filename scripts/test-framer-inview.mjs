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
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-test-inview-"));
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
  await cdp.send("Console.enable");

  cdp.ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.method === "Runtime.consoleAPICalled") {
      console.log("[Browser Console]", msg.params.type, msg.params.args.map(a => a.value || a.description).join(" "));
    }
    if (msg.method === "Runtime.exceptionThrown") {
      console.error("[Browser Exception]", msg.params.exceptionDetails);
    }
  });

  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: "http://localhost:3000/" });
  await sleep(1500);

  const testManualObs = await cdp.send("Runtime.evaluate", {
    expression: `
      new Promise((resolve) => {
        const sec1 = document.querySelectorAll('section')[1];
        let triggered = false;
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            triggered = true;
            resolve({
              isIntersecting: entry.isIntersecting,
              intersectionRatio: entry.intersectionRatio,
              boundingClientRect: {
                top: Math.round(entry.boundingClientRect.top),
                bottom: Math.round(entry.boundingClientRect.bottom),
                height: Math.round(entry.boundingClientRect.height)
              },
              rootBounds: entry.rootBounds ? {
                top: Math.round(entry.rootBounds.top),
                bottom: Math.round(entry.rootBounds.bottom),
                height: Math.round(entry.rootBounds.height)
              } : null
            });
          });
        }, { rootMargin: "-60px" });
        observer.observe(sec1);
        setTimeout(() => {
          if (!triggered) resolve({ triggered: false, timeout: true });
        }, 1500);
      })
    `,
    awaitPromise: true,
    returnByValue: true,
  });
  console.log("Manual IntersectionObserver result:", testManualObs.result.value);
  const scrollRes = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const sec1 = document.querySelectorAll('section')[1];
        sec1.scrollIntoView({ behavior: 'instant', block: 'center' });
        window.dispatchEvent(new Event('scroll'));
        return {
          rect: sec1.getBoundingClientRect(),
          style: sec1.getAttribute('style'),
          computedOpacity: window.getComputedStyle(sec1).opacity
        };
      })()
    `,
    returnByValue: true,
  });

  console.log("After scrollIntoView section 1:", scrollRes.result.value);

  await sleep(1000);

  const checkAfterDelay = await cdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        const sec1 = document.querySelectorAll('section')[1];
        return {
          rect: sec1.getBoundingClientRect(),
          style: sec1.getAttribute('style'),
          computedOpacity: window.getComputedStyle(sec1).opacity
        };
      })()
    `,
    returnByValue: true,
  });

  console.log("After 1000ms delay:", checkAfterDelay.result.value);

  await cdp.close();
  chrome.kill();
}

main().catch(console.error);
