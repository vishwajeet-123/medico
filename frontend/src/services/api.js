import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// Interceptor to add the auth token to every request
api.interceptors.request.use(
  (config) => {
    // Read user directly from localStorage to avoid circular dependencies
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (user && user.token) {
      config.headers['Authorization'] = 'Bearer ' + user.token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;