'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getSession, clearSession } from '@/lib/auth/session';
import { getAccessToken, clearTokens, isTokenExpired } from '@/lib/auth/token';
import * as authService from '@/services/auth/authService';

const ROLES = ['doctor', 'patient', 'student', 'admin', 'guest'];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = getAccessToken();
    const sessionUser = getSession();
    if (token && !isTokenExpired(token) && sessionUser) {
      setUser(sessionUser);
    } else {
      clearTokens();
      clearSession();
      localStorage.removeItem('hc-de-mock-role');
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (credentials) => {
    const result = await authService.login(credentials);
    setUser(result.user);
    localStorage.setItem('hc-de-mock-role', result.user.role);
    return result;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
    localStorage.setItem('hc-de-mock-role', 'guest');
  }, []);

  const register = useCallback(async (role, data) => {
    let result;
    if (role === 'doctor') result = await authService.registerDoctor(data);
    else if (role === 'patient') result = await authService.registerPatient(data);
    else if (role === 'student') result = await authService.registerStudent(data);
    else throw new Error('Invalid registration role');
    setUser(result.user);
    localStorage.setItem('hc-de-mock-role', result.user.role);
    return result;
  }, []);

  const setRole = useCallback((nextRole) => {
    if (!ROLES.includes(nextRole)) return;
    localStorage.setItem('hc-de-mock-role', nextRole);
  }, []);

  const role = user?.role ?? 'guest';
  const isAuthenticated = !!user;

  const value = useMemo(
    () => ({
      user,
      role,
      isAuthenticated,
      isLoading,
      login,
      logout,
      register,
      setRole,
      roles: ROLES,
    }),
    [user, role, isAuthenticated, isLoading, login, logout, register, setRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
