import api from './api';

export const notificationService = {
  getAll:     () => api.get('/notifications'),
  markRead:   (id) => api.post(`/notifications/${id}/read`),
  markAllRead: () => api.post('/notifications/read-all'),
  delete:     (id) => api.delete(`/notifications/${id}`),
  getPending:  () => api.get('/users/pending'),
  approve:    (id) => api.post(`/users/${id}/approve`),
  reject:     (id) => api.post(`/users/${id}/reject`),
};