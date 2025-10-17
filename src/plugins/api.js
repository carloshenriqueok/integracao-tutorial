import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
  headers: {
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMzgxNzY0ODJiODA4M2U4NjRkYzI1M2FiNzQ2ODc2MyIsIm5iZiI6MTc1OTMyNDIwMy4yNzcsInN1YiI6IjY4ZGQyODJiM2Y0OTM1N2E0NmI5YWU1NyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.IZW-zMfCMXiQj00sQ3iRWmMtW0qgGW0D55YlIrnuifk`,
  },
});

export default api
