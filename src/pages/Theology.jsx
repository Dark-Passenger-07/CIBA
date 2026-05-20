import { THEOLOGY_PILLARS } from '../content/publicContent';

export default function Theology() {
  return (
    <div className="page-shell page-enter">
      <section className="page-hero">
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            <div className="page-kicker">Theology</div>
            <h1>Doctrine taught with reverence, clarity, and conviction.</h1>
            <p>
              Theology at CIBA is not abstract information. It is the disciplined study of God’s truth for worship,
              discipleship, and faithful ministry.
            </p>
          </div>
          <aside className="page-hero-panel">
            <strong>Core Emphasis</strong>
            <p>We aim to help students see how every doctrine connects to the whole counsel of God and the health of the Church.</p>
            <span>Scripture first, always</span>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface">
          <div className="section-header">
            <div className="section-eyebrow">Doctrinal Areas</div>
            <h2 className="section-title section-title-dark">A broad framework for understanding the Christian faith.</h2>
            <p className="section-sub">
              Our theology instruction is organized to help students think biblically, teach responsibly, and live faithfully.
            </p>
          </div>

          <div className="card-grid">
            {THEOLOGY_PILLARS.map((pillar) => (
              <article className="feature-card-clean" key={pillar.title}>
                <span className="card-tag">{pillar.subtitle}</span>
                <strong>{pillar.title}</strong>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface split-section">
          <div className="about-copy">
            <div className="section-eyebrow">Why It Matters</div>
            <h2>Sound theology shapes strong churches and steady disciples.</h2>
            <p>
              We believe doctrine should lead to worship, obedience, holiness, and gospel witness. The goal is not just
              knowledge accumulation, but faithful living under the authority of Christ.
            </p>
            <div className="about-stack">
              <div className="about-card">
                <strong>For teachers</strong>
                <p>Gain categories and confidence to handle Scripture carefully and teach with integrity.</p>
              </div>
              <div className="about-card">
                <strong>For church members</strong>
                <p>Grow in discernment, stability, and joy as you understand the truths that anchor the Christian life.</p>
              </div>
            </div>
          </div>

          <aside className="info-panel">
            <div className="section-eyebrow">Conviction</div>
            <h3>Truth is meant to transform.</h3>
            <p>
              Every doctrinal subject at CIBA is taught with the expectation that biblical truth will shape the heart,
              sharpen the mind, and strengthen the witness of the local church.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
