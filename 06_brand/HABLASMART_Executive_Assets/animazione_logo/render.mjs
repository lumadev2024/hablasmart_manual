// Uso: node render.mjs <larghezza> <altezza> <cartella-frame> [fps] [tMin] [tMax] [passo]
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [W, H, OUT, FPS = '30', TMIN = '0', TMAX = '', STEP = '1'] = process.argv.slice(2);
const w = +W, h = +H, fps = +FPS;
const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(OUT, { recursive: true });
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const prof = mkdtempSync(join(tmpdir(), 'anim-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=9444', `--user-data-dir=${prof}`, '--allow-file-access-from-files', '--hide-scrollbars', `--window-size=${w},${h}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
for (let i = 0; i < 60; i++) {
  try {
    const list = await (await fetch('http://127.0.0.1:9444/json')).json();
    const page = list.find((t) => t.type === 'page');
    if (page) { ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }); break; }
  } catch {}
  await sleep(250);
}
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
try {
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  const url = pathToFileURL(join(here, 'sigla.html')).href + `?w=${w}&h=${h}`;
  await send('Page.navigate', { url });
  await sleep(1500);
  await ev('window.ready.then(()=>true)');
  const dur = await ev('window.DUR');
  const tmax = TMAX ? +TMAX : dur;
  const step = +STEP;
  let n = 0;
  for (let t = +TMIN; t <= tmax + 1e-6; t += step / fps) {
    await ev(`(window.setT(${t}), new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))`);
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(OUT, `f${String(n).padStart(4, '0')}.png`), Buffer.from(shot.result.data, 'base64'));
    n++;
  }
  console.log('frames', n);
} finally { try { ws.close(); } catch {} proc.kill(); try { rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(0); }
