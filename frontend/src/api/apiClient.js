import axios from 'axios';

const BACKEND_PREFIX_URL = import.meta.env.VITE_BACKEND_PREFIX_URL;

export const ApiClient = axios.create({
  baseURL: BACKEND_PREFIX_URL || 'https://leely.fastapicloud.dev/api/v2',

  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});
