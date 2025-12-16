import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  isLarge?: boolean;
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies, isLarge = false }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-2 md:space-y-4 my-8 pl-4 md:pl-12 group">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-100 hover:text-white transition cursor-pointer">
        {title}
      </h2>
      
      <div className="relative group">
        <button 
          className="absolute top-0 bottom-0 left-0 bg-black/50 w-12 z-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-black/70"
          onClick={() => scroll('left')}
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        <div 
          ref={rowRef}
          className="flex items-center gap-2 md:gap-4 overflow-x-scroll no-scrollbar py-4"
        >
          {movies.map((movie) => (
            <div key={movie.id} className="flex-none">
              <MovieCard movie={movie} isLarge={isLarge} />
            </div>
          ))}
        </div>

        <button 
          className="absolute top-0 bottom-0 right-0 bg-black/50 w-12 z-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-black/70"
          onClick={() => scroll('right')}
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;