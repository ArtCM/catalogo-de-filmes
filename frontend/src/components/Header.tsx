'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Film, Star } from 'lucide-react'
import { RatingService } from '@/services/ratingService'
import { toast } from 'sonner'

export function Header() {
  const [ratingsCount, setRatingsCount] = useState(0)
  const canViewRecommendations = ratingsCount >= 5

  useEffect(() => {
    const updateRatingsCount = () => {
      const count = RatingService.getRatingsCount()
      setRatingsCount(count)
    }

    // Carrega contagem inicial
    updateRatingsCount()

    // Escuta mudanças nas avaliações
    const handleRatingsChange = () => {
      updateRatingsCount()
    }

    window.addEventListener('ratingsChanged', handleRatingsChange)
    
    // Polling para garantir sincronização
    const interval = setInterval(updateRatingsCount, 1000)

    return () => {
      window.removeEventListener('ratingsChanged', handleRatingsChange)
      clearInterval(interval)
    }
  }, [])

  return (
    <header className="fixed top-0 w-full bg-black/95 backdrop-blur-sm border-b border-gray-800 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <Film className="w-8 h-8 text-red-600" />
              <h1 className="text-2xl font-bold text-white">CineMatch</h1>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Início
              </Link>

              <Link
                href="/recomendacoes"
                data-testid="recommendations-link"
                className={`transition-colors duration-200 ${
                  canViewRecommendations
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 cursor-not-allowed'
                }`}
                onClick={(e) => {
                  if (!canViewRecommendations) {
                    e.preventDefault()
                    toast.error('Avalie pelo menos 5 filmes para ver recomendações')
                  }
                }}
              >
                Recomendações
                {!canViewRecommendations && (
                  <span className="ml-2 text-xs bg-gray-700 px-2 py-1 rounded">
                    Bloqueado
                  </span>
                )}
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Star className="w-4 h-4 text-yellow-400" />
              <span>{ratingsCount} avaliações</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

