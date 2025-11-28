'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, X, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onGenreFilter: (genre: string) => void;
  onYearFilter: (yearMin?: number, yearMax?: number) => void;
  genres: string[];
  selectedGenre?: string;
  yearMin?: number;
  yearMax?: number;
  placeholder?: string;
}

export function SearchBar({
  onSearch,
  onGenreFilter,
  onYearFilter,
  genres,
  selectedGenre,
  yearMin,
  yearMax,
  placeholder = 'Buscar filmes por nome, gênero ou ano...',
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [localYearMin, setLocalYearMin] = useState<string>(
    yearMin?.toString() || '',
  );
  const [localYearMax, setLocalYearMax] = useState<string>(
    yearMax?.toString() || '',
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const minYear = localYearMin ? parseInt(localYearMin) : undefined;
      const maxYear = localYearMax ? parseInt(localYearMax) : undefined;
      onYearFilter(minYear, maxYear);
    }, 500);

    return () => clearTimeout(timer);
  }, [localYearMin, localYearMax, onYearFilter]);

  const handleClear = () => {
    setQuery('');
  };

  const handleClearFilters = () => {
    setLocalYearMin('');
    setLocalYearMax('');
    onGenreFilter('');
  };

  const handleGenreChange = (value: string) => {
    onGenreFilter(value === 'all' ? '' : value);
  };

  return (
    <div className="px-4 md:px-8 py-8 bg-gradient-to-b from-transparent to-black/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-4">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-purple-600/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden group-hover:border-gray-600 transition-colors duration-300">
              <div className="flex items-center">
                <div className="pl-4 pr-2">
                  <Search className="w-5 h-5 text-gray-400 group-hover:text-gray-300 transition-colors duration-300" />
                </div>
                
                <Input
                  type="text"
                  placeholder={placeholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 border-0 bg-transparent text-white placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg py-4"
                />
                
                {query && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleClear}
                    className="mr-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full p-2"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="w-32">
              <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden hover:border-gray-600 transition-colors duration-300">
                <Input
                  type="number"
                  placeholder="ano min"
                  value={localYearMin}
                  onChange={(e) => setLocalYearMin(e.target.value)}
                  className="border-0 bg-transparent text-white placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 h-9 text-center"
                  min="1900"
                  max="2030"
                />
              </div>
            </div>

            <div className="w-32">
              <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden hover:border-gray-600 transition-colors duration-300">
                <Input
                  type="number"
                  placeholder="ano max"
                  value={localYearMax}
                  onChange={(e) => setLocalYearMax(e.target.value)}
                  className="border-0 bg-transparent text-white placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 h-9 text-center"
                  min="1900"
                  max="2030"
                />
                {localYearMax && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setLocalYearMax('')}
                    className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full p-1 h-6 w-6"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </div>

            <div className="flex-1 min-w-48">
              <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden hover:border-gray-600 transition-colors duration-300">
                <Select value={selectedGenre || 'all'} onValueChange={handleGenreChange}>
                  <SelectTrigger className="border-0 bg-transparent text-white focus:ring-0 focus:ring-offset-0 h-12">
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-gray-400" />
                      <SelectValue placeholder="Todos os gêneros" />
                    </div>
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gray-700">
                    <SelectItem value="all" className="text-white hover:bg-gray-800">
                      Todos os gêneros
                    </SelectItem>
                    {genres.map((genre) => (
                      <SelectItem key={genre} value={genre} className="text-white hover:bg-gray-800">
                        {genre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {(selectedGenre || localYearMin || localYearMax) && (
              <Button
                variant="outline"
                onClick={handleClearFilters}
                className="bg-gray-800/80 text-white border-gray-600 hover:bg-gray-700/80 h-12 px-4"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
        
        {(localYearMin || localYearMax) && (
          <div className="text-center text-gray-400 text-sm mt-4">
            Ano: {localYearMin || '...'} - {localYearMax || '1900'}
          </div>
        )}
      </div>
    </div>
  );
}

