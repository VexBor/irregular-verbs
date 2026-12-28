// Запуск: node server.js. Сайт доступний лише з цього комп'ютера.
const http = require("http"), fs = require("fs"), path = require("path"), { spawn } = require("child_process");
const PORT = 8000, PUB = path.join(__dirname, "docs"), VOICE = path.join(__dirname, "voice");
const FILES = { "/": ["index.html", "text/html"], "/app.js": ["app.js", "text/javascript"], "/verbs.js": ["verbs.js", "text/javascript"], "/sync.js": ["sync.js", "text/javascript"], "/firebase-config.js": ["firebase-config.js", "text/javascript"], "/style.css": ["style.css", "text/css"] };

// Перевірка вимови: окремий процес Python, що живе разом із сервером.
let worker, seq = 0; const waiting = new Map();
function startWorker() {
  worker = spawn(path.join(VOICE, "venv/bin/python"), ["-W", "ignore", path.join(VOICE, "worker.py")], { stdio: ["pipe", "pipe", "inherit"] });
  let buf = "";
  worker.stdout.on("data", d => {
    buf += d; let n;
    while ((n = buf.indexOf("\n")) >= 0) {
      const r = JSON.parse(buf.slice(0, n)); buf = buf.slice(n + 1);
      if (r.ready) console.log("Перевірка вимови готова."); else { waiting.get(r.id)?.(r); waiting.delete(r.id); }
    }
  });
  const gone = () => { worker = null; for (const f of waiting.values()) f({ error: "Модуль перевірки вимови зупинився" }); waiting.clear(); };
  worker.on("error", gone).on("exit", gone); worker.stdin.on("error", () => {});
}
const ask = q => new Promise(done => { if (!worker) startWorker(); const id = ++seq; waiting.set(id, done); worker.stdin.write(JSON.stringify({ id, ...q }) + "\n"); });
const body = req => new Promise((ok, no) => { const a = []; let n = 0; req.on("data", c => { if ((n += c.length) > 2e6) { req.destroy(); no(new Error("Завеликий запис")); } else a.push(c); }).on("end", () => ok(Buffer.concat(a).toString())).on("error", no); });
const isWords = a => Array.isArray(a) && a.length > 0 && a.length <= 20 && a.every(w => /^[a-z]{1,30}$/.test(w));

http.createServer(async (req, res) => {
  const send = (code, type, data) => { res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-cache" }); res.end(data); };
  const json = (code, o) => send(code, "application/json; charset=utf-8", JSON.stringify(o));
  try {
    // Чужі сайти в браузері не повинні звертатися до цього сервера.
    if (![`localhost:${PORT}`, `127.0.0.1:${PORT}`].includes(req.headers.host)) return json(403, { error: "Заборонено" });
    const u = new URL(req.url, "http://localhost");
    const mp3 = u.pathname.match(/^\/audio\/([a-z]+-(?:[012]|ex)\.mp3)$/);
    if (mp3) { const f = path.join(PUB, "audio", mp3[1]); return fs.existsSync(f) ? send(200, "audio/mpeg", fs.readFileSync(f)) : send(404, "text/plain", ""); }
    if (u.pathname === "/hear" && req.method === "POST") {
      if (!/^application\/json/.test(req.headers["content-type"] || "")) return json(415, { error: "Потрібен JSON" });
      const q = JSON.parse(await body(req));
      if (!isWords(q.good) || !isWords(q.rivals) || typeof q.audio !== "string") return json(400, { error: "Хибний запит" });
      const r = await ask({ good: q.good, rivals: q.rivals, audio: q.audio });
      return json(r.error ? 500 : 200, r);
    }
    const x = FILES[u.pathname];
    x ? send(200, x[1] + "; charset=utf-8", fs.readFileSync(path.join(PUB, x[0]))) : send(404, "text/plain; charset=utf-8", "Не знайдено");
  } catch (e) { console.error(e); if (!res.headersSent) json(500, { error: "Помилка сервера" }); }
}).on("error", e => { console.error(e.code === "EADDRINUSE" ? `Порт ${PORT} уже зайнятий. Можливо, сайт уже запущено.` : e); process.exit(1); })
  .listen(PORT, "127.0.0.1", () => { console.log(`Сайт: http://localhost:${PORT}`); startWorker(); });
