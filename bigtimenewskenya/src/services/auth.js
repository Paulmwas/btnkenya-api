// src/services/auth.js
import { apiRequest } from './api.js';

export const authService = {
  // Login user
  login: async (credentials) => {
    const data = await apiRequest.post('/auth/login/', credentials);
    
    // Store tokens if login successful
    if (data.access && data.refresh) {
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
    }
    
    return data;
  },

  // Register new user
  register: async (userData) => {
    const data = await apiRequest.post('/auth/register/', userData);
    return data;
  },

  // Logout user
  logout: async () => {
    try {
      await apiRequest.post('/auth/logout/');
    } catch (error) {
      console.warn('Logout request failed:', error);
    } finally {
      // Always clear local storage
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  },

  // Get user profile
  getProfile: async () => {
    const data = await apiRequest.get('/auth/profile/');
    return data;
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const data = await apiRequest.put('/auth/profile/', profileData);
    return data;
  },

  // Update profile with more fields
  updateProfileExtended: async (profileData) => {
    const data = await apiRequest.put('/auth/profile/update/', profileData);
    return data;
  },

  // Partial profile update
  patchProfile: async (profileData) => {
    const data = await apiRequest.patch('/auth/profile/update/', profileData);
    return data;
  },

  // Change password
  changePassword: async (passwordData) => {
    const data = await apiRequest.put('/auth/change-password/', passwordData);
    return data;
  },

  // Refresh token
  refreshToken: async (refreshToken) => {
    const data = await apiRequest.post('/auth/token/refresh/', {
      refresh: refreshToken,
    });
    
    if (data.access) {
      localStorage.setItem('access_token', data.access);
    }
    
    return data;
  },

  // Get all authors (public)
  getAuthors: async (page = 1) => {
    const data = await apiRequest.get(`/auth/authors/?page=${page}`);
    return data;
  },

  // Get specific author
  getAuthor: async (authorId) => {
    const data = await apiRequest.get(`/auth/authors/${authorId}/`);
    return data;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('access_token');
    return !!token;
  },

  // Get stored tokens
  getTokens: () => {
    return {
      access: localStorage.getItem('access_token'),
      refresh: localStorage.getItem('refresh_token'),
    };
  },

  // Clear authentication data
  clearAuth: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};