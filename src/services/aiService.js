import apiClient from './apiClient';

const analyzeText = async (text) => {
  if (!text || typeof text !== 'string' || text.trim() === '') {
    throw new Error('Text input cannot be empty');
  }
  return apiClient.post('/check-text', { text });
};

export default {
  analyzeText,
};
