import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_GATEWAY_URL || 'http://localhost:12000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`Response from ${response.config.url}:`, response.status);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Basic Operations API
export const basicOperations = {
  add: (a, b) => api.post('/api/basic/add', { a, b }),
  subtract: (a, b) => api.post('/api/basic/subtract', { a, b }),
  multiply: (a, b) => api.post('/api/basic/multiply', { a, b }),
  divide: (a, b) => api.post('/api/basic/divide', { a, b }),
  percentage: (value, percentage) => api.post('/api/basic/percentage', { value, percentage }),
  modulo: (a, b) => api.post('/api/basic/modulo', { a, b }),
};

// Scientific Operations API
export const scientificOperations = {
  sin: (value, mode = 'radians') => api.post('/api/scientific/sin', { value, mode }),
  cos: (value, mode = 'radians') => api.post('/api/scientific/cos', { value, mode }),
  tan: (value, mode = 'radians') => api.post('/api/scientific/tan', { value, mode }),
  log: (value, base = 10) => api.post('/api/scientific/log', { value, base }),
  ln: (value) => api.post('/api/scientific/ln', { value }),
  sqrt: (value) => api.post('/api/scientific/sqrt', { value }),
  power: (base, exponent) => api.post('/api/scientific/power', { base, exponent }),
  factorial: (value) => api.post('/api/scientific/factorial', { value }),
  exp: (value) => api.post('/api/scientific/exp', { value }),
};

// History API
export const historyAPI = {
  getHistory: (sessionId = 'default', limit = 50, offset = 0) => 
    api.get('/api/history', { params: { sessionId, limit, offset } }),
  saveCalculation: (calculation) => api.post('/api/history', calculation),
  clearHistory: (sessionId = 'default') => 
    api.delete('/api/history', { params: { sessionId } }),
  deleteCalculation: (id) => api.delete(`/api/history/${id}`),
  getStats: (sessionId = 'default') => 
    api.get('/api/history/stats/summary', { params: { sessionId } }),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;