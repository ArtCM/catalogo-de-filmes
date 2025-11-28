'use client'

import { Movie } from '@/types/movie'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Calendar, ImageIcon } from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { StarRating } from './StarRating'
import { RatingService } from '@/services/ratingService'

interface MovieCatalogProps {
  movies: Movie[]
  title?: string
  onMovieClick?: (movie: Movie) => void
}

export function MovieCatalog({ movies, title = "Catálogo de Filmes", onMovieClick }: MovieCatalogProps) {
  const [ratings, setRatings] = useState<Map<number, number>>(new Map())

  useEffect(() => {
    const loadRatings = () => {
      const userRatings = RatingService.getRatings()
      const ratingsMap = new Map(userRatings.map(r => [r.movieId, r.rating]))
      setRatings(ratingsMap)
    }
    
    loadRatings()
    
    const interval = setInterval(loadRatings, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleRatingChange = (movieId: number, rating: number) => {
    RatingService.saveRating(movieId, rating)
    setRatings(prev => new Map(prev.set(movieId, rating)))
  }

  if (movies.length === 0) {
    return (
      <div className="px-4 md:px-8 py-8">
        <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
        <div className="flex items-center justify-center h-64 bg-gray-800/50 rounded-lg">
          <p className="text-gray-400 text-lg">Nenhum filme encontrado</p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 md:px-8 py-8" data-testid="movie-catalog">
      <h2 className="text-2xl font-bold text-white mb-6" data-testid="catalog-title">{title}</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6" data-testid="movies-grid">
        {movies.map((movie, index) => (
          <MovieCatalogCard 
            key={movie.id}
            movie={movie} 
            userRating={ratings.get(movie.id)}
            onRatingChange={(rating) => handleRatingChange(movie.id, rating)}
            onClick={() => onMovieClick?.(movie)}
            data-testid={`movie-card-${index}`}
          />
        ))}
      </div>
    </div>
  )
}

interface MovieCatalogCardProps {
  movie: Movie
  userRating?: number
  onRatingChange?: (rating: number) => void
  onClick?: () => void
}

function MovieCatalogCard({ movie, userRating, onRatingChange, onClick, ...props }: MovieCatalogCardProps & { 'data-testid'?: string }) {
  const [imageError, setImageError] = useState(false)

  return (
    <Card className="cursor-pointer transition-all duration-300 hover:scale-105 bg-gray-900 border-gray-800 py-0" {...props}>
      <CardContent className="p-0">
        <div className="relative aspect-[2/3] overflow-hidden rounded-t-lg bg-gray-800" onClick={onClick}>
          {!imageError ? (
            <Image
              src={movie.posterUrl}
              alt={movie.nome}
              fill
              unoptimized={true}
              referrerPolicy="no-referrer"
              className="object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-800">
              <ImageIcon className="w-8 h-8 text-gray-600" />
            </div>
          )}
        </div>
        
        <div className="p-3">
          <h3 className="font-semibold text-white text-sm mb-2 line-clamp-2" data-testid="movie-title">
            {movie.nome}
          </h3>
            
          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{movie.ano}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span>{movie.nota.toFixed(1)}</span>
            </div>
          </div>
            
          <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300 hover:bg-gray-700">
            {movie.genero}
          </Badge>
          
          <div className="mt-3" data-testid="star-rating-container">
            <StarRating
              rating={userRating || 0}
              onRatingChange={onRatingChange}
              data-testid="star-rating"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}



