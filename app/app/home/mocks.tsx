import {
  APP_CHIPS, APP_STATS, FEED_DAYS, ICONS, NAV_CARDS, NAV_GROUPS,
  NAV_SIDE_ITEMS, PROMPTS, type IconName, type Signal
} from "./data";

function NavIcon({ name }: { name: IconName }) {
  return (
    <div className={name === "lines" ? "nav-icon col" : "nav-icon"}>
      {ICONS[name].map((p, i) => (
        <div
          key={i}
          style={{
            width: p.w,
            height: p.h,
            borderRadius: p.round ? "50%" : 1,
            border: p.border ? "1.5px solid currentColor" : undefined,
            background: p.border ? undefined : "currentColor"
          }}
        />
      ))}
    </div>
  );
}

function FeedRow({ s }: { s: Signal }) {
  return (
    <div className={s.alt ? "feed-row alt" : "feed-row"}>
      <div className="sig">
        <div className="sig-top">
          <span className={s.tone ? `sig-dot ${s.tone}` : "sig-dot"} />
          <span className="sig-name">{s.name}</span>
          {s.state && <span className={`state ${s.tone}`}>{s.state}</span>}
        </div>
        <div className="sig-short">{s.short}</div>
      </div>
      <span className="sig-fam">{s.fam}</span>
      <span className="sig-src">{s.source}</span>
      <span className={s.confAm ? "sig-conf am" : "sig-conf"}>{s.conf}</span>
      <span className="sig-obs">{s.observed}</span>
    </div>
  );
}

export function AppShowcase() {
  return (
    <section className="section showcase">
      <div className="showcase-head">
        <h2>
          One workspace for the whole coverage team.{" "}
          <span className="dim">
            Verified changes grouped by the day we observed them, with the evidence and
            the account brief one click away.
          </span>
        </h2>
      </div>
      <div className="window-wrap">
        <div className="window">
          <div className="window-bar">
            <div className="window-dots"><span /><span /><span /></div>
            <span className="window-url">app.fundgraph.io/signals</span>
          </div>
          <div className="app">
            <div className="app-side">
              <div className="app-brand">
                <span className="brand-mark sm" />
                <span className="name">FundGraph</span>
                <span className="kbd">&#8984;K</span>
              </div>
              <div className="app-nav">
                {NAV_GROUPS.map((g, gi) => (
                  <div key={gi} className="nav-group">
                    {g.header && <div className="nav-header">{g.header}</div>}
                    {g.items.map(item => (
                      <div key={item.label} className={item.on ? "nav-item on" : "nav-item"}>
                        <NavIcon name={item.icon} />
                        <span className="nav-label">{item.label}</span>
                        {item.count && <span className="nav-count">{item.count}</span>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="app-user">
                <span className="avatar">DO</span>
                <div>
                  <div className="name">Dara Okafor</div>
                  <div className="sub">Pilot · week 6 of 8</div>
                </div>
              </div>
            </div>
            <div className="app-main">
              <div className="app-toolbar">
                <span className="title">Signal Feed</span>
                <span className="range">week of 24–30 Aug</span>
                <span className="export">Export weekly digest</span>
              </div>
              <div className="app-stats">
                {APP_STATS.map(s => (
                  <div key={s.k} className="stat">
                    <div className="stat-line">
                      <span className={s.tone ? `stat-v ${s.tone}` : "stat-v"}>{s.v}</span>
                      <span className="stat-k">{s.k}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="app-chips">
                {APP_CHIPS.map(c => (
                  <span key={c.label} className={c.on ? "chip on" : "chip"}>
                    {c.label}
                    <span className="n">{c.n}</span>
                  </span>
                ))}
              </div>
              <div className="feed-cols">
                <span>Account and change</span>
                <span>Signal</span>
                <span>Source</span>
                <span className="r">Match</span>
                <span className="r">Observed</span>
              </div>
              <div className="feed">
                {FEED_DAYS.map(day => (
                  <div key={day.label} className="feed-day">
                    <div className="day-head">
                      <span className="label">{day.label}</span>
                      <span className="n">{day.n}</span>
                    </div>
                    {day.items.map(s => <FeedRow key={s.name} s={s} />)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NavigatorSection() {
  return (
    <section className="section nav-section">
      <div className="nav-head">
        <h2>
          Navigator is AI designed for fund-services teams.{" "}
          <span className="dim">
            Ask in plain language and get visible criteria, cited evidence, and a
            monitored book you keep — never an unsourced answer.
          </span>
        </h2>
      </div>
      <div className="nav-stage-wrap">
        <div className="nav-stage">
          <div className="nav-window">
            <div className="nav-side">
              <div className="nav-side-brand">
                <span className="mark" />
                <span className="name">FundGraph</span>
              </div>
              <div className="nav-side-item on"><span className="chat" />Navigator</div>
              {NAV_SIDE_ITEMS.map(label => (
                <div key={label} className="nav-side-item"><span className="sq" />{label}</div>
              ))}
            </div>
            <div className="nav-main">
              <div className="nav-main-head">
                <span className="t">Navigator</span>
                <span className="m">ask across your book · answers cite sources</span>
              </div>
              <div className="nav-center">
                <div className="nav-greet">Good afternoon, Dara.</div>
                <div className="ask">
                  <div className="ask-ph">Ask about an account, a fund, a provider or a change…</div>
                  <div className="ask-bar">
                    <span className="meta">Navigator</span>
                    <span className="meta">Sources: 4</span>
                    <span className="ask-send">↑</span>
                  </div>
                </div>
                <div className="prompts">
                  {PROMPTS.map(p => <span key={p} className="prompt">{p}</span>)}
                </div>
                <div className="nav-cards">
                  {NAV_CARDS.map(c => (
                    <div key={c.t} className="nav-card">
                      <div className="top"><span>{c.t}</span></div>
                      <div className="body">
                        <div className="k">{c.k}</div>
                        <div className="d">{c.d}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
