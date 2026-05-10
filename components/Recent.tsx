
import React from 'react';
import { useLanguage } from '../LanguageContext';
import { ChevronLeft, Clock, Play } from 'lucide-react';
import { MOCK_TRACKS } from '../constants';
import { Track } from '../types';

interface RecentProps {
  onBack: () => void;
  onPlayTrack: (track: Track) => void;
}

const Recent: React.FC<RecentProps> = ({ onBack, onPlayTrack }) => {
  const { t } = useLanguage();

  // Mock recent tracks (just a subset of MOCK_TRACKS for now)
  const recentTracks = MOCK_TRACKS.slice(0, 15);

  return (
    <div className="p-4 sm:p-8">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-3xl font-black tracking-tight">{t('recent')}</h2>
      </div>

      <div className="space-y-2">
        {recentTracks.map((track, index) => (
          <div
            key={track.id}
            onClick={() => onPlayTrack(track)}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 transition-all cursor-pointer group border border-transparent hover:border-white/5"
          >
            <div className="flex items-center space-x-4 min-w-0">
              <div className="relative">
                <img src={track.coverUrl} className="w-12 h-12 rounded-lg shadow-lg" alt="" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                  <Play fill="white" size={16} className="text-white" />
                </div>
              </div>
              <div className="truncate">
                <h4 className="font-bold truncate group-hover:text-[#1DB954] transition-colors">{track.title}</h4>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest truncate">{track.artist}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-gray-400">
              <div className="flex items-center space-x-1 text-[10px] font-bold uppercase tracking-widest bg-white/5 px-2 py-1 rounded">
                <Clock size={12} />
                <span>2h ago</span>
              </div>
              <span className="text-sm font-mono hidden sm:block">{track.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recent;
