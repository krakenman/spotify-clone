
import React, { useState } from 'react';
import { 
  Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, 
  Volume2, Maximize2, ListMusic, MonitorSpeaker, Heart, Plus 
} from 'lucide-react';
import { Track } from '../types';
import { useAuth } from '../AuthContext';
import { useLanguage } from '../LanguageContext';

interface PlayerProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const Player: React.FC<PlayerProps> = ({ currentTrack, isPlaying, onTogglePlay, onNext, onPrev }) => {
  const [volume, setVolume] = useState(70);
  const [progress, setProgress] = useState(35);
  const { addTrackToPlaylist } = useAuth();
  const { t } = useLanguage();

  if (!currentTrack) {
    return (
      <div className="h-24 bg-black border-t border-white/5 px-4 flex items-center justify-center text-gray-500 font-bold uppercase tracking-widest text-xs">
        {t('selectPlaylist')}
      </div>
    );
  }

  return (
    <div className="fixed bottom-[88px] left-2 right-2 sm:static sm:h-24 bg-[#1c1c1e] sm:bg-black border border-white/5 sm:border-t sm:border-none px-3 sm:px-6 py-2 sm:py-0 flex items-center justify-between select-none backdrop-blur-xl bg-black/80 rounded-xl sm:rounded-none z-40">
      {/* Track Info */}
      <div className="flex items-center flex-1 sm:w-1/3 group min-w-0">
        <div className="relative mr-3 sm:mr-4 flex-shrink-0">
          <img 
            src={currentTrack.coverUrl} 
            alt={currentTrack.title} 
            className="h-10 w-10 sm:h-14 sm:w-14 rounded-lg shadow-2xl group-hover:scale-105 transition-transform"
          />
        </div>
        <div className="mr-4 min-w-0 flex-1">
          <h4 className="text-xs sm:text-sm font-black text-white hover:underline cursor-pointer truncate uppercase tracking-tight">
            {currentTrack.title}
          </h4>
          <p className="text-[9px] sm:text-[10px] text-gray-400 font-bold uppercase tracking-widest hover:text-white cursor-pointer transition-colors truncate">
            {currentTrack.artist}
          </p>
        </div>
        <div className="hidden sm:flex items-center space-x-4">
          <Heart size={18} className="text-gray-400 hover:text-[#1DB954] cursor-pointer transition-all transform hover:scale-110" />
          <button 
            onClick={() => addTrackToPlaylist(currentTrack)}
            className="text-gray-400 hover:text-[#1DB954] cursor-pointer transition-all transform hover:scale-110"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Controls */}
      <div className="flex items-center space-x-4 sm:hidden">
        <MonitorSpeaker size={20} className="text-[#1DB954]" />
        <button 
          onClick={onTogglePlay}
          className="text-white transition-transform active:scale-90"
        >
          {isPlaying ? (
            <Pause size={28} fill="white" />
          ) : (
            <Play size={28} fill="white" />
          )}
        </button>
      </div>

      {/* Desktop Controls */}
      <div className="hidden sm:flex flex-col items-center w-1/3 max-w-md">
        <div className="flex items-center space-x-8 mb-2">
          <Shuffle size={18} className="text-gray-500 hover:text-[#1DB954] cursor-pointer transition-colors" />
          <SkipBack 
            size={24} 
            className="text-gray-300 hover:text-white fill-current cursor-pointer transition-all active:scale-90"
            onClick={onPrev}
          />
          <button 
            onClick={onTogglePlay}
            className="bg-white rounded-full p-2.5 hover:scale-110 transition-transform active:scale-95 shadow-xl shadow-white/10"
          >
            {isPlaying ? (
              <Pause size={24} fill="black" className="text-black" />
            ) : (
              <Play size={24} fill="black" className="text-black ml-1" />
            )}
          </button>
          <SkipForward 
            size={24} 
            className="text-gray-300 hover:text-white fill-current cursor-pointer transition-all active:scale-90"
            onClick={onNext}
          />
          <Repeat size={18} className="text-gray-500 hover:text-[#1DB954] cursor-pointer transition-colors" />
        </div>
        
        <div className="w-full flex items-center space-x-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          <span>1:24</span>
          <div className="flex-1 h-1 bg-white/10 rounded-full group cursor-pointer relative">
            <div 
              className="h-1 bg-white group-hover:bg-[#1DB954] rounded-full relative transition-colors" 
              style={{ width: `${progress}%` }}
            >
              <div className="hidden group-hover:block absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-2xl"></div>
            </div>
          </div>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      {/* Utilities */}
      <div className="flex items-center justify-end w-1/3 space-x-5 text-gray-500">
        <ListMusic size={20} className="hover:text-white cursor-pointer transition-colors" />
        <MonitorSpeaker size={20} className="hover:text-white cursor-pointer transition-colors" />
        <div className="flex items-center space-x-3 w-32">
          <Volume2 size={20} className="hover:text-white cursor-pointer transition-colors" />
          <div className="flex-1 h-1 bg-white/10 rounded-full group cursor-pointer relative">
            <div 
              className="h-1 bg-white group-hover:bg-[#1DB954] rounded-full relative transition-colors" 
              style={{ width: `${volume}%` }}
            >
              <div className="hidden group-hover:block absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-2xl"></div>
            </div>
          </div>
        </div>
        <Maximize2 size={18} className="hover:text-white cursor-pointer transition-colors" />
      </div>
    </div>
  );
};

export default Player;
