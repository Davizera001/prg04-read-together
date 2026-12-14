import api, { request, cleanParams } from './api';
import * as mock from '../mocks/mockApi';

// API: GET /api/users/me/books?page=&size=   Resposta: Page<livro>
export const getMyLibrary = (params = {}) =>
  request(() => mock.getMyLibrary(params), () => api.get('/users/me/books', { params: cleanParams(params) }));

// API: PUT /api/users/me/books/{bookId}
export const addToLibrary = (bookId) =>
  request(() => mock.addToLibrary(bookId), () => api.put(`/users/me/books/${bookId}`));

// API: DELETE /api/users/me/books/{bookId}
export const removeFromLibrary = (bookId) =>
  request(() => mock.removeFromLibrary(bookId), () => api.delete(`/users/me/books/${bookId}`));
