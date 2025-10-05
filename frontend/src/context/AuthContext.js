import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing auth token on app load
    const token = localStorage.getItem('authToken');
    if (token) {
      // In a real app, you would validate the token with your backend
      setUser({
        id: 1,
        name: 'Dr. Smith',
        email: 'dr.smith@university.edu',
        role: 'faculty'
      });
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      // Mock login - in real app, call your API
      setUser({
        id: 1,
        name: 'Dr. Smith',
        email: 'dr.smith@university.edu',
        role: 'faculty'
      });
      localStorage.setItem('authToken', 'mock-jwt-token');
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authToken');
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

