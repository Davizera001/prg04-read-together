import api, { request, cleanParams } from './api';
import * as mock from '../mocks/mockApi';

// API: GET /api/books?search=&category=&sort=&page=&size=
// Resposta: Page<livro> { content, number, size, totalElements, totalPages }
// (category e sort são extras às previstas na documentação)
export const getBooks = (params = {}) =>
  request(() => mock.getBooks(params), () => api.get('/books', { params: cleanParams(params) }));

// API: GET /api/books/{id}   Resposta: livro + averageRating, reviewsCount, readersCount, inLibrary, userReview
export const getBookById = (id) => request(() => mock.getBookById(id), () => api.get(`/books/${id}`));

// API sugerida (NÃO prevista na documentação): GET /api/stats  ->  { books, readers, reviews }
// Usada apenas na faixa de números da página Início.
export const getSiteStats = () => request(() => mock.getSiteStats(), () => api.get('/stats'));
