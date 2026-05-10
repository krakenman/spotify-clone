
import React from 'react';
import { Play, MoreHorizontal, Heart, Plus } from 'lucide-react';
import { Track } from '../types';
import { useAuth } from '../AuthContext';

interface TrackItemProps {
  track: Track;
  index: number;
  isActive: boolean;
  onPlay: (track: Track) => void;
}

const TrackItem: React.FC<TrackItemProps> = ({ track, index, isActive, onPlay }) => {
  const { addTrackToPlaylist } = useAuth();

  return (
    <div 
      className={`group grid grid-cols-[48px_1fr_1fr_120px] items-center px-4 py-3 rounded-xl hover:bg-white/10 transition-all cursor-pointer select-none border border-transparent hover:border-white/5 ${isActive ? 'bg-white/5 border-white/5 shadow-lg' : ''}`}
      onClick={() => onPlay(track)}
    >
      <div className="flex items-center justify-center text-gray-400">
        <span className={`group-hover:hidden font-bold text-xs ${isActive ? 'text-[#1DB954]' : ''}`}>
          {index + 1}
        </span>
        <Play 
          size={16} 
          className={`hidden group-hover:block fill-current ${isActive ? 'text-[#1DB954]' : 'text-white'}`} 
        />
      </div>
      
      <div className="flex items-center space-x-4 truncate">
        <img src={track.coverUrl} alt={track.title} className="w-10 h-10 rounded-lg shadow-lg group-hover:scale-105 transition-transform" />
        <div className="truncate">
          <div className={`text-sm font-black truncate uppercase tracking-tight ${isActive ? 'text-[#1DB954]' : 'text-white'}`}>
            {track.title}
          </div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest group-hover:text-white truncate transition-colors">
            {track.artist}
          </div>
        </div>
      </div>

      <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest group-hover:text-white truncate transition-colors pr-4">
        {track.album}
      </div>

      <div className="flex items-center justify-end space-x-6">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            addTrackToPlaylist(track);
          }}
          className="text-gray-400 opacity-0 group-hover:opacity-100 hover:text-[#1DB954] transition-all transform hover:scale-110"
        >
          <Plus size={18} />
        </button>
        <Heart size={16} className="text-gray-400 opacity-0 group-hover:opacity-100 hover:text-[#1DB954] transition-all transform hover:scale-110" />
        <span className="text-[10px] text-gray-400 font-bold w-10 text-right">{track.duration}</span>
        <MoreHorizontal size={18} className="text-gray-400 opacity-0 group-hover:opacity-100 hover:text-white transition-all" />
      </div>
    </div>
  );
};

export default TrackItem;
