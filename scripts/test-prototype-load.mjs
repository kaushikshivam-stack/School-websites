import http from "http";
import path from "path";
import fs from "fs";
import { spawn } from "child_process";

const server = http.createServer((req, res) => {
  let filePath = "";
  if (req.url.startsWith("/images/")) {
    filePath = path.join(process.cwd(), "public", req.url);
  } else if (req.url.startsWith("/prototype/")) {
    const rel = req.url.replace("/prototype/", "");
    filePath = path.join(process.cwd(), "docs/phase-03-3/prototype", rel);
  } else {
    filePath = path.join(process.cwd(), "docs/phase-03-3/mockup-preview", req.url.split("?")[0]);
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found: " + req.url);
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    ".html": "text/html",
    ".js": "application/javascript",
    ".png": "image/png",
    ".jpg": "image/jpeg",
  };
  res.writeHead(200, { "Content-Type": types[ext] || "text/plain" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(3018, async () => {
  console.log("Server listening on 3018");
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "about:blank",
  ]);
  await new Promise((r) => setTimeout(r, 1200));

  function getJson(url) {
    return new Promise((res, rej) => {
      http
        .get(url, (r) => {
          let d = "";
          r.on("data", (c) => (d += c));
          r.on("end", () => res(JSON.parse(d)));
        })
        .on("error", rej);
    });
  }

  const list = await getJson("http://127.0.0.1:9222/json/list");
  const ws = new WebSocket(list[0].webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));

  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.method === "Runtime.consoleAPICalled") {
      console.log("CONSOLE:", m.params.args.map((a) => a.value));
    } else if (m.method === "Runtime.exceptionThrown") {
      console.log("EXCEPTION:", m.params.exceptionDetails.text, m.params.exceptionDetails.exception?.description);
    }
  };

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
  await send("Page.navigate", { url: "http://localhost:3018/prototype/index.html" });
  await new Promise((r) => setTimeout(r, 2000));

  const title = await send("Runtime.evaluate", { expression: "document.title", returnByValue: true });
  console.log("Page Title:", title.result.value);

  const canvas = await send("Runtime.evaluate", { expression: "!!document.querySelector('canvas')", returnByValue: true });
  console.log("Canvas exists:", canvas.result.value);

  const hasThree = await send("Runtime.evaluate", { expression: "typeof THREE", returnByValue: true });
  console.log("typeof THREE:", hasThree.result.value);

  const hasControls = await send("Runtime.evaluate", { expression: "typeof THREE.OrbitControls", returnByValue: true });
  console.log("typeof THREE.OrbitControls:", hasControls.result.value);

  ws.close();
  chrome.kill();
  server.close();
});
