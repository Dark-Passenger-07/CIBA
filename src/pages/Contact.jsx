import { useState } from 'react';
import { CONTACT_DETAILS } from '../content/publicContent';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    window.setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="page-shell page-enter">
      <section className="page-hero">
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            <div className="page-kicker">Contact</div>
            <h1>Reach out for questions, enrolment guidance, or ministry connection.</h1>
            <p>
              We would love to hear from prospective students, church leaders, and anyone interested in learning more about CIBA.
            </p>
          </div>
          <aside className="page-hero-panel">
            <strong>Connect With Us</strong>
            <p>Use this page as the central place for contact details, enquiries, and future partnership conversations.</p>
            <span>Clear and direct communication</span>
          </aside>
        </div>
      </section>

      <section className="page-section">
        <div className="section-surface contact-layout">
          <article className="contact-card">
            <div className="section-eyebrow">Contact Details</div>
            <h3>Let’s start the conversation.</h3>
            <p>
              Whether you are exploring a course, asking about an event, or looking to connect with the academy, the details below will help you reach the right place.
            </p>
            <ul className="contact-list">
              {CONTACT_DETAILS.map((detail) => (
                <li key={detail.label}>
                  <strong>{detail.label}</strong>
                  {detail.value}
                </li>
              ))}
            </ul>
          </article>

          <div className="contact-stack">
            <article className="map-card">
              <div className="section-eyebrow">Location Map</div>
              <h3>Find us in Visakhapatnam.</h3>
              <p>Our embedded map is rendered directly on the page with a fixed visible frame and responsive width.</p>
              <div className="map-frame">
                <iframe
                  title="Church of I AM Bible Academy location"
                  src="https://www.google.com/maps?q=Visakhapatnam%20Andhra%20Pradesh%20India&z=13&output=embed"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </article>

            <article className="contact-form-card">
              <div className="section-eyebrow">Message</div>
              <h3>Send a note.</h3>
              <p>A simple enquiry form is ready here, and you can connect it to your preferred backend or email workflow later.</p>
              <form className="contact-form" onSubmit={handleSubmit}>
                {sent ? <p className="page-block-copy">Your message has been sent successfully.</p> : null}
                <div className="contact-form-row">
                  <label>
                    Full Name
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                      placeholder="Your name"
                    />
                  </label>
                  <label>
                    Email Address
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label>
                  Message
                  <textarea
                    required
                    value={form.message}
                    onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                    placeholder="How can we help?"
                  />
                </label>
                <div>
                  <button type="submit" className="btn-primary">
                    Send Message
                  </button>
                </div>
              </form>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
