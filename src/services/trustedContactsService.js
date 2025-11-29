import apiClient from './apiClient';

const fetchContacts = async (userId) => {
  if (!userId) throw new Error('User ID is required');
  return apiClient.get(`/contacts/${userId}`);
};

const addContact = async (userId, contact) => {
  if (!userId) throw new Error('User ID is required');
  if (!contact || !contact.name || !contact.phone || !contact.relation) {
    throw new Error('Contact must include name, phone, and relation');
  }
  return apiClient.post('/contacts', { userId, ...contact });
};

const updateContact = async (id, contact) => {
  if (!id) throw new Error('Contact ID is required');
  if (!contact || !contact.name || !contact.phone || !contact.relation) {
    throw new Error('Contact must include name, phone, and relation');
  }
  return apiClient.put(`/contacts/${id}`, contact);
};

const deleteContact = async (id) => {
  if (!id) throw new Error('Contact ID is required');
  return apiClient.delete(`/contacts/${id}`);
};

export default {
  fetchContacts,
  addContact,
  updateContact,
  deleteContact,
};
