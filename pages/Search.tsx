import React, { useState, useEffect } from 'react';
import { movieService } from '../services/api';
import { Movie } from '../types';
import { Link } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { GENRES } from '../constants';

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const toggleGenre = (genre: string) => {
    setSelectedGenre(prev => prev === genre ? null : genre);
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      setIsSearching(true);
      try {
        let data: Movie[] = [];

        if (query.trim()) {
          const response = await movieService.searchMovies(query);
          if (response.data) {
            data = response.data;
          }
        } else if (selectedGenre) {
          // If no query but genre is selected, fetch by genre
          const response = await movieService.getMoviesByGenre(selectedGenre);
          if (response.data) {
            data = response.data;
          }
        }

        // If a query exists AND a genre is selected, we filter the search results
        if (query.trim() && selectedGenre) {
          data = data.filter(m => m.genres.includes(selectedGenre));
        }

        setResults(data);
      } catch (error) {
        console.error("Search error", error);
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query, selectedGenre]);

  return (
    <div className="min-h-screen bg-[#141414] pt-24 px-4 md:px-12">
      <div className="max-w-4xl mx-auto mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-4 border border-gray-700 rounded-none bg-black text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-white focus:border-transparent sm:text-sm"
            placeholder="Movies, shows, genres..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      {/* Genre Filters */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {GENRES.map(genre => (
            <button
              key={genre}
              onClick={() => toggleGenre(genre)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-colors duration-200 ${
                selectedGenre === genre
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-gray-400 border-gray-700 hover:border-gray-400 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {isSearching ? (
        <div className="text-center text-gray-500 mt-20">Searching...</div>
      ) : (
        <>
          {results.length > 0 && (
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
               {results.map((movie) => (
                 <motion.div 
                   key={movie.id} 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.3 }}
                 >
                   <Link to={`/movie/${movie.id}`}>
                     <div className="relative aspect-video hover:scale-105 transition duration-300 rounded overflow-hidden">
                       <img src={movie.backdrop_path} alt={movie.title} className="w-full h-full object-cover" />
                       <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-center">
                         <p className="text-sm text-white font-medium truncate">{movie.title}</p>
                       </div>
                     </div>
                   </Link>
                 </motion.div>
               ))}
             </div>
          )}
          {results.length === 0 && !isSearching && (query || selectedGenre) && (
             <div className="text-center text-gray-500 mt-20">
               <p>No results found {selectedGenre ? `in ${selectedGenre}` : ''} {query ? `for "${query}"` : ''}</p>
             </div>
          )}
        </>
      )}
    </div>
  );
};

export default Search;