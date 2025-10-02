import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Anexa token (somente no client)
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRedirecting = false;

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url = (error?.config?.url || '') as string;

    if (status === 401) {
      // ⚠️ NUNCA redireciona quando a 401 vem do próprio login/registro
      const isAuthRoute =
        url.includes('/auth/login') ||
        url.includes('/auth/register') ||
        url.includes('/users'); // seu register chama POST /users

      if (isAuthRoute) {
        // deixa a página tratar o erro e mostrar “email/senha inválidos”
        return Promise.reject(error);
      }

      // 401 em rotas protegidas -> limpa sessão e manda para /auth/login
      if (typeof window !== 'undefined' && !isRedirecting) {
        isRedirecting = true;
        localStorage.removeItem('token');

        // opcional: guarda rota atual para voltar depois do login
        const next = window.location.pathname + window.location.search;
        window.location.href = `/auth/login?next=${encodeURIComponent(next)}`;
      }
    }

    // (opcional) Tratar 403 de forma semelhante:
    // if (status === 403) { ... }

    return Promise.reject(error);
  }
);
