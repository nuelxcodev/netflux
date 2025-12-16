import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { Movie } from '../types';
import { motion } from 'framer-motion';

interface MovieCardProps {
  movie: Movie;
  isLarge?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, isLarge = false }) => {
  return (
    <motion.div 
      className={`relative group bg-[#141414] rounded-md overflow-hidden cursor-pointer transition-all duration-300 z-10 hover:z-50 hover:scale-110 shadow-lg ${isLarge ? 'w-[180px] md:w-[220px]' : 'w-[200px] md:w-[280px]'}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Link to={`/movie/${movie.id}`}>
        <div className={`relative ${isLarge ? 'aspect-[2/3]' : 'aspect-video'}`}>
          <img
            src={isLarge ? movie.poster_path : movie.backdrop_path}
            alt={movie.title}
            className="w-full h-full object-cover rounded-md"
          />
        </div>
        
        {/* Hover Info Overlay (Only visible on hover) */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
          <div className="flex gap-2 mb-2">
            <button className="bg-white rounded-full p-1.5 hover:bg-gray-200 transition text-black">
              <Play className="w-4 h-4 fill-black" />
            </button>
            <button className="border-2 border-gray-400 rounded-full p-1.5 hover:border-white text-gray-400 hover:text-white transition">
              <Plus className="w-4 h-4" />
            </button>
            <button className="border-2 border-gray-400 rounded-full p-1.5 hover:border-white text-gray-400 hover:text-white transition">
              <ThumbsUp className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-[10px] md:text-xs font-semibold text-green-400">
            <span>{movie.match}% Match</span>
            <span className="border border-gray-500 px-1 text-gray-300 rounded-[2px]">{movie.year}</span>
          </div>
          
          <div className="flex gap-2 text-[10px] text-gray-300 mt-1">
            {movie.genres.slice(0, 3).map((g, i) => (
              <span key={i}>
                {g}{i < 2 && i < movie.genres.length - 1 ? ' •' : ''}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default MovieCard;