import axios from 'axios';
import { Platform } from 'react-native';
import auth from '@react-native-firebase/auth';

const BASE_URL = process.env.API_BASE_URL || 'http://localhost:4000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add Firebase auth token
apiClient.interceptors.request.use(
  async config => {
    try {
      const user = auth().currentUser;
      if (user) {
        const idToken = await user.getIdToken();
        config.headers.Authorization = `Bearer ${idToken}`;
      }
    } catch (error) {
      // silently ignore auth errors here; server will handle auth failures
    }
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.data && error.response.data.message) {
      return Promise.reject(new Error(error.response.data.message));
    }
    return Promise.reject(error);
  }
);

export const get = (url, config) => apiClient.get(url, config).then(res => res.data);
export const post = (url, data, config) => apiClient.post(url, data, config).then(res => res.data);
export const put = (url, data, config) => apiClient.put(url, data, config).then(res => res.data);
export const del = (url, config) => apiClient.delete(url, config).then(res => res.data);

export default {
  get,
  post,
  put,
  delete: del,
};
