import { z } from 'zod'

export const MovieSchema = z.object({
  id: z.number(),
  nome: z.string(),
  genero: z.string(),
  ano: z.number(),
  nota: z.number(),
  posterUrl: z.string().url(),
})

export const MovieFilterSchema = z.object({
  genero: z.string().optional(),
  anoMin: z.coerce.number().optional(),
  anoMax: z.coerce.number().optional(),
  notaMin: z.coerce.number().optional(),
}).partial()

export const RatingSchema = z.object({
  movieId: z.number(),
  userId: z.string(),
  rating: z.number().min(1).max(5),
})

export type Movie = z.infer<typeof MovieSchema>
export type MovieFilter = z.infer<typeof MovieFilterSchema>
export type Rating = z.infer<typeof RatingSchema>
