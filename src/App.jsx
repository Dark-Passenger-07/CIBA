import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicLayout from './components/PublicLayout';
import Landing        from './pages/Landing';
import Courses from './pages/Courses';
import Theology from './pages/Theology';
import Events from './pages/Events';
import Videos from './pages/Videos';
import Contact from './pages/Contact';
import Auth           from './pages/Auth';
import AdminDashboard  from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import './styles/globals.css';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Landing />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/theology" element={<Theology />} />
            <Route path="/events" element={<Events />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
          <Route path="/login"  element={<Auth />} />
          <Route path="/admin-login" element={<Auth mode="admin" />} />

          <Route path="/admin"  element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />

          <Route path="/student" element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          } />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
