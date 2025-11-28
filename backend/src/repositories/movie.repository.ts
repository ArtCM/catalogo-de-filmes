import { PrismaClient } from '@prisma/client'
import { MovieFilter } from '../types/movie.types'

export class MovieRepository {
  constructor(private prisma: PrismaClient) {}

  async findAll(filters?: MovieFilter) {
    return this.prisma.movie.findMany({
      where: {
        ...(filters?.genero && { genero: filters.genero }),
        ...(filters?.anoMin && { ano: { gte: filters.anoMin } }),
        ...(filters?.anoMax && { ano: { lte: filters.anoMax } }),
        ...(filters?.notaMin && { nota: { gte: filters.notaMin } }),
      },
      include: {
        ratings: true,
      },
    })
  }

  async findById(id: number) {
    return this.prisma.movie.findUnique({
      where: { id },
      include: { ratings: true },
    })
  }

  async getGenres() {
    const genres = await this.prisma.movie.findMany({
      select: { genero: true },
      distinct: ['genero'],
    })
    return genres.map(g => g.genero)
  }

  async findUserRatings(userId: string) {
    return this.prisma.userRating.findMany({
      where: { userId },
      include: { movie: true },
    })
  }
}
