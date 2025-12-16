import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import { movieService } from '../services/api';
import { Movie } from '../types';

const Home: React.FC = () => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [action, setAction] = useState<Movie[]>([]);
  const [comedy, setComedy] = useState<Movie[]>([]);
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllMovies = async () => {
      setLoading(true);
      try {
        const [trendingData, topRatedData, actionData, comedyData] = await Promise.all([
          movieService.getTrendingMovies(),
          movieService.getTopRatedMovies(),
          movieService.getActionMovies(),
          movieService.getComedyMovies()
        ]);

        if (trendingData.data) {
          setTrending(trendingData.data);
          // Pick a random movie from trending for Hero
          setHeroMovie(trendingData.data[Math.floor(Math.random() * trendingData.data.length)]);
        }
        if (topRatedData.data) setTopRated(topRatedData.data);
        if (actionData.data) setAction(actionData.data);
        if (comedyData.data) setComedy(comedyData.data);

      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllMovies();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#141414]">
        <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#141414] min-h-screen pb-20">
      <Hero movie={heroMovie} />
      <div className="-mt-24 md:-mt-48 relative z-20 space-y-4">
        <MovieRow title="Trending Now" movies={trending} isLarge />
        <MovieRow title="Top Rated" movies={topRated} />
        <MovieRow title="Action Thrillers" movies={action} />
        <MovieRow title="Comedy Hits" movies={comedy} />
      </div>
    </div>
  );
};

export default Home;