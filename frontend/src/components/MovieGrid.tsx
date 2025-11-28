'use client'

import { Movie } from '@/types/movie'
import { MovieCard } from './MovieCard'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRef } from 'react'

interface MovieGridProps {
  movies: Movie[]
  title?: string
  onMovieClick?: (movie: Movie) => void
}

export function MovieGrid({ movies, title = "Filmes", onMovieClick }: MovieGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320 * 3
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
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
    <div className="px-4 md:px-8 py-8 group">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll('left')}
            className="bg-black/50 text-white hover:bg-black/70 rounded-full"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll('right')}
            className="bg-black/50 text-white hover:bg-black/70 rounded-full"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie) => (
          <div key={movie.id} className="flex-none w-72">
            <MovieCard 
              movie={movie} 
              onClick={() => onMovieClick?.(movie)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
