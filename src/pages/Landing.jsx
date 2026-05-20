import { Link } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  return (
    <div className="page-shell page-enter">
      <section className="home-hero">
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <div className="hero-kicker">Church of I AM Bible Academy</div>
            <h1>Equipping believers with biblical truth for life and ministry.</h1>
            <p>
              CIBA exists to form disciples, strengthen church leaders, and cultivate sound doctrine through careful,
              Christ-centered theological training.
            </p>
            <div className="hero-actions">
              <Link to="/courses" className="btn-primary">
                Explore Courses
              </Link>
              <Link to="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </div>

          <aside className="hero-verse-card">
            <p>"Your word is a lamp to my feet and a light to my path."</p>
            <span>Psalm 119:105</span>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface split-section">
          <div className="about-copy">
            <div className="section-eyebrow">About Us</div>
            <h2>Rooted in Scripture. Devoted to the health of the Church.</h2>
            <p>
              Church of I AM Bible Academy is a theological training ministry committed to helping believers grow in
              biblical understanding, spiritual maturity, and faithful service.
            </p>
            <p>
              We serve students, teachers, and ministry leaders by offering a learning environment that values clarity,
              conviction, and a deep love for the Word of God.
            </p>
          </div>

          <aside className="info-panel">
            <div className="section-eyebrow">Our Focus</div>
            <h3>Training that is both doctrinally careful and pastorally useful.</h3>
            <p>
              Our aim is to make theological study accessible, structured, and deeply connected to the life and mission
              of the local church.
            </p>
            <ul className="info-list">
              <li>Scripture-centered teaching for lasting spiritual formation</li>
              <li>Programs designed for disciples, leaders, and ministry workers</li>
              <li>A learning path shaped by truth, service, and church health</li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
}
