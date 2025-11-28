import { z } from 'zod'

export const MovieSchema = z.object({
  id: z.number(),
  nome: z.string(),
  genero: z.string(),
  ano: z.number(),
  nota: z.number(),
  posterUrl: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const MovieFilterSchema = z.object({
  genero: z.string().optional(),
  anoMin: z.number().optional(),
  anoMax: z.number().optional(),
  notaMin: z.number().optional(),
}).partial()

export type Movie = z.infer<typeof MovieSchema>
export type MovieFilter = z.infer<typeof MovieFilterSchema>

