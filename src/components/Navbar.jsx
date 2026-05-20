import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { NAV_ITEMS } from '../content/publicContent';
import logo from '../../ciba-logo.png';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <Link to="/" className="nav-brand" onClick={() => setMenuOpen(false)}>
        <div className="logo-wrap">
          <img src={logo} alt="CIBA logo" className="nav-logo" />
        </div>
        <div className="nav-brand-text">
          <strong>Church of I AM Bible Academy</strong>
          <span>Clean biblical training for church life and ministry</span>
        </div>
      </Link>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((link) => (
          <li key={link.label}>
            <NavLink
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'active-nav' : '')}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
        {user ? (
          <>
            <li><Link to={user.role === 'admin' ? '/admin' : '/student'} className="nav-dash-link" onClick={() => setMenuOpen(false)}>Dashboard</Link></li>
            <li><button className="nav-logout-btn" onClick={handleLogout}>Logout</button></li>
          </>
        ) : (
          <li><Link to="/login" className="nav-login-btn" onClick={() => setMenuOpen(false)}>Login</Link></li>
        )}
      </ul>

      <button
        className={`nav-hamburger ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}
