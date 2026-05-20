import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ADMIN_CREDENTIALS } from '../constants/adminCredentials';
import { useAuth } from '../context/useAuth';
import logo from '../../ciba-logo.png';
import './Auth.css';

export default function Auth({ mode = 'default' }) {
  const [tab, setTab] = useState('login');
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const isAdminMode = mode === 'admin';

  return (
    <div className="auth-page">
      <Link to="/" className="auth-close-btn" aria-label="Back to home">✕</Link>

      {/* Brand Panel */}
      <div className="brand-panel">
        <div className="corner corner-tl" /><div className="corner corner-tr" />
        <div className="corner corner-bl" /><div className="corner corner-br" />
        <div className="brand-content">
          <div className="accent-line" />
          <div className="logo-wrapper">
            <div className="logo-glow" />
            <img src={logo} alt="CIBA logo" className="auth-logo" />
          </div>
          <h1 className="brand-title">Church of I AM</h1>
          <p className="brand-sub">Bible Academy · CIBA</p>
          <div className="gold-rule"><span>✦</span></div>
          <p className="tagline">
            Equipping Believers · <em>Sound Doctrine</em> · Kingdom Mission<br />
            Visakhapatnam, Andhra Pradesh
          </p>
          <div className="accent-line-btm" />
        </div>
        <div className="founding">© {new Date().getFullYear()} Church of I AM</div>
      </div>

      {/* Form Panel */}
      <div className="form-panel">
        <div className="form-card">
          {isAdminMode ? (
            <LoginForm login={login} navigate={navigate} adminOnly />
          ) : (
            <>
              <div className="tab-bar">
                <div className={`tab-pill ${tab === 'signup' ? 'on-signup' : ''}`} />
                <button className={`tab-btn ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Login</button>
                <button className={`tab-btn ${tab === 'signup' ? 'active' : ''}`} onClick={() => setTab('signup')}>Sign Up</button>
              </div>

              {tab === 'login'
                ? <LoginForm onSwitch={() => setTab('signup')} login={login} navigate={navigate} />
                : <SignupForm onSwitch={() => setTab('login')} signup={signup} />
              }
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── LOGIN FORM ── */
function LoginForm({ onSwitch, login, navigate, adminOnly = false }) {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    if (adminOnly && form.email !== ADMIN_CREDENTIALS.email) {
      setErrors({ general: 'Only the administrator account can sign in from this page.' });
      return;
    }

    setErrors({}); setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(form.email, form.password, form.remember);
    setLoading(false);
    if (result.success && (!adminOnly || result.role === 'admin')) {
      setSuccess('✓ Login successful! Redirecting…');
      setTimeout(() => navigate(result.role === 'admin' ? '/admin' : '/student'), 1200);
    } else {
      setErrors({ general: result.error || 'Invalid credentials. Please try again.' });
    }
  };

  return (
    <div className="form-section">
      <div className="form-header">
        <h2 className="form-greeting">{adminOnly ? 'Admin Login' : 'Welcome Back'}</h2>
        <p className="form-sub">{adminOnly ? 'Administrator access only' : 'Access your CIBA account'}</p>
      </div>
      {adminOnly ? (
        <div className="demo-hint admin-hint">
          <strong>Admin Credentials:</strong> {ADMIN_CREDENTIALS.email} / {ADMIN_CREDENTIALS.password}
        </div>
      ) : null}
      {success && <div className="success-msg show">{success}</div>}
      {errors.general && <div className="error-banner">{errors.general}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Email Address" error={errors.email}>
          <div className="input-wrap">
            <span className="input-icon">✉</span>
            <input type="email" placeholder="your.email@domain.com" value={form.email}
              onChange={e => setForm(p=>({...p,email:e.target.value}))} className={errors.email?'error':''} />
          </div>
        </Field>
        <PasswordField label="Password" placeholder="••••••••" value={form.password}
          onChange={v => setForm(p=>({...p,password:v}))} error={errors.password} />
        <div className="form-extras">
          <label className="remember">
            <input type="checkbox" checked={form.remember} onChange={e => setForm(p=>({...p,remember:e.target.checked}))} />
            <span>Remember me</span>
          </label>
          <span className="forgot-link">Forgot password?</span>
        </div>
        <button type="submit" className="auth-btn-primary" disabled={loading}>
          {loading ? 'Signing in…' : 'Login'}
        </button>
      </form>
      {adminOnly ? null : (
        <>
          <div className="form-footer">
            Don't have an account? <a onClick={onSwitch}>Sign up here</a>
          </div>
          <div className="demo-hint">
            <strong>Admin Login:</strong> {ADMIN_CREDENTIALS.email} / {ADMIN_CREDENTIALS.password}
          </div>
        </>
      )}
    </div>
  );
}

/* ── SIGNUP FORM ── */
function SignupForm({ onSwitch, signup }) {
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:'', terms: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name || form.name.length < 3) e.name = 'Name must be at least 3 characters';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password || !/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(form.password))
      e.password = 'Min 8 chars, 1 uppercase, 1 number';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (!form.terms) e.terms = 'You must agree to the terms';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({}); setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = signup(form.name, form.email, form.password);
    setLoading(false);
    if (result.success) {
      setSuccess('✓ Account created! You can now log in.');
      setTimeout(() => onSwitch(), 2000);
    } else {
      setErrors({ general: result.error });
    }
  };

  return (
    <div className="form-section">
      <div className="form-header">
        <h2 className="form-greeting">Join Us</h2>
        <p className="form-sub">Create your CIBA account</p>
      </div>
      {success && <div className="success-msg show">{success}</div>}
      {errors.general && <div className="error-banner">{errors.general}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Full Name" error={errors.name}>
          <div className="input-wrap">
            <span className="input-icon"></span>
            <input type="text" placeholder="Your full name" value={form.name}
              onChange={e => setForm(p=>({...p,name:e.target.value}))} className={errors.name?'error':''} />
          </div>
        </Field>
        <Field label="Email Address" error={errors.email}>
          <div className="input-wrap">
            <span className="input-icon"></span>
            <input type="email" placeholder="your.email@domain.com" value={form.email}
              onChange={e => setForm(p=>({...p,email:e.target.value}))} className={errors.email?'error':''} />
          </div>
        </Field>
        <PasswordField label="Password" placeholder="Min 8 chars, 1 uppercase, 1 number"
          value={form.password} onChange={v => setForm(p=>({...p,password:v}))} error={errors.password} />
        <PasswordField label="Confirm Password" placeholder="Re-enter your password"
          value={form.confirm} onChange={v => setForm(p=>({...p,confirm:v}))} error={errors.confirm} />
        <div className="field" style={{marginBottom:'14px'}}>
          <label className="remember">
            <input type="checkbox" checked={form.terms} onChange={e => setForm(p=>({...p,terms:e.target.checked}))} />
            <span>I agree to the Terms &amp; Conditions</span>
          </label>
          {errors.terms && <p className="error-msg show">{errors.terms}</p>}
        </div>
        <button type="submit" className="auth-btn-primary" disabled={loading}>
          {loading ? 'Creating account…' : 'Create Account'}
        </button>
      </form>
      <div className="form-footer">
        Already have an account? <a onClick={onSwitch}>Login here</a>
      </div>
    </div>
  );
}

/* ── REUSABLE FIELD ── */
function Field({ label, error, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
      {error && <p className="error-msg show">{error}</p>}
    </div>
  );
}

/* ── PASSWORD FIELD WITH TOGGLE ── */
function PasswordField({ label, placeholder, value, onChange, error }) {
  const [show, setShow] = useState(false);
  return (
    <Field label={label} error={error}>
      <div className="input-wrap">
        <span className="input-icon"></span>
        <input type={show ? 'text' : 'password'} placeholder={placeholder}
          value={value} onChange={e => onChange(e.target.value)} className={error?'error':''} />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setShow(v => !v)}
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          <i className={`fa-solid ${show ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true" />
        </button>
      </div>
    </Field>
  );
}
