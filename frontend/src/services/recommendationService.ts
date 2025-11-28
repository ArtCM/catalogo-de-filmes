import { Movie } from '@/types/movie'
import { Rating, GenreScore, MovieScore } from '@/types/rating'
import { RatingService } from './ratingService'

export class RecommendationService {
  static calculateGenreScores(ratings: Rating[], movies: Movie[]): GenreScore[] {
    const genreScores = new Map<string, number>()
    
    ratings.forEach(rating => {
      const movie = movies.find(m => m.id === rating.movieId)
      if (!movie) return

      const points = this.ratingToPoints(rating.rating)
      const currentScore = genreScores.get(movie.genero) || 0
      genreScores.set(movie.genero, currentScore + points)
    })

    const allGenres = [...new Set(movies.map(m => m.genero))]
    
    return allGenres.map(genre => {
      const score = genreScores.get(genre) || 0
      return {
        genre,
        score,
        classification: score > 0 ? 'preferred' : score < 0 ? 'rejected' : 'neutral'
      }
    })
  }

  static ratingToPoints(rating: number): number {
    switch (rating) {
      case 1: return -2
      case 2: return -1
      case 3: return 0
      case 4: return 1
      case 5: return 2
      default: return 0
    }
  }

  static calculateMovieScores(
    unratedMovies: Movie[], 
    genreScores: GenreScore[]
  ): MovieScore[] {
    const genreScoreMap = new Map(genreScores.map(gs => [gs.genre, gs.score]))
    
    return unratedMovies.map(movie => {
      const genreScore = genreScoreMap.get(movie.genero) || 0
      const finalScore = (genreScore * 0.7) + (movie.nota * 0.3)
      
      return {
        movieId: movie.id,
        finalScore,
        genreScore,
        globalRating: movie.nota
      }
    })
  }

  static selectRecommendations(
    movies: Movie[], 
    movieScores: MovieScore[], 
    genreScores: GenreScore[]
  ): Movie[] {
    const sortedScores = [...movieScores].sort((a, b) => {
      if (b.finalScore !== a.finalScore) return b.finalScore - a.finalScore
      
      const movieA = movies.find(m => m.id === a.movieId)!
      const movieB = movies.find(m => m.id === b.movieId)!
      
      if (movieB.nota !== movieA.nota) return movieB.nota - movieA.nota
      return a.movieId - b.movieId
    })

    const recommendations: Movie[] = []
    const genreCount = new Map<string, number>()
    const neutralGenres = genreScores.filter(gs => gs.classification === 'neutral').map(gs => gs.genre)

    for (const score of sortedScores) {
      if (recommendations.length >= 5) break
      
      const movie = movies.find(m => m.id === score.movieId)!
      const currentGenreCount = genreCount.get(movie.genero) || 0
      
      if (currentGenreCount >= 3) continue
      
      if (recommendations.length === 4) {
        const availableNeutralMovies = sortedScores
          .filter(s => {
            const m = movies.find(mov => mov.id === s.movieId)!
            const mGenreCount = genreCount.get(m.genero) || 0
            return neutralGenres.includes(m.genero) && 
                   !recommendations.some(rec => rec.id === m.id) &&
                   mGenreCount < 3
          })
          .sort((a, b) => {
            if (b.finalScore !== a.finalScore) return b.finalScore - a.finalScore
            
            const movieA = movies.find(m => m.id === a.movieId)!
            const movieB = movies.find(m => m.id === b.movieId)!
            
            if (movieB.nota !== movieA.nota) return movieB.nota - movieA.nota
            return a.movieId - b.movieId
          })

        if (availableNeutralMovies.length > 0) {
          const neutralMovieObj = movies.find(m => m.id === availableNeutralMovies[0].movieId)!
          recommendations.push(neutralMovieObj)
          genreCount.set(neutralMovieObj.genero, (genreCount.get(neutralMovieObj.genero) || 0) + 1)
          break
        }
      }
      
      recommendations.push(movie)
      genreCount.set(movie.genero, currentGenreCount + 1)
    }

    return recommendations
  }

  static generateRecommendations(movies: Movie[]): Movie[] {
    const ratings = RatingService.getRatings()
    const ratedMovieIds = new Set(ratings.map(r => r.movieId))
    const unratedMovies = movies.filter(m => !ratedMovieIds.has(m.id))

    if (unratedMovies.length === 0) {
      return this.handleAllMoviesRated(movies, ratings)
    }

    const genreScores = this.calculateGenreScores(ratings, movies)
    const allRejected = genreScores.every(gs => gs.classification === 'rejected')

    if (allRejected) {
      return unratedMovies
        .sort((a, b) => {
          if (b.nota !== a.nota) return b.nota - a.nota
          return a.id - b.id
        })
        .slice(0, 5)
    }

    const movieScores = this.calculateMovieScores(unratedMovies, genreScores)
    return this.selectRecommendations(movies, movieScores, genreScores)
  }

  static handleAllMoviesRated(movies: Movie[], ratings: Rating[]): Movie[] {
    const genreScores = this.calculateGenreScores(ratings, movies)
    const preferredGenres = genreScores.filter(gs => gs.classification === 'preferred')

    if (preferredGenres.length === 0) {
      return movies
        .sort((a, b) => {
          if (b.nota !== a.nota) return b.nota - a.nota
          return a.id - b.id
        })
        .slice(0, 5)
    }

    const topPreferredGenre = preferredGenres.reduce((prev, current) => {
      if (current.score !== prev.score) return current.score > prev.score ? current : prev
      
      const currentGenreMovies = movies.filter(m => m.genero === current.genre)
      const prevGenreMovies = movies.filter(m => m.genero === prev.genre)
      
      const currentTopMovie = currentGenreMovies.reduce((a, b) => a.nota > b.nota ? a : (a.nota === b.nota && a.id < b.id ? a : b))
      const prevTopMovie = prevGenreMovies.reduce((a, b) => a.nota > b.nota ? a : (a.nota === b.nota && a.id < b.id ? a : b))
      
      if (currentTopMovie.nota !== prevTopMovie.nota) {
        return currentTopMovie.nota > prevTopMovie.nota ? current : prev
      }
      
      return currentTopMovie.id < prevTopMovie.id ? current : prev
    })

    return movies
      .filter(m => m.genero === topPreferredGenre.genre)
      .sort((a, b) => {
        if (b.nota !== a.nota) return b.nota - a.nota
        return a.id - b.id
      })
      .slice(0, 5)
  }
}

