import axios from 'axios';
import { getStoredAuth } from './authStorage';

// true (padrão) = dados simulados em src/mocks. Para usar o backend: VITE_USE_MOCKS=false no .env
export const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== 'false';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = getStoredAuth()?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/** Remove parâmetros vazios antes de montar a query string. */
export const cleanParams = (params = {}) =>
  Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''));

/** Executa a versão mockada ou a real, devolvendo sempre apenas os dados (res.data). */
export async function request(mockFn, realFn) {
  if (USE_MOCKS) return mockFn();
  const res = await realFn();
  return res.data;
}

/** Texto amigável para exibir ao usuário a partir de qualquer erro. */
export function getErrorMessage(err, fallback = 'Algo deu errado. Tente novamente.') {
  if (err?.response?.data?.message) return err.response.data.message;
  if (err?.code === 'ERR_NETWORK') return 'Não foi possível conectar ao servidor. Verifique se a API está no ar.';
  return err?.message || fallback;
}

export default api;
