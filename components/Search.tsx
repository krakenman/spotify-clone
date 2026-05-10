
import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, Play, Plus, Clock } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { MOCK_TRACKS } from '../constants';
import { Track } from '../types';
import { useAuth } from '../AuthContext';

interface SearchProps {
  onPlayTrack: (track: Track) => void;
  currentTrackId?: string;
}

const Search: React.FC<SearchProps> = ({ onPlayTrack, currentTrackId }) => {
  const { t } = useLanguage();
  const { addTrackToPlaylist } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTracks = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return MOCK_TRACKS.filter(
      (track) =>
        track.title.toLowerCase().includes(query) ||
        track.artist.toLowerCase().includes(query) ||
        track.album.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="p-4 sm:p-8">
      <div className="relative mb-8 max-w-2xl mx-auto">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('search')}
          className="w-full bg-white/10 border-none rounded-full py-4 pl-12 pr-6 text-white font-bold focus:ring-2 focus:ring-[#1DB954] outline-none transition-all placeholder:text-gray-500"
          autoFocus
        />
      </div>

      {searchQuery.trim() === '' ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="bg-white/5 p-8 rounded-full mb-6">
            <SearchIcon size={48} className="text-gray-400" />
          </div>
          <h2 className="text-2xl font-black mb-2 tracking-tight">{t('search')}</h2>
          <p className="text-gray-400 max-w-xs">{t('enterPlaylistName')}</p>
        </div>
      ) : filteredTracks.length > 0 ? (
        <div className="space-y-2">
          <h3 className="text-xl font-black mb-4 tracking-tight">{t('results')}</h3>
          <div className="grid grid-cols-[48px_1fr_1fr_120px] px-4 py-2 text-gray-400 text-xs font-black uppercase tracking-widest border-b border-white/5 mb-2">
            <div>#</div>
            <div>{t('title')}</div>
            <div>{t('album')}</div>
            <div className="flex justify-end pr-4"><Clock size={16} /></div>
          </div>
          {filteredTracks.map((track, index) => (
            <div
              key={track.id}
              onClick={() => onPlayTrack(track)}
              className={`grid grid-cols-[48px_1fr_1fr_120px] items-center px-4 py-3 rounded-lg transition-all cursor-pointer group hover:bg-white/10 ${
                currentTrackId === track.id ? 'bg-white/5' : ''
              }`}
            >
              <div className="text-gray-400 font-bold group-hover:hidden">{index + 1}</div>
              <div className="hidden group-hover:block">
                <Play size={16} className={currentTrackId === track.id ? 'text-[#1DB954] fill-current' : 'text-white fill-current'} />
              </div>
              <div className="flex items-center space-x-3 min-w-0">
                <img src={track.coverUrl} className="w-10 h-10 rounded shadow-lg" alt="" />
                <div className="truncate">
                  <div className={`font-bold truncate ${currentTrackId === track.id ? 'text-[#1DB954]' : 'text-white'}`}>
                    {track.title}
                  </div>
                  <div className="text-xs text-gray-400 truncate">{track.artist}</div>
                </div>
              </div>
              <div className="text-sm text-gray-400 truncate pr-4">{track.album}</div>
              <div className="flex items-center justify-end space-x-4 pr-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addTrackToPlaylist(track);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white transition-all"
                >
                  <Plus size={18} />
                </button>
                <span className="text-sm text-gray-400 font-mono">{track.duration}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-400 font-bold text-lg">{t('noResults')}</p>
        </div>
      )}
    </div>
  );
};

export default Search;
