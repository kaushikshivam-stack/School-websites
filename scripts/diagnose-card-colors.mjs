import http from "http";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";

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

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-diag-"));
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9223",
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    `--user-data-dir=${tempProfileDir}`,
  ]);

  await sleep(1500);
  const version = await getJson("http://127.0.0.1:9223/json/version");
  const cdp = new CDPClient(version.webSocketDebuggerUrl);
  await cdp.connect();

  const target = await cdp.send("Target.createTarget", { url: "about:blank" });
  const pageWsUrl = `ws://127.0.0.1:9223/devtools/page/${target.targetId}`;
  const pageCdp = new CDPClient(pageWsUrl);
  await pageCdp.connect();

  await pageCdp.send("Page.enable");
  await pageCdp.send("DOM.enable");
  await pageCdp.send("CSS.enable");
  await pageCdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await pageCdp.send("Page.navigate", { url: "http://localhost:3000" });
  await sleep(2500);

  const evalRes = await pageCdp.send("Runtime.evaluate", {
    expression: `
      (() => {
        // Find Section Chapter II
        const headings = Array.from(document.querySelectorAll('h2'));
        const h2 = headings.find(h => h.innerText.includes('Why EduNova Stands Apart'));
        if (!h2) return { error: "Chapter II h2 not found" };

        const section = h2.closest('section') || h2.parentElement.parentElement.parentElement;
        const cards = Array.from(section.querySelectorAll('.grid > div'));

        return {
          cardsFound: cards.length,
          sectionBg: window.getComputedStyle(section).backgroundColor,
          cards: cards.map((c, i) => {
            const h3 = c.querySelector('h3');
            const p = c.querySelector('p');
            const kicker = c.querySelector('span');
            const footer = c.querySelector('div[class*="pt-3"]');
            const milestone = footer ? footer.querySelector('div') : null;
            const demoTag = footer ? footer.querySelector('span') : null;

            const cStyle = window.getComputedStyle(c);
            const h3Style = h3 ? window.getComputedStyle(h3) : null;
            const pStyle = p ? window.getComputedStyle(p) : null;
            const kStyle = kicker ? window.getComputedStyle(kicker) : null;
            const mStyle = milestone ? window.getComputedStyle(milestone) : null;
            const dStyle = demoTag ? window.getComputedStyle(demoTag) : null;

            return {
              index: i,
              cardClasses: c.className,
              cardBg: cStyle.backgroundColor,
              cardBorder: cStyle.borderColor,
              title: {
                text: h3?.innerText,
                classes: h3?.className,
                color: h3Style?.color,
                fontSize: h3Style?.fontSize,
                fontWeight: h3Style?.fontWeight,
              },
              narrative: {
                text: p?.innerText,
                classes: p?.className,
                color: pStyle?.color,
                fontSize: pStyle?.fontSize,
              },
              kicker: {
                text: kicker?.innerText,
                classes: kicker?.className,
                color: kStyle?.color,
              },
              milestone: {
                text: milestone?.innerText,
                classes: milestone?.className,
                color: mStyle?.color,
              },
              demoTag: {
                text: demoTag?.innerText,
                classes: demoTag?.className,
                color: dStyle?.color,
              }
            };
          })
        };
      })()
    `,
    returnByValue: true,
  });

  console.log(JSON.stringify(evalRes.result.value, null, 2));

  pageCdp.close();
  cdp.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch {}
}

main().catch(console.error);
