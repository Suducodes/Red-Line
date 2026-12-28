// Headless Chrome on the NVIDIA GPU, or with --plain on whichever chip the browser picks by itself. node tools/shot.mjs <outDir> [--plain] [--uncapped] [--url u] "name=js" "name=js" ...
// Runs each js in the page, waits a moment and saves <outDir>/<name>.jpg. name=wait:ms just waits first.
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
const [out, ...a] = process.argv.slice(2), port = 9400 + Math.floor(Math.random() * 500), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const url = a.includes('--url') ? a.splice(a.indexOf('--url'), 2)[1] : 'http://localhost:5223/', un = a.includes('--uncapped') && a.splice(a.indexOf('--uncapped'), 1), plain = a.includes('--plain') && a.splice(a.indexOf('--plain'), 1);
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--no-first-run', '--mute-audio', '--ignore-gpu-blocklist', ...(plain ? [] : ['--force_high_performance_gpu']), `--remote-debugging-port=${port}`, `--user-data-dir=${process.env.TEMP}\\redline-shot-${port}`, '--window-size=1920,1200', ...(un ? ['--disable-gpu-vsync', '--disable-frame-rate-limit'] : []), 'about:blank'], { stdio: 'ignore' });
const kill = setTimeout(() => { console.log('timed out'); chrome.kill(); process.exit(1); }, 70000);
try {
  let page; while (!page) { await sleep(150); page = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => {}); }
  const ws = new WebSocket(page.webSocketDebuggerUrl), wait = new Map(); await new Promise((r) => (ws.onopen = r)); let id = 0;
  ws.onmessage = ({ data }) => { const d = JSON.parse(data); if (d.id) wait.get(d.id)(d.result ?? d); if (d.method === 'Runtime.exceptionThrown') console.log('PAGE ERROR', d.params.exceptionDetails.exception?.description?.slice(0, 1500)); if (d.method === 'Runtime.consoleAPICalled' && /error|warn/.test(d.params.type)) console.log('CONSOLE', d.params.args.map((x) => x.value ?? x.description).join(' ').slice(0, 1800)); };
  const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const js = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true }); return r.exceptionDetails ? 'THREW ' + r.exceptionDetails.exception?.description : r.result?.value; };
  mkdirSync(out, { recursive: true }); await send('Runtime.enable'); await send('Emulation.setDeviceMetricsOverride', { width: +(process.env.W ?? 1920), height: +(process.env.H ?? 1200), deviceScaleFactor: +(process.env.DPR ?? 1), mobile: false });
  const t0 = Date.now(); await send('Page.navigate', { url });
  while (!(await js(`(() => { const v = document.getElementById('veil'); if (v?.classList.contains('ready') && !v.classList.contains('up')) dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyB' })); return v?.classList.contains('up') && (!v.classList.contains('ready') || !!window.tale); })()`))) { await sleep(200); if (Date.now() - t0 > 40000) throw new Error('never finished loading'); }
  console.log(`ready after ${Date.now() - t0} ms`); await js(`document.getElementById('veil').style.display='none'`);
  for (const s of a) { const i = s.indexOf('='), name = s.slice(0, i), code = s.slice(i + 1); if (code.startsWith('wait:')) await sleep(+code.slice(5)); else { const v = await js(code); if (v !== undefined && v !== null) console.log(name, typeof v === 'object' ? JSON.stringify(v) : v); await sleep(350); } if (!name.startsWith('_')) writeFileSync(`${out}/${name}.jpg`, Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 })).data, 'base64')); }
} catch (e) { console.log(String(e)); } finally { clearTimeout(kill); chrome.kill(); await sleep(400); try { rmSync(`${process.env.TEMP}\\redline-shot-${port}`, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 }); } catch { console.log('left its temporary profile behind'); } }
process.exit(0);
