
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import TrackItem from './components/TrackItem';
import GeminiPlaylistGenerator from './components/GeminiPlaylistGenerator';
import Auth from './components/Auth';
import Profile from './components/Profile';
import Friends from './components/Friends';
import Settings from './components/Settings';
import MobileNav from './components/MobileNav';
import SideMenu from './components/SideMenu';
import Search from './components/Search';
import WhatsNew from './components/WhatsNew';
import MusicCapsule from './components/MusicCapsule';
import Recent from './components/Recent';
import { View, Track, Playlist, Category } from './types';
import { MOCK_TRACKS } from './constants';
import { useAuth } from './AuthContext';
import { useLanguage } from './LanguageContext';
import { ChevronLeft, ChevronRight, User, Search as SearchIcon, Play, Clock, Heart, Plus, Settings as SettingsIcon, Users, MessageCircle, Globe, MoreVertical } from 'lucide-react';

const App: React.FC = () => {
  const { user, playlists, addTrackToPlaylist } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(MOCK_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState<Track[]>(MOCK_TRACKS);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);

  const selectedPlaylist = playlists.find(p => p.id === selectedPlaylistId);

  // Automatic playlist categorization logic
  useEffect(() => {
    if (user && currentTrack && isPlaying) {
      const categoryPlaylist = playlists.find(p => p.category === currentTrack.category);
      if (categoryPlaylist) {
        // Automatically add to category playlist if it exists
        addTrackToPlaylist(currentTrack, categoryPlaylist.id);
      }
    }
  }, [currentTrack, isPlaying, user, playlists, addTrackToPlaylist]);

  const handlePlayTrack = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const currentIndex = queue.findIndex(t => t.id === currentTrack?.id);
    if (currentIndex < queue.length - 1) {
      setCurrentTrack(queue[currentIndex + 1]);
    } else {
      setCurrentTrack(queue[0]);
    }
  };

  const handlePrev = () => {
    const currentIndex = queue.findIndex(t => t.id === currentTrack?.id);
    if (currentIndex > 0) {
      setCurrentTrack(queue[currentIndex - 1]);
    } else {
      setCurrentTrack(queue[queue.length - 1]);
    }
  };

  if (!user) {
    return <Auth />;
  }

  const renderHome = () => {
    const filteredTracks = selectedCategory === 'All' 
      ? MOCK_TRACKS 
      : MOCK_TRACKS.filter(t => t.category === selectedCategory);

    const categories = [
      { id: 'All', label: t('all') },
      { id: 'Music', label: t('music') },
      { id: 'Podcasts', label: t('podcasts') }
    ];

    return (
      <div className="p-4 sm:p-8 pt-6">
        <div className="flex items-center space-x-2 mb-8 overflow-x-auto no-scrollbar pb-2">
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all border whitespace-nowrap ${selectedCategory === cat.id ? 'bg-[#1DB954] text-black border-[#1DB954]' : 'bg-white/5 text-white border-white/10 hover:bg-white/10'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-12">
          {playlists.slice(0, 6).map(playlist => (
            <div 
              key={playlist.id} 
              onClick={() => {
                setSelectedPlaylistId(playlist.id);
                setCurrentView('playlist');
              }}
              className="flex items-center bg-white/5 hover:bg-white/10 transition-all rounded-xl overflow-hidden cursor-pointer group relative border border-white/5 shadow-lg"
            >
              <img src={playlist.coverUrl} className="w-20 h-20 shadow-2xl" alt="" />
              <div className="px-4 flex-1 min-w-0">
                <span className="font-black truncate block uppercase tracking-tight">{playlist.name}</span>
                <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">{playlist.category || t('playlist')}</span>
              </div>
              <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                 <div className="bg-[#1DB954] p-3 rounded-full shadow-2xl hover:scale-110 transition-transform">
                   <Play fill="black" size={20} className="text-black ml-1" />
                 </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-black mb-6 tracking-tight flex items-center">
          {language === 'ru' ? 'Слушаем дальше?' : 'Keep listening?'}
          <span className="ml-3 h-1 flex-1 bg-white/5 rounded-full"></span>
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="group cursor-pointer">
            <div className="relative mb-3">
              <img src="https://picsum.photos/seed/loboda/400/400" className="w-full aspect-square object-cover rounded-xl shadow-2xl" alt="" />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl flex items-end p-3">
                <div className="bg-[#1DB954] h-1 w-full rounded-full overflow-hidden">
                  <div className="bg-white h-full w-2/3"></div>
                </div>
              </div>
            </div>
            <h4 className="font-bold text-sm truncate">LOBODA: микс</h4>
            <p className="text-xs text-gray-400 truncate">Валерий Меладзе, Банд'Эрос и 5sta Family</p>
          </div>
          <div className="group cursor-pointer">
            <div className="relative mb-3">
              <img src="https://picsum.photos/seed/posterboy/400/400" className="w-full aspect-square object-cover rounded-xl shadow-2xl" alt="" />
            </div>
            <h4 className="font-bold text-sm truncate">Poster Boy (tiktok edits)</h4>
            <p className="text-xs text-gray-400 truncate">ecentral</p>
          </div>
        </div>

        <h2 className="text-2xl font-black mb-6 tracking-tight flex items-center">
          {language === 'ru' ? 'Рекомендуемые станции' : 'Recommended Stations'}
          <span className="ml-3 h-1 flex-1 bg-white/5 rounded-full"></span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {filteredTracks.slice(0, 10).map(track => (
            <div 
              key={track.id} 
              onClick={() => handlePlayTrack(track)}
              className="bg-[#181818] p-5 rounded-2xl hover:bg-[#282828] transition-all cursor-pointer group shadow-xl border border-white/5"
            >
              <div className="relative mb-4">
                <img src={track.coverUrl} className="w-full aspect-square object-cover rounded-xl shadow-2xl" alt="" />
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  <div className="bg-[#1DB954] p-3 rounded-full shadow-2xl hover:scale-110 transition-transform">
                    <Play fill="black" size={20} className="text-black ml-1" />
                  </div>
                </div>
              </div>
              <h4 className="font-black mb-1 truncate uppercase tracking-tight">{track.title}</h4>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest truncate">{track.artist}</p>
              <div className="mt-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-bold uppercase tracking-widest">{track.category}</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    addTrackToPlaylist(track);
                  }}
                  className="text-gray-400 hover:text-[#1DB954] transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPlaylist = () => {
    if (!selectedPlaylist) return renderHome();
    
    return (
      <div className="relative">
        <div className="h-[400px] bg-gradient-to-b from-indigo-700/80 to-[#121212] flex items-end p-10 space-x-10">
          <img src={selectedPlaylist.coverUrl} className="w-64 h-64 shadow-2xl rounded-2xl" alt="" />
          <div className="pb-4">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-white/70">{t('playlist')}</span>
            <h1 className="text-9xl font-black mb-6 -ml-2 tracking-tighter">{selectedPlaylist.name}</h1>
            <p className="text-gray-300 mb-4 text-lg font-medium">{selectedPlaylist.description}</p>
            <div className="flex items-center text-sm space-x-2 font-bold">
              <img src={user.avatarUrl} className="w-6 h-6 rounded-full" alt="" />
              <span className="hover:underline cursor-pointer">{user.username}</span>
              <span className="text-gray-400">• 1,234 {t('likes')} • {selectedPlaylist.tracks.length} {t('songs')}, {t('durationInfo')}</span>
            </div>
          </div>
        </div>

        <div className="p-10 bg-black/20 backdrop-blur-3xl min-h-screen">
          <div className="flex items-center space-x-8 mb-10">
            <button 
              onClick={() => {
                setQueue(selectedPlaylist.tracks);
                handlePlayTrack(selectedPlaylist.tracks[0]);
              }}
              className="bg-[#1DB954] hover:bg-[#1ed760] text-black w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95"
            >
              <Play fill="black" size={28} className="ml-1" />
            </button>
            <Heart size={36} className="text-gray-400 hover:text-[#1DB954] cursor-pointer transition-colors" />
            <span className="text-4xl text-gray-400 hover:text-white cursor-pointer mb-2 transition-colors tracking-widest">...</span>
          </div>

          <div className="grid grid-cols-[48px_1fr_1fr_120px] px-6 py-3 border-b border-white/5 text-gray-400 text-xs font-black uppercase tracking-[0.15em] mb-6">
            <div>#</div>
            <div>{t('title')}</div>
            <div>{t('album')}</div>
            <div className="flex justify-end pr-8"><Clock size={16} /></div>
          </div>

          <div className="space-y-1">
            {selectedPlaylist.tracks.map((track, index) => (
              <TrackItem 
                key={track.id} 
                track={track} 
                index={index} 
                isActive={currentTrack?.id === track.id}
                onPlay={(t) => {
                  setQueue(selectedPlaylist.tracks);
                  handlePlayTrack(t);
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home': return renderHome();
      case 'playlist': return renderPlaylist();
      case 'search': return <Search onPlayTrack={handlePlayTrack} currentTrackId={currentTrack?.id} />;
      case 'whats-new': return <WhatsNew onBack={() => setCurrentView('home')} />;
      case 'music-capsule': return <MusicCapsule onBack={() => setCurrentView('home')} />;
      case 'recent': return <Recent onBack={() => setCurrentView('home')} onPlayTrack={handlePlayTrack} />;
      case 'ai-generator': return <GeminiPlaylistGenerator />;
      case 'profile': return <Profile />;
      case 'friends': return <Friends />;
      case 'settings': return <Settings />;
      case 'create': return (
        <div className="p-8">
          <h2 className="text-3xl font-black mb-8 tracking-tighter">{t('createPlaylist')}</h2>
          <div className="bg-white/5 p-8 rounded-3xl border border-white/5 max-w-2xl mx-auto">
            <p className="text-gray-400 mb-8">{t('enterPlaylistName')}</p>
            <input 
              type="text" 
              placeholder={t('playlist')}
              className="w-full bg-white/10 border-none rounded-xl p-4 text-white font-bold mb-8 focus:ring-2 focus:ring-[#1DB954] outline-none"
            />
            <button className="w-full bg-[#1DB954] text-black font-black py-4 rounded-full hover:scale-105 transition-transform">
              {t('create')}
            </button>
          </div>
        </div>
      );
      default: return renderHome();
    }
  };

  return (
    <div className="flex h-screen bg-black overflow-hidden flex-col font-sans selection:bg-[#1DB954]/30">
      <div className="flex flex-1 overflow-hidden">
        <div className="hidden sm:block">
          <Sidebar 
            currentView={currentView} 
            onViewChange={setCurrentView}
            onPlaylistSelect={setSelectedPlaylistId}
          />
        </div>
        
        <main className="flex-1 bg-gradient-to-b from-[#1a1a1a] to-[#121212] overflow-y-auto relative scroll-smooth pb-32 sm:pb-0">
          {/* Top Navigation */}
          <header className="sticky top-0 z-20 px-4 sm:px-8 py-4 flex items-center justify-between bg-black/40 backdrop-blur-xl border-b border-white/5">
            <div className="flex items-center space-x-4">
              {/* Mobile Profile Toggle */}
              <div 
                onClick={() => setIsSideMenuOpen(true)}
                className="sm:hidden w-8 h-8 rounded-full overflow-hidden cursor-pointer"
              >
                <img src={user.avatarUrl} className="w-full h-full object-cover" alt="" />
              </div>

              <div className="hidden sm:flex space-x-2">
                <button className="bg-black/60 p-2 rounded-full text-white hover:bg-black transition-colors">
                  <ChevronLeft size={20} />
                </button>
                <button className="bg-black/60 p-2 rounded-full text-white hover:bg-black transition-colors">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={() => setLanguage(language === 'en' ? 'ru' : 'en')}
                className="flex items-center space-x-2 bg-black/60 hover:bg-black px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold transition-all border border-white/5 group"
              >
                <Globe size={14} className="text-gray-400 group-hover:text-white transition-colors" />
                <span className="uppercase tracking-widest">{language}</span>
              </button>
              
              <div className="hidden sm:flex items-center space-x-4">
                <button 
                  onClick={() => setCurrentView('friends')}
                  className={`p-2 rounded-full transition-all ${currentView === 'friends' ? 'bg-white text-black' : 'bg-black/60 text-white hover:scale-105'}`}
                >
                  <Users size={20} />
                </button>
                <div 
                  onClick={() => setCurrentView('profile')}
                  className="flex items-center space-x-3 bg-black/60 hover:bg-black p-1 pr-4 rounded-full cursor-pointer transition-all border border-white/5 group"
                >
                  <img src={user.avatarUrl} className="w-8 h-8 rounded-full shadow-md group-hover:scale-105 transition-transform" alt="" />
                  <span className="text-sm font-black uppercase tracking-widest">{user.username}</span>
                </div>
              </div>

              {/* Mobile More Menu */}
              <button 
                onClick={() => setIsSideMenuOpen(true)}
                className="sm:hidden p-2 text-gray-400 hover:text-white transition-colors"
              >
                <MoreVertical size={20} />
              </button>
            </div>
          </header>

          {renderContent()}
        </main>
      </div>

      <SideMenu 
        isOpen={isSideMenuOpen} 
        onClose={() => setIsSideMenuOpen(false)} 
        onViewChange={setCurrentView}
      />

      <MobileNav 
        currentView={currentView} 
        onViewChange={setCurrentView} 
      />

      <Player 
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
};

export default App;
