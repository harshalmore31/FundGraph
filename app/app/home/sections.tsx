import { FOOTER_COLS, PILLARS, SOCIALS } from "./data";

export function Pillars() {
  return (
    <section className="section pillars">
      <div className="eyebrow">WHAT YOU ACTUALLY GET</div>
      <h2>Three pillars of verified fund intelligence</h2>
      <div className="pillar-grid">
        {PILLARS.map(p => (
          <div key={p.title} className="pillar">
            <div className="pillar-frame">
              <div className="pillar-card">
                <div className="pillar-card-head">
                  <span className="t">{p.head}</span>
                  <span className="m">{p.meta}</span>
                </div>
                {p.rows.map(r => (
                  <div key={r.k} className="pillar-row">
                    <span className={`hue ${r.hue}`} />
                    <span className="k">{r.k}</span>
                    <span className={r.vTone ? `v ${r.vTone}` : "v"}>{r.v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="pillar-title">
              <span className="t">{p.title}</span>
              <span className="arrow">↗</span>
            </div>
            <div className="pillar-desc">{p.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FooterNav() {
  return (
    <section className="section footer-nav">
      <div className="footer-brand">
        <div className="name">FUNDGRAPH</div>
        <div className="blurb">
          A temporal, cross-register model of fund managers, funds, entities, providers
          and how they change.
        </div>
        <div className="follow">Follow</div>
        <div className="socials">
          {SOCIALS.map(s => <span key={s}>{s}</span>)}
        </div>
      </div>
      {FOOTER_COLS.map(col => (
        <div key={col.h} className="footer-col">
          <div className="h">{col.h}</div>
          {col.items.map(item => <a key={item} href="#">{item}</a>)}
        </div>
      ))}
    </section>
  );
}

export function FooterBar() {
  return (
    <footer className="footer-bar">
      <span>© 2026 FundGraph Intelligence Ltd</span>
      <span className="legal">
        Not legal or investment advice · Not real-time · Coverage and cadence published per source
      </span>
    </footer>
  );
}
