'use client'

import { Movie } from '@/types/movie'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Star, Calendar, ImageIcon, Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

interface MovieCardProps {
  movie: Movie
  onClick?: () => void
}

export function MovieCard({ movie, onClick }: MovieCardProps) {
  const [imageError, setImageError] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:z-10 bg-gray-900 border-gray-800 relative"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-0 h-[300px]">
        <div className="relative aspect-[16/9] overflow-hidden rounded-t-lg bg-gray-800">
          {!imageError ? (
            <Image
              src={movie.posterUrl}
              alt={movie.nome}
              fill
              unoptimized={true}
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-800">
              <ImageIcon className="w-12 h-12 text-gray-600" />
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-black/70 text-white backdrop-blur-sm">
              <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
              {movie.nota.toFixed(1)}
            </Badge>
          </div>

          {isHovered && (
            <div className="absolute bottom-4 left-4 right-4 space-y-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
              <div className="flex items-center gap-2">
                <Button size="sm" className="bg-white text-black hover:bg-white/90 rounded-full p-2">
                  <Play className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" className="text-white border border-white/30 hover:bg-white/10 rounded-full p-2">
                  <Plus className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" className="text-white border border-white/30 hover:bg-white/10 rounded-full p-2">
                  <ThumbsUp className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" className="text-white border border-white/30 hover:bg-white/10 rounded-full p-2 ml-auto">
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-white">
                  <span className="text-green-400 font-semibold">
                    {(movie.nota * 20).toFixed(0)}% Match
                  </span>
                  <Badge variant="outline" className="text-xs text-white border-white/30">
                    {movie.ano}
                  </Badge>
                  <Badge variant="outline" className="text-xs text-white border-white/30">
                    HD
                  </Badge>
                </div>
                <Badge variant="outline" className="text-xs text-white border-white/30">
                  {movie.genero}
                </Badge>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 group-hover:hidden">
          <h3 className="font-bold text-lg text-white mb-2 line-clamp-2">
            {movie.nome}
          </h3>
          
          <div className="flex items-center justify-between text-sm text-gray-400">
            <Badge variant="outline" className="text-xs">
              {movie.genero}
            </Badge>
            
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {movie.ano}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

