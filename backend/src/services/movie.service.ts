import { MovieRepository } from '../repositories/movie.repository'
import { MovieFilter } from '../types/movie.types'

export class MovieService {
  constructor(private movieRepository: MovieRepository) {}

  async getAllMovies(filters?: MovieFilter) {
    return this.movieRepository.findAll(filters)
  }

  async getMovieById(id: number) {
    const movie = await this.movieRepository.findById(id)
    if (!movie) {
      throw new Error('Movie not found')
    }
    return movie
  }

  async getGenres() {
    return this.movieRepository.getGenres()
  }

  async getRecommendations(userId: string) {
    const userRatings = await this.movieRepository.findUserRatings(userId)

    const favoriteGenres = userRatings
      .filter(r => r.rating >= 4)
      .map(r => r.movie.genero)

    return this.movieRepository.findAll({
      genero: favoriteGenres[0],
      notaMin: 4.0,
    })
  }
}
