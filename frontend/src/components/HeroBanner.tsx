'use client'

import { Badge } from '@/components/ui/badge'
import { useState, useEffect } from 'react'
import { StarRating } from './StarRating'
import { RatingService } from '@/services/ratingService'

interface HeroBannerProps {
  movie?: {
    id: number
    nome: string
    genero: string
    ano: number
    nota: number
    posterUrl: string
  }
}

export function HeroBanner({ movie }: HeroBannerProps) {
  const [ratings, setRatings] = useState<Map<number, number>>(new Map())

  useEffect(() => {
    const loadRatings = () => {
      const userRatings = RatingService.getRatings()
      const ratingsMap = new Map(userRatings.map((r: { movieId: number; rating: number }) => [r.movieId, r.rating]))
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

  if (!movie) return null

  return (
    <div className="relative h-[80vh] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${movie.posterUrl})`,
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      
      <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-2xl">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-red-600 text-white">
              Destaque
            </Badge>
            <Badge variant="outline" className="text-white border-white/30">
              {movie.genero}
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            {movie.nome}
          </h1>
          
          <div className="flex items-center gap-4 text-white/80">
            <span className="text-green-400 font-semibold">
              {(movie.nota * 2).toFixed(1)}% Match
            </span>
            <span>{movie.ano}</span>
            <Badge variant="outline" className="text-white border-white/30">
              HD
            </Badge>
          </div>
          
          <p className="text-lg text-white/90 max-w-lg">
            Um filme incrível que vai te prender do início ao fim. 
            Prepare-se para uma experiência cinematográfica única.
          </p>
          
          <div className="pt-4">
            <div className="mb-2">
              <span className="text-white text-sm font-medium">Sua avaliação:</span>
            </div>
            <StarRating
              rating={ratings.get(movie.id) || 0}
              onRatingChange={(rating) => handleRatingChange(movie.id, rating)}
              size="lg"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
