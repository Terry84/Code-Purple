import apiClient from './apiClient';

const sendSOSAlert = async (payload) => {
  if (!payload || !payload.message) {
    throw new Error('SOS alert payload must include a message');
  }
  return apiClient.post('/alerts', payload);
};

export default {
  sendSOSAlert,
};
