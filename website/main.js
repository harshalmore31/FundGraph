const THEME_KEY = "fg-theme";

const ICONS = {
  chat: [{ w: 11, h: 9, border: true }],
  bars: [{ w: 3, h: 4 }, { w: 3, h: 8 }, { w: 3, h: 11 }],
  lines: [{ w: 11, h: 1.5 }, { w: 11, h: 1.5 }, { w: 6, h: 1.5 }],
  book: [{ w: 9, h: 11, border: true }],
  dot: [{ w: 6, h: 6, round: true }],
  ring: [{ w: 9, h: 9, round: true, border: true }]
};

const NAV_GROUPS = [
  { items: [
    { label: "Navigator", icon: "chat" },
    { label: "Market Pulse", icon: "bars" },
    { label: "Signal Feed", icon: "lines", count: "18", on: true },
    { label: "Monitored Book", icon: "book", count: "612" }
  ] },
  { header: "Books", items: [
    { label: "US private credit", icon: "dot", count: "612" },
    { label: "Client coverage", icon: "dot", count: "148" },
    { label: "ERA watchlist", icon: "dot", count: "284" }
  ] },
  { header: "Data", items: [{ label: "Methodology", icon: "ring" }] }
];

const FEED_DAYS = [
  { label: "Today · 30 August", n: "2 signals", items: [
    { name: "Kestrel Ridge Capital", short: "Form D filed — third private-credit fund, $450m target", fam: "New offering", source: "EDGAR Form D", conf: "0.96", observed: "28 Aug", state: "New", tone: "gr" },
    { name: "Anvil Point Partners", short: "Administrator replaced on 4 of 6 funds", fam: "Provider change", source: "Form ADV", conf: "0.94", observed: "27 Aug", alt: true }
  ] },
  { label: "Friday · 29 August", n: "2 signals", items: [
    { name: "Sable Creek Advisors", short: "Fund count 3 → 7; gross assets $1.2b → $3.8b", fam: "Fund movement", source: "Form ADV", conf: "0.91", observed: "26 Aug" },
    { name: "Meridian Bluff Management", short: "ERA → registered adviser; two new offices", fam: "Registration", source: "IAPD", conf: "0.88", observed: "25 Aug", confAm: true }
  ] },
  { label: "Earlier this week", n: "2 signals", items: [
    { name: "Halcyon Row Capital", short: "Form ADV-W filed — full withdrawal, 2 funds affected", fam: "Withdrawal", source: "Form ADV-W", conf: "0.97", observed: "24 Aug", state: "Client", tone: "am" },
    { name: "Pinehurst Alternative Advisors", short: "First non-US fund domicile reported (Cayman)", fam: "Fund movement", source: "Form ADV", conf: "0.86", observed: "21 Aug", state: "In review", tone: "am", confAm: true }
  ] }
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function currentTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "light" || t === "dark") return t;
  } catch (e) {}
  return "dark";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  document.querySelector(".theme-toggle").textContent =
    theme === "dark" ? "DARK ⇄ LIGHT" : "LIGHT ⇄ DARK";
}

function renderMarketGrid() {
  const grid = document.querySelector(".market-grid");
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 160; i++) {
    const r = Math.floor(i / 20);
    const c = i % 20;
    const inBook = (r * 7 + c * 3) % 11 < 4;
    const changed = inBook && (r * 5 + c * 13) % 17 < 2;
    const cell = el("div", changed ? "changed" : inBook ? "in-book" : "");
    frag.appendChild(cell);
  }
  grid.appendChild(frag);
}

function iconEl(name) {
  const box = el("div", name === "lines" ? "nav-icon col" : "nav-icon");
  for (const part of ICONS[name]) {
    const piece = el("div");
    piece.style.width = part.w + "px";
    piece.style.height = part.h + "px";
    piece.style.borderRadius = part.round ? "50%" : "1px";
    if (part.border) piece.style.border = "1.5px solid currentColor";
    else piece.style.background = "currentColor";
    box.appendChild(piece);
  }
  return box;
}

function renderAppNav() {
  const nav = document.querySelector(".app-nav");
  for (const g of NAV_GROUPS) {
    const group = el("div", "nav-group");
    if (g.header) group.appendChild(el("div", "nav-header", g.header));
    for (const item of g.items) {
      const row = el("div", item.on ? "nav-item on" : "nav-item");
      row.appendChild(iconEl(item.icon));
      row.appendChild(el("span", "nav-label", item.label));
      if (item.count) row.appendChild(el("span", "nav-count", item.count));
      group.appendChild(row);
    }
    nav.appendChild(group);
  }
}

function renderFeed() {
  const feed = document.querySelector(".feed");
  for (const day of FEED_DAYS) {
    const head = el("div", "day-head");
    head.appendChild(el("span", "label", day.label));
    head.appendChild(el("span", "n", day.n));
    feed.appendChild(head);
    for (const s of day.items) {
      const row = el("div", s.alt ? "feed-row alt" : "feed-row");
      const sig = el("div", "sig");
      const top = el("div", "sig-top");
      top.appendChild(el("span", s.tone ? "sig-dot " + s.tone : "sig-dot"));
      top.appendChild(el("span", "sig-name", s.name));
      if (s.state) top.appendChild(el("span", "state " + s.tone, s.state));
      sig.appendChild(top);
      sig.appendChild(el("div", "sig-short", s.short));
      row.appendChild(sig);
      row.appendChild(el("span", "sig-fam", s.fam));
      row.appendChild(el("span", "sig-src", s.source));
      row.appendChild(el("span", s.confAm ? "sig-conf am" : "sig-conf", s.conf));
      row.appendChild(el("span", "sig-obs", s.observed));
      feed.appendChild(row);
    }
  }
}

applyTheme(currentTheme());
document.querySelector(".theme-toggle").addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
});
renderMarketGrid();
renderAppNav();
renderFeed();
