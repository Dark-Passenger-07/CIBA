import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import './DashTopbar.css';

export default function DashTopbar({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  const today = new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="menu-toggle" onClick={onMenuToggle} aria-label="Toggle sidebar">☰</button>
        <Link to="/" className="topbar-brand">
          <div className="topbar-logo">✝</div>
          <div className="topbar-brand-text">
            <strong>CIBA</strong>
            <span>Bible Academy</span>
          </div>
        </Link>
      </div>
      <div className="topbar-actions">
        <div className="date-pill">{today}</div>
        <div className="profile-menu">
          <button
            className="profile-trigger"
            onClick={() => setDropOpen(v => !v)}
            aria-label="Open profile menu"
          >
            {user?.initials || 'U'}
          </button>
          {dropOpen && (
            <div className="profile-dropdown">
              <div className="profile-info">
                <strong>{user?.name}</strong>
                <span>{user?.role === 'admin' ? 'Administrator' : 'Student'}</span>
              </div>
              <hr />
              <Link to="/" onClick={() => setDropOpen(false)}> Home Page</Link>
              <button onClick={handleLogout}> Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
