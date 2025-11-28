'use client'

import { Movie } from '@/types/movie'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { Star } from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { StarRating } from './StarRating'
import { RatingService } from '@/services/ratingService'

interface MovieCarouselProps {
  movies: Movie[]
  title?: string
  onMovieClick?: (movie: Movie) => void
  onMovieSelect?: (movie: Movie) => void
}

export function MovieCarousel({ movies, title = "Top 5 no Mundo Hoje", onMovieClick, onMovieSelect }: MovieCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [ratings, setRatings] = useState<Map<number, number>>(new Map())
  const topMovies = movies.slice(0, 5)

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

  if (topMovies.length === 0) return null

  return (
    <div className="px-4 md:px-8 py-8 border-b border-gray-800/50">
      <h2 className="text-3xl font-bold text-white mb-8">{title}</h2>
      
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-6 pb-4">
          {topMovies.map((movie, index) => (
            <Card 
              key={movie.id}
              className={`w-80 cursor-pointer transition-all duration-300 bg-transparent border-0 relative group overflow-hidden ${
                index === activeIndex ? 'border-2 border-red-500 shadow-lg shadow-red-500/20' : ''
              }`}
              onClick={() => {
                setActiveIndex(index)
                onMovieSelect?.(movie)
                onMovieClick?.(movie)
              }}
            >
              <CardContent className="p-0">
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-gradient-to-br from-red-600 to-red-700 text-white font-bold text-xl w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2 border-white/20">
                    {index + 1}
                  </div>
                </div>

                <div className="relative aspect-[16/9] overflow-hidden bg-gray-800">
                  <Image
                    src={movie.posterUrl}
                    alt={movie.nome}
                    fill
                    unoptimized={true}
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-black/80 text-white backdrop-blur-sm border-yellow-400/30">
                      <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                      {movie.nota.toFixed(1)}
                    </Badge>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="flex items-center gap-2 text-sm text-white">
                      <span className="text-green-400 font-semibold">
                        {(movie.nota * 20).toFixed(0)}% Match
                      </span>
                      <Badge variant="outline" className="text-xs text-white border-white/30 bg-black/40">
                        {movie.ano}
                      </Badge>
                      <Badge variant="outline" className="text-xs text-white border-white/30 bg-black/40">
                        {movie.genero}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-bold text-lg text-white mb-1 line-clamp-1">
                      {movie.nome}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {movie.genero} • {movie.ano}
                    </p>
                  </div>
                  
                  <div onClick={(e) => e.stopPropagation()}>
                    <StarRating
                      rating={ratings.get(movie.id) || 0}
                      onRatingChange={(rating) => handleRatingChange(movie.id, rating)}
                      size="sm"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}






