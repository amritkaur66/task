import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getUser, setUser, removeUser } from '../utils/auth';
import { loginUser, registerUser, updateUserProfile } from '../utils/mockApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = getUser();
    if (stored) setUserState(stored);
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    const userData = await loginUser(email, password);
    setUser(userData);
    const { password: _p, ...safeUser } = userData;
    setUserState(safeUser);
    return safeUser;
  }, []);

  const logout = useCallback(() => {
    removeUser();
    setUserState(null);
  }, []);

  const register = useCallback(async (data) => {
    const newUser = await registerUser(data);
    return newUser;
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const updated = await updateUserProfile(user.id, updates);
    const { password: _p, ...safe } = updated;
    setUser(updated);
    setUserState(safe);
    return safe;
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, updateProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
