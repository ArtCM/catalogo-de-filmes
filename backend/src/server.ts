import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { PrismaClient } from '@prisma/client'
import { MovieRepository } from './repositories/movie.repository'
import { MovieService } from './services/movie.service'
import { MovieController } from './controllers/movie.controller'

const app = express()
const prisma = new PrismaClient()

// Middlewares
app.use(helmet())
app.use(cors())
app.use(express.json())

// Dependency Injection
const movieRepository = new MovieRepository(prisma)
const movieService = new MovieService(movieRepository)
const movieController = new MovieController(movieService)

// Routes
app.get('/api/movies', movieController.getMovies)
app.get('/api/movies/:id', movieController.getMovieById)
app.get('/api/genres', movieController.getGenres)

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})