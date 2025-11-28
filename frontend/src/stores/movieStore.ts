import { create } from 'zustand'
import { Movie, MovieFilter } from '@/types/movie'
import { apiService } from '@/services/api'

interface MovieState {
  movies: Movie[]
  genres: string[]
  filters: MovieFilter
  loading: boolean
  error: string | null
  
  fetchMovies: () => Promise<void>
  fetchGenres: () => Promise<void>
  setFilters: (filters: Partial<MovieFilter>) => void
  clearFilters: () => void
}

export const useMovieStore = create<MovieState>((set, get) => ({
  movies: [],
  genres: [],
  filters: {},
  loading: false,
  error: null,

  fetchMovies: async () => {
    set({ loading: true, error: null })
    try {
      const movies = await apiService.getMovies(get().filters)
      set({ movies, loading: false })
    } catch {
      set({ error: 'Erro ao carregar filmes', loading: false })
    }
  },

  fetchGenres: async () => {
    try {
      const genres = await apiService.getGenres()
      set({ genres })
    } catch {
      console.error('Erro ao carregar gêneros')
    }
  },

  setFilters: (newFilters) => {
    const filters = { ...get().filters, ...newFilters }
    set({ filters })
    get().fetchMovies()
  },

  clearFilters: () => {
    set({ filters: {} })
    get().fetchMovies()
  },
}))

