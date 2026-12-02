(() => {
const T = window.TRIP;
document.getElementById("ttl").textContent = T.title;
document.getElementById("rt").textContent = T.route;

const STOPS = T.stops, SIGHT = {}, STOP = {};
STOPS.forEach(s => { STOP[s.id] = s; s.sights.forEach(t => { t.stop = s; SIGHT[t.id] = t; }); });
const LABEL_SIDE = { manila: "left", angeles: "left", tagaytay: "left", puerto: "top" };
const MIN_ZOOM = { puerto: 11.5, departure: 9.5 };            // чтобы не наслаивались на соседние точки
const COLORS = { must: "#e2475c", opt: "#f5b031", transport: "#ffffff", view: "#c9c9c9" };
const PRI = { must: "★ обязательно", opt: "если будет время", transport: "транспорт", view: "смотреть издалека" };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const isWide = () => innerWidth >= 820;

// ---------- карта ----------
const map = new maplibregl.Map({
  container: "map",
  style: "https://tiles.openfreemap.org/styles/liberty",
  bounds: [[118.4, 9.4], [121.5, 15.5]],
  fitBoundsOptions: { padding: pad() },
  attributionControl: { compact: true },
  dragRotate: false, pitchWithRotate: false, maxPitch: 0
});
map.touchZoomRotate.disableRotation();

function pad() {
  const open = document.getElementById("sheet")?.classList.contains("open");
  return {
    top: isWide() ? 90 : 150,
    bottom: open && !isWide() ? Math.round(innerHeight * 0.56) + 20 : 80,
    left: isWide() ? 160 : 120,
    right: open && isWide() ? 450 : 40
  };
}

// изогнутая линия между точками
function curve(a, b, bend) {
  const [x1, y1] = [a[0], -a[1]], [x2, y2] = [b[0], -b[1]];
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
  const cx = mx - dy * bend, cy = my + dx * bend, pts = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64, x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    pts.push([x, -y]);
  }
  return pts;
}

const ICONS = {
  boat: `<svg width="42" height="27" viewBox="-22 -24 44 28"><path d="M-21 0 Q0 2 20 -1" stroke="#20323a" stroke-width="1.3" fill="none"/><path d="M-18 -5 Q-8 -10 0 -10 Q8 -10 18 -5" stroke="#20323a" stroke-width="1.4" fill="none"/><path d="M-16 -3 Q-5 4 15 -1 L18 -5 Q2 -1 -16 -3Z" fill="#fff"/><path d="M-15 -2 Q-3 3 15 -2" stroke="#2c6fb8" stroke-width="1.6" fill="none"/><rect x="-8" y="-15" width="14" height="2.4" rx="1" fill="#e2475c"/><path d="M-6 -13 V-5 M4 -13 V-4" stroke="#20323a" stroke-width="1"/></svg>`,
  plane: `<svg width="30" height="30" viewBox="-20 -20 40 40"><path d="M0 -18 Q2 -18 2 -12 V-4 L17 4 V8 L2 3 V12 L7 16 V18 L0 16 L-7 18 V16 L-2 12 V3 L-17 8 V4 L-2 -4 V-12 Q-2 -18 0 -18Z" fill="#fff" stroke="#20323a" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  van: `<svg width="38" height="18" viewBox="-20 -16 40 18"><path d="M-17 -2 V-12 Q-17 -14 -15 -14 H8 Q11 -14 13 -10 L17 -6 V-2Z" fill="#f5b031" stroke="#20323a" stroke-width="1.2"/><path d="M-13 -11 H-6 V-7 H-13Z M-4 -11 H3 V-7 H-4Z M5 -11 H9 L12 -7 H5Z" fill="#cfe7f0"/><circle cx="-9" cy="-1" r="3.2" fill="#20323a"/><circle cx="9" cy="-1" r="3.2" fill="#20323a"/></svg>`
};

map.on("load", () => {
  // спутник: слой под подписями, по умолчанию выключен
  const firstSymbol = map.getStyle().layers.find(l => l.type === "symbol")?.id;
  map.addSource("sat", { type: "raster", tileSize: 256, maxzoom: 18,
    tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
    attribution: "Снимки © Esri, Maxar, Earthstar Geographics" });
  map.addLayer({ id: "sat", type: "raster", source: "sat", layout: { visibility: "none" } }, firstSymbol);

  // маршрут
  const legs = T.legs.map(([a, b, kind, bend]) => ({ type: "Feature", properties: { kind },
    geometry: { type: "LineString", coordinates: curve(STOP[a].ll, STOP[b].ll, bend) } }));
  map.addSource("route", { type: "geojson", data: { type: "FeatureCollection", features: legs } });
  map.addLayer({ id: "route-case", type: "line", source: "route", filter: ["==", "kind", "land"],
    paint: { "line-color": "#1d3a2e", "line-opacity": .35, "line-width": 7 }, layout: { "line-cap": "round" } });
  map.addLayer({ id: "route-land", type: "line", source: "route", filter: ["==", "kind", "land"],
    paint: { "line-color": "#f5b031", "line-width": 3.5 }, layout: { "line-cap": "round" } });
  map.addLayer({ id: "route-sea", type: "line", source: "route", filter: ["==", "kind", "sea"],
    paint: { "line-color": "#ffffff", "line-width": 2.8, "line-dasharray": [3, 2.4] } });
  map.addLayer({ id: "route-sea-case", type: "line", source: "route", filter: ["==", "kind", "sea"],
    paint: { "line-color": "#1f7f99", "line-width": 6, "line-opacity": .35 } }, "route-sea");
  map.addLayer({ id: "route-air", type: "line", source: "route", filter: ["==", "kind", "air"],
    paint: { "line-color": "#ffffff", "line-width": 3.2, "line-dasharray": [.1, 2.4] }, layout: { "line-cap": "round" } });
  map.addLayer({ id: "route-air-case", type: "line", source: "route", filter: ["==", "kind", "air"],
    paint: { "line-color": "#20323a", "line-width": 5.5, "line-opacity": .25, "line-dasharray": [.1, 1.6] }, layout: { "line-cap": "round" } }, "route-air");

  // транспорт посередине длинных отрезков
  legs.forEach(f => {
    const c = f.geometry.coordinates, kind = f.properties.kind, [a, b] = [c[30], c[34]], m = c[32];
    const km = Math.hypot((c[0][0] - c[64][0]) * 108, (c[0][1] - c[64][1]) * 111);
    if (kind === "land") return;
    const el = document.createElement("div"); el.className = "mover";
    el.innerHTML = ICONS[kind === "sea" ? "boat" : kind === "air" ? "plane" : "van"];
    const bearing = Math.atan2((b[0] - a[0]) * Math.cos(m[1] * Math.PI / 180), b[1] - a[1]) * 180 / Math.PI;
    const opts = { element: el };
    if (kind === "air") opts.rotation = bearing;
    else if (bearing < 0) el.firstChild.style.transform = "scaleX(-1)";
    new maplibregl.Marker(opts).setLngLat(m).addTo(map);
  });

  // места
  const feats = [];
  STOPS.forEach(s => s.sights.forEach(t => feats.push({ type: "Feature", id: feats.length,
    properties: { id: t.id, ru: t.ru, color: COLORS[t.p] || "#f5b031", must: t.p === "must" ? 1 : 0 },
    geometry: { type: "Point", coordinates: t.ll } })));
  map.addSource("sights", { type: "geojson", data: { type: "FeatureCollection", features: feats } });
  map.addLayer({ id: "sights", type: "circle", source: "sights", minzoom: 8.5,
    paint: { "circle-color": ["get", "color"], "circle-radius": ["case", ["==", ["get", "must"], 1], 7.5, 6.5],
      "circle-stroke-color": "#1d3a2e", "circle-stroke-width": 2.4 } });
  map.addLayer({ id: "sight-labels", type: "symbol", source: "sights", minzoom: 10,
    layout: { "text-field": ["get", "ru"], "text-font": ["Noto Sans Bold"], "text-size": 12.5,
      "text-anchor": "left", "text-offset": [.9, 0], "text-optional": true, "text-max-width": 12 },
    paint: { "text-color": "#1d3a2e", "text-halo-color": "#fbf7ec", "text-halo-width": 2 } });
  map.on("click", "sights", e => { e.preventDefault(); openSight(e.features[0].properties.id, true); });
  map.on("mouseenter", "sights", () => map.getCanvas().style.cursor = "pointer");
  map.on("mouseleave", "sights", () => map.getCanvas().style.cursor = "");
  map.on("click", e => { if (!e.defaultPrevented && sheet.classList.contains("open") && !isWide()) closeSheet(); });
});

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
  STOPS.forEach(s => PIN[s.id].classList.toggle("hide", z < (MIN_ZOOM[s.id] || 0) && ACTIVE_STOP !== s.id));
}
map.on("zoomend", updatePins); map.on("load", updatePins);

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
function showRoute() { map.fitBounds([[118.4, 9.4], [121.5, 15.5]], { padding: pad(), duration: 900 }); }

const chips = document.getElementById("chips");
STOPS.forEach(s => {
  const b = document.createElement("button"); b.className = "chip"; b.dataset.id = s.id;
  b.innerHTML = `<i>${s.n}</i>${esc(s.ru)}<small>${esc(s.dates)}</small>`;
  b.onclick = () => openStop(s.id, true); chips.appendChild(b);
});
setTimeout(() => document.getElementById("hint").style.opacity = 0, 4500);

// ---------- фото из Википедии (если нет — рисунок) ----------
const WIKI = {};
function wikiPhoto(title) {
  if (!title) return Promise.resolve(null);
  if (WIKI[title]) return WIKI[title];
  return WIKI[title] = fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title))
    .then(r => r.ok ? r.json() : null)
    .then(j => j && j.thumbnail ? { src: j.thumbnail.source.replace(/\/\d+px-/, "/960px-"), small: j.thumbnail.source, page: j.content_urls?.desktop?.page } : null)
    .catch(() => null);
}
function fillPhoto(box, item) {
  wikiPhoto(item.wiki).then(ph => {
    if (!ph || !box.isConnected) return;
    const img = new Image(); img.alt = item.ru; img.referrerPolicy = "no-referrer";
    img.onload = () => { img.classList.add("ok"); box.querySelector("svg")?.remove(); };
    img.onerror = () => img.remove();
    img.src = ph.src; box.appendChild(img);
    const a = document.createElement("a"); a.className = "credit"; a.href = ph.page; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Фото: Википедия"; box.appendChild(a);
  });
}
function fillThumb(box, item) {
  wikiPhoto(item.wiki).then(ph => {
    if (!ph || !box.isConnected) return;
    const img = new Image(); img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
    img.onload = () => box.querySelector("svg")?.remove(); img.onerror = () => img.remove();
    img.src = ph.small; box.appendChild(img);
  });
}

// ---------- шторка ----------
const sheet = document.getElementById("sheet"), body = document.getElementById("sheetBody");
let ACTIVE_STOP = null;
function setActive(id) {
  STOPS.forEach(s => PIN[s.id].classList.toggle("on", s.id === id));
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.id === id));
  const chip = document.querySelector(`.chip[data-id="${id}"]`); chip?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
}
function todoHTML(s) {
  let st = {}; try { st = JSON.parse(localStorage.getItem("todo") || "{}"); } catch (e) {}
  return `<div class="todo"><h3>План дел</h3>${s.todo.map((d, i) => `<div class="d">${esc(d.day)}</div>${d.items.map((it, j) => {
    const k = s.id + "_" + i + "_" + j;
    return `<label class="${st[k] ? "done" : ""}"><input type="checkbox" data-k="${k}" ${st[k] ? "checked" : ""}><span>${esc(it)}</span></label>`;
  }).join("")}`).join("")}</div>`;
}
function wireTodo() {
  body.querySelectorAll(".todo input").forEach(cb => cb.onchange = () => {
    let st = {}; try { st = JSON.parse(localStorage.getItem("todo") || "{}"); } catch (e) {}
    st[cb.dataset.k] = cb.checked; cb.parentNode.classList.toggle("done", cb.checked);
    try { localStorage.setItem("todo", JSON.stringify(st)); } catch (e) {}
  });
}
function openStop(id, fly) {
  const s = STOP[id]; ACTIVE_STOP = id; setActive(id); updatePins();
  body.innerHTML = `<div class="photo" id="ph">${ART.draw(id)}</div>
  <div class="sb"><span class="num">${s.n}</span><h2>${esc(s.ru)}</h2><div class="en">${esc(s.en)}</div>
  <div class="tags"><span class="tag">${esc(s.dates)}</span><span class="tag">${esc(s.dur)}</span>${s.flag ? `<span class="tag warn">${esc(s.flag)}</span>` : ""}</div>
  <div class="how">${esc(s.how)}</div><p class="lead">${esc(s.lead)}</p>
  ${s.todo ? todoHTML(s) : ""}
  <ul class="list">${s.sights.map(t => `<li data-id="${t.id}" tabindex="0"><span class="th">${ART.draw(t.id, false)}</span><span><b>${esc(t.ru)}</b><small>${esc(t.en)}</small><span class="pri ${t.p}">${PRI[t.p]}</span></span><span class="go">›</span></li>`).join("")}</ul>
  <div class="tip">${esc(s.tip)}</div></div>`;
  fillPhoto(body.querySelector("#ph"), s);
  body.querySelectorAll(".list li").forEach(li => {
    li.onclick = () => openSight(li.dataset.id, true);
    li.onkeydown = e => { if (e.key === "Enter") openSight(li.dataset.id, true); };
    fillThumb(li.querySelector(".th"), SIGHT[li.dataset.id]);
  });
  wireTodo(); sheet.classList.add("open"); document.body.classList.add("sheet-open"); body.scrollTop = 0;
  if (fly) {
    const pts = [s.ll].concat(s.sights.filter(t => t.p !== "transport" && !t.far).map(t => t.ll));
    const lo = pts.map(p => p[0]), la = pts.map(p => p[1]);
    map.fitBounds([[Math.min(...lo) - .02, Math.min(...la) - .02], [Math.max(...lo) + .02, Math.max(...la) + .02]],
      { padding: pad(), maxZoom: s.zoom, duration: 1100 });
  }
}
function openSight(id, fly) {
  const t = SIGHT[id], s = t.stop; ACTIVE_STOP = s.id; setActive(s.id); updatePins();
  body.innerHTML = `<div class="photo" id="ph">${ART.draw(id)}</div>
  <div class="sb"><h2>${esc(t.ru)}</h2><div class="en">${esc(t.en)} · ${esc(s.ru)}</div><span class="pri ${t.p}">${PRI[t.p]}</span>
  <p class="lead">${esc(t.d)}</p>
  <a class="ext" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(t.en + " " + (s.id === "nhatrang" ? "Vietnam" : "Philippines"))}" target="_blank" rel="noopener">Ещё фото ↗</a>
  <a class="ext" href="https://www.google.com/maps/search/?api=1&query=${t.ll[1]},${t.ll[0]}" target="_blank" rel="noopener">Открыть в Google Maps ↗</a><br>
  <button class="back">← ${esc(s.ru)}</button></div>`;
  fillPhoto(body.querySelector("#ph"), t);
  body.querySelector(".back").onclick = () => openStop(s.id, true);
  sheet.classList.add("open"); document.body.classList.add("sheet-open"); body.scrollTop = 0;
  if (fly) map.flyTo({ center: t.ll, zoom: Math.max(map.getZoom(), (s.zoom || 11) + 1.5), padding: pad(), duration: 1100 });
}
function closeSheet() { sheet.classList.remove("open"); document.body.classList.remove("sheet-open"); ACTIVE_STOP = null; setActive(null); updatePins(); }
document.getElementById("close").onclick = closeSheet;
addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });
})();
