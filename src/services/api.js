import axios from 'axios'

// A pre-configured Axios instance.
// This project uses local dummy data instead of a real backend, but the
// instance is set up here so it's ready to point at a real API later —
// just update the baseURL and swap the local data calls in productService.js.
const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 5000,
})

export default api
