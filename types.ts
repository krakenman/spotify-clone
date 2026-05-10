
export type Category = 'Pop' | 'Rock' | 'Hip-Hop' | 'Rap' | 'Chill' | 'Workout' | 'Foreign Pop' | 'Electronic';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: string;
  url?: string;
  category: Category;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  tracks: Track[];
  category?: Category;
  isDefault?: boolean;
}

export type SubscriptionType = 'Free' | 'Premium' | 'Family' | 'Student';

export interface User {
  id: string;
  username: string;
  avatarUrl: string;
  subscription: SubscriptionType;
  friends: string[]; // Array of user IDs
  favoritePlaylists: string[];
  defaultPlaylistId?: string;
  subscriptionEndDate?: number;
  isCancelled?: boolean;
  paymentMethod?: string;
  stats?: {
    totalTracksListened: number;
    topArtists: string[];
    topTracks: string[];
  };
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  trackId?: string; // Optional track shared in message
  timestamp: number;
}

export type View = 'home' | 'search' | 'library' | 'playlist' | 'ai-generator' | 'profile' | 'friends' | 'messages' | 'settings' | 'auth' | 'create' | 'whats-new' | 'music-capsule';

export interface AppState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  currentView: View;
  selectedPlaylistId: string | null;
  queue: Track[];
}
