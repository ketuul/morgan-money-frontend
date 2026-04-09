import axios from 'axios';

const BASE_URL = 'http://morganmoney-env.eba-ir2tvmjn.us-east-1.elasticbeanstalk.com';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const signup = (name, email, password) =>
  api.post('/api/auth/signup', { name, email, password });

export const login = (email, password) =>
  api.post('/api/auth/login', { email, password });

export const getPortfolio = (accountId) =>
  api.get(`/api/portfolio/${accountId}`);

export const buyStock = (accountId, ticker, quantity) =>
  api.get(`/api/buy/${accountId}`, { params: { ticker, quantity } });

export const sellStock = (accountId, ticker, quantity) =>
  api.get(`/api/sell/${accountId}`, { params: { ticker, quantity } });

export const getPrice = (ticker) =>
  api.get('/api/price', { params: { ticker } });

export const createAccount = (name, location, startingBalance) =>
  api.post('/api/account', { name, location, startingBalance });
