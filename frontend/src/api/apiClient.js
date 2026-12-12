import axios from 'axios';
import { NormalizeApiError } from './apiError.js';

const BACKEND_PREFIX_URL = import.meta.env.VITE_BACKEND_PREFIX_URL;

const ApiClient = axios.create({
  baseURL: BACKEND_PREFIX_URL,

  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

// Handle successful and failed HTTP responses centrally.
ApiClient.interceptors.response.use(
  (response) => {
    console.log('apiclient return response.');
    return response; //return the backend response structure.
  },

  (error) => {
    return Promise.reject(NormalizeApiError(error)); // if got an error normallize it.
  }
);

export default ApiClient;
