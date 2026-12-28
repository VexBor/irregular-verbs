// Спільний прогрес: вхід через Google і один документ Firestore на людину.
const SDK = "https://www.gstatic.com/firebasejs/13.5.1/firebase-";
let cloud = null, user = null, syncText = "", timer = 0, busy = null, again = false;

const num = x => Number.isFinite(x) ? x : 0;
// Коли слово повторювали востаннє. У старих записах часу немає, тому виводимо його з дати наступного повторення.
const stamp = e => num(e.t) || Math.max(0, (e.due - DAYS[e.b]) * 864e5);
const entryOk = e => e && Number.isInteger(e.b) && e.b >= 1 && e.b < DAYS.length && Number.isFinite(e.due);
// Об'єднує дві історії: для кожного слова береться новіший запис, а стерте раніше не повертається.
function mergeProgress(a, b) {
  const reset = Math.max(num(a.reset), num(b.reset)), v = {};
  for (const src of [a.v || {}, b.v || {}]) for (const { id } of VERBS) {
    const e = src[id];
    if (!entryOk(e) || stamp(e) <= reset) continue;
    const old = v[id];
    if (!old || stamp(e) > stamp(old) || (stamp(e) === stamp(old) && e.due > old.due)) v[id] = { b: e.b, due: e.due, t: stamp(e) };
  }
  const newDay = Math.max(num(a.newDay), num(b.newDay));
  const newCount = Math.max(...[a, b].map(x => num(x.newDay) === newDay ? num(x.newCount) : 0));
  return { v, reset, newDay, newCount };
}
const portion = s => ({ v: s.v || {}, reset: num(s.reset), newDay: num(s.newDay), newCount: num(s.newCount) });
const same = (a, b) => { const f = s => JSON.stringify([Object.entries(s.v).map(([k, e]) => [k, e.b, e.due, num(e.t)]).sort(), s.reset, s.newDay, s.newCount]); return f(a) === f(b); };

function connect() {
  return cloud ||= (async () => {
    const [A, U, F] = await Promise.all(["app", "auth", "firestore-lite"].map(m => import(`${SDK}${m}.js`)));
    const fb = A.initializeApp(FIREBASE), auth = U.getAuth(fb), db = F.getFirestore(fb);
    auth.languageCode = "uk";
    return {
      watch: f => U.onAuthStateChanged(auth, f),
      login: () => U.signInWithPopup(auth, new U.GoogleAuthProvider()),
      logout: () => U.signOut(auth),
      // Атомарно: прочитати, об'єднати, записати.
      update: (uid, f) => F.runTransaction(db, async tx => {
        const ref = F.doc(db, "users", uid), snap = await tx.get(ref), old = portion(snap.exists() ? snap.data() : {}), next = f(old);
        if (!snap.exists() || !same(old, next)) tx.set(ref, next);
        return next;
      })
    };
  })().then(async c => { await new Promise(ok => c.watch(u => { onUser(u, c).finally(ok); })); return c; }).catch(e => { cloud = null; throw e; });
}
async function onUser(u, c) {
  if (u && S.owner && S.owner !== u.uid) {
    if (!confirm("На цьому пристрої збережено прогрес іншого акаунта. Замінити його прогресом цього акаунта?")) { await c.logout(); return; }
    Object.assign(S, { v: {}, reset: 0, newDay: 0, newCount: 0 });
  }
  user = u;
  if (u) { S.owner = u.uid; store(); status("Синхронізую…"); clearTimeout(timer); timer = setTimeout(sync, 0); } else status("");
}
async function sync() {
  if (!user) return;
  if (busy) { again = true; return busy; }
  const uid = user.uid;
  busy = (async () => {
    try {
      const c = await cloud, next = await c.update(uid, old => mergeProgress(old, portion(S)));
      if (user?.uid !== uid) return;
      const before = portion(S), after = mergeProgress(next, before); // поки чекали, могли додатися нові відповіді
      if (!same(before, after)) { Object.assign(S, after); store(); if (!Q && $("nav [data-tab=learn]").hasAttribute("aria-current")) home(); }
      status("Прогрес синхронізовано.");
    } catch (e) {
      console.warn("sync", e.code || e);
      status(e.code === "permission-denied" ? "Немає доступу до бази. Перевір правила Firestore." : "Поки не вдалося синхронізувати. Прогрес збережено на пристрої, спробую ще раз.");
    }
  })();
  await busy; busy = null;
  if (again) { again = false; return sync(); }
}
const later = () => { if (user) { clearTimeout(timer); timer = setTimeout(sync, 2000); } };
function status(t) { syncText = t; drawAccount(); }

const loginErrors = {
  "auth/popup-blocked": "Браузер заблокував вікно входу. Дозволь спливні вікна й спробуй ще раз.",
  "auth/popup-closed-by-user": "Вікно входу закрито.", "auth/cancelled-popup-request": "",
  "auth/network-request-failed": "Немає зв'язку з Google. Перевір інтернет.",
  "auth/unauthorized-domain": "Цю адресу не додано до Authorized domains у Firebase.",
  "auth/operation-not-allowed": "У Firebase не ввімкнено вхід через Google."
};
async function login() { try { await (await connect()).login(); } catch (e) { status(loginErrors[e.code] ?? "Не вдалося увійти. Спробуй ще раз."); } }
async function logout() { clearTimeout(timer); await sync(); await (await connect()).logout(); }
function drawAccount() {
  const box = $("#account"); if (!box) return;
  box.innerHTML = `<h2>Спільний прогрес</h2><p class="dim" id="who"></p><button class="wide" data-do="${user ? "logout" : "login"}">${user ? "Вийти" : "Увійти через Google"}</button><p class="dim" id="sync" role="status"></p>`;
  $("#who").textContent = user ? `Акаунт: ${user.email || user.displayName || "Google"}` : "Увійди на телефоні й на ПК одним акаунтом, і історія слів буде спільна.";
  $("#sync").textContent = syncText;
}
function accountOpened() { if (!FIREBASE) return; drawAccount(); connect().catch(() => status("Немає зв'язку з Google. Прогрес зберігається на пристрої.")); }
if (FIREBASE) {
  if (S.owner) connect().catch(() => {});
  const wake = () => { if (user) sync(); else if (S.owner) connect().catch(() => {}); };
  addEventListener("online", wake);
  document.addEventListener("visibilitychange", wake); // повернулися на вкладку або пішли з неї
}
