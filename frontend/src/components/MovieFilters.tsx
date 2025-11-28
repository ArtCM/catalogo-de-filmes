'use client'

import { useMovieStore } from '@/stores/movieStore'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { X } from 'lucide-react'

export function MovieFilters() {
  const { genres, filters, setFilters, clearFilters } = useMovieStore()

  return (
    <div className="flex flex-wrap gap-4 p-4 bg-black/20 rounded-lg">
      <Select
        value={filters.genero || ''}
        onValueChange={(value) => setFilters({ genero: value || undefined })}
      >
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Selecionar gênero" />
        </SelectTrigger>
        <SelectContent>
          {genres.map((genre) => (
            <SelectItem key={genre} value={genre}>
              {genre}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Input
        type="number"
        placeholder="Ano mínimo"
        className="w-32"
        value={filters.anoMin || ''}
        onChange={(e) => setFilters({ anoMin: e.target.value ? Number(e.target.value) : undefined })}
      />

      <Input
        type="number"
        placeholder="Nota mínima"
        className="w-32"
        step="0.1"
        min="0"
        max="10"
        value={filters.notaMin || ''}
        onChange={(e) => setFilters({ notaMin: e.target.value ? Number(e.target.value) : undefined })}
      />

      <Button
        variant="outline"
        onClick={clearFilters}
        className="flex items-center gap-2"
      >
        <X className="h-4 w-4" />
        Limpar
      </Button>
    </div>
  )
}