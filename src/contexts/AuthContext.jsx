import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthState = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (token) {
          const response = apiService.getCurrentUser();
          if (response.success && response.data) {
            setCurrentUser(response.data);
          } else {
            localStorage.removeItem('access_token');
            localStorage.removeItem('user');
            setCurrentUser(null);
          }
        }
      } catch (error) {
        console.error('Error checking auth state:', error);
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuthState();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await apiService.login(email, password);

      if (!response.success) {
        // Check if account needs verification
        if (response.message && response.message.includes('not verified')) {
          const unverifiedError = new Error(response.message);
          unverifiedError.requiresVerification = true;
          unverifiedError.userEmail = email;
          throw unverifiedError;
        }
        throw new Error(response.message || 'Login failed');
      }

      // Return success - OTP modal will be shown
      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const loginWithVerification = async (email, verificationCode) => {
    setLoading(true);
    try {
      const verifyResponse = await apiService.verifyOTP(email, verificationCode);
      
      if (verifyResponse.success && verifyResponse.data) {
        // User data is already stored in localStorage by apiService
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        setCurrentUser(userData);
        return verifyResponse;
      } else {
        throw new Error(verifyResponse.message || 'OTP verification failed');
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const response = await apiService.register(userData);

      if (!response.success) {
        throw new Error(response.message || 'Registration failed');
      }

      return response.data;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await apiService.logout();
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      setCurrentUser(null);
    }
  };

  const resetPassword = async (email) => {
    setLoading(true);
    try {
      const response = await apiService.requestPasswordReset(email);

      if (!response.success) {
        throw new Error(response.message || 'Failed to send password reset email');
      }

      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const confirmPasswordReset = async (email, newPassword, confirmPassword) => {
    setLoading(true);
    try {
      const response = await apiService.resetPassword(email, newPassword, confirmPassword);

      if (!response.success) {
        throw new Error(response.message || 'Password reset failed');
      }

      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const verifyResetPasswordOTP = async (email, otpCode) => {
    setLoading(true);
    try {
      const response = await apiService.verifyResetPasswordOTP(email, otpCode);
      
      if (response.success && response.data) {
        // User data is already stored in localStorage by apiService
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        setCurrentUser(userData);
        return response;
      } else {
        throw new Error(response.message || 'OTP verification failed');
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const refreshUser = async () => {
    try {
      const response = apiService.getCurrentUser();
      if (response.success && response.data) {
        setCurrentUser(response.data);
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  const value = {
    currentUser,
    loading,
    login,
    register,
    logout,
    resetPassword,
    confirmPasswordReset,
    refreshUser,
    loginWithVerification,
    verifyResetPasswordOTP,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};