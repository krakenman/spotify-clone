
import React, { useState } from 'react';
import { Sparkles, Loader2, Play, PlusCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { generateAIPlylist } from '../services/geminiService';
import { Track } from '../types';

interface GeminiPlaylistGeneratorProps {
  onPlayPlaylist: (tracks: Track[]) => void;
}

const GeminiPlaylistGenerator: React.FC<GeminiPlaylistGeneratorProps> = ({ onPlayPlaylist }) => {
  const { t } = useLanguage();
  const [mood, setMood] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setLoading(true);
    const data = await generateAIPlylist(mood);
    if (data) {
      setResult(data);
    }
    setLoading(false);
  };

  const handlePlayAIPlaylist = () => {
    if (!result) return;
    const tracks: Track[] = result.tracks.map((t: any, idx: number) => ({
      id: `ai-${idx}`,
      title: t.title,
      artist: t.artist,
      album: 'AI Generated',
      coverUrl: `https://picsum.photos/seed/ai-${idx}/300/300`,
      duration: '3:30'
    }));
    onPlayPlaylist(tracks);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-500/20 rounded-2xl mb-4 border border-indigo-500/30">
          <Sparkles className="text-indigo-400 w-8 h-8" />
        </div>
        <h1 className="text-4xl font-extrabold mb-4">{t('aiDJ')}</h1>
        <p className="text-gray-400 text-lg">{t('aiDescription')}</p>
      </div>

      <form onSubmit={handleGenerate} className="mb-12">
        <div className="relative group">
          <input 
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder={t('moodPlaceholder')}
            className="w-full bg-[#242424] border border-transparent focus:border-indigo-500/50 outline-none rounded-full py-4 px-8 text-lg text-white shadow-xl transition-all focus:ring-4 focus:ring-indigo-500/10 placeholder-gray-500"
          />
          <button 
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 rounded-full transition-all disabled:opacity-50 flex items-center space-x-2"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
            <span>{loading ? t('thinking') : t('generate')}</span>
          </button>
        </div>
      </form>

      {result && (
        <div className="bg-[#181818] rounded-3xl overflow-hidden border border-gray-800 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="p-8 bg-gradient-to-br from-indigo-900/40 to-black flex items-end space-x-6">
            <div className="w-48 h-48 bg-indigo-500/20 rounded-lg flex items-center justify-center shadow-2xl">
              <Sparkles className="text-indigo-400 w-24 h-24" />
            </div>
            <div className="flex-1">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-2 block">{t('aiSelection')}</span>
              <h2 className="text-5xl font-black mb-3">{result.playlistName}</h2>
              <p className="text-gray-400 mb-6">{result.description}</p>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={handlePlayAIPlaylist}
                  className="bg-[#1DB954] hover:bg-[#1ed760] text-black w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  <Play fill="black" className="ml-1" />
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <PlusCircle size={32} />
                </button>
              </div>
            </div>
          </div>

          <div className="p-6">
             <div className="space-y-1">
               {result.tracks.map((track: any, idx: number) => (
                 <div key={idx} className="flex items-center px-4 py-2 hover:bg-white/5 rounded-lg group transition-colors cursor-default">
                   <span className="w-8 text-gray-500 text-sm">{idx + 1}</span>
                   <div className="flex-1">
                     <div className="text-white font-medium">{track.title}</div>
                     <div className="text-gray-400 text-xs">{track.artist}</div>
                   </div>
                   <span className="text-gray-500 text-sm">3:30</span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeminiPlaylistGenerator;
