import React from 'react';
import { Play, Info } from 'lucide-react';
import { Movie } from '../types';
import { Link } from 'react-router-dom';

interface HeroProps {
  movie: Movie | null;
}

const Hero: React.FC<HeroProps> = ({ movie }) => {
  if (!movie) return <div className="h-[56.25vw] bg-gray-900 animate-pulse" />;

  return (
    <div className="relative h-[80vh] w-full text-white">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full">
        <img
          src={movie.backdrop_path}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-[20%] md:bottom-[30%] left-4 md:left-12 max-w-xl p-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          {movie.title}
        </h1>
        <p className="text-sm md:text-lg mb-6 line-clamp-3 drop-shadow-md text-gray-100">
          {movie.overview}
        </p>
        <div className="flex items-center gap-4">
          <Link 
            to={`/movie/${movie.id}`}
            className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded font-semibold hover:bg-opacity-80 transition"
          >
            <Play className="fill-black w-5 h-5" /> Play
          </Link>
          <Link 
            to={`/movie/${movie.id}`}
            className="flex items-center gap-2 bg-gray-500/70 text-white px-6 md:px-8 py-2 md:py-3 rounded font-semibold hover:bg-gray-500/50 transition backdrop-blur-sm"
          >
            <Info className="w-5 h-5" /> More Info
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;