import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import * as authService from '../services/authService';
import { clearStoredAuth, getStoredAuth, setStoredAuth, updateStoredUser } from '../services/authStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => getStoredAuth());

  const login = useCallback(async (credentials, remember = true) => {
    const data = await authService.login(credentials); // { user, token }
    setStoredAuth(data, remember);
    setAuth(data);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    clearStoredAuth();
    setAuth(null);
  }, []);

  const updateUser = useCallback((patch) => {
    updateStoredUser(patch);
    setAuth((a) => (a ? { ...a, user: { ...a.user, ...patch } } : a));
  }, []);

  const value = useMemo(
    () => ({ user: auth?.user ?? null, token: auth?.token ?? null, isAuthenticated: !!auth?.user, login, logout, updateUser }),
    [auth, login, logout, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  return ctx;
}
