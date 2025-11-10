import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const response = await axios.post(`${API_BASE_URL}/users/refresh-token`, {
          user_id: user.user_id
        });
        
        const { access_token } = response.data;
        localStorage.setItem('access_token', access_token);
        
        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth API functions
export const authService = {
  // Register new user
  register: async (userData) => {
    const response = await api.post('/users/register', userData);
    return response.data;
  },

  // Login: Validate credentials and send OTP
  login: async (email_or_phone, password) => {
    const response = await api.post('/users/login', {
      email_or_phone,
      password
    });
    return response.data;
  },

  // Verify OTP and complete login
  verifyOTP: async (email_or_phone, otpCode) => {
    const response = await api.post('/users/verify-otp', {
      email_or_phone,
      otp: otpCode
    });
    
    const { access_token, user_id, tenant_id, role_name } = response.data;
    
    // Store tokens and user info
    localStorage.setItem('access_token', access_token);
    localStorage.setItem('user', JSON.stringify({
      user_id,
      tenant_id,
      role_name
    }));
    
    return response.data;
  },

  // Resend OTP
  resendOTP: async (email_or_phone) => {
    const response = await api.post('/users/resend-otp', {
      email_or_phone
    });
    return response.data;
  },

  // Logout
  logout: async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    try {
      await api.post('/users/logout', { user_id: user.user_id });
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
    }
  },

  // Password reset request
  requestPasswordReset: async (email) => {
    const response = await api.post('/users/forgot-password', { email });
    return response.data;
  },

  // Password reset with new password
  resetPassword: async (email, newPassword, confirmPassword) => {
    const response = await api.post(`/users/reset-password/${email}`, {
      new_password: newPassword,
      confirm_password: confirmPassword
    });
    return response.data;
  },

  // Verify reset password OTP
  verifyResetPasswordOTP: async (email_or_phone, otpCode) => {
    const response = await api.post('/users/verify-reset-password-otp', {
      email_or_phone,
      otp: otpCode
    });
    
    const { access_token, user_id, tenant_id, role_name } = response.data;
    
    // Store tokens and user info
    localStorage.setItem('access_token', access_token);
    localStorage.setItem('user', JSON.stringify({
      user_id,
      tenant_id,
      role_name
    }));
    
    return response.data;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};

export default authService;