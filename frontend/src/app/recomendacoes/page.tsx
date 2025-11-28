'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Movie } from '@/types/movie'
import { movieService } from '@/services/api'
import { RecommendationService } from '@/services/recommendationService'
import { RatingService } from '@/services/ratingService'
import { Header } from '@/components/Header'
import { MovieCatalog } from '@/components/MovieCatalog'
import { Button } from '@/components/ui/button'
import { Loader2, RotateCcw, Star } from 'lucide-react'

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [ratingsCount, setRatingsCount] = useState(0)
  const router = useRouter()

  const loadData = async () => {
    try {
      setLoading(true)
      const movies = await movieService.getMovies()
      
      const ratings = RatingService.getRatings()
      setRatingsCount(ratings.length)
      
      if (ratings.length >= 5) {
        const recs = RecommendationService.generateRecommendations(movies)
        setRecommendations(recs)
      }
    } catch (error) {
      console.error('Erro ao carregar dados:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleClearRatings = () => {
    RatingService.clearAllRatings()
    setRatingsCount(0)
    setRecommendations([])
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Header />
        <div className="pt-20">
          <Loader2 className="w-8 h-8 animate-spin text-white" />
        </div>
      </div>
    )
  }

  if (ratingsCount < 5) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="pt-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center py-16">
            <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800">
              <Star className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-white mb-4" data-testid="insufficient-ratings-title">
                Avalie mais filmes para ver recomendações
              </h1>
              <p className="text-gray-400 text-lg mb-6">
                Você precisa avaliar pelo menos 5 filmes para que possamos gerar recomendações personalizadas.
              </p>
              <div className="bg-gray-800/50 rounded-lg p-4 mb-6">
                <p className="text-white">
                  Filmes avaliados: <span className="text-yellow-400 font-bold" data-testid="ratings-count">{ratingsCount}/5</span>
                </p>
              </div>
              <Button 
                onClick={() => router.push('/')}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3"
              >
                Ir para o Catálogo
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <div className="pt-20">
        <div className="px-4 md:px-8 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2" data-testid="recommendations-title">
                Suas Recomendações
              </h1>
              <p className="text-gray-400">
                Baseado em {ratingsCount} avaliações
              </p>
            </div>
            
            <Button
              onClick={handleClearRatings}
              variant="outline"
              data-testid="clear-ratings-button"
              className="bg-gray-800/80 text-white border-gray-600 hover:bg-gray-700/80 flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Limpar Avaliações
            </Button>
          </div>

          {recommendations.length > 0 ? (
            <MovieCatalog 
              movies={recommendations} 
              title="Recomendados para você"
            />
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg">
                Não foi possível gerar recomendações no momento.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}



