import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
    accept: '*/*',
    'api-key': import.meta.env.VITE_API_KEY,
  },
});

export default api;
