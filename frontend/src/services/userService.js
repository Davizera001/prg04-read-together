import api, { request, cleanParams, USE_MOCKS } from './api';
import * as mock from '../mocks/mockApi';

// API: POST /api/users   Corpo: { name, username, email, password }   Resposta: usuário criado (sem senha)
export const registerUser = (data) =>
  request(() => mock.register(data), () => api.post('/users', data));

// API: GET /api/users/username/{username}  (opcional)  200 = em uso | 404 = disponível
export async function checkUsernameAvailable(username) {
  if (USE_MOCKS) return mock.usernameAvailable(username);
  try {
    await api.get(`/users/username/${encodeURIComponent(username)}`);
    return false;
  } catch (err) {
    if (err.response?.status === 404) return true;
    throw err;
  }
}

// API: GET /api/users/me   Resposta: usuário autenticado + contadores
export const getMe = () => request(() => mock.getMe(), () => api.get('/users/me'));

// API: PUT /api/users/me   Corpo: { name, bio }
export const updateMe = (data) => request(() => mock.updateMe(data), () => api.put('/users/me', data));

// API: GET /api/users/{username}   Resposta: perfil público
export const getUserByUsername = (username) =>
  request(() => mock.getUserByUsername(username), () => api.get(`/users/${encodeURIComponent(username)}`));

// API: GET /api/users?search=&page=&size=   Resposta: Page<usuário>
export const getUsers = (params = {}) =>
  request(() => mock.getUsers(params), () => api.get('/users', { params: cleanParams(params) }));

// API: GET /api/users/{username}/following?page=&size=   Resposta: Page<usuário>
export const getFollowing = (username, params = {}) =>
  request(
    () => mock.getFollowing(username, params),
    () => api.get(`/users/${encodeURIComponent(username)}/following`, { params: cleanParams(params) }),
  );

// API: POST /api/users/{userId}/follow
export const followUser = (userId) => request(() => mock.followUser(userId), () => api.post(`/users/${userId}/follow`));

// API: DELETE /api/users/{userId}/follow
export const unfollowUser = (userId) => request(() => mock.unfollowUser(userId), () => api.delete(`/users/${userId}/follow`));
