import axios from 'axios';
import appConfig from '../config.json';

const BASE    = appConfig.api.baseUrl;
const TIMEOUT = appConfig.api.timeout;

const client = axios.create({ baseURL: BASE, timeout: TIMEOUT });

export const getUsers       = ()     => client.get('/users');
export const createUser     = (data) => client.post('/users', data);
export const deleteUser     = (id)   => client.delete(`/users/${id}`);

export const getProducts    = ()     => client.get('/products');
export const createProduct  = (data) => client.post('/products', data);
export const deleteProduct  = (id)   => client.delete(`/products/${id}`);

export const getPurchases   = ()     => client.get('/purchases');
export const createPurchase = (data) => client.post('/purchases', data);
export const deletePurchase = (id)   => client.delete(`/purchases/${id}`);

export const getRecommendations = (userId, topN = 5, k = 5) =>
  client.get(`/recommendations/${userId}?topN=${topN}&k=${k}`);

export const getAccuracy = (k = 5) => client.get(`/accuracy?k=${k}`);
export const getStats    = ()      => client.get('/stats');
export const seedData    = ()      => client.post('/seed');

/** Завантажити експорт як файл (JSON або CSV) */
export const exportData = (format = 'json') => {
  const url = `${BASE}/export?format=${format}`;
  const a   = document.createElement('a');
  a.href    = url;
  a.download = `recoshop_export_${Date.now()}.${format}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
