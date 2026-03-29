import api from './api';

export const productService = {
  getAll:        (params) => api.get('/products', { params }),
  getById:       (id)     => api.get(`/products/${id}`),
  getMyProducts: (params) => api.get('/my-products', { params }),
  create:        (data)   => api.post('/products', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update:  (id, data) => api.put(`/products/${id}`, data),
  delete:  (id)       => api.delete(`/products/${id}`),
};