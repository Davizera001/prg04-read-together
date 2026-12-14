export const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString('pt-BR') : '');
export const memberSince = (iso) => (iso ? new Date(iso).getFullYear() : '');
export const formatNumber = (n) => Number(n || 0).toLocaleString('pt-BR');
export const plural = (n, one, many) => `${formatNumber(n)} ${n === 1 ? one : many}`;
