import axios from 'axios';

const api = axios.create({
  baseURL: 'https://66b1f8e71ca8ad33d4f5f63e.mockapi.io',
  timeout: 10000,
});

export const getCampers = async (params) => {
  const response = await api.get('/campers', { params });
  return response.data;
};

export const getCamperById = async (id) => {
  const response = await api.get(`/campers/${id}`);
  return response.data;
};
