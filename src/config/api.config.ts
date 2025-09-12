/**
 * API configuration constants
 */

export const API_CONFIG = {
  
  BASE_URL: import.meta.env.VITE_API_URL,
  TIMEOUT: 10000,
  HEADERS: {
    'Content-Type': 'application/json',
  },  
} as const;

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
  },
  users: {
    list: '/usuarios',
    create: '/usuarios',
    getById: (id: string) => `/usuarios/${id}`,
    update: (id: string) => `/usuarios/${id}`,
    delete: (id: string) => `/usuarios/${id}`,
  },
} as const;
