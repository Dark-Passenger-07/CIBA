import './Sidebar.css';

export default function Sidebar({ items, active, onSelect, roleLabel, note }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-panel">
        <div className="sidebar-title">
          <small>{roleLabel}</small>
          <strong>Dashboard</strong>
        </div>
        <nav className="menu" aria-label="Dashboard sections">
          {items.map(item => (
            <button
              key={item.id}
              className={`nav-item ${active === item.id ? 'active' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>
        {note && (
          <div className="sidebar-note">
            <strong>{note.title}</strong>
            <p>{note.text}</p>
          </div>
        )}
      </div>
    </aside>
  );
}
