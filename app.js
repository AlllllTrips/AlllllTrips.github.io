(() => {
const T = window.TRIP, ROUTES = window.ROUTES || [];

// ---------- страна: у Филиппин и Вьетнама свои карты (map.html?c=ph / ?c=vn) ----------
const COUNTRIES = {
  ph: { title: "Филиппины, 11 дек – 9 янв", route: "Манила → Пуэрто-Принсеса → Эль-Нидо → Порт-Бартон → Пуэрто-Принсеса → Пинатубо → Тагайтай → вылет" },
  vn: { title: "Вьетнам, с 9 янв", route: "Хошимин → Нячанг · до 30 дней без визы · домой — Air Astana" }
};
const countryOf = s => s.country || "ph";
const qs = new URLSearchParams(location.search).get("c");
const hashStop = T.stops.find(s => s.id === decodeURIComponent(location.hash.slice(1)));
const todayStop = [...T.stops].reverse().find(s => s.start && s.start <= new Date().toISOString().slice(0, 10));
const C = COUNTRIES[qs] ? qs : hashStop ? countryOf(hashStop) : todayStop && new Date().toISOString().slice(0, 10) <= "2027-02-08" ? countryOf(todayStop) : "ph";
// ссылка вида map.html#nhatrang на карте не той страны — переходим на нужную
if (hashStop && countryOf(hashStop) !== C) { location.replace(`map.html?c=${countryOf(hashStop)}#${hashStop.id}`); return; }
document.getElementById("ttl").textContent = COUNTRIES[C].title;
document.getElementById("rt").textContent = COUNTRIES[C].route;
document.title = COUNTRIES[C].title + " — карта";
// кнопки с иконками, «назад» — на страницу страны
document.querySelectorAll("[data-i]").forEach(b => b.innerHTML = ICON(b.dataset.i, 20));
const backBtn = document.getElementById("back");
backBtn.href = `country.html?c=${C}`; backBtn.innerHTML = ICON("back", 20) + `<span>${C === "vn" ? "Вьетнам" : "Филиппины"}</span>`;
document.getElementById("close").innerHTML = ICON("close", 18);
document.getElementById("chPrev").innerHTML = ICON("prev", 18); document.getElementById("chNext").innerHTML = ICON("next", 18);

const STOPS = T.stops.filter(s => countryOf(s) === C), SIGHT = {}, STOP = {};
STOPS.forEach((s, i) => { s.i = i; s.n = i + 1; STOP[s.id] = s; s.sights.forEach(t => { t.stop = s; SIGHT[t.id] = t; }); });
// отрезок принадлежит стране, куда он ведёт; вылет из Манилы показываем на карте Филиппин
const legCountry = l => l.to === "nhatrang" && /NAIA/.test(l.from) ? "ph" : countryOf(T.stops.find(s => s.id === l.to));
const LEGS = T.legs.map((l, i) => ({ ...l, i, coords: ROUTES[i]?.coords || l.pts, km: ROUTES[i]?.km })).filter(l => legCountry(l) === C);
const LABEL_SIDE = { manila: "left", angeles: "left", tagaytay: "left", puerto: "top" };
const MIN_ZOOM = { puerto: 11.5, departure: 9.5 };            // чтобы не наслаивались на соседние точки
const PRI = { must: "★ обязательно", opt: "если будет время", home: "жильё", transport: "транспорт", view: "смотреть издалека" };
const KIND = { air: "самолёт", sea: "паром", land: "по дороге" };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const isWide = () => innerWidth >= 820;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// вся страна: остановки, их места и дороги (без дальних перелётов — иначе всё сжимается в точку)
const box = pts => { const lo = pts.map(p => p[0]), la = pts.map(p => p[1]); return [[Math.min(...lo), Math.min(...la)], [Math.max(...lo), Math.max(...la)]]; };
const ALL = box(LEGS.filter(l => l.kind !== "air").flatMap(l => l.coords).concat(STOPS.map(s => s.ll), C === "vn" ? STOPS.flatMap(s => s.sights.map(t => t.ll)) : []));
const allBounds = () => ALL;

// ---------- карта ----------
const map = new maplibregl.Map({
  container: "map",
  style: "https://tiles.openfreemap.org/styles/liberty",
  bounds: allBounds(),
  fitBoundsOptions: { padding: pad() },
  attributionControl: { compact: true },
  dragRotate: false, pitchWithRotate: false, maxPitch: 0
});
map.touchZoomRotate.disableRotation();
window.tripMap = map;   // для отладки из консоли

function pad() {
  const open = document.getElementById("sheet")?.classList.contains("open");
  return {
    top: isWide() ? 90 : 150,
    bottom: open && !isWide() ? Math.round(innerHeight * 0.6) + 20 : isWide() ? 90 : 130,
    left: isWide() ? 60 : 40,
    right: open && isWide() ? 450 : isWide() ? 40 : 70
  };
}

// ---------- значки мест: кружок цвета важности + рисунок того, что это ----------
const INK = "#1d3a2e", PAPER = "#fbf7ec";
const CAT = { home: "house", sommers: "house", naia: "plane", naia2: "plane", ppsairport: "plane", camranh: "plane",
  port2go: "ship", northharbor: "ship", pbvan: "bus", pitx: "bus", olivarez: "bus", capas: "walk",
  intramuros: "landmark", sanagustin: "landmark", museum: "landmark", caleruega: "landmark", taaltown: "landmark", ponagar: "landmark",
  rizal: "trees", picnic: "trees", binondo: "food", baywalk: "sunset", baywalk_pps: "sunset", lascabanas: "sunset", corong: "sunset",
  moa: "bag", mahogany: "bag", lio: "waves", commandos: "waves", nacpan: "waves", pbbeach: "waves", whitebeach: "waves", sabang: "waves", honchong: "waves",
  biglagoon: "boat", smalllagoon: "boat", secretlagoon: "boat", shimizu: "boat", hondabay: "boat", undergroundriver: "boat",
  sibaltan: "fish", turtles: "fish", starfish: "fish", pamuayan: "falls", taraw: "trek", pinatubo: "trek", volcano: "trek",
  fireflies: "moon", skyranch: "ferris", peoplespark: "view", lorel: "view" };
const PINSTYLE = { must: ["#e2475c", "#fff", 34], home: [INK, "#fff", 34], opt: ["#f5b031", INK, 28], view: ["#8a918c", "#fff", 28], transport: ["#fff", INK, 26] };
const catOf = t => CAT[t.id] || (t.p === "home" ? "house" : "dot");
// SVG-значок → картинка для карты (в 2 раза крупнее для чёткости)
function pinSVG(p, cat) {
  const [fill, glyph, s] = PINSTYLE[p] || PINSTYLE.opt, r = s / 2, g = s * .52;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s * 2}" height="${s * 2}" viewBox="0 0 ${s} ${s}">
    <circle cx="${r}" cy="${r + .6}" r="${r - 1.4}" fill="rgba(0,0,0,.22)"/>
    <circle cx="${r}" cy="${r}" r="${r - 1.6}" fill="${fill}" stroke="${p === "transport" ? INK : "#fff"}" stroke-width="${p === "transport" ? 1.4 : 2}"/>
    <svg x="${r - g / 2}" y="${r - g / 2}" width="${g}" height="${g}" viewBox="0 0 24 24" fill="none" stroke="${glyph}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${ICON.P[cat]}</svg></svg>`;
}
const pinImage = (p, cat) => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null);
  im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(pinSVG(p, cat)); });
window.pinSVG = pinSVG;
const ICONS = {
  boat: `<svg width="42" height="27" viewBox="-22 -24 44 28"><path d="M-21 0 Q0 2 20 -1" stroke="#20323a" stroke-width="1.3" fill="none"/><path d="M-18 -5 Q-8 -10 0 -10 Q8 -10 18 -5" stroke="#20323a" stroke-width="1.4" fill="none"/><path d="M-16 -3 Q-5 4 15 -1 L18 -5 Q2 -1 -16 -3Z" fill="#fff"/><path d="M-15 -2 Q-3 3 15 -2" stroke="#2c6fb8" stroke-width="1.6" fill="none"/><rect x="-8" y="-15" width="14" height="2.4" rx="1" fill="#e2475c"/><path d="M-6 -13 V-5 M4 -13 V-4" stroke="#20323a" stroke-width="1"/></svg>`,
  plane: `<svg width="30" height="30" viewBox="-20 -20 40 40"><path d="M0 -18 Q2 -18 2 -12 V-4 L17 4 V8 L2 3 V12 L7 16 V18 L0 16 L-7 18 V16 L-2 12 V3 L-17 8 V4 L-2 -4 V-12 Q-2 -18 0 -18Z" fill="#fff" stroke="#20323a" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  van: `<svg width="34" height="17" viewBox="-20 -16 40 18"><path d="M-17 -2 V-12 Q-17 -14 -15 -14 H8 Q11 -14 13 -10 L17 -6 V-2Z" fill="#f5b031" stroke="#20323a" stroke-width="1.2"/><path d="M-13 -11 H-6 V-7 H-13Z M-4 -11 H3 V-7 H-4Z M5 -11 H9 L12 -7 H5Z" fill="#cfe7f0"/><circle cx="-9" cy="-1" r="3.2" fill="#20323a"/><circle cx="9" cy="-1" r="3.2" fill="#20323a"/></svg>`
};
const KIND_ICON = { air: "plane", sea: "boat", land: "van" };

// бегущие штрихи: последовательность смещений для line-dasharray
const DASH = [[0, 4, 3], [0.5, 4, 2.5], [1, 4, 2], [1.5, 4, 1.5], [2, 4, 1], [2.5, 4, 0.5], [3, 4, 0],
  [0, 0.5, 3, 3.5], [0, 1, 3, 3], [0, 1.5, 3, 2.5], [0, 2, 3, 2], [0, 2.5, 3, 1.5], [0, 3, 3, 1], [0, 3.5, 3, 0.5]];

map.on("load", () => {
  // спутник: слой под подписями, по умолчанию выключен
  const firstSymbol = map.getStyle().layers.find(l => l.type === "symbol")?.id;
  map.addSource("sat", { type: "raster", tileSize: 256, maxzoom: 18,
    tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
    attribution: "Снимки © Esri, Maxar, Earthstar Geographics" });
  map.addLayer({ id: "sat", type: "raster", source: "sat", layout: { visibility: "none" } }, firstSymbol);
  // значки мест добавляются по мере загрузки; карта перерисуется сама
  const need = new Set(STOPS.flatMap(s => s.sights.map(t => t.p + "-" + catOf(t))));
  need.forEach(k => { const [p, c] = k.split("-"); pinImage(p, c).then(im => { if (im && !map.hasImage("i-" + k)) map.addImage("i-" + k, im, { pixelRatio: 2 }); }); });

  // маршрут: настоящие линии из routes.js
  map.addSource("route", { type: "geojson", lineMetrics: true, data: { type: "FeatureCollection", features: LEGS.map(l => ({
    type: "Feature", properties: { kind: l.kind, to: l.to, label: l.time + (l.km ? ` · ${l.km} км` : "") },
    geometry: { type: "LineString", coordinates: l.coords } })) } });
  const W = (a, b) => ["interpolate", ["linear"], ["zoom"], 5, a, 12, b];
  map.addLayer({ id: "route-hl", type: "line", source: "route", filter: ["==", ["get", "to"], ""],
    paint: { "line-color": "#e2475c", "line-opacity": .35, "line-width": W(10, 16), "line-blur": 2 }, layout: { "line-cap": "round", "line-join": "round" } });
  map.addLayer({ id: "route-case", type: "line", source: "route",
    paint: { "line-color": ["match", ["get", "kind"], "sea", "#0e5a6e", "air", "#20323a", INK],
      "line-opacity": ["match", ["get", "kind"], "air", .25, .45], "line-width": W(5.5, 9) },
    layout: { "line-cap": "round", "line-join": "round" } });
  map.addLayer({ id: "route-base", type: "line", source: "route",
    paint: { "line-color": ["match", ["get", "kind"], "sea", "#2a9cbc", "air", "#ffffff", "#f5b031"],
      "line-opacity": ["match", ["get", "kind"], "air", .55, 1], "line-width": W(2.6, 5) },
    layout: { "line-cap": "round", "line-join": "round" } });
  map.addLayer({ id: "route-flow", type: "line", source: "route",
    paint: { "line-color": ["match", ["get", "kind"], "land", INK, "#ffffff"],
      "line-opacity": ["match", ["get", "kind"], "land", .55, .95], "line-width": W(1.6, 2.8), "line-dasharray": DASH[0] },
    layout: { "line-join": "round" } });
  map.addLayer({ id: "route-label", type: "symbol", source: "route", minzoom: 6.3,
    layout: { "symbol-placement": "line-center", "text-field": ["get", "label"], "text-font": ["Noto Sans Bold"],
      "text-size": 12, "text-offset": [0, -1.1], "text-optional": true },
    paint: { "text-color": INK, "text-halo-color": PAPER, "text-halo-width": 2 } });

  // путь от жилья до выбранного места: дорога + лодка/пешком
  map.addSource("sroute", { type: "geojson", data: EMPTY });
  const SEL = (a, b) => ["case", ["==", ["get", "sel"], 1], a, b];
  map.addLayer({ id: "sroute-case", type: "line", source: "sroute", filter: ["==", ["get", "sel"], 1], paint: { "line-color": "#ffffff", "line-width": 9, "line-opacity": .9 },
    layout: { "line-cap": "round", "line-join": "round" } });
  map.addLayer({ id: "sroute", type: "line", source: "sroute", filter: ["==", ["get", "mode"], "road"],
    paint: { "line-color": "#e2475c", "line-width": SEL(5, 2.5), "line-opacity": SEL(1, .55) }, layout: { "line-cap": "round", "line-join": "round" } });
  map.addLayer({ id: "sroute-other", type: "line", source: "sroute", filter: ["!=", ["get", "mode"], "road"],
    paint: { "line-color": ["match", ["get", "mode"], "boat", "#1f7f99", "view", "#6d6d6d", "#5b3fa0"], "line-width": SEL(5, 2.5), "line-opacity": SEL(1, .6), "line-dasharray": [1.4, 1.1] },
    layout: { "line-join": "round" } });
  map.addLayer({ id: "sroute-start", type: "circle", source: "sroute", filter: ["==", ["get", "mode"], "start"],
    paint: { "circle-radius": 7, "circle-color": "#fff", "circle-stroke-color": "#e2475c", "circle-stroke-width": 3 } });
  map.addLayer({ id: "sroute-label", type: "symbol", source: "sroute", filter: ["has", "label"],
    layout: { "symbol-placement": "line-center", "text-field": ["get", "label"], "text-font": ["Noto Sans Bold"], "text-size": 13, "text-offset": [0, -1.2] },
    paint: { "text-color": INK, "text-halo-color": "#fff", "text-halo-width": 2.5 } });
  if (PENDING_ROUTE) showSightRoute(...PENDING_ROUTE);

  // места
  const feats = [];
  STOPS.forEach(s => s.sights.forEach(t => feats.push({ type: "Feature", id: feats.length,
    properties: { id: t.id, ru: t.ru, p: t.p, cat: catOf(t), rank: { home: 0, must: 1, opt: 2, view: 3, transport: 4 }[t.p] ?? 5 },
    geometry: { type: "Point", coordinates: t.ll } })));
  map.addSource("sights", { type: "geojson", data: { type: "FeatureCollection", features: feats } });
  map.addLayer({ id: "sights", type: "symbol", source: "sights", minzoom: 8,
    layout: { "icon-image": ["concat", "i-", ["get", "p"], "-", ["get", "cat"]], "icon-allow-overlap": true, "icon-ignore-placement": true,
      "symbol-sort-key": ["get", "rank"], "icon-size": ["interpolate", ["linear"], ["zoom"], 8, .7, 13, 1] } });
  map.addLayer({ id: "sight-labels", type: "symbol", source: "sights", minzoom: 10,
    layout: { "text-field": ["get", "ru"], "text-font": ["Noto Sans Bold"], "text-size": 12.5, "symbol-sort-key": ["get", "rank"],
      "text-anchor": "left", "text-offset": [1.3, 0], "text-optional": true, "text-max-width": 12 },
    paint: { "text-color": INK, "text-halo-color": PAPER, "text-halo-width": 2 } });
  map.on("click", "sights", e => { e.preventDefault(); openSight(e.features[0].properties.id, true); });
  map.on("mouseenter", "sights", () => map.getCanvas().style.cursor = "pointer");
  map.on("mouseleave", "sights", () => map.getCanvas().style.cursor = "");
  map.on("click", e => { if (!e.defaultPrevented && sheet.classList.contains("open") && !isWide()) closeSheet(); });

  startMotion();
  if (ACTIVE_STOP) highlight(ACTIVE_STOP);
  const far = () => document.body.classList.toggle("far", map.getZoom() < 7);
  map.on("zoom", far); far();
});

// ---------- движение: штрихи бегут по ходу поездки, транспорт едет по своей линии ----------
const MOVERS = [];
function prepMovers() {
  LEGS.forEach(l => {
    if (l.kind === "land" && (l.km || 0) < 60) return;           // короткие подъезды без машинки
    const c = l.coords, d = [0];
    for (let i = 1; i < c.length; i++) {
      const k = Math.cos(c[i][1] * Math.PI / 180);
      d.push(d[i - 1] + Math.hypot((c[i][0] - c[i - 1][0]) * k, c[i][1] - c[i - 1][1]));
    }
    const el = document.createElement("div"); el.className = "mover " + l.kind;
    el.innerHTML = ICONS[KIND_ICON[l.kind]];
    const m = new maplibregl.Marker({ element: el, rotationAlignment: "map" }).setLngLat(c[0]).addTo(map);
    MOVERS.push({ l, c, d, total: d[d.length - 1], el, m, dur: Math.min(26000, 9000 + (l.km || 100) * 12), off: (l.i * .37) % 1 });
  });
}
function placeMover(o, f) {
  const target = f * o.total; let i = 1;
  while (i < o.d.length - 1 && o.d[i] < target) i++;
  const seg = o.d[i] - o.d[i - 1] || 1, u = (target - o.d[i - 1]) / seg, a = o.c[i - 1], b = o.c[i];
  o.m.setLngLat([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
  const bearing = Math.atan2((b[0] - a[0]) * Math.cos(a[1] * Math.PI / 180), b[1] - a[1]) * 180 / Math.PI;
  if (o.l.kind === "air") o.m.setRotation(bearing);
  else o.el.firstChild.style.transform = bearing < 0 ? "scaleX(-1)" : "";
  o.el.style.opacity = Math.min(1, f / .06, (1 - f) / .06);
}
function startMotion() {
  prepMovers();
  if (calm) { MOVERS.forEach(o => placeMover(o, .5)); return; }
  let step = 0, lastDash = 0;
  const tick = now => {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    if (now - lastDash > 70) { lastDash = now; step = (step + 1) % DASH.length; map.setPaintProperty("route-flow", "line-dasharray", DASH[step]); }
    MOVERS.forEach(o => placeMover(o, (now / o.dur + o.off) % 1));
  };
  requestAnimationFrame(tick);
}
function highlight(id) { if (map.getLayer("route-hl")) map.setFilter("route-hl", ["==", ["get", "to"], id || ""]); }

// остановки — HTML-метки с номером и подписью
const PIN = {};
STOPS.forEach(s => {
  const el = document.createElement("button");
  el.className = "pin " + (LABEL_SIDE[s.id] || "");
  el.setAttribute("aria-label", `${s.n}. ${s.ru}, ${s.dates}`);
  el.innerHTML = `<i>${s.n}</i><span>${esc(s.ru)}</span>`;
  el.addEventListener("click", e => { e.stopPropagation(); openStop(s.id, true); });
  PIN[s.id] = el;
  new maplibregl.Marker({ element: el }).setLngLat(s.ll).addTo(map);
});
function updatePins() {
  const z = map.getZoom();
  // вблизи номера остановок не нужны: они закрывали домик и места
  STOPS.forEach(s => PIN[s.id].classList.toggle("hide", z >= 10.5 || (z < (MIN_ZOOM[s.id] || 0) && ACTIVE_STOP !== s.id)));
}
map.on("zoom", updatePins); map.on("load", updatePins);

// ---------- кнопки ----------
document.getElementById("zin").onclick = () => map.zoomIn();
document.getElementById("zout").onclick = () => map.zoomOut();
document.getElementById("zall").onclick = () => { closeSheet(); showRoute(); };
const satBtn = document.getElementById("sat");
satBtn.onclick = () => {
  const on = satBtn.getAttribute("aria-pressed") !== "true";
  satBtn.setAttribute("aria-pressed", on); satBtn.textContent = on ? "Карта" : "Спутник";
  if (map.getLayer("sat")) map.setLayoutProperty("sat", "visibility", on ? "visible" : "none");
};
function showRoute() { map.fitBounds(allBounds(), { padding: pad(), duration: calm ? 0 : 900 }); }

const chips = document.getElementById("chips");
STOPS.forEach(s => {
  const b = document.createElement("button"); b.className = "chip"; b.dataset.id = s.id;
  b.innerHTML = `<i>${s.n}</i>${esc(s.ru)}<small>${esc(s.dates)}</small>`;
  b.onclick = () => openStop(s.id, true); chips.appendChild(b);
});
setTimeout(() => document.getElementById("hint").style.opacity = 0, 5000);
// нижний список: колесо мыши листает вбок, можно тянуть мышью, стрелки по краям
(() => {
  const sc = chips, step = () => sc.clientWidth * .7;
  sc.addEventListener("wheel", e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { sc.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  let down = null, moved = false;
  sc.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = { x: e.clientX, l: sc.scrollLeft }; moved = false; });
  addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 4) moved = true; sc.scrollLeft = down.l - dx; });
  addEventListener("pointerup", () => { down = null; });
  sc.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  const upd = () => { document.getElementById("chPrev").hidden = sc.scrollLeft < 4; document.getElementById("chNext").hidden = sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 4; };
  document.getElementById("chPrev").onclick = () => sc.scrollBy({ left: -step(), behavior: "smooth" });
  document.getElementById("chNext").onclick = () => sc.scrollBy({ left: step(), behavior: "smooth" });
  sc.addEventListener("scroll", upd); addEventListener("resize", upd); setTimeout(upd, 50);
})();
const pinHTML = (p, c) => `<img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(pinSVG(p, c))}" width="18" height="18" alt="">`;
document.getElementById("legend").innerHTML = `<span><i class="s"></i>паром</span><span><i class="l"></i>по дороге</span><span><i class="a"></i>самолёт</span>
  <span>${pinHTML("must", "star")}обязательно</span><span>${pinHTML("opt", "dot")}если будет время</span><span>${pinHTML("home", "house")}жильё</span><span>${pinHTML("transport", "plane")}транспорт</span>`;

// ---------- фото: своё (img/) → Википедия → рисунок ----------
const WIKI = {};
function wikiPhoto(title) {
  if (!title) return Promise.resolve(null);
  if (WIKI[title]) return WIKI[title];
  return WIKI[title] = fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title))
    .then(r => r.ok ? r.json() : null)
    .then(j => j && j.thumbnail ? { src: j.thumbnail.source.replace(/\/\d+px-/, "/960px-"), small: j.thumbnail.source, page: j.content_urls?.desktop?.page, credit: "Фото: Википедия" } : null)
    .catch(() => null);
}
// все фото лежат в img/; Википедию в браузере не дёргаем — она режет частые запросы, и фото не приходили
function photoOf(item) {
  if (item.photo) return Promise.resolve({ src: item.photo, small: item.photo, page: item.creditUrl, credit: "Фото: " + (item.credit || "Wikimedia Commons") });
  return Promise.resolve(null);
}
function fillPhoto(box, item) {
  photoOf(item).then(ph => {
    if (!ph || !box.isConnected) return;
    const img = new Image(); img.alt = item.ru; img.referrerPolicy = "no-referrer";
    img.onload = () => { img.classList.add("ok"); box.querySelector("svg")?.remove(); };
    img.onerror = () => img.remove();
    img.src = ph.src; box.appendChild(img);
    const a = document.createElement(ph.page ? "a" : "span"); a.className = "credit";
    if (ph.page) { a.href = ph.page; a.target = "_blank"; a.rel = "noopener"; }
    a.textContent = ph.credit; box.appendChild(a);
  });
}
function fillThumb(box, item) {
  photoOf(item).then(ph => {
    if (!ph || !box.isConnected) return;
    const img = new Image(); img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onload = () => box.querySelector("svg")?.remove(); img.onerror = () => img.remove();
    img.src = ph.small; box.appendChild(img);
  });
}

// ---------- шторка ----------
const sheet = document.getElementById("sheet"), body = document.getElementById("sheetBody"), nav = document.getElementById("sheetNav");
let ACTIVE_STOP = null, VIEW = null;   // VIEW: {type:"stop"|"sight", id}
function setActive(id) {
  STOPS.forEach(s => PIN[s.id].classList.toggle("on", s.id === id));
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.id === id));
  const chip = document.querySelector(`.chip[data-id="${id}"]`); chip?.scrollIntoView({ inline: "center", block: "nearest", behavior: calm ? "auto" : "smooth" });
  highlight(id);
}
function todoHTML(s) {
  let st = {}; try { st = JSON.parse(localStorage.getItem("todo") || "{}"); } catch (e) {}
  return `${s.todo.map((d, i) => `<div class="d">${esc(d.day)}</div>${d.items.map((it, j) => {
    const k = s.id + "_" + i + "_" + j;
    return `<label class="${st[k] ? "done" : ""}"><input type="checkbox" data-k="${k}" ${st[k] ? "checked" : ""}><span>${esc(it)}</span></label>`;
  }).join("")}`).join("")}`;
}
function wireTodo() {
  body.querySelectorAll(".todo input").forEach(cb => cb.onchange = () => {
    let st = {}; try { st = JSON.parse(localStorage.getItem("todo") || "{}"); } catch (e) {}
    st[cb.dataset.k] = cb.checked; cb.parentNode.classList.toggle("done", cb.checked);
    try { localStorage.setItem("todo", JSON.stringify(st)); } catch (e) {}
  });
}
const GLYPH = { air: ICON("plane"), sea: ICON("ship"), land: ICON("bus") };
function legsHTML(s) {
  const ls = LEGS.filter(l => l.to === s.id);
  if (!ls.length) return "";
  return `<ol class="legs">${ls.map(l => `<li class="${l.kind}"><span class="g" aria-hidden="true">${GLYPH[l.kind]}</span>
    <span><b>${esc(l.what)}</b><small>${esc(l.from)} → ${esc(l.at)}</small></span>
    <span class="t">${esc(l.time)}${l.km ? `<small>${l.km} км</small>` : ""}</span></li>`).join("")}</ol>`;
}
// ---------- путь до места: дорога от жилья + лодка / пешком ----------
const SR = window.SIGHT_ROUTES || {}, EMPTY = { type: "FeatureCollection", features: [] };
const MODE = { road: ["car", "Дорога", "дорога"], boat: ["boat", "Лодка", "лодка"], walk: ["walk", "Пешком", "пешком"], trek: ["trek", "Джип 4×4 и пешком", "джип и пешком"], view: ["view", "Смотреть с берега", "вид"] };
let PENDING_ROUTE = null;
const dur = m => m == null ? "" : m < 60 ? `≈ ${Math.max(5, Math.round(m / 5) * 5)} мин` : `≈ ${Math.floor(m / 60)} ч ${Math.round(m % 60 / 10) * 10 || ""}`.replace(/ $/, "").replace(/ч (\d+)$/, "ч $1 мин");
function routeParts(t) {
  const r = SR[t.id]; if (!r) return [];
  const parts = [];
  if (r.road) parts.push({ mode: "road", ...r.road });
  if (r.last) parts.push({ ...r.last, min: ["trek", "view"].includes(r.last.mode) ? null : r.last.min });
  return parts;
}
function routeShort(t) {
  const ps = routeParts(t); if (!ps.length) return "";
  return ps.map(p => `${MODE[p.mode][2]} ${p.km} км${p.min != null ? " · " + dur(p.min) : ""}`).join(" + ");
}
// пути от жилья ко всем местам остановки; выбранное место — ярко и с подписью
function showSightRoute(sel, stop) {
  const src = map.getSource && map.getSource("sroute");
  if (!src) { PENDING_ROUTE = [sel, stop]; return; }
  PENDING_ROUTE = null;
  const s = stop || sel?.stop;
  if (!s) { src.setData(EMPTY); return; }
  const feats = [];
  s.sights.forEach(t => routeParts(t).forEach(p => feats.push({ type: "Feature",
    properties: { mode: p.mode, sel: t === sel ? 1 : 0, ...(t === sel ? { label: `${MODE[p.mode][2]} ${p.km} км${p.min != null ? " · " + dur(p.min) : ""}` } : {}) },
    geometry: { type: "LineString", coordinates: p.coords } })));
  if (feats.length && s.base) feats.push({ type: "Feature", properties: { mode: "start" }, geometry: { type: "Point", coordinates: s.base } });
  // выбранный путь рисуется поверх остальных
  feats.sort((a, b) => (a.properties.sel || 0) - (b.properties.sel || 0));
  src.setData({ type: "FeatureCollection", features: feats });
}

function sightItem(t) {
  const r = routeShort(t);
  return `<li data-id="${t.id}" tabindex="0"><span class="th">${ART.draw(t.id, false)}</span>
    <span class="tx"><b>${esc(t.ru)}</b>${r ? `<em class="rt">${r}</em>` : ""}<small>${esc(t.go || t.en)}</small></span><span class="go">›</span></li>`;
}
const GROUPS = [["must", "★ Обязательно"], ["opt", "Если будет время"], ["view", "Смотреть издалека"], ["home", "Жильё"], ["transport", "Транспорт"]];
// верх шторки: все остановки номерами — переход в одно касание
function stepsHTML(cur) {
  return `<div class="steps" role="tablist">${STOPS.map(s => `<button class="st${s.id === cur ? " on" : ""}" data-go="stop:${s.id}"
    title="${esc(s.ru)}, ${esc(s.dates)}" aria-label="${s.n}. ${esc(s.ru)}, ${esc(s.dates)}" role="tab" aria-selected="${s.id === cur}">${s.n}</button>`).join("")}</div>`;
}
function subHTML(prev, up, next) {
  const b = (o, dir) => o ? `<button class="nv ${dir}" data-go="sight:${o.id}">${dir === "prev" ? "‹ " : ""}<span>${esc(o.ru)}</span>${dir === "next" ? " ›" : ""}</button>` : `<span class="nv off"></span>`;
  return `<div class="sub">${b(prev, "prev")}${up}${b(next, "next")}</div>`;
}
function wireNav() {
  nav.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
  nav.querySelector(".st.on")?.scrollIntoView({ inline: "center", block: "nearest" });
}
function go(ref) { const [type, id] = ref.split(":"); type === "stop" ? openStop(id, true) : openSight(id, true); }
// порядок мест внутри остановки: как в списке шторки
function ordered(s) { return GROUPS.flatMap(([p]) => s.sights.filter(t => t.p === p)); }

function openStop(id, fly) {
  const s = STOP[id]; ACTIVE_STOP = id; VIEW = { type: "stop", id }; setActive(id); updatePins(); showSightRoute(null, s);
  nav.innerHTML = stepsHTML(id) + `<div class="sub stop"><button class="nv prev" ${s.i ? `data-go="stop:${STOPS[s.i - 1].id}"` : "disabled"}>‹</button>
    <span class="cur"><b>${s.n}. ${esc(s.ru)}</b><small>${esc(s.dates)} · ${esc(s.dur)}</small></span>
    <button class="nv next" ${STOPS[s.i + 1] ? `data-go="stop:${STOPS[s.i + 1].id}"` : "disabled"}>›</button></div>`; wireNav();
  body.innerHTML = `<div class="photo" id="ph">${ART.draw(id)}</div>
  <div class="sb"><span class="num">${s.n}</span><h2>${esc(s.ru)}</h2><div class="en">${esc(s.en)}</div>
  <div class="tags"><span class="tag">${esc(s.dates)}</span><span class="tag">${esc(s.dur)}</span>${s.flag ? `<span class="tag warn">${esc(s.flag)}</span>` : ""}</div>
  <p class="lead">${esc(s.lead)}</p>
  <section><h3>Как сюда добраться</h3>${legsHTML(s)}<div class="how">${esc(s.how)}</div></section>
  ${s.todo ? `<section class="todo"><h3>Что делаем</h3>${todoHTML(s)}</section>` : ""}
  <section><h3>Что смотрим</h3>${GROUPS.map(([p, name]) => {
    const list = s.sights.filter(t => t.p === p);
    return list.length ? `<div class="grp ${p}">${name}</div><ul class="list">${list.map(sightItem).join("")}</ul>` : "";
  }).join("")}</section>
  <div class="tip">${esc(s.tip)}</div></div>`;
  fillPhoto(body.querySelector("#ph"), s);
  body.querySelectorAll(".list li").forEach(li => {
    li.onclick = () => openSight(li.dataset.id, true);
    li.onkeydown = e => { if (e.key === "Enter") openSight(li.dataset.id, true); };
    fillThumb(li.querySelector(".th"), SIGHT[li.dataset.id]);
  });
  wireTodo(); show();
  if (fly) {
    const pts = [s.ll].concat(s.sights.filter(t => t.p !== "transport" && !t.far).map(t => t.ll));
    const lo = pts.map(p => p[0]), la = pts.map(p => p[1]);
    map.fitBounds([[Math.min(...lo) - .02, Math.min(...la) - .02], [Math.max(...lo) + .02, Math.max(...la) + .02]],
      { padding: pad(), maxZoom: s.zoom, duration: calm ? 0 : 1100 });
  }
}
function openSight(id, fly) {
  const t = SIGHT[id], s = t.stop, list = ordered(s), k = list.indexOf(t);
  ACTIVE_STOP = s.id; VIEW = { type: "sight", id }; setActive(s.id); updatePins();
  nav.innerHTML = stepsHTML(s.id) + subHTML(list[k - 1], `<button class="up" data-go="stop:${s.id}">← ${esc(s.ru)}<small>${k + 1} из ${list.length}</small></button>`, list[k + 1]); wireNav();
  const dest = `${t.ll[1]},${t.ll[0]}`, ps = routeParts(t);
  const fromHome = s.base ? `&origin=${s.base[1]},${s.base[0]}` : "";
  const startName = s.sights.some(x => x.p === "home") ? "от жилья" : "от центра";
  body.innerHTML = `<div class="photo" id="ph">${ART.draw(id)}</div>
  <div class="sb"><h2>${esc(t.ru)}</h2><div class="en">${esc(t.en)}</div><span class="pri ${t.p}">${PRI[t.p]}</span>
  <p class="lead">${esc(t.d)}</p>
  <section><h3>Как добраться</h3>
  ${ps.length ? `<ol class="legs route">${ps.map((p, i) => `<li class="${p.mode}"><span class="g" aria-hidden="true">${ICON(MODE[p.mode][0])}</span>
    <span><b>${MODE[p.mode][1]}</b><small>${i === 0 && p.mode === "road" ? startName + (t.via ? { boat: " до пристани", walk: " до начала тропы", trek: " до старта похода", view: " до берега озера" }[t.via.mode] : "") : p.mode === "boat" ? "от пристани, на туре или лодке" : p.mode === "trek" ? "по пеплу к кратеру, только с туром" : p.mode === "view" ? "на остров не пускают — вид с берега и со смотровых" : "по тропе"}</small></span>
    <span class="t">${p.min != null ? dur(p.min) : ""}<small>${p.km} км</small></span></li>`).join("")}</ol>
    <p class="note">На карте путь нарисован: красный — по дороге, синий пунктир — на лодке, фиолетовый — пешком.</p>` : ""}
  ${t.go ? `<div class="how">${esc(t.go)}</div>` : ""}</section>
  <div class="acts">
    <a class="btn main" href="https://www.google.com/maps/dir/?api=1&destination=${dest}" target="_blank" rel="noopener">Маршрут отсюда, где я сейчас ↗</a>
    ${fromHome ? `<a class="btn main alt" href="https://www.google.com/maps/dir/?api=1${fromHome}&destination=${dest}" target="_blank" rel="noopener">Маршрут ${startName} в Google Maps ↗</a>` : ""}
    <a class="btn" href="https://www.google.com/maps/search/?api=1&query=${dest}" target="_blank" rel="noopener">Место в Google Maps ↗</a>
    <a class="btn" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(t.en + " " + (s.id === "nhatrang" ? "Vietnam" : "Philippines"))}" target="_blank" rel="noopener">Ещё фото ↗</a>
  </div></div>`;
  fillPhoto(body.querySelector("#ph"), t);
  show(); showSightRoute(t, s);
  if (fly) {
    // показываем весь путь от жилья до места, а если пути нет — само место
    const pts = ps.flatMap(p => p.coords).concat([t.ll]);
    if (pts.length > 1) {
      const lo = pts.map(p => p[0]), la = pts.map(p => p[1]);
      map.fitBounds([[Math.min(...lo), Math.min(...la)], [Math.max(...lo), Math.max(...la)]], { padding: pad(), maxZoom: 15, duration: calm ? 0 : 1100 });
    } else map.flyTo({ center: t.ll, zoom: Math.max(map.getZoom(), (s.zoom || 11) + 1.5), padding: pad(), duration: calm ? 0 : 1100 });
  }
}
function show() { sheet.classList.add("open"); document.body.classList.add("sheet-open"); body.scrollTop = 0; }
function closeSheet() { sheet.classList.remove("open"); document.body.classList.remove("sheet-open"); ACTIVE_STOP = null; VIEW = null; setActive(null); updatePins(); showSightRoute(null); }
document.getElementById("close").onclick = closeSheet;

// листание: стрелки клавиатуры и свайп по шторке
function step(dir) {
  const b = nav.querySelector(dir > 0 ? ".nv.next[data-go]" : ".nv.prev[data-go]");
  if (b) go(b.dataset.go);
}
addEventListener("keydown", e => {
  if (e.key === "Escape") closeSheet();
  if (!VIEW || e.target.closest?.("input")) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
let sx = null, sy = 0;
sheet.addEventListener("touchstart", e => { const p = e.touches[0]; sx = p.clientX; sy = p.clientY; }, { passive: true });
sheet.addEventListener("touchend", e => {
  if (sx === null) return;
  const p = e.changedTouches[0], dx = p.clientX - sx, dy = p.clientY - sy; sx = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
}, { passive: true });

// во время поездки сразу открыть сегодняшнюю остановку
const today = new Date().toISOString().slice(0, 10);
const cur = [...STOPS].reverse().find(s => s.start && s.start <= today);
// map.html#elnido — открыть сразу эту остановку (ссылки с главной)
const fromHash = STOP[decodeURIComponent(location.hash.slice(1))];
if (fromHash) map.once("load", () => openStop(fromHash.id, true));
else if (cur && today <= "2027-02-08") map.once("load", () => openStop(cur.id, true));
addEventListener("hashchange", () => { const s = STOP[location.hash.slice(1)]; if (s) openStop(s.id, true); });
})();
