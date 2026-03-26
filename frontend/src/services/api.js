import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const downloadsApi = {
  create: (url) =>
    api.post('/downloads', { url }).then((r) => r.data),

  list: (params = {}) =>
    api.get('/downloads', { params }).then((r) => r.data),

  get: (id) =>
    api.get(`/downloads/${id}`).then((r) => r.data),

  delete: (id) =>
    api.delete(`/downloads/${id}`),

  getFileUrl: (id) => `/api/downloads/${id}/file`,
}

export default api
