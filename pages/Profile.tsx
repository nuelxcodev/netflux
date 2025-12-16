import React, { useEffect, useState } from 'react';
import { movieService } from '../services/api';
import { Movie } from '../types';
import MovieCard from '../components/MovieCard';

const Profile: React.FC = () => {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchWatchlist = async () => {
      const response = await movieService.getWatchlist();
      if (response.data) {
        setWatchlist(response.data);
      }
    };
    fetchWatchlist();
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] pt-24 px-4 md:px-12">
      <div className="flex items-center gap-6 mb-12 border-b border-gray-800 pb-8">
        <div className="w-20 h-20 rounded bg-blue-600 flex items-center justify-center text-3xl font-bold text-white">
          U
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">User Profile</h1>
          <p className="text-gray-400">Member since 2023</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-6">My List</h2>
      
      {watchlist.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {watchlist.map(movie => (
            <div key={movie.id} className="mb-8">
               <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
          <p className="text-xl">Your watchlist is empty.</p>
          <p className="text-sm mt-2">Add movies to your list to see them here.</p>
        </div>
      )}
    </div>
  );
};

export default Profile;