import { createContext, useContext, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const s = localStorage.getItem('agridirect_user');
    return s ? JSON.parse(s) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const login = async (credentials) => {
    setLoading(true); setError(null);
    try {
      const { data } = await authService.login(credentials);
      localStorage.setItem('agridirect_token', data.token);
      localStorage.setItem('agridirect_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
      throw err;
    } finally { setLoading(false); }
  };

  const register = async (formData) => {
    setLoading(true); setError(null);
    try {
      const { data } = await authService.register(formData);
      localStorage.setItem('agridirect_token', data.token);
      localStorage.setItem('agridirect_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
      throw err;
    } finally { setLoading(false); }
  };

  const logout = async () => {
    try { await authService.logout(); } catch (_) {}
    localStorage.removeItem('agridirect_token');
    localStorage.removeItem('agridirect_user');
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    localStorage.setItem('agridirect_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, setUser: updateUser, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);