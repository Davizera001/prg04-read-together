import api, { request, cleanParams } from './api';
import * as mock from '../mocks/mockApi';

const q = (params) => ({ params: cleanParams(params) });

// API: GET /api/reviews?page=&size=   Resposta: Page<avaliação> (mais recentes primeiro)
export const getRecentReviews = (params = {}) =>
  request(() => mock.getRecentReviews(params), () => api.get('/reviews', q(params)));

// API: GET /api/books/{id}/reviews?page=&size=
export const getBookReviews = (bookId, params = {}) =>
  request(() => mock.getBookReviews(bookId, params), () => api.get(`/books/${bookId}/reviews`, q(params)));

// API: GET /api/users/me/reviews?page=&size=
export const getMyReviews = (params = {}) =>
  request(() => mock.getMyReviews(params), () => api.get('/users/me/reviews', q(params)));

// API: GET /api/users/{username}/reviews?page=&size=
export const getUserReviews = (username, params = {}) =>
  request(
    () => mock.getUserReviews(username, params),
    () => api.get(`/users/${encodeURIComponent(username)}/reviews`, q(params)),
  );

// API: POST /api/books/{id}/reviews   Corpo: { rating, comment }
export const createReview = (bookId, data) =>
  request(() => mock.createReview(bookId, data), () => api.post(`/books/${bookId}/reviews`, data));

// API: PUT /api/reviews/{reviewId}   Corpo: { rating, comment }   (somente o dono)
export const updateReview = (reviewId, data) =>
  request(() => mock.updateReview(reviewId, data), () => api.put(`/reviews/${reviewId}`, data));

// API: DELETE /api/reviews/{reviewId}   (somente o dono)
export const deleteReview = (reviewId) =>
  request(() => mock.deleteReview(reviewId), () => api.delete(`/reviews/${reviewId}`));

// API: POST /api/reviews/{reviewId}/likes
export const likeReview = (reviewId) =>
  request(() => mock.likeReview(reviewId), () => api.post(`/reviews/${reviewId}/likes`));

// API: DELETE /api/reviews/{reviewId}/likes
export const unlikeReview = (reviewId) =>
  request(() => mock.unlikeReview(reviewId), () => api.delete(`/reviews/${reviewId}/likes`));
