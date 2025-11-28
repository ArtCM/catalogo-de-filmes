import { Request, Response } from 'express'
import { MovieService } from '../services/movie.service'
import { MovieFilterSchema, RatingSchema } from '../types/movie.types'

export class MovieController {
  constructor(private movieService: MovieService) {}

  getMovies = async (req: Request, res: Response) => {
    try {
      const filters = {
        genero: req.query.genero as string | undefined,
        anoMin: req.query.anoMin ? Number(req.query.anoMin) : undefined,
        anoMax: req.query.anoMax ? Number(req.query.anoMax) : undefined,
        notaMin: req.query.notaMin ? Number(req.query.notaMin) : undefined,
      }
      
      const validatedFilters = MovieFilterSchema.parse(filters)
      const movies = await this.movieService.getAllMovies(validatedFilters)
      res.json(movies)
    } catch (error) {
      console.error('Filter validation error:', error)
      res.status(400).json({ error: 'Invalid filters', details: error })
    }
  }

  getMovieById = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id)
      const movie = await this.movieService.getMovieById(id)
      res.json(movie)
    } catch (error) {
      res.status(404).json({ error: 'Movie not found' })
    }
  }

  getGenres = async (req: Request, res: Response) => {
    try {
      const genres = await this.movieService.getGenres()
      res.json(genres)
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' })
    }
  }
}

