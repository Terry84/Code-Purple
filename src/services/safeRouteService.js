import apiClient from './apiClient';

const getSafeZones = async () => {
  return apiClient.get('/safezones');
};

const getRoute = async (userLocation, destination) => {
  if (!userLocation || !destination) {
    throw new Error('Both userLocation and destination are required');
  }
  return apiClient.post('/route', { start: userLocation, end: destination });
};

export default {
  getSafeZones,
  getRoute,
};
