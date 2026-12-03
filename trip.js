// Общее для главной и страниц стран: страны, даты, прогресс чек-листа.
window.TRIPX = (() => {
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const day = d => new Date(d + "T00:00:00");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? b : c;
  const M = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  const fmt = s => { const d = day(s); return `${d.getDate()} ${M[d.getMonth()]}`; };
  const COUNTRY = {
    ph: { name: "Филиппины", from: "2026-12-11", to: "2027-01-09", dates: "11 дек – 9 янв", photo: "img/w-el-nido-palawan.jpg",
      short: "29 дней, 8 остановок: Манила, Палаван, Пинатубо, Тагайтай", checks: "ph" },
    vn: { name: "Вьетнам", from: "2027-01-09", to: "2027-01-28", dates: "с 9 янв, если полетишь", photo: "img/w-nha-trang.jpg",
      short: "Нячанг: море и отдых, без визы до 30 дней. Лететь или остаться на Филиппинах — решишь там", checks: "vn" }
  };
  const ORDER = ["ph", "vn"];
  // флаги рисуем сами: эмодзи-флаги на Windows показываются буквами
  const star = (cx, cy, R, r) => Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r : R; return `${(cx + Math.cos(a) * q).toFixed(1)},${(cy + Math.sin(a) * q).toFixed(1)}`; }).join(" ");
  const rays = Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4; return `<line x1="${180 + Math.cos(a) * 62}" y1="${300 + Math.sin(a) * 62}" x2="${180 + Math.cos(a) * 105}" y2="${300 + Math.sin(a) * 105}" stroke="#fcd116" stroke-width="18"/>`; }).join("");
  const FLAG = {
    ph: `<svg class="flag" viewBox="0 0 1200 600" aria-label="Флаг Филиппин"><rect width="1200" height="300" fill="#0038a8"/><rect y="300" width="1200" height="300" fill="#ce1126"/><path d="M0 0 519.6 300 0 600Z" fill="#fff"/>${rays}<circle cx="180" cy="300" r="52" fill="#fcd116"/><polygon points="${star(62, 72, 34, 13)}" fill="#fcd116"/><polygon points="${star(62, 528, 34, 13)}" fill="#fcd116"/><polygon points="${star(440, 300, 34, 13)}" fill="#fcd116"/></svg>`,
    vn: `<svg class="flag" viewBox="0 0 900 600" aria-label="Флаг Вьетнама"><rect width="900" height="600" fill="#da251d"/><polygon points="${star(450, 310, 180, 69)}" fill="#ffff00"/></svg>`
  };
  let st = {}; try { st = JSON.parse(localStorage.getItem("checks") || "{}"); } catch (e) {}
  const items = c => (window.CHECKS || []).filter(g => (g.c || "ph") === c).flatMap(g => g.items);
  const progress = c => { const C = COUNTRY[c]; if (!C.checks) return null; const all = items(C.checks);
    return { all: all.length, done: all.filter(i => st[i.id]).length, late: all.filter(i => !st[i.id] && i.by && day(i.by) < today).length }; };
  // ближайшие несделанные: сначала просроченные и с ближайшим сроком
  const nextUp = (c, n = 4) => items(c).filter(i => !st[i.id]).sort((a, b) => (a.by || "9").localeCompare(b.by || "9")).slice(0, n);
  const due = by => { if (!by) return ""; const d = Math.round((day(by) - today) / 864e5);
    return `<span class="due ${d < 0 ? "late" : d <= 3 ? "soon" : ""}">${d < 0 ? "просрочено" : d === 0 ? "сегодня" : d === 1 ? "завтра" : "до " + fmt(by)}</span>`; };
  return { FLAG, esc, day, today, plural, fmt, COUNTRY, ORDER, progress, nextUp, due, checked: id => !!st[id] };
})();
