import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { movieService } from '../services/api';
import { Movie } from '../types';
import { Play, Plus, ThumbsUp, Check, Star, Calendar, Clock } from 'lucide-react';
import MovieRow from '../components/MovieRow';

const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [similarMovies, setSimilarMovies] = useState<Movie[]>([]);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setLoading(true);
      const data = await movieService.getMovieById(id);
      const trending = await movieService.getTrendingMovies();
      const watchlist = await movieService.getWatchlist();

      if (data.data) {
        setMovie(data.data);
      }
      if (trending.data) {
        setSimilarMovies(trending.data.filter(m => m.id !== id).slice(0, 5));
      }
      if (watchlist.data && data.data) {
        setIsInWatchlist(!!watchlist.data.find(m => m.id === data.data?.id));
      }
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleWatchlist = async () => {
    if (!movie) return;
    if (isInWatchlist) {
      await movieService.removeFromWatchlist(movie.id);
      setIsInWatchlist(false);
    } else {
      await movieService.addToWatchlist(movie);
      setIsInWatchlist(true);
    }
  };

  if (loading) return <div className="h-screen bg-[#141414]" />;
  if (!movie) return <div className="h-screen flex items-center justify-center text-white">Movie not found</div>;

  return (
    <div className="bg-[#141414] min-h-screen pt-20">
      {/* Backdrop */}
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent z-10" />
        <img src={movie.backdrop_path} alt={movie.title} className="w-full h-full object-cover opacity-60" />
        
        <div className="absolute bottom-12 left-4 md:left-12 z-20 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{movie.title}</h1>
          
          <div className="flex items-center gap-4 text-gray-300 mb-6 text-sm md:text-base">
            <span className="text-green-500 font-bold">{movie.match}% Match</span>
            <span>{movie.year}</span>
            <span className="border border-gray-600 px-2 rounded">{movie.rating.toFixed(1)}</span>
            <span>{movie.duration}</span>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-opacity-80 transition">
              <Play className="fill-black" /> Play
            </button>
            <button 
              onClick={handleWatchlist}
              className="flex items-center gap-2 bg-gray-600/60 text-white px-8 py-3 rounded font-bold hover:bg-gray-600/40 transition backdrop-blur-sm"
            >
              {isInWatchlist ? <Check /> : <Plus />} My List
            </button>
            <button className="p-3 rounded-full border-2 border-gray-500 hover:border-white transition">
              <ThumbsUp className="w-5 h-5" />
            </button>
          </div>

          <p className="text-gray-200 text-lg leading-relaxed">{movie.overview}</p>
        </div>
      </div>

      <div className="px-4 md:px-12 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 text-gray-400">
           <div className="flex gap-4 mb-4">
             <h3 className="text-white font-semibold">Genres:</h3>
             <p>{movie.genres.join(', ')}</p>
           </div>
        </div>
      </div>

      <MovieRow title="More Like This" movies={similarMovies} />
    </div>
  );
};

export default MovieDetails;