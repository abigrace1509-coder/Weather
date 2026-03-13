import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = (userData) => api.post('/auth/register', userData);
export const loginUser = (credentials) => api.post('/auth/login', credentials);

export const fetchCurrentWeather = (params) => api.get('/weather/current', { params });
export const fetchForecastWeather = (params) => api.get('/weather/forecast', { params });
export const saveFavoriteCity = (city) => api.post('/weather/save', { city });
export const fetchWeatherHistory = () => api.get('/weather/history');

export default api;
