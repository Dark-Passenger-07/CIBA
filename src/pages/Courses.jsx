import { Link } from 'react-router-dom';
import { COURSE_PROGRAMS } from '../content/publicContent';

export default function Courses() {
  return (
    <div className="page-shell page-enter">
      <section className="page-hero">
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            <div className="page-kicker">Courses</div>
            <h1>Structured training for biblical depth and faithful ministry.</h1>
            <p>
              Our programs are designed to meet students at different stages, from foundational discipleship to
              advanced ministry preparation.
            </p>
          </div>
          <aside className="page-hero-panel">
            <strong>Learning Path</strong>
            <p>Study Scripture deeply, grow in doctrine, and develop the wisdom needed to serve Christ and His Church well.</p>
            <span>Three progressive program tracks</span>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface">
          <div className="section-header">
            <div className="section-eyebrow">Programs</div>
            <h2 className="section-title section-title-dark">Courses built with clarity, sequence, and purpose.</h2>
            <p className="section-sub">
              Each program combines doctrinal instruction, guided learning, and practical formation for local church life.
            </p>
          </div>

          <div className="card-grid">
            {COURSE_PROGRAMS.map((program) => (
              <article className="content-card" key={program.name}>
                <div className="content-card-top">
                  <strong>{program.name}</strong>
                  <span className="card-tag">{program.audience}</span>
                </div>
                <p>{program.summary}</p>
                <ul className="content-list">
                  {program.modules.map((module) => (
                    <li key={module}>{module}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface split-section">
          <div>
            <div className="section-eyebrow">What to Expect</div>
            <h2 className="page-block-title">A classroom experience that stays connected to the life of the church.</h2>
            <p className="page-block-copy">
              CIBA courses are designed to strengthen conviction, improve biblical understanding, and help students serve
              with maturity in their homes, churches, and ministries.
            </p>
            <div className="stats-row">
              <div className="mini-card">
                <span>Format</span>
                <strong>Guided cohorts</strong>
                <p>Structured classes with discussion, reading, and reflection.</p>
              </div>
              <div className="mini-card">
                <span>Focus</span>
                <strong>Doctrinal depth</strong>
                <p>Clear theological formation grounded in Scripture.</p>
              </div>
              <div className="mini-card">
                <span>Outcome</span>
                <strong>Faithful service</strong>
                <p>Training aimed at discipleship, leadership, and mission.</p>
              </div>
            </div>
          </div>

          <aside className="info-panel">
            <div className="section-eyebrow">Next Step</div>
            <h3>Begin your study journey with confidence.</h3>
            <p>
              Whether you are preparing for ministry or simply want deeper biblical understanding, there is a clear path
              forward at CIBA.
            </p>
            <div className="section-cta">
              <Link to="/login" className="btn-primary">
                Enroll Now
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
