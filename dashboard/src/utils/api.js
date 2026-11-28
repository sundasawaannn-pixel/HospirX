import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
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
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API methods
export const hospitalAPI = {
  getAll: () => api.get('/api/hospitals'),
  getById: (id) => api.get(`/api/hospitals/${id}`),
  create: (data, config) => api.post('/api/hospitals', data, config),
  update: (id, data, config) => api.put(`/api/hospitals/${id}`, data, config),
  delete: (id) => api.delete(`/api/hospitals/${id}`),
};

export const appointmentAPI = {
  getAll: () => api.get('/api/appointments'),
  getById: (id) => api.get(`/api/appointments/${id}`),
  create: (data) => api.post('/api/appointments', data),
  update: (id, data) => api.put(`/api/appointments/${id}`, data),
  updateStatus: (id, status) => api.put(`/api/appointments/${id}`, { status }),
  delete: (id) => api.delete(`/api/appointments/${id}`),
};

export const userAPI = {
  getAll: () => api.get('/api/users'),
  getById: (id) => api.get(`/api/users/${id}`),
  update: (id, data) => api.put(`/api/users/${id}`, data),
  updateRoles: (id, roles) => api.put(`/api/users/${id}/roles`, { roles }),
  delete: (id) => api.delete(`/api/users/${id}`),
};

export const analyticsAPI = {
  getStats: () => api.get('/api/analytics/stats'),
  getTrends: () => api.get('/api/analytics/trends'),
};

export default api;
