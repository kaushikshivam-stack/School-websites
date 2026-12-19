import { spawn } from "child_process";
import http from "http";

async function main() {
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "about:blank",
  ]);
  await new Promise((r) => setTimeout(r, 1500));
  const list = await new Promise((res) =>
    http.get("http://127.0.0.1:9222/json/list", (r) => {
      let d = "";
      r.on("data", (c) => (d += c));
      r.on("end", () => res(JSON.parse(d)));
    })
  );
  const ws = new WebSocket(list[0].webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 1;
  const send = (m, p = {}) =>
    new Promise((res) => {
      const i = id++;
      const handler = (e) => {
        const d = JSON.parse(e.data);
        if (d.id === i) {
          ws.removeEventListener("message", handler);
          res(d.result);
        }
      };
      ws.addEventListener("message", handler);
      ws.send(JSON.stringify({ id: i, method: m, params: p }));
    });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 320,
    height: 800,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await send("Page.navigate", { url: "http://localhost:3000/admissions" });
  await new Promise((r) => setTimeout(r, 1500));

  const res = await send("Runtime.evaluate", {
    expression: `(() => {
      const winW = window.innerWidth;
      const docW = document.documentElement.scrollWidth;
      const all = Array.from(document.querySelectorAll('*'));
      const over = [];
      for (const el of all) {
        const r = el.getBoundingClientRect();
        if (r.right > 320) {
          over.push({
            tag: el.tagName,
            cls: (el.className || '').slice(0, 60),
            right: r.right,
            width: r.width,
            text: (el.innerText || '').slice(0, 30)
          });
        }
      }
      return { docW, winW, overCount: over.length, over: over.slice(0, 10) };
    })()`,
    returnByValue: true,
  });

  console.log(JSON.stringify(res.result.value, null, 2));
  ws.close();
  chrome.kill();
}

main().catch(console.error);
