import { VIDEO_SERIES } from '../content/publicContent';

export default function Videos() {
  return (
    <div className="page-shell page-enter">
      <section className="page-hero">
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            <div className="page-kicker">Videos</div>
            <h1>Teaching resources you can revisit, share, and learn from.</h1>
            <p>
              Our video library extends classroom learning with accessible biblical teaching for churches, leaders, and students.
            </p>
          </div>
          <aside className="page-hero-panel">
            <strong>Resource Focus</strong>
            <p>Short-form teaching, lecture highlights, and pastoral conversations that support ongoing study.</p>
            <span>Designed for repeat learning</span>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface">
          <div className="section-header">
            <div className="section-eyebrow">Featured Library</div>
            <h2 className="section-title section-title-dark">A growing collection of teaching for church-based formation.</h2>
            <p className="section-sub">
              These sessions are intended to help students continue learning beyond the classroom and bring truth back into ministry contexts.
            </p>
          </div>

          <div className="card-grid">
            {VIDEO_SERIES.map((video) => (
              <article className="video-card-clean" key={video.title}>
                <div className="video-thumb-clean">▶</div>
                <span className="card-tag">{video.meta}</span>
                <strong>{video.title}</strong>
                <p>{video.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface split-section">
          <div className="about-copy">
            <div className="section-eyebrow">Built for Access</div>
            <h2>Content that supports both personal study and church learning environments.</h2>
            <p>
              We aim for a media experience that is simple to navigate, easy to revisit, and useful for discipleship in
              real ministry settings.
            </p>
            <div className="about-stack">
              <div className="about-card">
                <strong>Lecture-based teaching</strong>
                <p>Doctrine-centered sessions that help students review important concepts at their own pace.</p>
              </div>
              <div className="about-card">
                <strong>Pastoral insight</strong>
                <p>Practical conversations that bridge theological understanding with shepherding and church life.</p>
              </div>
            </div>
          </div>

          <aside className="info-panel">
            <div className="section-eyebrow">Ongoing Library</div>
            <h3>More teaching resources can be added here over time.</h3>
            <p>
              This page is set up as a dedicated media destination, so future sermons, course videos, and ministry talks
              can be added without overcrowding the homepage.
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
