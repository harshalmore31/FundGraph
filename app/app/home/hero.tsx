import { MARKET_LEGEND, SOURCE_BADGES, marketCells } from "./data";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">SOURCE-BACKED FUND-MARKET INTELLIGENCE</div>
        <h1>
          FundGraph is intelligence for the teams that win fund-services mandates.{" "}
          <span className="dim">
            Know which account changed, what the evidence says, and which one deserves
            investigation now.
          </span>
        </h1>
        <div className="hero-ctas">
          <a className="btn btn-lg btn-solid" href="#">Book an 8-week pilot</a>
          <a className="btn btn-lg btn-ghost" href="#">See a live signal</a>
        </div>
        <div className="hero-sources">
          <span className="label">Built on</span>
          {SOURCE_BADGES.map(s => (
            <span key={s} className="badge">{s}</span>
          ))}
        </div>
      </div>
      <div className="hero-panel">
        <div className="panel-head">
          <span className="title">The monitored universe</span>
          <span className="meta">US · Aug 2026</span>
        </div>
        <div className="market-grid">
          {marketCells().map((cls, i) => (
            <div key={i} className={cls || undefined} />
          ))}
        </div>
        <div className="market-legend">
          {MARKET_LEGEND.map(l => (
            <div key={l.k} className="cell">
              <div className="legend-key">
                <span className={`swatch ${l.swatch}`} />
                <span className="k">{l.k}</span>
              </div>
              <div className="legend-v">{l.v}</div>
              <div className="legend-n">{l.n}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
