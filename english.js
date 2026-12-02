// Практика английского: план, карточки с интервальным повторением, тест, на слух, собери фразу, диалоги.
// Фразы — P из english.html. Прогресс хранится в этом браузере (localStorage "en").
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const todayS = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const M = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
const fmt = s => { const d = new Date(s + "T12:00:00"); return `${d.getDate()} ${M[d.getMonth()]}`; };

// когда тема понадобится в поездке — к этой дате её выучить
const WHEN = {
  "Граница и аэропорт": ["2026-12-10", "прилёт в Манилу 11 дек"],
  "Grab, такси, трицикл": ["2026-12-10", "первая же поездка из аэропорта"],
  "Жильё": ["2026-12-10", "заселение 11 дек"],
  "Еда и кафе": ["2026-12-12", "первые дни в Маниле"],
  "Деньги и покупки": ["2026-12-12", "обмен и рынки"],
  "Туры и лодки": ["2026-12-14", "Эль-Нидо с 14 дек"],
  "Если что-то случилось": ["2026-12-14", "до Палавана, где мало больниц"],
  "Пара слов на тагальском": ["2026-12-27", "Порт-Бартон, деревня"]
};
const GOAL = 20; // ответов в день: ~10 минут

// все фразы с ключами
const ALL = P.flatMap(([g, items], gi) => items.map(([en, ru]) => ({ en, ru, g, gi, k: en, tl: gi === P.length - 1 })));
const KEY = "en";
let S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
S.c = S.c || {}; S.days = S.days || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const box = it => S.c[it.k]?.b || 0;
const learned = it => box(it) >= 3;
// отметить ответ: интервалы 0, 1, 2, 4, 8, 16 дней
const IV = [0, 1, 2, 4, 8, 16];
function mark(it, ok) {
  const c = S.c[it.k] || { b: 0 };
  c.b = ok ? Math.min(5, c.b + 1) : 0;
  c.d = addDays(todayS(), ok ? IV[c.b] : 0);
  S.c[it.k] = c; S.days[todayS()] = (S.days[todayS()] || 0) + 1; save(); renderHead();
}
const streak = () => { let n = 0, d = todayS(); if (!S.days[d]) d = addDays(d, -1); while (S.days[d]) { n++; d = addDays(d, -1); } return n; };

// ---- озвучка ----
const tts = "speechSynthesis" in window;
function say(text, btn, lang = "en-US") {
  if (!tts) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/…/g, "")); u.lang = lang; u.rate = .9;
  const v = speechSynthesis.getVoices().find(v => /^en[-_](US|GB|PH)/i.test(v.lang)); if (v && lang.startsWith("en")) u.voice = v;
  if (btn) { btn.classList.add("on"); u.onend = u.onerror = () => btn.classList.remove("on"); }
  speechSynthesis.speak(u);
}
document.querySelectorAll("[data-i]").forEach(s => s.outerHTML = ICON(s.dataset.i, 16));
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) say(b.dataset.say, b); });
const sayBtn = en => tts ? `<button class="say" aria-label="Послушать" data-say="${esc(en)}">${ICON("sound", 16)}</button>` : "";

// ---- шапка: сегодня, серия, выучено ----
function renderHead() {
  const n = S.days[todayS()] || 0, L = ALL.filter(learned).length;
  $("#today").innerHTML = `<div><b>${Math.min(n, GOAL)}/${GOAL}</b><span>${n >= GOAL ? "сегодня, цель есть" : "сегодня"}</span></div>
    <div><b>${streak()}</b><span>дней подряд</span></div><div><b>${L}/${ALL.length}</b><span>выучено</span></div>`;
}

// ---- вкладки ----
let booted = false;
const TABS = { plan: ["План", "cal", "что выучить к какой дате"], cards: ["Карточки", "layers", "вспомнить фразу"], quiz: ["Тест", "help", "выбрать перевод"],
  listen: ["На слух", "sound", "понять по звуку"], build: ["Собери", "puzzle", "фраза из слов"], gram: ["Грамматика", "book", "правило и задания"],
  talk: ["Диалоги", "chat", "граница, Grab, кафе"], list: ["Все фразы", "list", "поиск и озвучка"] };
let topic = "due"; // due — что пора повторить, all — всё, или индекс темы
$("#tabs").innerHTML = Object.entries(TABS).map(([k, [n, ic, d]]) => `<button data-tab="${k}">${ICON(ic, 18)}<span>${n}<small>${d}</small></span></button>`).join("");
$("#tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) open(b.dataset.tab); });
function open(tab) {
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
  document.querySelectorAll(".pane").forEach(p => p.hidden = p.id !== "p-" + tab);
  $("#topicRow").hidden = !["cards", "quiz", "listen", "build"].includes(tab);
  try { localStorage.setItem("en-tab", tab); } catch (e) {}
  ({ plan: renderPlan, cards: nextCard, quiz: nextQuiz, listen: nextListen, build: nextBuild, gram: renderGram, talk: renderTalks, list: () => {} })[tab]();
  if (booted && innerWidth < 960) $("#tabs").scrollIntoView({ block: "start", behavior: "smooth" });
}
// выбор темы для упражнений
const topicSel = $("#topic");
topicSel.innerHTML = `<option value="due">Что пора повторить + новое</option><option value="all">Все темы вперемешку</option>` +
  P.map((g, i) => `<option value="${i}">${esc(g[0])}</option>`).join("");
topicSel.onchange = () => { topic = topicSel.value; open(localStorage.getItem("en-tab") || "cards"); };
function pool(forEn = false) {
  let a = ALL.filter(it => !(forEn && it.tl));
  if (topic === "all") return a;
  if (topic !== "due") return a.filter(it => it.gi === +topic);
  // пора повторить: срок подошёл; плюс до 8 новых — сначала из тем, которые нужны раньше
  const t = todayS(), due = a.filter(it => S.c[it.k] && S.c[it.k].d <= t && box(it) < 5);
  const fresh = a.filter(it => !S.c[it.k]).sort((x, y) => (WHEN[x.g]?.[0] || "9").localeCompare(WHEN[y.g]?.[0] || "9") || x.gi - y.gi);
  const r = [...due, ...fresh.slice(0, Math.max(3, 8 - due.length))];
  return r.length >= 4 ? r : a;
}
const pick = (forEn) => { const p = pool(forEn); return p[Math.random() * p.length | 0]; };
const wrong = (it, field, n = 3) => shuffle(ALL.filter(x => x !== it && x[field] !== it[field] && x.tl === it.tl && (x.gi === it.gi || Math.random() < .3))).slice(0, n);

// ---- план ----
function renderPlan() {
  const t = todayS();
  $("#p-plan").innerHTML = `<p class="tip">Хватит <b>10 минут в день</b>: открой «Карточки» с темой «что пора повторить» — сначала идут фразы, которые понадобятся раньше всех. Забытое вернётся завтра, выученное — через 2, 4, 8 дней.</p>
  <ul class="plan">${P.map(([g, items], i) => {
    const its = ALL.filter(x => x.gi === i), L = its.filter(learned).length, [by, why] = WHEN[g] || [];
    const late = by && by < t && L < its.length, soon = by && !late && addDays(t, 3) >= by && L < its.length;
    return `<li><button data-topic="${i}"><span class="t"><b>${esc(g)}</b><small>${why ? esc(why) : ""}</small>
      <span class="bar"><i style="width:${L / its.length * 100}%"></i></span></span>
      <span class="r"><span class="due ${late ? "late" : soon ? "soon" : ""}">${L === its.length ? "выучено" : by ? "до " + fmt(by) : ""}</span><small>${L} из ${its.length}</small></span></button></li>`;
  }).join("")}</ul>
  <p class="muted" style="font-size:13px">«Выучено» — фраза верно вспомнена 3 раза подряд в разные дни. Нажми на тему, чтобы позаниматься только ей.</p>`;
  $("#p-plan").querySelectorAll("[data-topic]").forEach(b => b.onclick = () => { topic = topicSel.value = b.dataset.topic; open("cards"); });
}

// ---- карточки ----
let cardDir = "ru"; // ru → вспомнить английский, en → понять
function nextCard() {
  const it = pick(), front = cardDir === "ru" ? it.ru : it.en, back = cardDir === "ru" ? it.en : it.ru;
  $("#p-cards").innerHTML = `<div class="seg"><button data-dir="ru" class="${cardDir === "ru" ? "on" : ""}">Русский → English</button><button data-dir="en" class="${cardDir === "en" ? "on" : ""}">English → русский</button></div>
  <div class="card flash" id="flash"><small>${esc(it.g)}</small><div class="front">${esc(front)}</div>
    <div class="back" hidden><div>${esc(back)}</div>${it.tl ? "" : sayBtn(it.en)}</div>
    <p class="hint">${cardDir === "ru" ? "Скажи вслух по-английски, потом открой" : "Вспомни, что это значит"}</p></div>
  <div class="acts" id="acts"><button class="btn main" id="show">Показать ответ</button></div>`;
  $("#p-cards").querySelectorAll("[data-dir]").forEach(b => b.onclick = () => { cardDir = b.dataset.dir; nextCard(); });
  if (cardDir === "en" && !it.tl) say(it.en);
  $("#show").onclick = () => {
    $("#flash .back").hidden = false; $("#flash .hint").hidden = true;
    if (cardDir === "ru" && !it.tl) say(it.en);
    $("#acts").innerHTML = `<button class="btn no" id="no">Не вспомнил</button><button class="btn yes" id="yes">Помню</button>`;
    $("#no").onclick = () => { mark(it, false); nextCard(); };
    $("#yes").onclick = () => { mark(it, true); nextCard(); };
  };
}

// ---- выбор из вариантов (тест и на слух) ----
function choice(el, it, q, field, extra = "") {
  const opts = shuffle([it, ...wrong(it, field)]);
  el.innerHTML = `${q}<div class="opts">${opts.map((o, i) => `<button data-i="${i}">${esc(o[field])}</button>`).join("")}</div>${extra}<div class="acts" id="${el.id}-n"></div>`;
  el.querySelectorAll(".opts button").forEach(b => b.onclick = () => {
    const ok = opts[+b.dataset.i] === it;
    el.querySelectorAll(".opts button").forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === it) x.classList.add("ok"); });
    if (!ok) b.classList.add("bad");
    mark(it, ok); if (!it.tl) say(it.en);
    const n = el.querySelector(".acts"); n.innerHTML = `<p class="res ${ok ? "ok" : "bad"}">${ok ? "Верно" : "Правильно: " + esc(it[field])}</p><button class="btn main">Дальше</button>`;
    n.querySelector("button").onclick = () => el.id === "p-quiz" ? nextQuiz() : nextListen();
  });
}
let quizDir = "ru";
function nextQuiz() {
  const it = pick(), el = $("#p-quiz");
  const seg = `<div class="seg"><button data-q="ru" class="${quizDir === "ru" ? "on" : ""}">Как сказать по-английски?</button><button data-q="en" class="${quizDir === "en" ? "on" : ""}">Что это значит?</button></div>`;
  if (quizDir === "ru") choice(el, it, seg + `<div class="card flash"><small>${esc(it.g)}</small><div class="front">${esc(it.ru)}</div></div>`, "en");
  else choice(el, it, seg + `<div class="card flash"><small>${esc(it.g)}</small><div class="front">${esc(it.en)}</div></div>`, "ru");
  el.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { quizDir = b.dataset.q; nextQuiz(); });
}
function nextListen() {
  const el = $("#p-listen");
  if (!tts) { el.innerHTML = `<p class="tip">Этот браузер не умеет озвучивать текст. Открой страницу в Chrome или Safari.</p>`; return; }
  const it = pick(true);
  choice(el, it, `<div class="card flash"><small>Послушай и выбери, что сказали</small>
    <button class="big-say" data-say="${esc(it.en)}" aria-label="Послушать ещё раз">${ICON("sound", 28)}</button>
    <button class="slow" id="slow">помедленнее</button></div>`, "ru");
  $("#slow").onclick = () => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(it.en.replace(/…/g, "")); u.lang = "en-US"; u.rate = .6; speechSynthesis.speak(u); };
  setTimeout(() => say(it.en), 250);
}

// ---- собери фразу ----
function nextBuild() {
  let it; for (let i = 0; i < 30; i++) { it = pick(true); const w = it.en.split(/\s+/); if (w.length >= 3 && w.length <= 11) break; }
  const words = it.en.replace(/…/g, "").trim().split(/\s+/).filter(Boolean), el = $("#p-build"), got = [];
  let tiles = shuffle(words.map((w, i) => ({ w, i })));
  if (tiles.every((t, i) => t.i === i)) tiles.reverse();
  const draw = () => {
    el.innerHTML = `<div class="card flash"><small>${esc(it.g)}</small><div class="front">${esc(it.ru)}</div></div>
    <div class="answer">${got.map((t, i) => `<button data-back="${i}">${esc(t.w)}</button>`).join("") || `<span class="muted">Нажимай слова по порядку</span>`}</div>
    <div class="tiles-w">${tiles.map((t, i) => `<button data-take="${i}">${esc(t.w)}</button>`).join("")}</div><div class="acts"></div>`;
    el.querySelectorAll("[data-take]").forEach(b => b.onclick = () => { got.push(tiles.splice(+b.dataset.take, 1)[0]); tiles.length ? draw() : check(); });
    el.querySelectorAll("[data-back]").forEach(b => b.onclick = () => { tiles.push(got.splice(+b.dataset.back, 1)[0]); draw(); });
  };
  const check = () => {
    draw();
    const ok = got.map(t => t.w).join(" ") === words.join(" ");
    mark(it, ok); say(it.en);
    el.querySelector(".answer").classList.add(ok ? "ok" : "bad");
    el.querySelector(".acts").innerHTML = `<p class="res ${ok ? "ok" : "bad"}">${ok ? "Верно" : "Правильно: " + esc(it.en)}</p><button class="btn main">Дальше</button>`;
    el.querySelector(".acts button").onclick = nextBuild;
    el.querySelectorAll(".answer button").forEach(b => b.disabled = true);
  };
  draw();
}

// ---- диалоги: тебе говорят — выбираешь ответ ----
const D = [
  { t: "Паспортный контроль в Маниле", lines: [
    ["Good evening. What's the purpose of your visit?", ["Tourism. I'm here on vacation.", "I'd like a table for two.", "Can you make it cheaper?"]],
    ["How long will you stay in the Philippines?", ["29 days, until January 9th.", "It's too spicy.", "Two kilometers."]],
    ["Where are you staying?", ["At an apartment in Manila. Here is the address.", "At the van terminal.", "I don't eat meat."]],
    ["Do you have a return ticket?", ["Yes, here it is. I fly to Ho Chi Minh on January 9th.", "No, I'm just looking.", "Yes, with ice, please."]],
    ["Okay. Can I see your eTravel QR code?", ["Sure, here it is.", "The bill, please.", "Please stop here."]],
    ["Enjoy your stay.", ["Thank you, sir!", "Keep the change.", "I'm lost."]]]},
  { t: "Grab из аэропорта", lines: [
    ["Hi sir, are you going to Mandaluyong?", ["Yes, that's me. Green Residences, please.", "No, I'm allergic to nuts.", "Two coconuts, please."]],
    ["Do you have any bags?", ["Yes, one big bag. Can you open the trunk?", "Yes, I'm a tourist.", "It's my first time diving."]],
    ["The traffic is heavy now. It will take about one hour.", ["No problem. Is there a toll?", "Please use the meter on the boat.", "One more, please."]],
    ["We're here, sir. This is the entrance.", ["Thank you! Can you stop here at the gate?", "Where is the toilet?", "I'll take it."]]]},
  { t: "Заселение", lines: [
    ["Hello! Welcome. Do you have a booking?", ["Yes, under the name Ivan, for two weeks.", "How much is the tour?", "No sugar, please."]],
    ["Can I see your passport, please?", ["Sure, here you go.", "Can you wait for me?", "I need a pharmacy."]],
    ["Your room is on the second floor. Breakfast is from 7 to 10.", ["Great. What's the Wi-Fi password?", "Is this the van to El Nido?", "It's too expensive."]],
    ["Do you need anything else?", ["Can I rent a scooter here?", "Where is the baggage claim?", "My bag didn't arrive."]],
    ["Yes, 600 pesos per day. Helmet included.", ["Perfect, I'll take it for tomorrow.", "Please use the meter.", "Medium rare, please."]]]},
  { t: "Тур в Эль-Нидо", lines: [
    ["Hi! Island hopping tomorrow? Tour A or tour C?", ["Tour A, please. Does it include the Big Lagoon?", "A table for one, please.", "Where can I exchange money?"]],
    ["Yes, Big Lagoon, Small Lagoon, Secret Lagoon, and lunch.", ["How much is it, including fees?", "I have a booking.", "Is this the line for check-in?"]],
    ["1,400 pesos, plus 400 environmental fee.", ["Okay. What time is the pick-up?", "That's my seat.", "I feel sick."]],
    ["We pick you up at 8:30 at your hotel.", ["Great. Do I need to bring anything?", "Please stop here.", "Can I pay by card?"]],
    ["Bring water shoes, sunscreen, and cash for kayak rental.", ["Got it, thank you! See you tomorrow.", "Not spicy, please.", "Where is the van terminal?"]]]},
  { t: "Кафе", lines: [
    ["Hi! Table for how many?", ["Just one, please.", "29 days.", "Tour A, please."]],
    ["Here's the menu. Anything to drink?", ["A mango shake, please. No sugar.", "My bag didn't arrive.", "Which terminal?"]],
    ["Are you ready to order?", ["What do you recommend?", "I have a booking under the name Ivan.", "Please use the meter."]],
    ["Chicken adobo is our best. It's not spicy.", ["Okay, one adobo with rice, please.", "How long does it take to the airport?", "Can I see the room?"]],
    ["Anything else?", ["No, that's all. Can I have the bill, please?", "Yes, my passport.", "Is it safe to swim here?"]]]},
  { t: "Аптека", lines: [
    ["Hi, how can I help you?", ["I have a stomach ache. Do you have something for it?", "Two tickets to Manila.", "I'd like to check in."]],
    ["Since when? Do you have a fever?", ["Since last night. No fever.", "Since the van terminal.", "Yes, with ice."]],
    ["Take this twice a day after meals. Drink a lot of water.", ["How much is it?", "Can I rent a scooter?", "Is the river tour open?"]],
    ["120 pesos.", ["Here you go. Thank you!", "Can you make it 600?", "Where is the Big Lagoon?"]]]}
];
function renderTalks() {
  $("#p-talk").innerHTML = `<p class="tip">Тебе говорят реплику — выбери, что ответить. Потом скажи ответ вслух сам.</p>
    <div class="talks">${D.map((d, i) => `<button data-d="${i}"><b>${esc(d.t)}</b><small>${d.lines.length} реплик</small></button>`).join("")}</div>`;
  $("#p-talk").querySelectorAll("[data-d]").forEach(b => b.onclick = () => talk(+b.dataset.d));
}
function talk(di) {
  const d = D[di], el = $("#p-talk"), log = []; let step = 0, score = 0;
  const draw = () => {
    const done = step >= d.lines.length;
    const line = d.lines[step];
    el.innerHTML = `<button class="back-l" id="tb">Все диалоги</button><h3>${esc(d.t)}</h3>
    <div class="chat">${log.join("")}${done ? "" : `<div class="m them"><span>${esc(line[0])}</span>${sayBtn(line[0])}</div>`}</div>
    ${done ? `<p class="res ok">Готово: ${score} из ${d.lines.length} с первого раза.</p><div class="acts"><button class="btn main" id="again">Ещё раз</button></div>`
      : `<div class="opts">${shuffle(line[1].map((a, i) => ({ a, i }))).map(o => `<button data-ok="${o.i === 0 ? 1 : 0}">${esc(o.a)}</button>`).join("")}</div>`}`;
    $("#tb").onclick = renderTalks;
    if (done) { $("#again").onclick = () => talk(di); return; }
    say(line[0]);
    let first = true;
    el.querySelectorAll(".opts button").forEach(b => b.onclick = () => {
      if (b.dataset.ok !== "1") { b.classList.add("bad"); b.disabled = true; first = false; return; }
      if (first) score++;
      S.days[todayS()] = (S.days[todayS()] || 0) + 1; save(); renderHead();
      log.push(`<div class="m them"><span>${esc(line[0])}</span></div><div class="m me"><span>${esc(line[1][0])}</span>${sayBtn(line[1][0])}</div>`);
      say(line[1][0]); step++; setTimeout(draw, 900);
    });
  };
  draw();
}

// ---- все фразы (как раньше): поиск и озвучка ----
const list = $("#list"), toc = $("#toc");
toc.innerHTML = P.map((g, i) => `<a href="#g${i}">${esc(g[0])}</a>`).join("");
list.innerHTML = P.map((g, i) => `<section><h3 id="g${i}">${esc(g[0])}</h3><ul class="ph">${g[1].map(([en, ru]) =>
  `<li data-s="${esc((en + " " + ru).toLowerCase())}"><span class="t"><span class="en">${esc(en)}</span><span class="ru">${esc(ru)}</span></span>
  ${i === P.length - 1 ? "" : sayBtn(en)}</li>`).join("")}</ul></section>`).join("");
$("#q").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  list.querySelectorAll("li").forEach(li => li.hidden = q && !li.dataset.s.includes(q));
  list.querySelectorAll("section").forEach(s => s.hidden = q && !s.querySelector("li:not([hidden])"));
});

// ---- грамматика: правило, потом задания «вставь слово» с объяснением ----
S.g = S.g || {};
function renderGram() {
  $("#p-gram").innerHTML = `<p class="tip">Правило коротко, потом 8 заданий: вставь пропущенное слово. После ответа — почему так</p>
    <div class="gram">${GRAMMAR.map((g, i) => `<button data-g="${i}"><b>${esc(g.t)}</b><small>${esc(g.s)}</small>
      <span class="score">${S.g[g.id] != null ? `лучший результат ${S.g[g.id]} из ${g.q.length}` : "ещё не пройдено"}</span></button>`).join("")}</div>`;
  $("#p-gram").querySelectorAll("[data-g]").forEach(b => b.onclick = () => lesson(+b.dataset.g));
}
function lesson(gi) {
  const g = GRAMMAR[gi], el = $("#p-gram"), qs = shuffle(g.q); let n = 0, score = 0;
  const head = `<button class="back-l" id="gb">Все темы</button><h3 style="margin-top:8px">${esc(g.t)}</h3>`;
  el.innerHTML = head + `<div class="rule">${g.rule}</div><div class="acts"><button class="btn main" id="go">К заданиям</button></div>`;
  $("#gb").onclick = renderGram; $("#go").onclick = () => ask();
  function ask() {
    if (n >= qs.length) {
      S.g[g.id] = Math.max(S.g[g.id] || 0, score); save();
      el.innerHTML = head + `<div class="gq"><p class="res ${score >= 6 ? "ok" : "bad"}" style="font-size:16px">${score} из ${qs.length} верно</p>
        <p class="why">${score === qs.length ? "Тема усвоена" : score >= 6 ? "Хорошо. Ошибки — перечитай правило" : "Перечитай правило и пройди ещё раз"}</p></div>
        <div class="acts"><button class="btn" id="rule">Правило</button><button class="btn main" id="again">Ещё раз</button></div>`;
      $("#gb").onclick = renderGram; $("#again").onclick = () => lesson(gi); $("#rule").onclick = () => lesson(gi);
      return;
    }
    const [s, opts, ru, why] = qs[n], order = shuffle(opts);
    el.innerHTML = head + `<details class="rule" style="padding:10px 16px"><summary style="cursor:pointer;font-weight:600">Правило</summary>${g.rule}</details>
      <div class="gq"><span class="count-q">${n + 1} из ${qs.length}</span>
      <div class="s">${esc(s).replace("___", "<u>&nbsp;?&nbsp;</u>")}</div><div class="ru">${esc(ru)}</div>
      <div class="opts">${order.map(o => `<button>${esc(o)}</button>`).join("")}</div><div class="acts"></div></div>`;
    $("#gb").onclick = renderGram;
    el.querySelectorAll(".opts button").forEach(b => b.onclick = () => {
      const ok = b.textContent === opts[0];
      el.querySelectorAll(".opts button").forEach(x => { x.disabled = true; if (x.textContent === opts[0]) x.classList.add("ok"); });
      if (!ok) b.classList.add("bad"); else score++;
      const full = s.replace("___", opts[0] === "—" ? "" : opts[0]).replace(/\s+/g, " ");
      el.querySelector(".s").innerHTML = esc(s).replace("___", `<u>${esc(opts[0])}</u>`);
      S.days[todayS()] = (S.days[todayS()] || 0) + 1; save(); renderHead(); say(full);
      el.querySelector(".gq .acts").innerHTML = `<p class="why"><b class="res ${ok ? "ok" : "bad"}">${ok ? "Верно" : "Неверно"}.</b> ${esc(why)}</p><button class="btn main">Дальше</button>`;
      el.querySelector(".gq .acts .btn").onclick = () => { n++; ask(); };
    });
  }
}
renderHead();
open(TABS[localStorage.getItem("en-tab")] ? localStorage.getItem("en-tab") : "plan"); booted = true;
})();
