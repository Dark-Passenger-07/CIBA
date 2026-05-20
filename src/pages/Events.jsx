import { EVENTS_LIST } from '../content/publicContent';

export default function Events() {
  return (
    <div className="page-shell page-enter">
      <section className="page-hero">
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            <div className="page-kicker">Events</div>
            <h1>Gatherings that deepen learning and strengthen fellowship.</h1>
            <p>
              Our events create space for teaching, conversation, prayer, and practical equipping for the work of ministry.
            </p>
          </div>
          <aside className="page-hero-panel">
            <strong>Event Rhythm</strong>
            <p>Conferences, workshops, and focused forums designed to serve pastors, leaders, and committed learners.</p>
            <span>Training beyond the classroom</span>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface">
          <div className="section-header">
            <div className="section-eyebrow">Upcoming</div>
            <h2 className="section-title section-title-dark">Planned moments for learning, renewal, and shared mission.</h2>
            <p className="section-sub">
              Each event is designed to connect theological formation with real ministry needs in the church.
            </p>
          </div>

          <div className="card-grid">
            {EVENTS_LIST.map((event) => (
              <article className="timeline-card" key={event.title}>
                <time>{event.month} {event.day} • {event.type}</time>
                <strong>{event.title}</strong>
                <p>{event.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface split-section">
          <div>
            <div className="section-eyebrow">How We Gather</div>
            <h2 className="page-block-title">Events with focused teaching and room for meaningful conversation.</h2>
            <p className="page-block-copy">
              We want each gathering to be thoughtfully paced, spiritually helpful, and useful for long-term ministry formation.
            </p>
            <div className="stats-row">
              <div className="mini-card">
                <span>Teaching</span>
                <strong>Biblical sessions</strong>
                <p>Clear exposition and doctrinal instruction from trusted leaders.</p>
              </div>
              <div className="mini-card">
                <span>Community</span>
                <strong>Shared fellowship</strong>
                <p>Intentional space for conversations, prayer, and encouragement.</p>
              </div>
              <div className="mini-card">
                <span>Application</span>
                <strong>Ministry relevance</strong>
                <p>Each event is designed to serve real needs in church life and leadership.</p>
              </div>
            </div>
          </div>

          <aside className="info-panel">
            <div className="section-eyebrow">Stay Connected</div>
            <h3>Watch for future event announcements.</h3>
            <p>
              New gatherings are added throughout the year to support pastoral development, theological reflection, and
              church strengthening across the region.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
