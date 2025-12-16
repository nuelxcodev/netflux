export interface Movie {
  id: string;
  title: string;
  overview: string;
  backdrop_path: string;
  poster_path: string;
  rating: number; // 0-10
  match: number; // percentage match 0-100
  year: number;
  duration: string;
  genres: string[];
  isTrending?: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface WatchlistState {
  items: Movie[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}