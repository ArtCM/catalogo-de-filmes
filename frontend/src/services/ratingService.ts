export interface Rating {
  movieId: number
  rating: number
  timestamp: number
}

export class RatingService {
  private static readonly STORAGE_KEY = 'movieRatings'

  static saveRating(movieId: number, rating: number): void {
    const ratings = this.getRatings()
    const existingIndex = ratings.findIndex(r => r.movieId === movieId)
    
    const newRating: Rating = {
      movieId,
      rating,
      timestamp: Date.now()
    }

    if (existingIndex >= 0) {
      ratings[existingIndex] = newRating
    } else {
      ratings.push(newRating)
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(ratings))
    
    // Dispara evento para notificar mudanças
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ratingsChanged', { 
        detail: { ratings, count: ratings.length } 
      }))
    }
  }

  static getRatings(): Rating[] {
    if (typeof window === 'undefined') return []
    
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  static getRating(movieId: number): number | undefined {
    const ratings = this.getRatings()
    return ratings.find(r => r.movieId === movieId)?.rating
  }

  static clearAllRatings(): void {
    localStorage.removeItem(this.STORAGE_KEY)
    
    // Dispara evento para notificar mudanças
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ratingsChanged', { 
        detail: { ratings: [], count: 0 } 
      }))
    }
  }

  static getRatingsCount(): number {
    return this.getRatings().length
  }
}

