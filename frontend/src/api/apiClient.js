import axios from 'axios';
import { normalizeApiError } from './apiError';

const BACKEND_PREFIX_URL = import.meta.env.VITE_BACKEND_PREFIX_URL;

const apiClient = axios.create({
  baseURL: BACKEND_PREFIX_URL,

  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

// Handle successful and failed HTTP responses centrally.
apiClient.interceptors.response.use(
  (response) => {
    return response; //return the backend response structure.
  },

  (error) => {
    return Promise.reject(normalizeApiError(error)); // if got an error normallize it.
  }
);

export default apiClient;
