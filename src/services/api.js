import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle specific error codes
      if (error.response.status === 401) {
        // Unauthorized - redirect to login only if not on login page
        if (!window.location.pathname.includes('/login')) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// API Service
export const apiService = {
  // ==================== AUTH APIs ====================
  async login(email, password) {
    try {
      const response = await apiClient.post('/users/login', {
        email_or_phone: email,
        password
      });
      if (response.data) {
        return { success: true, data: response.data, message: response.data.message };
      }
      return { success: false, message: 'Login failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || error.message || 'Login failed',
      };
    }
  },

  async verifyOTP(email, otpCode) {
    try {
      const response = await apiClient.post('/users/verify-otp', {
        email_or_phone: email,
        otp: otpCode,
      });
      if (response.data?.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        // Store user information from response
        const userData = {
          user_id: response.data.user_id,
          username: response.data.username,
          email: response.data.email,
          tenant_id: response.data.tenant_id,
          role_name: response.data.role_name
        };
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true, data: response.data };
      }
      return { success: false, message: 'OTP verification failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'OTP verification failed',
      };
    }
  },

  async register(userData) {
    try {
      const response = await apiClient.post('/users/register', userData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Registration failed',
      };
    }
  },

  async logout() {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      await apiClient.post('/users/logout', { user_id: user.user_id });
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      return { success: true };
    } catch (error) {
      // Clear local storage even if API call fails
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      return { success: false, message: error.message };
    }
  },

  async requestPasswordReset(email) {
    try {
      const response = await apiClient.post('/users/forgot-password', { email });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to send password reset email',
      };
    }
  },

  async resetPassword(email, newPassword, confirmPassword) {
    try {
      const response = await apiClient.post(`/users/reset-password/${email}`, {
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Password reset failed',
      };
    }
  },

  async verifyResetPasswordOTP(email, otpCode) {
    try {
      const response = await apiClient.post('/users/verify-reset-password-otp', {
        email_or_phone: email,
        otp: otpCode,
      });
      if (response.data?.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        // Store user information from response
        const userData = {
          user_id: response.data.user_id,
          username: response.data.username,
          email: response.data.email,
          tenant_id: response.data.tenant_id,
          role_name: response.data.role_name
        };
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true, data: response.data };
      }
      return { success: false, message: 'OTP verification failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'OTP verification failed',
      };
    }
  },

  getCurrentUser() {
    const user = localStorage.getItem('user');
    if (user) {
      return { success: true, data: JSON.parse(user) };
    }
    return { success: false, data: null };
  },

  // ==================== MASTERS APIs ====================
  async getMasterData(params = {}) {
    try {
      const response = await apiClient.get('/masters/master-data', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch master data',
      };
    }
  },

  async getMasterDataById(id) {
    try {
      const response = await apiClient.get(`/masters/master-data/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch master data',
      };
    }
  },

  async getMasterDataByType(type, isActive = 1) {
    try {
      const response = await apiClient.get(`/masters/master-data/type/${type}`, {
        params: { is_active: isActive },
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch master data',
      };
    }
  },

  async createMasterData(data) {
    try {
      const response = await apiClient.post('/masters/master-data', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create master data',
      };
    }
  },

  async updateMasterData(id, data) {
    try {
      const response = await apiClient.put(`/masters/master-data/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update master data',
      };
    }
  },

  async deleteMasterData(id) {
    try {
      await apiClient.delete(`/masters/master-data/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete master data',
      };
    }
  },

  async getMasterDataTypes() {
    try {
      const response = await apiClient.get('/masters/master-data/types/list');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch master data types',
      };
    }
  },

  // ==================== BLUEPRINT APIs ====================
  // Organizations
  async getOrganizations(params = {}) {
    try {
      const response = await apiClient.get('/blueprint/organizations', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch organizations',
      };
    }
  },

  async getOrganizationById(id) {
    try {
      const response = await apiClient.get(`/blueprint/organizations/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch organization',
      };
    }
  },

  async createOrganization(data) {
    try {
      const response = await apiClient.post('/blueprint/organizations', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create organization',
      };
    }
  },

  async updateOrganization(id, data) {
    try {
      const response = await apiClient.put(`/blueprint/organizations/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update organization',
      };
    }
  },

  async deleteOrganization(id) {
    try {
      await apiClient.delete(`/blueprint/organizations/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete organization',
      };
    }
  },

  // Facilities
  async getFacilities(params = {}) {
    try {
      const response = await apiClient.get('/blueprint/facilities', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch facilities',
      };
    }
  },

  async getFacilityById(id) {
    try {
      const response = await apiClient.get(`/blueprint/facilities/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch facility',
      };
    }
  },

  async createFacility(data) {
    try {
      const response = await apiClient.post('/blueprint/facilities', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create facility',
      };
    }
  },

  async updateFacility(id, data) {
    try {
      const response = await apiClient.put(`/blueprint/facilities/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update facility',
      };
    }
  },

  async deleteFacility(id) {
    try {
      await apiClient.delete(`/blueprint/facilities/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete facility',
      };
    }
  },

  // Departments
  async getDepartments(params = {}) {
    try {
      const response = await apiClient.get('/blueprint/departments', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch departments',
      };
    }
  },

  async getDepartmentById(id) {
    try {
      const response = await apiClient.get(`/blueprint/departments/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch department',
      };
    }
  },

  async createDepartment(data) {
    try {
      const response = await apiClient.post('/blueprint/departments', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create department',
      };
    }
  },

  async updateDepartment(id, data) {
    try {
      const response = await apiClient.put(`/blueprint/departments/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update department',
      };
    }
  },

  async deleteDepartment(id) {
    try {
      await apiClient.delete(`/blueprint/departments/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete department',
      };
    }
  },

  // Specialties
  async getSpecialties(params = {}) {
    try {
      const response = await apiClient.get('/blueprint/specialties', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch specialties',
      };
    }
  },

  async getSpecialtyById(id) {
    try {
      const response = await apiClient.get(`/blueprint/specialties/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch specialty',
      };
    }
  },

  async createSpecialty(data) {
    try {
      const response = await apiClient.post('/blueprint/specialties', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create specialty',
      };
    }
  },

  async updateSpecialty(id, data) {
    try {
      const response = await apiClient.put(`/blueprint/specialties/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update specialty',
      };
    }
  },

  async deleteSpecialty(id) {
    try {
      await apiClient.delete(`/blueprint/specialties/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete specialty',
      };
    }
  },

  // Service Zones
  async getServiceZones(params = {}) {
    try {
      const response = await apiClient.get('/blueprint/service-zones', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch service zones',
      };
    }
  },

  async getServiceZoneById(id) {
    try {
      const response = await apiClient.get(`/blueprint/service-zones/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch service zone',
      };
    }
  },

  async createServiceZone(data) {
    try {
      const response = await apiClient.post('/blueprint/service-zones', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create service zone',
      };
    }
  },

  async updateServiceZone(id, data) {
    try {
      const response = await apiClient.put(`/blueprint/service-zones/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update service zone',
      };
    }
  },

  async deleteServiceZone(id) {
    try {
      await apiClient.delete(`/blueprint/service-zones/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete service zone',
      };
    }
  },

  // ==================== EVV APIs ====================
  async getEVVSettings(params = {}) {
    try {
      const response = await apiClient.get('/evv/evv-settings', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch EVV settings',
      };
    }
  },

  async getEVVSettingsById(id) {
    try {
      const response = await apiClient.get(`/evv/evv-settings/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch EVV settings',
      };
    }
  },

  async getEVVSettingsByFacility(facilityId) {
    try {
      const response = await apiClient.get(`/evv/evv-settings/facility/${facilityId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch EVV settings',
      };
    }
  },

  async createEVVSettings(data) {
    try {
      const response = await apiClient.post('/evv/evv-settings', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create EVV settings',
      };
    }
  },

  async updateEVVSettings(id, data) {
    try {
      const response = await apiClient.put(`/evv/evv-settings/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update EVV settings',
      };
    }
  },

  async deleteEVVSettings(id) {
    try {
      await apiClient.delete(`/evv/evv-settings/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete EVV settings',
      };
    }
  },

  // ==================== NOTIFICATIONS APIs ====================
  // Notification Templates
  async getNotificationTemplates(params = {}) {
    try {
      const response = await apiClient.get('/notifications/notification-templates', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch notification templates',
      };
    }
  },

  async getNotificationTemplateById(id) {
    try {
      const response = await apiClient.get(`/notifications/notification-templates/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch notification template',
      };
    }
  },

  async getNotificationTemplateByCode(code) {
    try {
      const response = await apiClient.get(`/notifications/notification-templates/code/${code}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch notification template',
      };
    }
  },

  async createNotificationTemplate(data) {
    try {
      const response = await apiClient.post('/notifications/notification-templates', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create notification template',
      };
    }
  },

  async updateNotificationTemplate(id, data) {
    try {
      const response = await apiClient.put(`/notifications/notification-templates/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update notification template',
      };
    }
  },

  async deleteNotificationTemplate(id) {
    try {
      await apiClient.delete(`/notifications/notification-templates/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete notification template',
      };
    }
  },

  // Alert Thresholds
  async getAlertThresholds(params = {}) {
    try {
      const response = await apiClient.get('/notifications/alert-thresholds', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch alert thresholds',
      };
    }
  },

  async getAlertThresholdById(id) {
    try {
      const response = await apiClient.get(`/notifications/alert-thresholds/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch alert threshold',
      };
    }
  },

  async getAlertThresholdsByType(type, isActive = 1) {
    try {
      const response = await apiClient.get(`/notifications/alert-thresholds/type/${type}`, {
        params: { is_active: isActive },
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to fetch alert thresholds',
      };
    }
  },

  async createAlertThreshold(data) {
    try {
      const response = await apiClient.post('/notifications/alert-thresholds', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to create alert threshold',
      };
    }
  },

  async updateAlertThreshold(id, data) {
    try {
      const response = await apiClient.put(`/notifications/alert-thresholds/${id}`, data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to update alert threshold',
      };
    }
  },

  async deleteAlertThreshold(id) {
    try {
      await apiClient.delete(`/notifications/alert-thresholds/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to delete alert threshold',
      };
    }
  },
};

export default apiClient;