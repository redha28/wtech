import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const galleryApi = {
  getAll: async (page: number, limit: number) => {
    const response = await api.get('/gallery', {
      params: { page, limit },
    });
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post('/gallery', data);
    return response.data;
  }
}
