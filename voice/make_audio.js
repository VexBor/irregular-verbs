// Записує всі форми й приклади в docs/audio. Потрібні Piper, голос і ffmpeg. Запуск: node voice/make_audio.js
const fs = require("fs"), path = require("path"), os = require("os"), { spawn, spawnSync } = require("child_process");
const root = path.join(__dirname, ".."), out = path.join(root, "docs/audio"), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "verbs-"));
const { VERBS, BY_IPA } = new Function(fs.readFileSync(path.join(root, "docs/verbs.js"), "utf8") + ";return{VERBS,BY_IPA}")();
const jobs = VERBS.flatMap(v => {
  const say = i => BY_IPA.includes(v.id) ? `[[${v.ipa[i].split(",")[0]}]]` : v.forms[i].replace("/", ", ");
  return [...[0, 1, 2].map(i => [`${v.id}-${i}`, say(i) + "."]), [`${v.id}-ex`, BY_IPA.includes(v.id) ? v.ex.replace(v.forms[1], say(1)) : v.ex]];
});
fs.mkdirSync(out, { recursive: true });
const r = spawnSync(path.join(__dirname, "venv/bin/python"), ["-W", "ignore", path.join(__dirname, "synth.py"), tmp], { input: JSON.stringify(jobs), stdio: ["pipe", "inherit", "inherit"] });
if (r.status) process.exit(r.status);
let left = jobs.map(j => j[0]), bad = 0;
const one = () => { const n = left.pop(); if (!n) return Promise.resolve();
  return new Promise(ok => spawn("ffmpeg", ["-v", "error", "-y", "-i", path.join(tmp, n + ".wav"), "-ac", "1", "-b:a", "48k", "-map_metadata", "-1", path.join(out, n + ".mp3")], { stdio: "inherit" }).on("exit", c => { if (c) bad++; ok(); })).then(one); };
Promise.all(Array.from({ length: 8 }, one)).then(() => { fs.rmSync(tmp, { recursive: true }); console.log(`Готово: ${jobs.length}, помилок: ${bad}`); });
