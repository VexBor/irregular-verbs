const $ = s => document.querySelector(s), app = $("#app");
const DAYS = [0, 1, 3, 7, 16, 35]; // інтервали повторення в днях
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
let S = { v: {}, rate: 0.85, perDay: 6, newDay: 0, newCount: 0 };
try { Object.assign(S, JSON.parse(localStorage.getItem("verbs") || "{}")); } catch {}
const store = () => { try { localStorage.setItem("verbs", JSON.stringify(S)); } catch {} };
const save = () => { store(); later(); };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const byId = id => VERBS.find(v => v.id === id);
const shown = s => s.replace("/", " / ");
const words = s => s.toLowerCase().replace(/[^a-z0-9\s\/]/g, "").split(/[\s\/]+/).filter(Boolean);

/* ---------- Озвучення ---------- */
const player = new Audio(); let playing = 0;
function stopSound() { playing++; player.pause(); }
player.preservesPitch = true;
async function say(names) { // назви файлів у audio/
  stopMic(); stopSound(); const me = playing;
  for (const n of [].concat(names)) {
    if (me !== playing) return;
    try {
      player.src = `audio/${n}.mp3`; player.defaultPlaybackRate = player.playbackRate = S.rate / 0.85; // записано зі швидкістю 0.85
      const ended = new Promise((ok, no) => { player.onended = ok; player.onerror = no; });
      ended.catch(() => {}); await player.play(); await ended;
    } catch (e) {
      if (me !== playing || e.name === "AbortError") return;
      return note(e.name === "NotAllowedError" ? "Натисни «Слухати», щоб увімкнути звук." : "Не вдалося відтворити звук. Перевір з'єднання.", "bad");
    }
  }
}
const sayAll = v => say([0, 1, 2].map(i => `${v.id}-${i}`));

/* ---------- Мікрофон ---------- */
// На комп'ютері з server.js вимову перевіряє Whisper, на GitHub Pages: розпізнавання браузера.
const LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname), SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let mic = null;
function stopMic() { if (mic) { mic.cancelled = true; mic.finish(); mic = null; } document.querySelectorAll(".listening").forEach(b => { b.classList.remove("listening"); label(b, b.dataset.label); }); }
function note(t, cls = "") { const m = $("#msg"); if (m) { m.textContent = t; m.className = "msg " + cls; } }
const micErrors = { NotAllowedError: "Немає доступу до мікрофона. Дозволь його для цього сайту в браузері.", NotFoundError: "Мікрофон не знайдено.", NotReadableError: "Мікрофон зайнятий іншою програмою." };
// Записує, доки людина не замовкне (або 5 секунд), і повертає звук: 16 кГц, моно, 16 біт.
async function record(m) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), ctx = new AudioContext();
  try {
    if (m.cancelled) return null;
    await ctx.resume();
    const an = ctx.createAnalyser(), data = new Float32Array(an.fftSize = 2048), rec = new MediaRecorder(stream), chunks = [];
    ctx.createMediaStreamSource(stream).connect(an);
    rec.ondataavailable = e => chunks.push(e.data);
    const stopped = new Promise(ok => rec.onstop = ok);
    m.finish = () => { if (rec.state !== "inactive") rec.stop(); };
    rec.start(); m.started?.();
    const t0 = performance.now(); let floor = 1, last = 0;
    const timer = setInterval(() => {
      an.getFloatTimeDomainData(data);
      const level = Math.sqrt(data.reduce((s, x) => s + x * x, 0) / data.length), t = performance.now() - t0;
      floor = Math.min(floor, Math.max(level, 0.002));
      if (level > Math.max(floor * 4, 0.012)) last = t;
      if ((last && t - last > 800) || t > 5000) m.finish();
    }, 50);
    await stopped; clearInterval(timer);
    if (m.cancelled) return null;
    const audio = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(await new Blob(chunks).arrayBuffer());
    const pcm = new Int16Array(audio.length), ch = audio.getChannelData(0);
    for (let i = 0; i < ch.length; i++) pcm[i] = Math.max(-1, Math.min(1, ch[i])) * 32767;
    return pcm;
  } finally { stream.getTracks().forEach(t => t.stop()); ctx.close(); }
}
const srErrors = {
  "not-allowed": micErrors.NotAllowedError, "audio-capture": micErrors.NotFoundError,
  "service-not-allowed": "Браузер не дозволив розпізнавання. На iPhone перевір, чи ввімкнено Диктування.",
  "no-speech": "Нічого не чути. Спробуй ще раз, ближче до мікрофона.",
  "network": "Немає зв'язку зі службою розпізнавання. Перевір інтернет або відкрий сайт у Chrome.",
  "language-not-supported": "Розпізнавання англійської в цьому браузері недоступне."
};
function browserListen(m, v, i) {
  if (!SR) { note("Цей браузер не розпізнає мовлення. Відкрий сайт у Chrome.", "bad"); return Promise.resolve(); }
  return new Promise(done => {
    const r = new SR(); let answered = false;
    const tell = (t, c) => { answered = true; if (mic === m) note(t, c); };
    r.lang = "en-GB"; r.maxAlternatives = 5;
    m.finish = () => m.cancelled ? r.abort() : r.stop();
    r.onstart = () => m.started();
    r.onresult = e => {
      const heard = [...e.results[0]].map(a => a.transcript.trim()), good = v.forms[i].split("/").flatMap(w => [w, ...(SOUNDS_LIKE[w] || [])]);
      const ok = heard.some(t => { const w = words(t); return w.some(x => good.includes(x)) || good.includes(w.join("")); });
      if (ok && /read$/.test(v.id)) tell("Слово розпізнано. Але /riːd/ і /red/ пишуться однаково, тож різницю перевір на слух.", "ok");
      else if (ok) tell(`Добре! Почуто «${shown(v.forms[i])}».`, "ok");
      else tell(`Почуто «${heard[0]}». Послухай і повтори.`, "bad");
      if (ok && mic === m) passed(i);
    };
    r.onerror = e => tell(srErrors[e.error] || "Помилка розпізнавання: " + e.error, "bad");
    r.onend = () => { if (!answered) tell("Не вдалося розібрати. Спробуй ще раз."); done(); };
    r.start();
  });
}
function base64(pcm) { const b = new Uint8Array(pcm.buffer); let s = ""; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }
async function listen(btn, v, i) {
  if (mic) { const own = btn.classList.contains("listening"); if (own) return mic.finish(); stopMic(); }
  stopSound();
  if (LOCAL && !navigator.mediaDevices) return note("Відкрий сайт за адресою http://localhost:8000, інакше мікрофон не працює.", "bad");
  const m = mic = { finish() {} };
  label(btn, "Слухаю…"); btn.classList.add("listening"); note("Вмикаю мікрофон…");
  m.started = () => { if (mic === m) note("Говори: " + shown(v.forms[i])); };
  try {
    if (!LOCAL) return await browserListen(m, v, i);
    const pcm = await record(m); if (!pcm || mic !== m) return;
    label(btn, "Перевіряю…"); note("Перевіряю…");
    const res = await fetch("/hear", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...soundCheck(v, i), audio: base64(pcm) }) });
    const r = await res.json(); if (mic !== m) return;
    if (!res.ok) note("Не вдалося перевірити: " + r.error, "bad");
    else if (r.silent) note("Нічого не чути. Спробуй ще раз, ближче до мікрофона.");
    else if (r.ok) { note(`Добре! Це звучить як «${shown(v.forms[i])}».`, "ok"); passed(i); }
    else note(r.other ? "Це не схоже на потрібне слово. Послухай і повтори." : `Більше схоже на «${r.best}». Послухай і повтори.`, "bad");
  } catch (e) { if (mic === m) note(micErrors[e.name] || "Не вдалося перевірити. Чи працює сервер?", "bad"); }
  finally { if (mic === m) { mic = null; stopMic(); } }
}

/* ---------- Картка з трьома формами ---------- */
const NAMES = ["Інфінітив", "Past Simple", "Past Participle"];
const ICON = {
  sound: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
  mic: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>'
};
// Ділить слово на [початок, те, що змінилося, кінець] відносно іншої форми.
function change(word, other) {
  if (word === other) return [word, "", ""];
  const max = Math.min(word.length, other.length); let p = 0, q = 0;
  while (p < max && word[p] === other[p]) p++;
  while (q < max - p && word[word.length - 1 - q] === other[other.length - 1 - q]) q++;
  if (p > 0 && p + q === word.length && other.length > word.length) p--; // meet → met: літера зникла, виділяємо сусідню
  if (!p) q = 0; // інше слово цілком: go → went
  return [word.slice(0, p), word.slice(p, word.length - q), word.slice(word.length - q)];
}
// Форма з виділеною зміною. Однакові форми мають однаковий колір.
function form(v, i) {
  const base = v.forms[0], next = v.forms[1].split("/")[0], color = v.forms.indexOf(v.forms[i]);
  return v.forms[i].split("/").map(w => {
    let [a, b, c] = change(w, i ? base : next);
    if (!i && next.startsWith(base)) [a, b, c] = [base, "", ""]; // learn → learnt: інфінітив не змінився
    else if (!i && a.length > 1 && b && next === a + c) [a, b] = [a.slice(0, -1), a.slice(-1) + b]; // meet → met
    return a + (b ? `<em class="c${color}">${b}</em>` : "") + c;
  }).join(" / ");
}
const card = (v, micFirst) => `<div class="forms" style="--n:${Math.max(...v.forms.map(f => shown(f).length))}">${v.forms.map((f, i) => `<button class="row" data-pick="${i}" data-id="${v.id}" aria-pressed="${i === 0}"><span><span class="word" lang="en">${form(v, i)}</span><span class="dim">${NAMES[i]} /${v.ipa[i]}/</span></span>${ICON.sound}</button>`).join("")}</div>
<div id="msg" class="msg" role="status"></div>
<button id="mic" class="${micFirst ? "main" : "wide"}" data-mic="${v.id}" data-i="0">${ICON.mic}<span class="lbl">Сказати «${shown(v.forms[0])}»</span></button>
<button class="line" data-say="${v.id}" data-i="all"><span>Послухати всі три</span>${ICON.sound}</button>
<button class="line" data-say="${v.id}" data-i="ex"><span lang="en">${v.ex}</span>${ICON.sound}</button>`;
const label = (b, t) => { (b.querySelector(".lbl") || b).textContent = t; };
function pick(i) { // яку форму вимовляти
  document.querySelectorAll(".row").forEach((r, k) => r.setAttribute("aria-pressed", k === i));
  const b = $("#mic"), t = `Сказати «${shown(byId(b.dataset.mic).forms[i])}»`;
  b.dataset.i = i; b.dataset.label = t; if (!b.classList.contains("listening")) label(b, t);
}
function passed(i) { document.querySelectorAll(".row")[i]?.classList.add("passed"); if (i < 2) pick(i + 1); }

/* ---------- Навчання ---------- */
let Q = null, total = 0, finished = 0, cur = null;
const due = () => VERBS.filter(v => S.v[v.id] && S.v[v.id].due <= today());
function fresh(n) { // нові беремо групами, щоб було видно закономірність
  return VERBS.filter(v => !S.v[v.id]).slice(0, Math.max(0, n));
}
const newLeft = () => S.newDay === today() ? S.perDay - S.newCount : S.perDay;
function home() {
  Q = null;
  const d = due().length, n = fresh(newLeft()).length, known = VERBS.filter(v => (S.v[v.id]?.b || 0) >= 4).length, started = Object.keys(S.v).length;
  const first = d + n && (fresh(newLeft()).find(v => v.forms[0] !== v.forms[1]) || byId("sing"));
  app.innerHTML = `<h1>${d + n ? "Заняття на сьогодні" : "На сьогодні все"}</h1>
${first ? `<p class="hero" lang="en" aria-hidden="true">${[0, 1, 2].map(i => `<span>${form(first, i)}</span>`).join("")}</p>` : ""}<p>${d + n ? `Повторити: ${d}. Нових: ${n}.` : "Наступні повторення будуть, коли слова почнуть забуватися: саме тоді вони найкорисніші."}</p>
<div class="stack">${d + n ? `<button class="main" data-do="start">Почати</button>` : fresh(1).length ? `<button data-do="extra">Вивчити ще ${Math.min(S.perDay, fresh(99).length)}</button>` : ""}</div>
<p class="dim">Розпочато ${started} з ${VERBS.length}. Добре засвоєно: ${known}.</p>
<h2>Як це працює</h2>
<p>Нові дієслова йдуть групами за схожим звучанням. Далі ти згадуєш форми з пам'яті, а не перечитуєш їх. Правильні відповіді повторюються через 1, 3, 7, 16 і 35 днів, а помилки повертаються одразу й завтра.</p>`;
}
function start(extra) {
  const news = fresh(extra ? S.perDay : newLeft());
  Q = [...news.map(v => ({ v, intro: true })), ...shuffle([...due(), ...news].map(v => ({ v })))];
  total = Q.length; finished = 0; step();
}
const bar = () => `<div class="bar" role="progressbar" aria-label="Прогрес заняття" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${finished}"><i style="width:${finished / total * 100}%"></i></div>`;
function step() {
  stopMic(); stopSound();
  cur = Q.shift(); scrollTo(0, 0);
  if (!cur) { home(); app.insertAdjacentHTML("afterbegin", `<p class="msg ok" role="status">Заняття завершено.</p>`); return; }
  const { v } = cur;
  if (cur.intro) {
    const g = GROUPS[v.g];
    app.innerHTML = `${bar()}<p class="dim">Нове. ${g.name}. ${g.hint}</p><h1>${v.uk}</h1>${card(v)}<button class="main" data-do="next">Далі</button>`;
    sayAll(v);
  } else {
    const inp = 'autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" lang="en"';
    app.innerHTML = `${bar()}<p class="dim">Згадай дві форми</p><h1>${v.uk}</h1><p class="ask" lang="en">${v.id}</p>
<form id="quiz"><label class="q1">Past Simple<input id="a1" ${inp} enterkeyhint="next"></label><label class="q2">Past Participle<input id="a2" ${inp} enterkeyhint="done"></label>
<button class="main">Перевірити</button></form>`;
    $("#a1").focus();
  }
}
const right = (input, form) => { const w = words(input), ok = form.split("/"); return w.length > 0 && w.every(x => ok.includes(x)); };
function check() {
  const { v } = cur, a = [$("#a1").value, $("#a2").value], ok = a.map((x, i) => right(x, v.forms[i + 1])), good = ok[0] && ok[1];
  const st = S.v[v.id];
  if (!cur.again) {
    if (!st) { if (S.newDay !== today()) { S.newDay = today(); S.newCount = 0; } S.newCount++; }
    const b = good ? Math.min((st?.b || 0) + 1, DAYS.length - 1) : 1;
    S.v[v.id] = { b, due: today() + DAYS[b], t: Date.now() }; save();
  }
  if (good) finished++;
  else Q.splice(Math.min(3, Q.length), 0, { v, again: true });
  app.innerHTML = `${bar()}<h1 role="status"><span class="${good ? "ok" : "bad"}">${good ? "Правильно" : "Ще ні"}</span>: ${v.uk}</h1><p id="yours"></p>${card(v)}<button class="main" data-do="next">Далі</button>`;
  if (!good) $("#yours").textContent = "Твоя відповідь: " + a.map(x => x.trim() || "порожньо").join(", ") + ". Це слово скоро повернеться.";
  scrollTo(0, 0); $("[data-do=next]").focus({ preventScroll: true }); sayAll(v);
}

/* ---------- Інші розділи ---------- */
let sp = null;
function speak(v) {
  const known = VERBS.filter(x => S.v[x.id]), pool = (known.length > 2 ? known : VERBS).filter(x => x !== sp);
  sp = v || pool[Math.floor(Math.random() * pool.length)];
  app.innerHTML = `<h1>${sp.uk}</h1><p class="dim">Натисни на форму, щоб почути її, а потім скажи сам.</p>${card(sp, true)}<button class="wide" data-do="other">Інше дієслово</button>
<p class="dim" style="margin-top:18px">${LOCAL ? "Сайт порівнює твою вимову з потрібним словом і схожими на нього. Записи не залишають цей комп'ютер і не зберігаються." : "Вимову перевіряє розпізнавання, вбудоване в браузер. Chrome зазвичай надсилає запис на сервери Google."} Перевірка може помилятися, тож звіряйся і на слух.</p>`;
  scrollTo(0, 0);
}
function list() {
  app.innerHTML = `<h1>Усі дієслова</h1><label>Пошук<input id="find" type="search" autocapitalize="none" autocomplete="off"></label><div id="items"></div>`;
  const draw = () => {
    const q = $("#find").value.trim().toLowerCase();
    $("#items").innerHTML = GROUPS.map((g, i) => {
      const vs = VERBS.filter(v => v.g === i && (v.forms.join(" ") + " " + v.uk).toLowerCase().includes(q));
      return vs.length ? `<h2>${g.name}</h2><p class="dim">${g.hint}</p>` + vs.map(v => `<button class="item" data-open="${v.id}"><span lang="en">${[0, 1, 2].map(i => `<b>${form(v, i)}</b>`).join(" ")}</span><span>${v.uk}</span></button>`).join("") : "";
    }).join("") || "<p>Нічого не знайдено.</p>";
  };
  $("#find").oninput = draw; draw();
}
function settings() {
  const opt = (o, val) => o.map(([k, t]) => `<option value="${k}"${k == val ? " selected" : ""}>${t}</option>`).join("");
  app.innerHTML = `<h1>Налаштування</h1>
<label>Швидкість озвучення<select data-set="rate">${opt([[0.6, "Повільно"], [0.85, "Спокійно"], [1, "Звичайно"]], S.rate)}</select></label>
<label>Нових дієслів на день<select data-set="perDay">${opt([3, 6, 10, 15].map(n => [n, n]), S.perDay)}</select></label>
<button data-do="test">Перевірити голос</button><div id="msg" class="msg" role="status"></div><section id="account"></section>
<p class="dim">Озвучення і транскрипція британські. ${FIREBASE ? "Без входу прогрес зберігається лише в цьому браузері." : "Прогрес зберігається лише в цьому браузері."} Голос: <a href="https://huggingface.co/rhasspy/piper-voices" style="color:inherit">Piper, cori</a>, на основі Hi-Fi TTS (NVIDIA) і записів Cori Samuel для LibriVox, CC BY 4.0.</p><button data-do="reset">Стерти прогрес</button>`;
  accountOpened();
}
function tab(t, v) {
  stopMic(); stopSound();
  document.querySelectorAll("nav button").forEach(b => b.dataset.tab === t ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  ({ learn: home, speak: () => speak(v), list, settings })[t](); scrollTo(0, 0);
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.tab) tab(d.tab);
  else if (d.pick) { say(`${d.id}-${d.pick}`); pick(+d.pick); }
  else if (d.open) tab("speak", byId(d.open));
  else if (d.say) { const v = byId(d.say); d.i === "all" ? sayAll(v) : say(`${v.id}-${d.i}`); }
  else if (d.mic) listen(b, byId(d.mic), +d.i);
  else if (d.do === "start") start(); else if (d.do === "extra") start(true);
  else if (d.do === "next") { if (cur.intro) finished++; step(); }
  else if (d.do === "login") login(); else if (d.do === "logout") logout();
  else if (d.do === "other") speak(); else if (d.do === "test") sayAll(byId("write"));
  else if (d.do === "reset" && confirm(user ? "Стерти весь прогрес на всіх пристроях? Повернути його не можна." : "Стерти весь прогрес? Повернути його не можна.")) { S.v = {}; S.newCount = 0; S.reset = Date.now(); save(); note("Прогрес стерто."); }
});
document.addEventListener("change", e => { const k = e.target.dataset.set; if (k) { S[k] = +e.target.value; save(); } });
document.addEventListener("submit", e => { e.preventDefault(); if (document.activeElement === $("#a1") && !$("#a2").value) return $("#a2").focus(); check(); });
tab("learn");
