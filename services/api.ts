import { MOCK_MOVIES } from '../constants';
import { Movie, ApiResponse, User, AuthResponse } from '../types';

// Mock delay to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class MovieService {
  async getTrendingMovies(): Promise<ApiResponse<Movie[]>> {
    console.log('[API] GET /api/movies/trending');
    await delay(500);
    const trending = MOCK_MOVIES.filter(m => m.isTrending);
    console.log('[API] Response:', trending.length, 'movies');
    return { success: true, data: trending };
  }

  async getTopRatedMovies(): Promise<ApiResponse<Movie[]>> {
    console.log('[API] GET /api/movies/top-rated');
    await delay(600);
    const topRated = [...MOCK_MOVIES].sort((a, b) => b.rating - a.rating).slice(0, 5);
    return { success: true, data: topRated };
  }

  async getActionMovies(): Promise<ApiResponse<Movie[]>> {
    console.log('[API] GET /api/movies/genre/action');
    await delay(400);
    const action = MOCK_MOVIES.filter(m => m.genres.includes('Action'));
    return { success: true, data: action };
  }

  async getComedyMovies(): Promise<ApiResponse<Movie[]>> {
    console.log('[API] GET /api/movies/genre/comedy');
    await delay(450);
    const comedy = MOCK_MOVIES.filter(m => m.genres.includes('Comedy'));
    return { success: true, data: comedy };
  }

  async getMoviesByGenre(genre: string): Promise<ApiResponse<Movie[]>> {
    console.log(`[API] GET /api/movies/genre/${genre.toLowerCase()}`);
    await delay(400);
    const results = MOCK_MOVIES.filter(m => m.genres.includes(genre));
    console.log('[API] Found', results.length, 'movies for genre', genre);
    return { success: true, data: results };
  }

  async getMovieById(id: string): Promise<ApiResponse<Movie>> {
    console.log(`[API] GET /api/movies/${id}`, { params: { id } });
    await delay(300);
    const movie = MOCK_MOVIES.find(m => m.id === id);
    if (!movie) {
      console.error('[API] Movie not found');
      return { success: false, message: 'Movie not found' };
    }
    console.log('[API] Response:', movie.title);
    return { success: true, data: movie };
  }

  async searchMovies(query: string): Promise<ApiResponse<Movie[]>> {
    console.log('[API] POST /api/search', { body: { query } });
    await delay(400);
    const normalizedQuery = query.toLowerCase();
    const results = MOCK_MOVIES.filter(m => 
      m.title.toLowerCase().includes(normalizedQuery) ||
      m.genres.some(g => g.toLowerCase().includes(normalizedQuery))
    );
    console.log('[API] Found', results.length, 'results');
    return { success: true, data: results };
  }

  // Simulating a backend watchlist
  private watchlist: Movie[] = [];

  async getWatchlist(): Promise<ApiResponse<Movie[]>> {
    console.log('[API] GET /api/watchlist');
    await delay(300);
    return { success: true, data: this.watchlist };
  }

  async addToWatchlist(movie: Movie): Promise<ApiResponse<string>> {
    console.log('[API] POST /api/watchlist/add', { body: { movieId: movie.id } });
    await delay(200);
    if (!this.watchlist.find(m => m.id === movie.id)) {
      this.watchlist.push(movie);
      return { success: true, data: 'Added to watchlist' };
    }
    return { success: true, data: 'Already in watchlist' };
  }
  
  async removeFromWatchlist(id: string): Promise<ApiResponse<string>> {
    console.log('[API] POST /api/watchlist/remove', { body: { movieId: id } });
    await delay(200);
    this.watchlist = this.watchlist.filter(m => m.id !== id);
    return { success: true, data: 'Removed from watchlist' };
  }

  // Auth Endpoints
  async login(email: string): Promise<ApiResponse<AuthResponse>> {
    console.log('[API] POST /api/auth/login', { body: { email } });
    await delay(800);
    
    // Mock successful login
    const mockUser: User = {
      id: 'u_123',
      email: email,
      name: email.split('@')[0] || 'User',
      avatar: ''
    };

    return {
      success: true,
      data: {
        user: mockUser,
        token: 'mock_jwt_token_12345'
      }
    };
  }

  async register(email: string): Promise<ApiResponse<AuthResponse>> {
    console.log('[API] POST /api/auth/register', { body: { email } });
    await delay(800);

    const mockUser: User = {
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      email: email,
      name: email.split('@')[0] || 'New User',
    };

    return {
      success: true,
      data: {
        user: mockUser,
        token: 'mock_jwt_token_new_user'
      }
    };
  }
}

export const movieService = new MovieService();