import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--navy)' }}>
        <div style={{ textAlign: 'center', color: 'var(--gold)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✝</div>
          <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)' }}>Loading…</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to={role === 'admin' ? '/admin-login' : '/login'} replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />;
  }
  return children;
}
