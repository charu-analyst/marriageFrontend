import api from './api';

// Auth Services
export const authService = {
  register: (userData) => api.post('/auth/signup', userData),
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
  refreshToken: () => api.post('/auth/refresh'),
};

// Template Services
export const templateService = {
  getAllTemplates: (filters = {}) => api.get('/templates', { params: filters }),
  getTemplateById: (id) => api.get(`/templates/${id}`),
  getTemplatesByCategory: (category) => api.get(`/templates/category/${category}`),
  searchTemplates: (query) => api.get('/templates/search', { params: { q: query } }),
  createTemplate: (data) => api.post('/templates', data),
  updateTemplate: (id, data) => api.put(`/templates/${id}`, data),
  deleteTemplate: (id) => api.delete(`/templates/${id}`),
};

// Order Services
export const orderService = {
  createOrder: (templateId, quantity = 1) => api.post('/orders', { templateId, quantity }),
  getOrders: () => api.get('/orders'),
  getOrderById: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}`, { status }),
};

// Payment Services
export const paymentService = {
  initializePayment: (orderId) => api.post(`/payments/initialize/${orderId}`),
  verifyPayment: (paymentData) => api.post('/payments/verify', paymentData),
  getPaymentStatus: (orderId) => api.get(`/payments/status/${orderId}`),
};

// Customization Services
export const customizationService = {
  saveCustomization: (templateId, data) => api.post(`/customizations/${templateId}`, data),
  getCustomization: (templateId) => api.get(`/customizations/${templateId}`),
  deleteCustomization: (templateId) => api.delete(`/customizations/${templateId}`),
};

// Download Services
export const downloadService = {
  downloadTemplate: (templateId, format = 'pdf', customizationId = null) =>
    api.get(`/downloads/${templateId}`, { params: { format, customizationId }, responseType: 'blob' }),
};

// User Services
export const userService = {
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  getDownloadHistory: () => api.get('/users/downloads'),
  getFavorites: () => api.get('/users/favorites'),
  addFavorite: (templateId) => api.post(`/users/favorites/${templateId}`),
  removeFavorite: (templateId) => api.delete(`/users/favorites/${templateId}`),
};

// Admin Services
export const adminService = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  getUsers: (page = 1) => api.get('/admin/users', { params: { page } }),
  banUser: (userId) => api.post(`/admin/users/${userId}/ban`),
  getOrders: (page = 1) => api.get('/admin/orders', { params: { page } }),
  getAnalytics: () => api.get('/admin/analytics'),
};

// AI Services
export const aiService = {
  generateContent: (templateType, userData) =>
    api.post('/ai/generate', { templateType, userData }),
  streamGeneration: (templateType, userData) =>
    api.post('/ai/generate-stream', { templateType, userData }),
};
