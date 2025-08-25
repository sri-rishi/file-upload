import { createContext, useContext, useState } from 'react';
import { api } from '../api';
const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  async function login(email, password) {
    const { user, token } = await api('/auth/login', { method: 'POST', body: { email, password } });
    setUser(user); setToken(token); return user;
  }
  async function signup(name, email, password) {
    const { user, token } = await api('/auth/signup', { method: 'POST', body: { name, email, password } });
    setUser(user); setToken(token); return user;
  }
  async function logout() { await api('/auth/logout', { method: 'POST' }); setUser(null); setToken(null); }
  return <AuthCtx.Provider value={{ user, token, login, signup, logout }}>{children}</AuthCtx.Provider>;
}
