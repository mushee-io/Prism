const stats = [
  { value: "Structured", label: "from raw asset documents" },
  { value: "Verified", label: "through AI-driven readiness checks" },
  { value: "Auditable", label: "with on-chain proof trails" },
  { value: "Monitorable", label: "across the asset lifecycle" },
];

const pillars = [
  {
    title: "Document intelligence",
    text: "Ingest legal records, financial statements, title documents, invoices, and supporting files into a clean structured asset layer.",
  },
  {
    title: "Readiness scoring",
    text: "Assess whether an asset package is complete, reliable, and suitable for issuance, financing, or further diligence.",
  },
  {
    title: "Disclosure output",
    text: "Generate clear investor-facing summaries with asset metadata, risk notes, verification markers, and supporting context.",
  },
  {
    title: "Lifecycle visibility",
    text: "Track updates after issuance including payments, reserves, collateral changes, and material asset events.",
  },
];

const stack = [
  "Issuer onboarding",
  "Document intelligence",
  "Asset readiness engine",
  "Disclosure generator",
  "On-chain proof layer",
  "Lifecycle monitoring",
];

const useCases = [
  {
    title: "Invoice finance",
    text: "Verify receivables, supporting documents, and repayment status before funding or tokenization.",
  },
  {
    title: "Private credit",
    text: "Track borrower obligations, collateral status, covenant events, and ongoing reporting.",
  },
  {
    title: "Commodities",
    text: "Create transparent digital representations of inventory, reserves, and asset-backed commodity positions.",
  },
  {
    title: "Real estate",
    text: "Organize title records, valuations, income data, and disclosures into investor-ready asset pages.",
  },
];

const whyNow = [
  "RWA adoption is accelerating across private credit, receivables, and tokenized asset platforms.",
  "Trust, standardization, and reporting are still fragmented across many real-world asset workflows.",
  "Mushee Prism closes that gap with AI-native verification, disclosures, and lifecycle monitoring.",
];

const benefits = [
  "Institutional-grade clarity",
  "Higher trust for issuers",
  "Faster diligence workflows",
  "Cleaner investor disclosures",
  "Persistent proof infrastructure",
  "Continuous asset visibility",
];

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export default function HomePage() {
  return (
    <main className="page-shell">
      <div className="background-grid" />
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <header className="site-header container">
        <a href="#top" className="brand">
          <div className="brand-mark" />
          <div>
            <div className="brand-kicker">Mushee</div>
            <div className="brand-name">Prism</div>
          </div>
        </a>

        <nav className="nav-links">
          <a href="#product">Product</a>
          <a href="#stack">Stack</a>
          <a href="#use-cases">Use cases</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="top" className="hero container">
        <div className="hero-copy">
          <div className="eyebrow">AI-powered infrastructure for real-world assets</div>
          <h1>The intelligence layer for real-world assets.</h1>
          <p className="hero-text">
            Mushee Prism helps issuers, lenders, and tokenization platforms transform fragmented off-chain documents into structured, investor-ready, auditable asset infrastructure. From verification to disclosure to lifecycle monitoring, Prism brings clarity to how RWAs move on-chain.
          </p>

          <div className="cta-row">
            <a className="btn btn-primary" href="https://mushee.xyz/" target="_blank" rel="noreferrer">
              Visit Mushee
            </a>
            <a className="btn btn-secondary" href="https://x.com/mushee_io" target="_blank" rel="noreferrer">
              Follow on X
            </a>
          </div>

          <div className="stats-grid">
            {stats.map((item) => (
              <Card key={item.label}>
                <div className="stat-value">{item.value}</div>
                <div className="stat-label">{item.label}</div>
              </Card>
            ))}
          </div>
        </div>

        <div className="hero-panel-wrap">
          <Card className="hero-panel outer-panel">
            <div className="inner-panel">
              <div className="panel-top">
                <div>
                  <div className="micro-label">Asset overview</div>
                  <h2>Trade receivables pool</h2>
                </div>
                <span className="status-pill">Verified flow</span>
              </div>

              <div className="hero-mini-grid">
                <Card className="soft-panel">
                  <div className="micro-label">Readiness score</div>
                  <div className="score">86</div>
                  <p>Strong documentation coverage with minor legal clarifications pending.</p>
                </Card>

                <Card className="soft-panel">
                  <div className="micro-label">Risk signals</div>
                  <div className="signal-list">
                    <div><span>Jurisdiction check</span><b className="ok">Clear</b></div>
                    <div><span>Reserve reporting</span><b className="warn">Review</b></div>
                    <div><span>Payment trail</span><b className="ok">Tracked</b></div>
                  </div>
                </Card>
              </div>

              <Card className="soft-panel timeline-panel">
                <div className="timeline-head">
                  <span className="micro-label">On-chain proof timeline</span>
                  <span className="muted-text">Live audit trail</span>
                </div>
                <div className="timeline-list">
                  <div><span>Issuer onboarding completed</span><span>Block logged</span></div>
                  <div><span>Document package hashed</span><span>Proof stored</span></div>
                  <div><span>Disclosure page generated</span><span>Ready</span></div>
                </div>
              </Card>
            </div>
          </Card>
        </div>
      </section>

      <section className="trust-strip container">
        <div className="trust-item">
          <span className="trust-number">01</span>
          <span className="trust-text">Asset verification workflows</span>
        </div>
        <div className="trust-item">
          <span className="trust-number">02</span>
          <span className="trust-text">Investor disclosure outputs</span>
        </div>
        <div className="trust-item">
          <span className="trust-number">03</span>
          <span className="trust-text">On-chain proof infrastructure</span>
        </div>
        <div className="trust-item">
          <span className="trust-number">04</span>
          <span className="trust-text">Continuous asset monitoring</span>
        </div>
      </section>

      <section id="product" className="section container">
        <div className="section-head">
          <div className="section-kicker">Product</div>
          <h2>One layer for RWA intelligence, trust, and monitoring.</h2>
          <p>
            Mushee Prism helps issuers, lenders, and tokenization platforms move from raw off-chain information to investor-grade on-chain asset infrastructure.
          </p>
        </div>

        <div className="four-grid">
          {pillars.map((item) => (
            <Card key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container why-now-grid">
          <div className="section-head compact-head">
            <div className="section-kicker">Why now</div>
            <h2>RWA growth needs better trust infrastructure.</h2>
            <p>
              Tokenization alone is not enough. Better data quality, stronger disclosures, and auditable monitoring are what make real-world assets usable on-chain.
            </p>
          </div>

          <div className="three-stack">
            {whyNow.map((item, index) => (
              <Card key={item} className="why-card">
                <div className="step-number">0{index + 1}</div>
                <p>{item}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" className="section container stack-grid">
        <div className="section-head compact-head">
          <div className="section-kicker">Stack</div>
          <h2>A modular stack for bringing RWAs on-chain.</h2>
          <p>
            Designed for documentation, trust signals, disclosures, and continuous asset visibility across the full lifecycle.
          </p>
        </div>

        <div className="two-grid">
          {stack.map((item, index) => (
            <Card key={item} className="stack-card">
              <div className="step-number">0{index + 1}</div>
              <h3>{item}</h3>
            </Card>
          ))}
        </div>
      </section>

      <section id="use-cases" className="section container">
        <div className="section-head use-case-head">
          <div className="section-kicker">Use cases</div>
          <h2>Built for serious asset workflows.</h2>
          <p>
            Start with one vertical or expand across multiple RWA categories without changing the trust and verification core.
          </p>
        </div>

        <div className="two-grid">
          {useCases.map((item) => (
            <Card key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="section container">
        <Card className="benefit-shell">
          <div className="benefit-intro">
            <div className="section-kicker">Why Mushee Prism</div>
            <h2>Purpose-built to scale trust in on-chain assets.</h2>
            <p>
              The opportunity is not just tokenization. The real unlock is better verification, cleaner data, stronger disclosures, and ongoing transparency after issuance.
            </p>
          </div>

          <div className="benefit-grid">
            {benefits.map((item) => (
              <Card key={item} className="benefit-card">
                {item}
              </Card>
            ))}
          </div>
        </Card>
      </section>

      <section id="contact" className="section container footer-cta-section">
        <Card className="footer-cta">
          <div>
            <div className="section-kicker">Contact</div>
            <h2>Build trusted RWA infrastructure with Mushee Prism.</h2>
            <p>
              Explore the Mushee ecosystem, follow updates, and use this page as the basis for your grant and demo narrative.
            </p>
          </div>
          <div className="cta-row footer-buttons">
            <a className="btn btn-primary" href="https://mushee.xyz/" target="_blank" rel="noreferrer">
              mushee.xyz
            </a>
            <a className="btn btn-secondary" href="https://x.com/mushee_io" target="_blank" rel="noreferrer">
              @mushee_io
            </a>
          </div>
        </Card>
      </section>
    </main>
  );
}
