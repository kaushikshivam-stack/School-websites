import { spawn } from "child_process";
import http from "http";
import path from "path";
import os from "os";
import fs from "fs";

async function main() {
  const tempProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), "edunova-testdebug-"));
  const chrome = spawn("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--user-data-dir=" + tempProfileDir,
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
  const pageTarget = list.find((t) => t.type === "page");
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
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
  await send("Page.navigate", { url: "http://localhost:3000/apply" });
  await new Promise((r) => setTimeout(r, 2000));

  const pageCheck = await send("Runtime.evaluate", {
    expression: `(() => {
      const buttons = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim());
      const heading = document.querySelector('h2')?.innerText;
      return { url: window.location.href, heading, buttons };
    })()`,
    returnByValue: true,
  });
  console.log("Initial Page:", JSON.stringify(pageCheck.result.value, null, 2));

  // Click prefill button
  const prefillRes = await send("Runtime.evaluate", {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Prefill Sample Data'));
      if (btn) {
        btn.click();
        return 'clicked prefill';
      }
      return 'not found';
    })()`,
    returnByValue: true,
  });
  console.log("Prefill button clicked:", prefillRes.result.value);
  await new Promise((r) => setTimeout(r, 600));

  // Click next button
  const nextRes = await send("Runtime.evaluate", {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toUpperCase().includes('STEP 02'));
      if (btn) {
        btn.click();
        return 'clicked next to step 02';
      }
      return 'not found';
    })()`,
    returnByValue: true,
  });
  console.log("Next button clicked:", nextRes.result.value);
  await new Promise((r) => setTimeout(r, 600));

  const afterNext = await send("Runtime.evaluate", {
    expression: `(() => {
      const heading = document.querySelector('h2')?.innerText;
      const errorEls = Array.from(document.querySelectorAll('[role="alert"]')).map(e => e.innerText);
      return { heading, errorEls };
    })()`,
    returnByValue: true,
  });
  console.log("After Next to Step 2:", JSON.stringify(afterNext.result.value, null, 2));

  ws.close();
  chrome.kill();
  try {
    fs.rmSync(tempProfileDir, { recursive: true, force: true });
  } catch (e) {}
}

main().catch(console.error);
