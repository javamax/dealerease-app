import axios from 'axios';
import type { AxiosError, AxiosResponse } from 'axios';

type ErrorResponse = {
  timestamp: string;
  status: string | number;
  error: string;
  path: string;
};

const isErrorResponse = (data: unknown): data is ErrorResponse => {
  return typeof data === 'object' && data !== null && 'status' in data && 'error' in data;
};

export const client = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 1 * 40 * 1000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Интерцептор запросов (опционально)
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Интерцептор ответов
client.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (axios.isAxiosError(error)) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Axios Error:', error);
      }

      const { message, config, response } = error;
      const errorData = response?.data;

      const errorCustom: ErrorResponse = {
        timestamp: new Date().toISOString(),
        status: (isErrorResponse(errorData) ? errorData.status : response?.status) || 500,
        error: (isErrorResponse(errorData) ? errorData.error : message) || 'Unknown error',
        path: (isErrorResponse(errorData) ? errorData.path : config?.url) || '/',
      };

      return Promise.reject(errorCustom);
    }
    return Promise.reject('Неизвестная ошибка');
  },
);
