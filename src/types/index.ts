export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  coverUrl: string;
  previewUrl?: string;
  spotifyId?: string;
  genre?: string;
  popularity?: number;
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  genres: string[];
  followers?: number;
  spotifyId?: string;
  monthlyListeners?: number;
}

export interface LikedTrack {
  id: string;
  track_id: string;
  user_session: string;
  created_at: string;
  like_count: number;
}

export interface AppState {
  currentPage: 'home' | 'search' | 'artists' | 'liked';
  searchQuery: string;
  isLoading: boolean;
}
