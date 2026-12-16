import api, { request, cleanParams } from './api';
import * as mock from '../mocks/mockApi';

export const getBooks = (params = {}) =>
  request(() => mock.getBooks(params), () => api.get('/books', { params: cleanParams(params) }));

export const getBookById = (id) => request(() => mock.getBookById(id), () => api.get(`/books/${id}`));

export const createBook = (payload) =>
  request(
    () => Promise.reject(new Error('Disponível apenas com o backend conectado.')),
    () => api.post('/books', payload),
  );

export const getSiteStats = () => request(() => mock.getSiteStats(), () => api.get('/stats'));