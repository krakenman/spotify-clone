
import React, { useState } from 'react';
import { Home, Search, Library, PlusSquare, Heart, Sparkles, Settings, Users, User, Check, X } from 'lucide-react';
import { View, Category } from '../types';
import { useAuth } from '../AuthContext';
import { useLanguage } from '../LanguageContext';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  onPlaylistSelect: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, onPlaylistSelect }) => {
  const { user, playlists, createPlaylist } = useAuth();
  const { t } = useLanguage();
  const [isCreating, setIsCreating] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [newPlaylistCategory, setNewPlaylistCategory] = useState<Category | ''>('');

  const handleCreatePlaylist = () => {
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim(), newPlaylistCategory || undefined);
      setNewPlaylistName('');
      setNewPlaylistCategory('');
      setIsCreating(false);
    }
  };

  const categories: Category[] = ['Pop', 'Rock', 'Hip-Hop', 'Rap', 'Chill', 'Workout', 'Foreign Pop', 'Electronic'];

  return (
    <div className="w-64 bg-black h-full flex flex-col p-6 space-y-8 select-none border-r border-white/5">
      <div className="flex items-center space-x-3 px-2 cursor-pointer group" onClick={() => onViewChange('home')}>
        <div className="w-10 h-10 bg-[#1DB954] rounded-full flex items-center justify-center shadow-lg shadow-[#1DB954]/20 group-hover:scale-105 transition-transform">
            <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-[#1DB954] rounded-full"></div>
            </div>
        </div>
        <span className="text-2xl font-black tracking-tighter uppercase">Spotify</span>
      </div>

      <nav className="space-y-4">
        <button 
          onClick={() => onViewChange('home')}
          className={`flex items-center space-x-4 w-full text-left transition-all font-bold uppercase tracking-widest text-xs ${currentView === 'home' ? 'text-[#1DB954]' : 'text-gray-400 hover:text-white'}`}
        >
          <Home size={20} />
          <span>{t('home')}</span>
        </button>
        <button 
          onClick={() => onViewChange('search')}
          className={`flex items-center space-x-4 w-full text-left transition-all font-bold uppercase tracking-widest text-xs ${currentView === 'search' ? 'text-[#1DB954]' : 'text-gray-400 hover:text-white'}`}
        >
          <Search size={20} />
          <span>{t('search')}</span>
        </button>
        <button 
          onClick={() => onViewChange('library')}
          className={`flex items-center space-x-4 w-full text-left transition-all font-bold uppercase tracking-widest text-xs ${currentView === 'library' ? 'text-[#1DB954]' : 'text-gray-400 hover:text-white'}`}
        >
          <Library size={20} />
          <span>{t('library')}</span>
        </button>
        <button 
          onClick={() => onViewChange('ai-generator')}
          className={`flex items-center space-x-4 w-full text-left transition-all font-bold uppercase tracking-widest text-xs py-2 px-3 rounded-xl bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-indigo-500/30 ${currentView === 'ai-generator' ? 'text-white border-indigo-500 shadow-lg shadow-indigo-500/20' : 'text-gray-300 hover:text-white'}`}
        >
          <Sparkles size={18} className="text-indigo-400" />
          <span>{t('aiDJ')}</span>
        </button>
      </nav>

      <div className="space-y-4 pt-4 border-t border-white/5">
        {!isCreating ? (
          <button 
            onClick={() => setIsCreating(true)}
            className="flex items-center space-x-4 w-full text-left text-gray-400 hover:text-white transition-all font-bold uppercase tracking-widest text-xs group"
          >
            <div className="bg-gray-400 group-hover:bg-white p-1 rounded-sm transition-colors">
              <PlusSquare size={16} className="text-black" />
            </div>
            <span>{t('createPlaylist')}</span>
          </button>
        ) : (
          <div className="flex flex-col space-y-2">
            <input 
              autoFocus
              type="text"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder={t('enterPlaylistName')}
              className="bg-white/10 text-white px-3 py-2 rounded-lg text-xs font-bold outline-none border border-white/10 focus:border-[#1DB954]"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreatePlaylist();
                if (e.key === 'Escape') setIsCreating(false);
              }}
            />
            <select 
              value={newPlaylistCategory}
              onChange={(e) => setNewPlaylistCategory(e.target.value as Category)}
              className="bg-white/10 text-white px-3 py-2 rounded-lg text-[10px] font-bold outline-none border border-white/10 focus:border-[#1DB954] appearance-none"
            >
              <option value="">{t('selectCategory')}</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{t(cat.toLowerCase().replace(' ', '').replace('-', ''))}</option>
              ))}
            </select>
            <div className="flex space-x-2">
              <button 
                onClick={handleCreatePlaylist}
                className="flex-1 bg-[#1DB954] text-black py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform"
              >
                {t('create')}
              </button>
              <button 
                onClick={() => setIsCreating(false)}
                className="bg-white/10 text-white p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}
        <button className="flex items-center space-x-4 w-full text-left text-gray-400 hover:text-white transition-all font-bold uppercase tracking-widest text-xs group">
          <div className="bg-gradient-to-br from-indigo-700 to-blue-300 p-1 rounded-sm group-hover:brightness-110 transition-all">
            <Heart size={16} fill="white" className="text-white" />
          </div>
          <span>{t('likedSongs')}</span>
        </button>
      </div>

      <div className="space-y-4 pt-4 border-t border-white/5">
        <button 
          onClick={() => onViewChange('friends')}
          className={`flex items-center space-x-4 w-full text-left transition-all font-bold uppercase tracking-widest text-xs ${currentView === 'friends' ? 'text-[#1DB954]' : 'text-gray-400 hover:text-white'}`}
        >
          <Users size={20} />
          <span>{t('friends')}</span>
        </button>
        <button 
          onClick={() => onViewChange('settings')}
          className={`flex items-center space-x-4 w-full text-left transition-all font-bold uppercase tracking-widest text-xs ${currentView === 'settings' ? 'text-[#1DB954]' : 'text-gray-400 hover:text-white'}`}
        >
          <Settings size={20} />
          <span>{t('settings')}</span>
        </button>
      </div>

      <div className="pt-4 flex-1 overflow-y-auto scrollbar-hide">
        <ul className="space-y-3">
          {playlists.map((playlist) => (
            <li 
              key={playlist.id} 
              onClick={() => {
                onPlaylistSelect(playlist.id);
                onViewChange('playlist');
              }}
              className={`text-sm font-medium transition-all cursor-pointer truncate hover:text-white flex items-center justify-between group ${user?.defaultPlaylistId === playlist.id ? 'text-[#1DB954]' : 'text-gray-400'}`}
            >
              <span className="truncate">{playlist.name}</span>
              {user?.defaultPlaylistId === playlist.id && (
                <div className="w-1.5 h-1.5 bg-[#1DB954] rounded-full shadow-[0_0_8px_#1DB954]"></div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
