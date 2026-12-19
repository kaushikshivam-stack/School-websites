import http from "http";
import path from "path";
import os from "os";
import fs from "fs";
import { spawn } from "child_process";

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve(JSON.parse(data)));
    }).on("error", reject);
  });
}

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "diag-"));
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "--user-data-dir=" + tempProfileDir,
    "about:blank",
  ]);

  await new Promise((r) => setTimeout(r, 1200));
  const list = await getJson("http://127.0.0.1:9222/json/list");
  const ws = new WebSocket(list[0].webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));

  let id = 1;
  function send(method, params = {}) {
    return new Promise((resolve) => {
      const curId = id++;
      const handler = (e) => {
        const msg = JSON.parse(e.data);
        if (msg.id === curId) {
          ws.removeEventListener("message", handler);
          resolve(msg.result);
        }
      };
      ws.addEventListener("message", handler);
      ws.send(JSON.stringify({ id: curId, method, params }));
    });
  }

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });

  await send("Page.navigate", { url: "http://localhost:3000/showcase" });
  await new Promise((r) => setTimeout(r, 1000));

  const diag = await send("Runtime.evaluate", {
    expression: `(() => {
      const elements = Array.from(document.querySelectorAll('*'));
      const overflowing = [];
      const docW = document.documentElement.clientWidth;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.right > docW + 1) {
          overflowing.push({
            tag: el.tagName,
            id: el.id,
            className: el.className?.toString().slice(0, 80),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            text: el.innerText ? el.innerText.slice(0, 40).replace(/\\n/g, ' ') : ''
          });
        }
      }
      return { docW, count: overflowing.length, items: overflowing.slice(0, 10) };
    })()`,
    returnByValue: true,
  });

  console.log("Overflow diagnosis:", JSON.stringify(diag.result.value, null, 2));

  ws.close();
  chrome.kill();
  try { fs.rmSync(tempProfileDir, { recursive: true, force: true }); } catch (e) {}
}

main().catch(console.error);
