
import React from 'react';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import { ChevronLeft, Music, Mic2, Clock, Play } from 'lucide-react';

interface MusicCapsuleProps {
  onBack: () => void;
}

const MusicCapsule: React.FC<MusicCapsuleProps> = ({ onBack }) => {
  const { t } = useLanguage();
  const { user } = useAuth();

  if (!user) return null;

  const stats = user.stats || {
    topArtists: ['The Weeknd', 'Drake', 'Taylor Swift'],
    topTracks: ['Blinding Lights', 'God\'s Plan', 'Cruel Summer'],
    listeningTime: 12450
  };

  return (
    <div className="p-4 sm:p-8">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-3xl font-black tracking-tight">{t('musicCapsule')}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-8 rounded-3xl shadow-2xl border border-white/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
            <Mic2 size={120} />
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-black mb-6 uppercase tracking-widest">{t('topArtists')}</h3>
            <div className="space-y-4">
              {stats.topArtists.map((artist, index) => (
                <div key={artist} className="flex items-center space-x-4">
                  <span className="text-4xl font-black opacity-30">{index + 1}</span>
                  <span className="text-lg font-bold">{artist}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1DB954] to-[#1ed760] p-8 rounded-3xl shadow-2xl border border-white/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
            <Music size={120} />
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-black mb-6 uppercase tracking-widest text-black">{t('topTracks')}</h3>
            <div className="space-y-4">
              {stats.topTracks.map((track, index) => (
                <div key={track} className="flex items-center space-x-4 text-black">
                  <span className="text-4xl font-black opacity-30">{index + 1}</span>
                  <span className="text-lg font-bold">{track}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 rounded-3xl shadow-2xl border border-white/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform">
            <Clock size={120} />
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-black mb-6 uppercase tracking-widest">{t('listeningTime')}</h3>
            <div className="flex flex-col items-center justify-center h-full py-4">
              <span className="text-7xl font-black mb-2">{Math.floor(stats.listeningTime / 60)}</span>
              <span className="text-xl font-bold uppercase tracking-widest opacity-80">{t('minutes')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 rounded-3xl p-8 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#1DB954]/20 to-transparent" />
        <div className="relative z-10 max-w-xl">
          <h3 className="text-2xl font-black mb-4 tracking-tight">{t('rewindComing')}</h3>
          <p className="text-gray-400 mb-8 leading-relaxed">{t('rewindDescription')}</p>
          <button className="bg-white text-black font-black px-8 py-3 rounded-full hover:scale-105 transition-transform flex items-center space-x-2">
            <Play fill="black" size={18} />
            <span>{t('listenTopTracks')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MusicCapsule;
