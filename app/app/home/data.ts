export type IconName = "chat" | "bars" | "lines" | "book" | "dot" | "ring";

export type IconPart = { w: number; h: number; round?: boolean; border?: boolean };

export const ICONS: Record<IconName, IconPart[]> = {
  chat: [{ w: 11, h: 9, border: true }],
  bars: [{ w: 3, h: 4 }, { w: 3, h: 8 }, { w: 3, h: 11 }],
  lines: [{ w: 11, h: 1.5 }, { w: 11, h: 1.5 }, { w: 6, h: 1.5 }],
  book: [{ w: 9, h: 11, border: true }],
  dot: [{ w: 6, h: 6, round: true }],
  ring: [{ w: 9, h: 9, round: true, border: true }]
};

export type NavItem = { label: string; icon: IconName; count?: string; on?: boolean };

export const NAV_GROUPS: { header?: string; items: NavItem[] }[] = [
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

export type Signal = {
  name: string; short: string; fam: string; source: string;
  conf: string; observed: string;
  state?: string; tone?: "gr" | "am"; alt?: boolean; confAm?: boolean;
};

export const FEED_DAYS: { label: string; n: string; items: Signal[] }[] = [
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

export const APP_STATS = [
  { v: "18", k: "verified this week" },
  { v: "11", k: "high confidence" },
  { v: "3", k: "held for review", tone: "am" },
  { v: "4", k: "accepted", tone: "gr" }
];

export const APP_CHIPS = [
  { label: "All signals", n: "18", on: true },
  { label: "New offering", n: "5" },
  { label: "Fund movement", n: "4" },
  { label: "Provider change", n: "5" },
  { label: "Registration", n: "4" }
];

export const SOURCE_BADGES = ["Form ADV", "IAPD", "EDGAR Form D", "Form ADV-W", "FCA Register"];

export const MARKET_LEGEND = [
  { swatch: "swatch-none", k: "Advisers and funds on the register", v: "22,932", n: "RIAs and ERAs, US, Dec 2025" },
  { swatch: "swatch-book", k: "In your monitored book", v: "612", n: "US private credit prospects" },
  { swatch: "swatch-changed", k: "Changed this week", v: "18", n: "verified, evidence attached" }
];

export type PillarRow = { hue: string; k: string; v: string; vTone?: string };

export const PILLARS: { head: string; meta: string; title: string; desc: string; rows: PillarRow[] }[] = [
  { head: "Books", meta: "6 active", title: "Monitored Books",
    desc: "Your prospect and client accounts, resolved to the register and watched continuously. Not a list you export once.",
    rows: [
      { hue: "hue-bl", k: "US private credit", v: "18" },
      { hue: "hue-gr", k: "Client coverage", v: "6" },
      { hue: "hue-am", k: "ERA watchlist", v: "9" },
      { hue: "hue-vi", k: "Competitor movement", v: "11" },
      { hue: "hue-bl", k: "Cayman launches", v: "4", vTone: "v-f3" }
    ] },
  { head: "Evidence · Anvil Point", meta: "match 0.94", title: "Evidence Ledger",
    desc: "Every change carries its source, its before and after, three separate dates, and a confidence you can argue with.",
    rows: [
      { hue: "hue-vi", k: "Field", v: "ADV 7.B.1" },
      { hue: "hue-f3", k: "Source published", v: "21 Aug" },
      { hue: "hue-f3", k: "Appears effective", v: "01 Jul" },
      { hue: "hue-f3", k: "First observed", v: "27 Aug" },
      { hue: "hue-gr", k: "Analyst review", v: "accepted", vTone: "v-gr" }
    ] },
  { head: "Fund Market Pulse", meta: "Q3 2026", title: "Activity Indices",
    desc: "Published methodologies for formation, distribution, provider share and complexity — free, and defined in the open.",
    rows: [
      { hue: "hue-gr", k: "Fund Formation", v: "142", vTone: "v-gr" },
      { hue: "hue-am", k: "Cross-Border Distribution", v: "97", vTone: "v-am" },
      { hue: "hue-vi", k: "Provider Share", v: "118" },
      { hue: "hue-bl", k: "Manager Expansion", v: "131" },
      { hue: "hue-f3", k: "Coverage note", v: "8.4% none", vTone: "v-f3" }
    ] }
];

export const NAV_SIDE_ITEMS = ["Market Pulse", "Signal Feed", "Monitored Book", "Methodology"];

export const PROMPTS = [
  "Which accounts changed administrator this quarter?",
  "Launches we saw before the ADV amendment",
  "Which clients added a jurisdiction?"
];

export const NAV_CARDS = [
  { t: "This week in your book", k: "Digest", d: "18 verified signals, 11 high confidence." },
  { t: "How evidence works", k: "Guide", d: "Three dates, before and after, confidence." },
  { t: "Prompts for BD teams", k: "Guide", d: "Twelve questions that map to coverage work." }
];

export const FOOTER_COLS = [
  { h: "Product", items: ["Signal Feed", "Opportunity Book", "Evidence Ledger", "Navigator", "Fund Market Pulse"] },
  { h: "Solutions", items: ["Fund administrators", "Third-party ManCos", "Client coverage", "Strategy & data teams"] },
  { h: "Data & methods", items: ["Source coverage", "Method versions", "Confidence model", "Review thresholds", "API documentation"] },
  { h: "Company", items: ["About", "Research", "Pilot programme", "Careers", "Contact"] }
];

export const SOCIALS = ["in", "X", "yt"];

export function marketCells(): ("" | "in-book" | "changed")[] {
  return Array.from({ length: 160 }, (_, i) => {
    const r = Math.floor(i / 20);
    const c = i % 20;
    const inBook = (r * 7 + c * 3) % 11 < 4;
    const changed = inBook && (r * 5 + c * 13) % 17 < 2;
    return changed ? "changed" : inBook ? "in-book" : "";
  });
}
