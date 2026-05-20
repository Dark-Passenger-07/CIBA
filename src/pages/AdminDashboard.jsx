import { useState } from 'react';
import DashTopbar from '../components/DashTopbar';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const SIDEBAR_ITEMS = [
  { id: 'overview',     icon: '', label: 'Overview' },
  { id: 'submissions',  icon: '', label: 'Submissions' },
  { id: 'materials',    icon: '', label: 'Materials' },
  { id: 'activity',     icon: '', label: 'Activity Log' },
];

const COURSES = ['Biblical Foundations', 'Systematic Theology', 'Pastoral Ministry', 'Church History', 'Homiletics'];

export default function AdminDashboard() {
  const [section, setSection]         = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [submissions, setSubmissions] = useState(() => {
    const stored = localStorage.getItem('ciba_submissions');
    return stored ? JSON.parse(stored) : [];
  });
  const [materials, setMaterials]     = useState(() => {
    const stored = localStorage.getItem('ciba_materials');
    return stored ? JSON.parse(stored) : [];
  });
  const [toast, setToast]             = useState('');
  const [filter, setFilter]           = useState('all');
  const [matForm, setMatForm]         = useState({ title:'', course:'', url:'', notes:'' });

  const save = (key, val) => localStorage.setItem(key, JSON.stringify(val));

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  /* Submission actions */
  const updateStatus = (id, status) => {
    const updated = submissions.map(s => s.id === id ? { ...s, status } : s);
    setSubmissions(updated); save('ciba_submissions', updated);
    showToast(`Submission marked as ${status}`);
  };

  const deleteSubmission = (id) => {
    const updated = submissions.filter(s => s.id !== id);
    setSubmissions(updated); save('ciba_submissions', updated);
    showToast('Submission deleted');
  };

  /* Material actions */
  const addMaterial = (e) => {
    e.preventDefault();
    if (!matForm.title || !matForm.course) return;
    const newMat = { id: Date.now(), ...matForm, addedAt: new Date().toISOString() };
    const updated = [newMat, ...materials];
    setMaterials(updated); save('ciba_materials', updated);
    setMatForm({ title:'', course:'', url:'', notes:'' });
    showToast('Material published successfully!');
  };

  const deleteMaterial = (id) => {
    const updated = materials.filter(m => m.id !== id);
    setMaterials(updated); save('ciba_materials', updated);
    showToast('Material removed');
  };

  const clearAll = () => {
    setSubmissions([]); setMaterials([]);
    localStorage.removeItem('ciba_submissions'); localStorage.removeItem('ciba_materials');
    showToast('Demo data cleared');
  };

  const filtered = filter === 'all' ? submissions : submissions.filter(s => s.status === filter);

  const sidebarItemsWithBadge = SIDEBAR_ITEMS.map(i =>
    i.id === 'submissions' && submissions.filter(s => s.status === 'pending').length > 0
      ? { ...i, badge: submissions.filter(s => s.status === 'pending').length }
      : i
  );

  return (
    <div className="dash-root">
      <DashTopbar onMenuToggle={() => setSidebarOpen(v => !v)} />

      {/* Mobile overlay */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <div className="dashboard-layout">
        <div className={sidebarOpen ? 'open' : ''}>
          <Sidebar
            items={sidebarItemsWithBadge}
            active={section}
            onSelect={(id) => { setSection(id); setSidebarOpen(false); }}
            roleLabel="Administrator"
            note={{ title: 'Admin Access', text: 'Full access to all submissions, materials, and student data.' }}
          />
        </div>

        <main className="main-content">
          {toast && <div className="toast-bar">{toast}</div>}

          {/* Hero stats card */}
          <section className="hero-card">
            <div className="hero-copy">
              <div className="dash-eyebrow">Admin Workspace</div>
              <h2>Good {getGreeting()}, Admin</h2>
              <p>Manage student submissions, publish learning materials, and monitor academy activity.</p>
            </div>
            <div className="hero-stats">
              <StatPill label="Total Submissions" value={submissions.length} icon="" />
              <StatPill label="Pending Review"    value={submissions.filter(s=>s.status==='pending').length} icon="⏳" accent />
              <StatPill label="Materials"         value={materials.length} icon="" />
            </div>
          </section>

          {/* ── OVERVIEW ── */}
          {section === 'overview' && (
            <section className="section-panel">
              <SectionHead title="Overview" subtitle="Summary of academy activity" chip="Admin only" />
              <div className="metrics-grid">
                <MetricCard chip="Student Uploads" value={`${submissions.length} submissions`} icon="" trend={submissions.filter(s=>s.status==='pending').length + ' awaiting review'} />
                <MetricCard chip="Review Queue"    value={`${submissions.filter(s=>s.status==='pending').length} awaiting review`} icon="" />
                <MetricCard chip="Resource Library" value={`${materials.length} admin uploads`} icon="" />
              </div>
              <div className="submissions-grid">
                <div className="sub-panel">
                  <h4>Recent Submissions</h4>
                  {submissions.slice(0,5).length === 0
                    ? <EmptyState msg="No submissions yet." />
                    : submissions.slice(0,5).map(s => <SubmissionRow key={s.id} s={s} onStatus={updateStatus} onDelete={deleteSubmission} />)
                  }
                </div>
                <div className="sub-panel">
                  <h4>Review Summary</h4>
                  {['pending','reviewed','approved'].map(st => (
                    <div key={st} className="summary-row">
                      <span className={`status-dot ${st}`} />
                      <span style={{flex:1,textTransform:'capitalize'}}>{st}</span>
                      <strong>{submissions.filter(s=>s.status===st).length}</strong>
                    </div>
                  ))}
                  <div className="summary-row" style={{marginTop:'8px',borderTop:'1px solid var(--line)',paddingTop:'8px'}}>
                    <span style={{flex:1,fontWeight:700}}>Total</span>
                    <strong>{submissions.length}</strong>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ── SUBMISSIONS ── */}
          {section === 'submissions' && (
            <section className="section-panel">
              <SectionHead title="All Submissions" subtitle="Review and manage student uploads" chip="Synced with browser storage" />
              <div className="filter-bar">
                {['all','pending','reviewed','approved'].map(f => (
                  <button key={f} className={`filter-btn ${filter===f?'active':''}`} onClick={() => setFilter(f)}>
                    {f.charAt(0).toUpperCase()+f.slice(1)}
                    <span className="filter-count">{f==='all' ? submissions.length : submissions.filter(s=>s.status===f).length}</span>
                  </button>
                ))}
              </div>
              {filtered.length === 0
                ? <EmptyState msg={`No ${filter === 'all' ? '' : filter} submissions found.`} />
                : filtered.map(s => <SubmissionRow key={s.id} s={s} onStatus={updateStatus} onDelete={deleteSubmission} expanded />)
              }
            </section>
          )}

          {/* ── MATERIALS ── */}
          {section === 'materials' && (
            <section className="section-panel">
              <SectionHead title="Learning Materials" subtitle="Publish resources for students" chip="Admin publishing" />
              <div className="materials-grid">
                <div className="mat-form-card">
                  <h4>Add New Material</h4>
                  <form onSubmit={addMaterial}>
                    <div className="dash-field">
                      <label>Title</label>
                      <input value={matForm.title} onChange={e=>setMatForm(p=>({...p,title:e.target.value}))} placeholder="Doctrine of Grace Notes.pdf" required />
                    </div>
                    <div className="dash-field">
                      <label>Course</label>
                      <select value={matForm.course} onChange={e=>setMatForm(p=>({...p,course:e.target.value}))} required>
                        <option value="">Select course…</option>
                        {COURSES.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="dash-field">
                      <label>Resource URL (optional)</label>
                      <input type="url" value={matForm.url} onChange={e=>setMatForm(p=>({...p,url:e.target.value}))} placeholder="https://drive.google.com/…" />
                    </div>
                    <div className="dash-field">
                      <label>Notes</label>
                      <textarea value={matForm.notes} onChange={e=>setMatForm(p=>({...p,notes:e.target.value}))} rows="3" placeholder="Optional notes for students…" />
                    </div>
                    <button type="submit" className="dash-btn">Publish Material</button>
                  </form>
                </div>
                <div className="mat-list">
                  <h4>Published Materials ({materials.length})</h4>
                  {materials.length === 0
                    ? <EmptyState msg="No materials published yet." />
                    : materials.map(m => (
                      <div key={m.id} className="mat-item">
                        <div className="mat-icon"></div>
                        <div className="mat-body">
                          <strong>{m.title}</strong>
                          <span>{m.course}</span>
                          {m.notes && <p>{m.notes}</p>}
                          {m.url && <a href={m.url} target="_blank" rel="noreferrer" className="mat-link">Open Resource →</a>}
                        </div>
                        <button className="icon-btn danger" onClick={() => deleteMaterial(m.id)} title="Remove">🗑</button>
                      </div>
                    ))
                  }
                </div>
              </div>
            </section>
          )}

          {/* ── ACTIVITY LOG ── */}
          {section === 'activity' && (
            <section className="section-panel">
              <SectionHead title="Activity Log" subtitle="Recent actions in the system" chip="Last 30 days" />
              <div className="activity-list">
                {submissions.slice().reverse().slice(0,10).map(s => (
                  <div key={s.id} className="activity-item">
                    <div className="activity-icon"></div>
                    <div className="activity-body">
                      <strong>{s.student}</strong> submitted <em>{s.fileName}</em> for <span>{s.course}</span>
                      <time>{new Date(s.submittedAt).toLocaleString()}</time>
                    </div>
                    <span className={`status-chip ${s.status}`}>{s.status}</span>
                  </div>
                ))}
                {materials.slice().reverse().slice(0,5).map(m => (
                  <div key={m.id} className="activity-item">
                    <div className="activity-icon"></div>
                    <div className="activity-body">
                      <strong>Admin</strong> published <em>{m.title}</em> to <span>{m.course}</span>
                      <time>{new Date(m.addedAt).toLocaleString()}</time>
                    </div>
                    <span className="status-chip reviewed">published</span>
                  </div>
                ))}
                {submissions.length === 0 && materials.length === 0 && <EmptyState msg="No activity yet." />}
              </div>
              <button className="dash-btn danger" style={{marginTop:'2rem'}} onClick={clearAll}>Clear All Demo Data</button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

/* ── HELPER COMPONENTS ── */
function SectionHead({ title, subtitle, chip }) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {chip && <div className="chip">{chip}</div>}
    </div>
  );
}

function StatPill({ label, value, icon, accent }) {
  return (
    <div className={`stat-pill ${accent ? 'accent' : ''}`}>
      <span className="stat-icon">{icon}</span>
      <div>
        <strong>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}

function MetricCard({ chip, value, icon }) {
  return (
    <div className="metric-card">
      <div className="chip">{chip}</div>
      <div className="metric-val">
        <span>{icon}</span>
        <h3>{value}</h3>
      </div>
    </div>
  );
}

function SubmissionRow({ s, onStatus, onDelete, expanded }) {
  return (
    <div className="submission-item">
      <div className="sub-icon"></div>
      <div className="sub-body">
        <strong>{s.fileName}</strong>
        <span>{s.student} · {s.course}</span>
        {expanded && <time>{new Date(s.submittedAt).toLocaleString()}</time>}
      </div>
      <span className={`status-chip ${s.status}`}>{s.status}</span>
      <div className="sub-actions">
        {s.status === 'pending' && <>
          <button className="icon-btn success" onClick={() => onStatus(s.id, 'reviewed')} title="Mark reviewed">✔</button>
          <button className="icon-btn accent"  onClick={() => onStatus(s.id, 'approved')} title="Approve">⭐</button>
        </>}
        <button className="icon-btn danger" onClick={() => onDelete(s.id)} title="Delete">🗑</button>
      </div>
    </div>
  );
}

function EmptyState({ msg }) {
  return (
    <div className="empty-state">
      <span></span>
      <p>{msg}</p>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
