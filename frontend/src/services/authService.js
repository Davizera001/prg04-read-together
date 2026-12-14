import api, { request } from './api';
import * as mock from '../mocks/mockApi';

// API: POST /api/auth/login
// Corpo: { email, password }
// Resposta esperada: { user: {...dados básicos...}, token: "..." }
export const login = ({ email, password }) =>
  request(
    () => mock.login({ email, password }),
    () => api.post('/auth/login', { email, password }),
  );
