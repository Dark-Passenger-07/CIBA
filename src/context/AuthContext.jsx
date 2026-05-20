import { useState } from 'react';
import { ADMIN_CREDENTIALS } from '../constants/adminCredentials';
import AuthStore from './authStore';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('ciba_user');
    if (stored) {
      try { return JSON.parse(stored); }
      catch { localStorage.removeItem('ciba_user'); }
    }
    return null;
  });
  const loading = false;

  const login = (email, password, remember) => {
    // Admin login
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminUser = { email, role: 'admin', name: 'Admin', initials: 'AD' };
      setUser(adminUser);
      if (remember) localStorage.setItem('ciba_user', JSON.stringify(adminUser));
      return { success: true, role: 'admin' };
    }
    // Student login — look up in localStorage registry
    const usersRaw = localStorage.getItem('ciba_users');
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      const studentUser = { email: found.email, role: 'student', name: found.name, initials: found.name.slice(0,2).toUpperCase() };
      setUser(studentUser);
      if (remember) localStorage.setItem('ciba_user', JSON.stringify(studentUser));
      return { success: true, role: 'student' };
    }
    return { success: false, error: 'Invalid credentials. Please try again.' };
  };

  const signup = (name, email, password) => {
    if (email === ADMIN_CREDENTIALS.email) {
      return { success: false, error: 'This email is reserved for administrator login only.' };
    }

    const usersRaw = localStorage.getItem('ciba_users');
    const users = usersRaw ? JSON.parse(usersRaw) : [];
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser = { name, email, password, role: 'student', createdAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('ciba_users', JSON.stringify(users));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ciba_user');
  };

  return (
    <AuthStore.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthStore.Provider>
  );
}
