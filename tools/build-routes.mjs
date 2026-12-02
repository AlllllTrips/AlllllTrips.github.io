// Пересчёт линий маршрута: node tools/build-routes.mjs
// Наземные отрезки строятся по дорогам OpenStreetMap (публичный OSRM), самолёты — прямая (дуга большого круга),
// паром — по точкам из data.js. Результат: routes.js, сайт к сервису маршрутов не обращается.
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("..", import.meta.url);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL("data.js", root), "utf8"), ctx);
const { legs } = ctx.window.TRIP;

const R = 6371;
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
function km(a, b) {
  const [l1, p1, l2, p2] = [rad(a[0]), rad(a[1]), rad(b[0]), rad(b[1])];
  const h = Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin((l2 - l1) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const lineKm = c => c.slice(1).reduce((s, p, i) => s + km(c[i], p), 0);
// дуга большого круга, 64 точки
function greatCircle(a, b, n = 64) {
  const [l1, p1, l2, p2] = [rad(a[0]), rad(a[1]), rad(b[0]), rad(b[1])];
  const d = km(a, b) / R, out = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n, A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    const z = A * Math.sin(p1) + B * Math.sin(p2);
    out.push([deg(Math.atan2(y, x)), deg(Math.atan2(z, Math.hypot(x, y)))]);
  }
  return out;
}
// плавная линия через точки парома (Catmull-Rom)
function smooth(pts, per = 8) {
  const out = [], P = i => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < per; s++) {
    const t = s / per, [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    out.push([0, 1].map(k => .5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t ** 3)));
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const round = c => c.map(([x, y]) => [+x.toFixed(5), +y.toFixed(5)]);

const out = [];
for (const [i, leg] of legs.entries()) {
  let coords;
  if (leg.kind === "land") {
    const q = leg.pts.map(p => p.join(",")).join(";");
    const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${q}?overview=full&geometries=geojson`).then(r => r.json());
    if (r.code !== "Ok") throw new Error(`отрезок ${i} (${leg.from} → ${leg.at}): ${r.code} ${r.message || ""}`);
    coords = r.routes[0].geometry.coordinates;
    // прореживаем: оставляем точку, если она дальше 120 м от предыдущей оставленной
    let last = coords[0];
    coords = coords.filter((p, j) => {
      if (j === 0 || j === coords.length - 1 || km(p, last) > 0.12) { last = p; return true; }
      return false;
    });
    coords = [leg.pts[0], ...coords, leg.pts[leg.pts.length - 1]];
    await new Promise(r => setTimeout(r, 1100)); // не чаще раза в секунду
  } else if (leg.kind === "air") coords = greatCircle(leg.pts[0], leg.pts[1]);
  else coords = smooth(leg.pts);
  coords = round(coords);
  const k = Math.round(lineKm(coords));
  out.push({ km: k, coords });
  console.log(`${i + 1}. ${leg.kind.padEnd(4)} ${leg.from} → ${leg.at}: ${k} км, ${coords.length} точек`);
}
// ---------- дорога от жилья (base остановки) до каждого места ----------
async function osrm(profile, a, b) {
  const host = profile === "foot" ? "https://routing.openstreetmap.de/routed-foot/route/v1/foot" : "https://router.project-osrm.org/route/v1/driving";
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch(`${host}/${a.join(",")};${b.join(",")}?overview=full&geometries=geojson`).then(r => r.json());
      await new Promise(r => setTimeout(r, 1100));
      if (r.code === "Ok") return r.routes[0];
      return null;
    } catch (e) { await new Promise(r => setTimeout(r, 3000 * (k + 1))); }
  }
  return null;
}
function thin(coords) {
  let last = coords[0];
  return coords.filter((p, j) => { if (j === 0 || j === coords.length - 1 || km(p, last) > 0.05) { last = p; return true; } return false; });
}
const SR = {};
for (const s of ctx.window.TRIP.stops) {
  if (!s.base) continue;
  for (const t of s.sights) {
    if (t.noroute) continue;
    const dest = t.via ? t.via.pier : t.ll, r = {};
    if (km(s.base, dest) > 0.3) {
      const road = await osrm("car", s.base, dest);
      if (road) r.road = { coords: round(thin([s.base, ...road.geometry.coordinates, dest])), km: +(road.distance / 1000).toFixed(1), min: Math.round(road.duration / 60) };
      else r.road = { coords: [s.base, dest], km: +km(s.base, dest).toFixed(1), min: null };
    }
    if (t.via) {
      let c = t.via.path ? [t.via.pier, ...t.via.path, t.ll] : [t.via.pier, t.ll];
      if (t.via.mode === "walk") { const w = await osrm("foot", t.via.pier, t.ll); if (w) c = thin([t.via.pier, ...w.geometry.coordinates, t.ll]); }
      const k = lineKm(c);
      const speed = { boat: 18, walk: 4, trek: 3, view: 1 }[t.via.mode];
      r.last = { mode: t.via.mode, coords: round(c), km: +k.toFixed(1), min: Math.round(k / speed * 60) };
    }
    if (r.road || r.last) SR[t.id] = r;
    console.log(`  ${s.id}/${t.id}: ${r.road ? r.road.km + " км по дороге" : "рядом"}${r.last ? ` + ${r.last.mode} ${r.last.km} км` : ""}`);
  }
}

writeFileSync(new URL("routes.js", root),
  "// Сгенерировано tools/build-routes.mjs — не править руками.\nwindow.ROUTES = " + JSON.stringify(out) + ";\nwindow.SIGHT_ROUTES = " + JSON.stringify(SR) + ";\n");
console.log("routes.js записан");
