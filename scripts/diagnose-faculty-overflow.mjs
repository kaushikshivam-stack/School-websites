import { spawn } from "child_process";
import http from "http";
import path from "path";
import os from "os";
import fs from "fs";

async function main() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "faculty-diag-"));
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--user-data-dir=" + tempDir,
    "about:blank",
  ]);
  await new Promise((r) => setTimeout(r, 1500));

  const list = await new Promise((res, rej) =>
    http.get("http://127.0.0.1:9222/json/list", (r) => {
      let d = "";
      r.on("data", (c) => (d += c));
      r.on("end", () => res(JSON.parse(d)));
    }).on("error", rej)
  );

  const page = list.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));

  let id = 1;
  const pending = new Map();
  ws.onmessage = (e) => {
    const d = JSON.parse(e.data);
    if (d.id && pending.has(d.id)) {
      const p = pending.get(d.id);
      pending.delete(d.id);
      if (d.error) p.reject(d.error);
      else p.resolve(d.result);
    }
  };
  function send(m, p = {}) {
    return new Promise((resolve, reject) => {
      const curId = id++;
      pending.set(curId, { resolve, reject });
      ws.send(JSON.stringify({ id: curId, method: m, params: p }));
    });
  }

  await send("Page.enable");

  const testWidths = [320, 375, 390, 430, 768, 1024, 1440];

  for (const w of testWidths) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: w,
      height: 800,
      deviceScaleFactor: 1,
      mobile: w < 1024,
    });
    await send("Page.navigate", { url: "http://localhost:3000/admissions" });
    await new Promise((r) => setTimeout(r, 1500));

    const evalRes = await send("Runtime.evaluate", {
      expression: `(() => {
        const docW = document.documentElement.scrollWidth;
        const winW = window.innerWidth;
        const bodyW = document.body.scrollWidth;
        const allElements = Array.from(document.querySelectorAll('*'));
        const overflowing = [];
        for (const el of allElements) {
          const r = el.getBoundingClientRect();
          if (r.right > winW) {
            overflowing.push({
              tag: el.tagName,
              id: el.id,
              className: (el.className || '').toString().slice(0, 80),
              right: r.right,
              width: r.width,
              left: r.left,
              parentTag: el.parentElement ? el.parentElement.tagName : null,
              parentClass: el.parentElement ? (el.parentElement.className || '').toString().slice(0, 60) : null,
              textSnippet: (el.innerText || '').slice(0, 40)
            });
          }
        }
        return {
          viewportWidth: winW,
          documentScrollWidth: docW,
          bodyScrollWidth: bodyW,
          isOverflowing: docW > winW,
          overflowAmount: docW - winW,
          overflowCount: overflowing.length,
          topOverflowing: overflowing.slice(0, 8)
        };
      })()`,
      returnByValue: true,
    });

    console.log(`\n================ Viewport ${w}px ================`);
    console.log(JSON.stringify(evalRes.result.value, null, 2));
  }

  await send("Page.close");
  ws.close();
  chrome.kill();
  try {
    fs.rmSync(tempDir, { recursive: true, force: true });
  } catch (e) {}
}

main().catch(console.error);
