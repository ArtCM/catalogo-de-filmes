export interface Rating {
  movieId: number
  rating: number
  timestamp: number
}

export interface GenreScore {
  genre: string
  score: number
  classification: 'preferred' | 'neutral' | 'rejected'
}

export interface MovieScore {
  movieId: number
  finalScore: number
  genreScore: number
  globalRating: number
}