'use client'

import { useState, useEffect, useCallback } from 'react'
import { Movie } from '@/types/movie'
import { movieService } from '@/services/api'
import { RatingService } from '@/services/ratingService'
import { Header } from '@/components/Header'
import { HeroBanner } from '@/components/HeroBanner'
import { MovieCarousel } from '@/components/MovieCarousel'
import { SearchBar } from '@/components/SearchBar'
import { MovieCatalog } from '@/components/MovieCatalog'
import { Pagination } from '@/components/Pagination'
import { Loader2 } from 'lucide-react'

export default function Home() {
  const [allMovies, setAllMovies] = useState<Movie[]>([])
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([])
  const [paginatedMovies, setPaginatedMovies] = useState<Movie[]>([])
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const [yearMin, setYearMin] = useState<number | undefined>()
  const [yearMax, setYearMax] = useState<number | undefined>()
  const [genres, setGenres] = useState<string[]>([])
  const moviesPerPage = 18

  const loadMovies = useCallback(async () => {
    try {
      setLoading(true)
      const data = await movieService.getMovies()
      
      setAllMovies(data)
      setFilteredMovies(data)
      
      const uniqueGenres = [...new Set(data.map(movie => movie.genero))].sort()
      setGenres(uniqueGenres)
      
      if (data.length > 0) {
        const topRatedMovie = data.reduce((prev, current) => 
          prev.nota > current.nota ? prev : current
        )
        setFeaturedMovie(topRatedMovie)
      }
    } catch (error) {
      console.error('Erro ao carregar filmes:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const ratings = RatingService.getRatings()
  const ratedMovieIds = new Set(ratings.map(r => r.movieId))
  const allMoviesRated = allMovies.length > 0 && allMovies.every(movie => ratedMovieIds.has(movie.id))

  useEffect(() => {
    let filtered = allMovies

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(movie =>
        movie.nome.toLowerCase().includes(query) ||
        movie.genero.toLowerCase().includes(query) ||
        movie.ano.toString().includes(query)
      )
    }

    if (selectedGenre) {
      filtered = filtered.filter(movie => movie.genero === selectedGenre)
    }

    if (yearMin) {
      filtered = filtered.filter(movie => movie.ano >= yearMin)
    }

    if (yearMax) {
      filtered = filtered.filter(movie => movie.ano <= yearMax)
    }

    setFilteredMovies(filtered)
    setCurrentPage(1)
  }, [allMovies, searchQuery, selectedGenre, yearMin, yearMax])

  useEffect(() => {
    const startIndex = (currentPage - 1) * moviesPerPage
    const endIndex = startIndex + moviesPerPage
    const paginated = filteredMovies.slice(startIndex, endIndex)
    
    setPaginatedMovies(paginated)
    setTotalPages(Math.ceil(filteredMovies.length / moviesPerPage))
  }, [filteredMovies, currentPage, moviesPerPage])

  useEffect(() => {
    loadMovies()
  }, [loadMovies])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleGenreFilter = (genre: string) => {
    setSelectedGenre(genre)
  }

  const handleYearFilter = (minYear?: number, maxYear?: number) => {
    setYearMin(minYear)
    setYearMax(maxYear)
  }

  const handleMovieClick = (movie: Movie) => {
    console.log('Filme clicado:', movie)
  }

  const handleMovieSelect = (movie: Movie) => {
    setFeaturedMovie(movie)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex items-center gap-2 text-white">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Carregando filmes...</span>
        </div>
      </div>
    )
  }

  const topMovies = [...allMovies]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {featuredMovie && (
        <HeroBanner movie={featuredMovie} />
      )}
      
      <MovieCarousel 
        movies={topMovies}
        title="Top 5 no Mundo Hoje"
        onMovieClick={handleMovieClick}
        onMovieSelect={handleMovieSelect}
      />
      
      <SearchBar 
        onSearch={handleSearch}
        onGenreFilter={handleGenreFilter}
        onYearFilter={handleYearFilter}
        genres={genres}
        selectedGenre={selectedGenre}
        yearMin={yearMin}
        yearMax={yearMax}
        placeholder="Buscar por nome, gênero ou ano..."
      />
      
      {allMoviesRated && (
        <div className="px-4 md:px-8 py-2">
          <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-3 mb-4">
            <p className="text-yellow-400 text-sm text-center">
              Ops... Parece que você já avaliou todos os filmes disponíveis.<br/> Agora iremos recomendar os filmes baseado na categoria que você mais gostou!
            </p>
          </div>
        </div>
      )}
      
      <MovieCatalog 
        movies={paginatedMovies}
        title={
          searchQuery || selectedGenre || yearMin || yearMax
            ? `Resultados ${searchQuery ? `para "${searchQuery}"` : ''} ${selectedGenre ? `- ${selectedGenre}` : ''} ${yearMin || yearMax ? `(${yearMin || '...'}-${yearMax || '...'})` : ''}`
            : `Catálogo Completo - Página ${currentPage}`
        }
        onMovieClick={handleMovieClick}
      />
      
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  )
}



















