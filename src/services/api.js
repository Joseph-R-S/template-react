import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL?.trim(),
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const baseURL = config.baseURL?.trim();
    if (!baseURL) {
      const error = new Error('Configure VITE_API_URL para usar a API.');
      error.code = 'API_CONFIG_ERROR';
      throw error;
    }
    let url;
    try {
      url = new URL(baseURL, window.location.origin);
    } catch {
      const error = new Error('VITE_API_URL deve ser uma URL HTTP(S) ou um caminho absoluto como /api.');
      error.code = 'API_CONFIG_ERROR';
      throw error;
    }
    if (
      (!baseURL.startsWith('/') && !/^https?:\/\//i.test(baseURL)) ||
      baseURL.startsWith('//') ||
      !['http:', 'https:'].includes(url.protocol) ||
      url.search || url.hash
    ) {
      const error = new Error('VITE_API_URL deve ser uma URL HTTP(S) ou um caminho absoluto como /api.');
      error.code = 'API_CONFIG_ERROR';
      throw error;
    }
    config.baseURL = baseURL;
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;