
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Message, Track, Playlist, SubscriptionType, Category } from './types';
import { MOCK_PLAYLISTS } from './constants';

interface AuthContextType {
  user: User | null;
  allUsers: User[];
  messages: Message[];
  login: (username: string) => void;
  logout: () => void;
  register: (username: string) => void;
  addFriend: (friendId: string) => void;
  sendMessage: (receiverId: string, content: string, trackId?: string) => void;
  updateSubscription: (type: SubscriptionType, paymentMethod?: string) => void;
  cancelSubscription: () => void;
  updateUsername: (newUsername: string) => void;
  updatePaymentMethod: (method: string) => void;
  addTrackToPlaylist: (track: Track, playlistId?: string) => void;
  setDefaultPlaylist: (playlistId: string) => void;
  playlists: Playlist[];
  createPlaylist: (name: string, category?: Category) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>(MOCK_PLAYLISTS);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('spotify_user');
    const savedAllUsers = localStorage.getItem('spotify_all_users');
    const savedMessages = localStorage.getItem('spotify_messages');
    const savedPlaylists = localStorage.getItem('spotify_playlists');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedAllUsers) setAllUsers(JSON.parse(savedAllUsers));
    if (savedMessages) setMessages(JSON.parse(savedMessages));
    if (savedPlaylists) setPlaylists(JSON.parse(savedPlaylists));
    else {
      // Initialize with mock playlists if none saved
      localStorage.setItem('spotify_playlists', JSON.stringify(MOCK_PLAYLISTS));
    }

    // Add some mock users if none exist
    if (!savedAllUsers || JSON.parse(savedAllUsers).length === 0) {
      const initialUsers: User[] = [
        { id: 'u1', username: 'Alex', avatarUrl: 'https://picsum.photos/seed/u1/100/100', subscription: 'Premium', friends: [], favoritePlaylists: [], subscriptionEndDate: Date.now() + 15 * 24 * 60 * 60 * 1000, paymentMethod: 'Apple Pay' },
        { id: 'u2', username: 'Sarah', avatarUrl: 'https://picsum.photos/seed/u2/100/100', subscription: 'Free', friends: [], favoritePlaylists: [] },
        { id: 'u3', username: 'Mike', avatarUrl: 'https://picsum.photos/seed/u3/100/100', subscription: 'Family', friends: [], favoritePlaylists: [], subscriptionEndDate: Date.now() + 20 * 24 * 60 * 60 * 1000, paymentMethod: 'Google Pay' },
        { id: 'u4', username: 'Emma', avatarUrl: 'https://picsum.photos/seed/u4/100/100', subscription: 'Premium', friends: [], favoritePlaylists: [], subscriptionEndDate: Date.now() + 5 * 24 * 60 * 60 * 1000 },
        { id: 'u5', username: 'Chris', avatarUrl: 'https://picsum.photos/seed/u5/100/100', subscription: 'Student', friends: [], favoritePlaylists: [], subscriptionEndDate: Date.now() + 30 * 24 * 60 * 60 * 1000 },
        { id: 'u6', username: 'Jessica', avatarUrl: 'https://picsum.photos/seed/u6/100/100', subscription: 'Free', friends: [], favoritePlaylists: [] },
        { id: 'u7', username: 'David', avatarUrl: 'https://picsum.photos/seed/u7/100/100', subscription: 'Family', friends: [], favoritePlaylists: [] },
        { id: 'u8', username: 'Sophia', avatarUrl: 'https://picsum.photos/seed/u8/100/100', subscription: 'Premium', friends: [], favoritePlaylists: [] },
        { id: 'u9', username: 'Daniel', avatarUrl: 'https://picsum.photos/seed/u9/100/100', subscription: 'Student', friends: [], favoritePlaylists: [] },
        { id: 'u10', username: 'Olivia', avatarUrl: 'https://picsum.photos/seed/u10/100/100', subscription: 'Free', friends: [], favoritePlaylists: [] },
        { id: 'u11', username: 'James', avatarUrl: 'https://picsum.photos/seed/u11/100/100', subscription: 'Premium', friends: [], favoritePlaylists: [] },
        { id: 'u12', username: 'Isabella', avatarUrl: 'https://picsum.photos/seed/u12/100/100', subscription: 'Family', friends: [], favoritePlaylists: [] },
        { id: 'u13', username: 'Ethan', avatarUrl: 'https://picsum.photos/seed/u13/100/100', subscription: 'Student', friends: [], favoritePlaylists: [] },
        { id: 'u14', username: 'Mia', avatarUrl: 'https://picsum.photos/seed/u14/100/100', subscription: 'Free', friends: [], favoritePlaylists: [] },
        { id: 'u15', username: 'Lucas', avatarUrl: 'https://picsum.photos/seed/u15/100/100', subscription: 'Premium', friends: [], favoritePlaylists: [] },
        { id: 'u16', username: 'Charlotte', avatarUrl: 'https://picsum.photos/seed/u16/100/100', subscription: 'Family', friends: [], favoritePlaylists: [] },
        { id: 'u17', username: 'Benjamin', avatarUrl: 'https://picsum.photos/seed/u17/100/100', subscription: 'Student', friends: [], favoritePlaylists: [] },
        { id: 'u18', username: 'Amelia', avatarUrl: 'https://picsum.photos/seed/u18/100/100', subscription: 'Free', friends: [], favoritePlaylists: [] },
        { id: 'u19', username: 'William', avatarUrl: 'https://picsum.photos/seed/u19/100/100', subscription: 'Premium', friends: [], favoritePlaylists: [] },
        { id: 'u20', username: 'Evelyn', avatarUrl: 'https://picsum.photos/seed/u20/100/100', subscription: 'Family', friends: [], favoritePlaylists: [] },
        { id: 'u21', username: 'Alexander', avatarUrl: 'https://picsum.photos/seed/u21/100/100', subscription: 'Student', friends: [], favoritePlaylists: [] },
        { id: 'u22', username: 'Harper', avatarUrl: 'https://picsum.photos/seed/u22/100/100', subscription: 'Free', friends: [], favoritePlaylists: [] },
        { id: 'u23', username: 'Michael', avatarUrl: 'https://picsum.photos/seed/u23/100/100', subscription: 'Premium', friends: [], favoritePlaylists: [] },
      ];
      setAllUsers(initialUsers);
      localStorage.setItem('spotify_all_users', JSON.stringify(initialUsers));
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (user) localStorage.setItem('spotify_user', JSON.stringify(user));
    localStorage.setItem('spotify_all_users', JSON.stringify(allUsers));
    localStorage.setItem('spotify_messages', JSON.stringify(messages));
    localStorage.setItem('spotify_playlists', JSON.stringify(playlists));
  }, [user, allUsers, messages, playlists]);

  const login = (username: string) => {
    const foundUser = allUsers.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (foundUser) {
      setUser(foundUser);
    } else {
      alert('User not found. Please register.');
    }
  };

  const register = (username: string) => {
    if (allUsers.find(u => u.username.toLowerCase() === username.toLowerCase())) {
      alert('Username already exists.');
      return;
    }
    const newUser: User = {
      id: `u${Date.now()}`,
      username,
      avatarUrl: `https://picsum.photos/seed/${username}/100/100`,
      subscription: 'Free',
      friends: ['u1', 'u2', 'u3', 'u4', 'u5'],
      favoritePlaylists: [],
      stats: {
        totalTracksListened: 0,
        topArtists: [],
        topTracks: [],
      }
    };
    setAllUsers([...allUsers, newUser]);
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('spotify_user');
  };

  const addFriend = (friendId: string) => {
    if (!user) return;
    if (user.friends.includes(friendId)) return;

    const updatedUser = { ...user, friends: [...user.friends, friendId] };
    setUser(updatedUser);
    setAllUsers(allUsers.map(u => u.id === user.id ? updatedUser : u));
  };

  const sendMessage = (receiverId: string, content: string, trackId?: string) => {
    if (!user) return;
    const newMessage: Message = {
      id: `m${Date.now()}`,
      senderId: user.id,
      receiverId,
      content,
      trackId,
      timestamp: Date.now(),
    };
    setMessages([...messages, newMessage]);
  };

  const updateSubscription = (type: SubscriptionType, paymentMethod?: string) => {
    if (!user) return;
    const updatedUser: User = { 
      ...user, 
      subscription: type,
      subscriptionEndDate: type !== 'Free' ? Date.now() + 30 * 24 * 60 * 60 * 1000 : undefined,
      isCancelled: false,
      paymentMethod: paymentMethod || user.paymentMethod
    };
    setUser(updatedUser);
    setAllUsers(allUsers.map(u => u.id === user.id ? updatedUser : u));
  };

  const cancelSubscription = () => {
    if (!user) return;
    const updatedUser: User = { ...user, isCancelled: true };
    setUser(updatedUser);
    setAllUsers(allUsers.map(u => u.id === user.id ? updatedUser : u));
  };

  const updateUsername = (newUsername: string) => {
    if (!user) return;
    const updatedUser: User = { ...user, username: newUsername };
    setUser(updatedUser);
    setAllUsers(allUsers.map(u => u.id === user.id ? updatedUser : u));
  };

  const updatePaymentMethod = (method: string) => {
    if (!user) return;
    const updatedUser: User = { ...user, paymentMethod: method };
    setUser(updatedUser);
    setAllUsers(allUsers.map(u => u.id === user.id ? updatedUser : u));
  };

  const createPlaylist = (name: string, category?: Category) => {
    const newPlaylist: Playlist = {
      id: `p${Date.now()}`,
      name,
      description: `A custom ${category || ''} playlist.`,
      coverUrl: `https://picsum.photos/seed/${name}/300/300`,
      tracks: [],
      category,
    };
    setPlaylists([...playlists, newPlaylist]);
  };

  const addTrackToPlaylist = (track: Track, playlistId?: string) => {
    if (!user) return;
    
    const targetId = playlistId || user.defaultPlaylistId;
    if (!targetId) {
      alert('Please select a default playlist in settings or choose a playlist.');
      return;
    }

    setPlaylists(playlists.map(p => {
      if (p.id === targetId) {
        // Avoid duplicates
        if (p.tracks.find(t => t.id === track.id)) return p;
        return { ...p, tracks: [...p.tracks, track] };
      }
      return p;
    }));
  };

  const setDefaultPlaylist = (playlistId: string) => {
    if (!user) return;
    const updatedUser = { ...user, defaultPlaylistId: playlistId };
    setUser(updatedUser);
    setAllUsers(allUsers.map(u => u.id === user.id ? updatedUser : u));
  };

  return (
    <AuthContext.Provider value={{ 
      user, allUsers, messages, login, logout, register, 
      addFriend, sendMessage, updateSubscription, cancelSubscription,
      updateUsername, updatePaymentMethod,
      addTrackToPlaylist, setDefaultPlaylist, playlists, createPlaylist 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
