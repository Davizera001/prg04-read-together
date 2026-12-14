// Guarda { user, token } no navegador. "Lembrar de mim" => localStorage; senão => sessionStorage.
const KEY = 'readtogether:auth';

export function getStoredAuth() {
  try {
    const raw = localStorage.getItem(KEY) || sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredAuth(auth, remember = true) {
  clearStoredAuth();
  try {
    (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(auth));
  } catch { /* ignora */ }
}

export function clearStoredAuth() {
  try {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
  } catch { /* ignora */ }
}

export function updateStoredUser(user) {
  [localStorage, sessionStorage].forEach((storage) => {
    try {
      const raw = storage.getItem(KEY);
      if (raw) {
        const auth = JSON.parse(raw);
        storage.setItem(KEY, JSON.stringify({ ...auth, user: { ...auth.user, ...user } }));
      }
    } catch { /* ignora */ }
  });
}
