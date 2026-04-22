'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, getUsers, saveUsers } from '@/lib/data';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'farmer' | 'customer';
  farmName?: string;
  farmDescription?: string;
  phone?: string;
  address?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('farmdirect_current_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const users = getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) {
      return { success: false, error: 'Invalid email or password' };
    }
    if (!found.isActive) {
      return { success: false, error: 'Your account has been deactivated' };
    }
    setUser(found);
    localStorage.setItem('farmdirect_current_user', JSON.stringify(found));
    return { success: true };
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    const users = getUsers();
    if (users.find(u => u.email === data.email)) {
      return { success: false, error: 'Email already registered' };
    }
    const newUser: User = {
      id: `${data.role}-${Date.now()}`,
      name: data.name,
      email: data.email,
      password: data.password,
      role: data.role,
      phone: data.phone,
      address: data.address,
      farmName: data.farmName,
      farmDescription: data.farmDescription,
      isActive: true,
      avatar: data.role === 'farmer' ? '👨‍🌾' : '👤',
      createdAt: new Date().toISOString(),
    };
    const updated = [...users, newUser];
    saveUsers(updated);
    setUser(newUser);
    localStorage.setItem('farmdirect_current_user', JSON.stringify(newUser));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('farmdirect_current_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
