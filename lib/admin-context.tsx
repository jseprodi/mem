'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AdminContextType, MemorialData } from './types';
import { sampleData } from './sample-data';

const AdminContext = createContext<AdminContextType | undefined>(undefined);

// In a real app, these would be stored securely and hashed
const ADMIN_CREDENTIALS = {
  username: process.env.NEXT_PUBLIC_ADMIN_USERNAME || 'admin',
  password: process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'memorial2024'
};

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [memorialData, setMemorialData] = useState<MemorialData>(sampleData);

  useEffect(() => {
    // Check if admin is already authenticated (from session storage)
    const adminStatus = sessionStorage.getItem('memorial-admin');
    if (adminStatus === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsAdmin(true);
      sessionStorage.setItem('memorial-admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('memorial-admin');
  };

  const changePassword = async (currentPassword: string, newPassword: string): Promise<boolean> => {
    // In production, this would validate current password and update to new hashed password
    if (currentPassword === ADMIN_CREDENTIALS.password) {
      // Update the password (in production, this would be hashed)
      ADMIN_CREDENTIALS.password = newPassword;
      return true;
    }
    return false;
  };

  // Admin data operations
  const addItem = (contentType: keyof MemorialData, item: any) => {
    setMemorialData(prev => ({
      ...prev,
      [contentType]: [...(prev[contentType] as any[]), { ...item, id: `${contentType.slice(0, -1)}-${Date.now()}` }]
    }));
  };

  const updateItem = (contentType: keyof MemorialData, id: string, updatedItem: any) => {
    setMemorialData(prev => ({
      ...prev,
      [contentType]: (prev[contentType] as any[]).map(item => 
        item.id === id ? { ...item, ...updatedItem } : item
      )
    }));
  };

  const deleteItem = (contentType: keyof MemorialData, id: string) => {
    setMemorialData(prev => ({
      ...prev,
      [contentType]: (prev[contentType] as any[]).filter(item => item.id !== id)
    }));
  };

  const getData = () => memorialData;

  return (
    <AdminContext.Provider value={{ 
      isAdmin, 
      login, 
      logout,
      changePassword,
      addItem,
      updateItem,
      deleteItem,
      getData
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
