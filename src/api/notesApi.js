import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001',
  timeout: 8000,
});

export const fetchNotes = async () => (await api.get('/notes')).data; // Read
export const createNote = async (data) => (await api.post('/notes', data)).data; // Create
export const updateNote = async (note) => (await api.put(`/notes/${note.id}`, note)).data; // Update
export const patchNote = async (id, changes) => (await api.patch(`/notes/${id}`, changes)).data; // Update
export const deleteNote = (id) => api.delete(`/notes/${id}`); // Delete
