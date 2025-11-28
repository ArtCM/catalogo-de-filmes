import axios from 'axios'
import { Movie, MovieFilter } from '@/types/movie'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export class ApiService {
  async getMovies(filters?: MovieFilter): Promise<Movie[]> {
    const params = new URLSearchParams()
    if (filters?.genero) params.append('genero', filters.genero)
    if (filters?.anoMin) params.append('anoMin', filters.anoMin.toString())
    if (filters?.anoMax) params.append('anoMax', filters.anoMax.toString())
    if (filters?.notaMin) params.append('notaMin', filters.notaMin.toString())

    const response = await api.get(`/api/movies?${params.toString()}`)
    return response.data
  }

  async getGenres(): Promise<string[]> {
    const response = await api.get('/api/genres')
    return response.data
  }

  async getMovieById(id: number): Promise<Movie> {
    const response = await api.get(`/api/movies/${id}`)
    return response.data
  }
}

export const apiService = new ApiService()
export const movieService = apiService


