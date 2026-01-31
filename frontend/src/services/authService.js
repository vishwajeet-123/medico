import api from './api';

const API_URL = '/auth';

const register = (username, password) => {
  return api.post(API_URL + '/register', { username, password })
    .then(handleLoginResponse);
};

const login = (username, password) => {
  return api.post(API_URL + '/login', { username, password })
    .then(handleLoginResponse);
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('user'));
};

const handleLoginResponse = (response) => {
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
};

export default authService;