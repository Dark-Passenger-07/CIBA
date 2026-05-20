import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../content/publicContent';
import logo from '../../ciba-logo.png';
import './Footer.css';

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={logo} alt="CIBA logo" />
            <div>
              <strong>Church of I AM Bible Academy</strong>
              <small>Structured theological training</small>
            </div>
          </div>
          <p>Equipping believers with sound biblical doctrine in Visakhapatnam, Andhra Pradesh through focused learning, discipleship, and ministry formation.</p>
        </div>

        <div className="footer-col">
          <h5>Navigate</h5>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.label}><Link to={item.to}>{item.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h5>Programs</h5>
          <ul>
            {['Foundations Track', 'Theology Certificate', 'Ministry Formation', 'Biblical Studies'].map((item) => (
              <li key={item}><Link to="/courses">{item}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h5>Contact</h5>
          <div className="footer-contact-item">
            <p>Church of I AM, Visakhapatnam, Andhra Pradesh, India</p>
          </div>
          <div className="footer-contact-item">
            <p>info@ciba.org</p>
          </div>
          <div className="footer-contact-item">
            <p>+91 891 000 0000</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Church of I AM Bible Academy. All rights reserved.</p>
        <p className="footer-motto">"Your word is a lamp to my feet" — Psalm 119:105</p>
      </div>
    </footer>
  );
}
