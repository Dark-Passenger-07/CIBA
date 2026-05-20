import { useState, useRef } from 'react';
import { useAuth } from '../context/useAuth';
import DashTopbar from '../components/DashTopbar';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const SIDEBAR_ITEMS = [
  { id: 'schedule',    icon: '', label: 'Schedule' },
  { id: 'assignments', icon: '', label: 'Assignments' },
  { id: 'courses',     icon: '', label: 'My Courses' },
  { id: 'materials',   icon: '', label: 'Materials' },
  { id: 'payments',    icon: '', label: 'Payments' },
];

const COURSES_DATA = [
  { name: 'Biblical Foundations',  term: 'Term 1', progress: 72, icon: '' },
  { name: 'Systematic Theology',   term: 'Term 1', progress: 64, icon: '' },
  { name: 'Church History',        term: 'Term 1', progress: 48, icon: '' },
  { name: 'Pastoral Ministry',     term: 'Term 1', progress: 81, icon: '' },
];

const SCHEDULE_DATA = [
  { label: 'Morning Session',  time: '9:00 AM – 10:30 AM',  subject: 'Biblical Foundations',  lecturer: 'Dr. Samuel Raju' },
  { label: 'Midday Session',   time: '11:00 AM – 12:15 PM', subject: 'Systematic Theology',   lecturer: 'Rev. John Prasad' },
  { label: 'Evening Session',  time: '2:00 PM – 3:30 PM',   subject: 'Church History',        lecturer: 'Dr. Mary Thomas' },
];

const PAYMENT_HISTORY = [
  { id:'INV-001', desc:'Term 1 Tuition Fee',        date:'Jan 10, 2026', amount:'₹4,500', status:'paid' },
  { id:'INV-002', desc:'Study Materials & Resources', date:'Feb 5, 2026',  amount:'₹800',  status:'paid' },
  { id:'INV-003', desc:'Term 2 Tuition Fee',         date:'Apr 1, 2026',  amount:'₹4,500', status:'pending' },
];

const AVAILABLE_COURSES = ['Biblical Foundations','Systematic Theology','Pastoral Ministry','Church History','Homiletics'];
const STUDENTS = ['Arjun James','Priya Samuel','David Moses','Ruth Anitha','Timothy Babu'];

export default function StudentDashboard() {
  const { user } = useAuth();
  const [section, setSection]         = useState('schedule');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const initialStudent = user?.name || STUDENTS[0];
  const [mySubmissions, setMySubmissions] = useState(() => {
    const stored = localStorage.getItem('ciba_submissions');
    if (!stored) return [];
    return JSON.parse(stored).filter(sub => sub.student === initialStudent);
  });
  const [materials] = useState(() => {
    const stored = localStorage.getItem('ciba_materials');
    return stored ? JSON.parse(stored) : [];
  });
  const [selectedStudent, setSelectedStudent] = useState(initialStudent);
  const [selectedCourse, setSelectedCourse]   = useState(AVAILABLE_COURSES[0]);
  const [dragOver, setDragOver] = useState(false);
  const [toast, setToast]       = useState('');
  const fileRef = useRef(null);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const handleFileUpload = (files) => {
    if (!files || !files.length) return;
    const allSubs = JSON.parse(localStorage.getItem('ciba_submissions') || '[]');
    const newSubs = Array.from(files).map(f => ({
      id: Date.now() + Math.random(),
      fileName: f.name,
      student: selectedStudent,
      course: selectedCourse,
      status: 'pending',
      size: (f.size / 1024).toFixed(1) + ' KB',
      submittedAt: new Date().toISOString(),
    }));
    const updated = [...allSubs, ...newSubs];
    localStorage.setItem('ciba_submissions', JSON.stringify(updated));
    setMySubmissions(updated.filter(s => s.student === selectedStudent));
    showToast(`${newSubs.length} file(s) submitted successfully!`);
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const today = new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

  return (
    <div className="dash-root">
      <DashTopbar onMenuToggle={() => setSidebarOpen(v => !v)} />

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <div className="dashboard-layout">
        <div className={sidebarOpen ? 'open' : ''}>
          <Sidebar
            items={SIDEBAR_ITEMS}
            active={section}
            onSelect={(id) => { setSection(id); setSidebarOpen(false); }}
            roleLabel="Student Portal"
            note={{ title: 'Need Help?', text: 'Contact your lecturer or email support@ciba.org' }}
          />
        </div>

        <main className="main-content">
          {toast && <div className="toast-bar">{toast}</div>}

          {/* ── SCHEDULE ── */}
          {section === 'schedule' && (
            <section className="section-panel">
              <SectionHead title="Today's Schedule" subtitle={today} chip={`${SCHEDULE_DATA.length} sessions today`} />
              <div className="schedule-grid">
                {SCHEDULE_DATA.map(s => (
                  <div key={s.label} className="schedule-card">
                    <div className="schedule-chip">{s.label}</div>
                    <h3>{s.subject}</h3>
                    <div className="time-range"> {s.time}</div>
                    <div className="schedule-lecturer"> {s.lecturer}</div>
                  </div>
                ))}
              </div>
              <div className="info-banner">
                <span></span>
                <p>All sessions are held at the CIBA main hall. Attendance is mandatory. Bring your printed notes.</p>
              </div>
            </section>
          )}

          {/* ── ASSIGNMENTS ── */}
          {section === 'assignments' && (
            <section className="section-panel">
              <SectionHead title="Submit Assignments" subtitle="Upload PDFs or JPG files via drag & drop or file picker" chip="Accepted: PDF, JPG" />
              <div className="assignments-layout">
                <div className="upload-card">
                  <div className="upload-selects">
                    <div className="dash-field">
                      <label>Student Name</label>
                      <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)}>
                        {STUDENTS.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="dash-field">
                      <label>Course / Subject</label>
                      <select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)}>
                        {AVAILABLE_COURSES.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div
                    className={`upload-zone ${dragOver ? 'dragover' : ''}`}
                    onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                  >
                    <span style={{fontSize:'2.5rem'}}></span>
                    <strong>Drag & drop files here</strong>
                    <p>or click to browse — PDF and JPG accepted</p>
                    <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg" multiple hidden
                      onChange={e => handleFileUpload(e.target.files)} />
                  </div>
                </div>

                <div className="submissions-summary">
                  <h4>My Submissions ({mySubmissions.length})</h4>
                  {mySubmissions.length === 0
                    ? <EmptyState msg="No submissions yet. Upload your first assignment above." />
                    : mySubmissions.slice().reverse().map(s => (
                      <div key={s.id} className="submission-item">
                        <div className="sub-icon"></div>
                        <div className="sub-body">
                          <strong>{s.fileName}</strong>
                          <span>{s.course} · {s.size}</span>
                          <time>{new Date(s.submittedAt).toLocaleString()}</time>
                        </div>
                        <span className={`status-chip ${s.status}`}>{s.status}</span>
                      </div>
                    ))
                  }
                </div>
              </div>
            </section>
          )}

          {/* ── COURSES ── */}
          {section === 'courses' && (
            <section className="section-panel">
              <SectionHead title="My Courses" subtitle="Track your progress across all enrolled courses" chip="Term 1 · 2026" />
              <div className="courses-grid-dash">
                {COURSES_DATA.map(c => (
                  <div key={c.name} className="course-dash-card">
                    <div className="course-dash-top">
                      <span className="course-dash-icon">{c.icon}</span>
                      <div className="chip">{c.term}</div>
                    </div>
                    <h3>{c.name}</h3>
                    <div className="progress-wrap">
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${c.progress}%` }} />
                      </div>
                      <span className="progress-label">{c.progress}% complete</span>
                    </div>
                    <button className="dash-btn outline">View Materials</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ── MATERIALS ── */}
          {section === 'materials' && (
            <section className="section-panel">
              <SectionHead title="Learning Materials" subtitle="Resources published by your lecturers" chip="Admin curated" />
              {materials.length === 0
                ? <EmptyState msg="No materials published yet. Check back after your admin publishes resources." />
                : (
                  <div className="mat-list">
                    {materials.map(m => (
                      <div key={m.id} className="mat-item">
                        <div className="mat-icon"></div>
                        <div className="mat-body">
                          <strong>{m.title}</strong>
                          <span>{m.course}</span>
                          {m.notes && <p>{m.notes}</p>}
                          {m.url && <a href={m.url} target="_blank" rel="noreferrer" className="mat-link">Open Resource →</a>}
                        </div>
                        <span className="status-chip reviewed">Available</span>
                      </div>
                    ))}
                  </div>
                )
              }
            </section>
          )}

          {/* ── PAYMENTS ── */}
          {section === 'payments' && (
            <section className="section-panel">
              <SectionHead title="Payments & Fees" subtitle="Your payment history and upcoming dues" chip="2026 Academic Year" />
              <div className="payment-summary">
                <div className="pay-stat">
                  <span></span>
                  <div>
                    <strong>₹5,300</strong>
                    <small>Paid</small>
                  </div>
                </div>
                <div className="pay-stat pending">
                  <span></span>
                  <div>
                    <strong>₹4,500</strong>
                    <small>Due</small>
                  </div>
                </div>
              </div>
              <div className="payment-table">
                <div className="pay-header">
                  <span>Invoice</span><span>Description</span><span>Date</span><span>Amount</span><span>Status</span>
                </div>
                {PAYMENT_HISTORY.map(p => (
                  <div key={p.id} className="pay-row">
                    <span className="pay-id">{p.id}</span>
                    <span>{p.desc}</span>
                    <span>{p.date}</span>
                    <span><strong>{p.amount}</strong></span>
                    <span><span className={`status-chip ${p.status}`}>{p.status}</span></span>
                  </div>
                ))}
              </div>
              <div className="info-banner" style={{marginTop:'2rem'}}>
                <span></span>
                <p>For payment queries, contact the accounts office at accounts@ciba.org or call +91 891 000 0000.</p>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function SectionHead({ title, subtitle, chip }) {
  return (
    <div className="section-head">
      <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
      {chip && <div className="chip">{chip}</div>}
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
