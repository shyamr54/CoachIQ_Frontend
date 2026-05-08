import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { apiClient } from '../api/client';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (phone: string, otp: string) => Promise<void>;
  requestOtp: (phone: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('user');
    if (storedToken) {
      setToken(storedToken);
      apiClient.setToken(storedToken);
    }
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const requestOtp = async (phone: string) => {
    setIsLoading(true);
    try {
      const response = await apiClient.post<any>('/auth/request-otp', { phone });
      if (response.success) {
        console.log('OTP requested successfully', response.data);
        if (response.data && response.data.debugOtp) {
          console.log(`DEBUG OTP: ${response.data.debugOtp}`);
          alert(`Debug OTP (Development only): ${response.data.debugOtp}`);
        }
      } else {
        throw new Error(response.error || 'Failed to request OTP');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (phone: string, otp: string) => {
    setIsLoading(true);
    try {
      const response = await apiClient.post('/auth/verify-otp', {
        phone,
        otp,
      });

      if (response.success && response.data) {
        const data = response.data as { token: string; user: User };
        const newToken = data.token;
        const newUser = data.user;

        setToken(newToken);
        setUser(newUser);
        apiClient.setToken(newToken);
        localStorage.setItem('authToken', newToken);
        localStorage.setItem('user', JSON.stringify(newUser));
      } else {
        throw new Error(response.error || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    apiClient.clearToken();
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        requestOtp,
        logout,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
