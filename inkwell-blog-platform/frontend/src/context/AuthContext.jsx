import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!localStorage.getItem('inkwell_token')) { setLoading(false); return; }
    api('/auth/me').then(data => setUser(data.user)).catch(() => localStorage.removeItem('inkwell_token')).finally(() => setLoading(false));
  }, []);
  const authenticate = data => { localStorage.setItem('inkwell_token', data.token); setUser(data.user); };
  const logout = () => { localStorage.removeItem('inkwell_token'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, authenticate, logout, setUser }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
