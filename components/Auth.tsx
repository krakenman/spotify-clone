
import React, { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useLanguage } from '../LanguageContext';
import { Music } from 'lucide-react';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const { login, register } = useAuth();
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    if (isLogin) {
      login(username);
    } else {
      register(username);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1DB954]/20 to-black overflow-y-auto scrollbar-hide">
      <div className="flex flex-col items-center justify-center min-h-screen p-6 sm:p-8">
        <div className="bg-[#121212] p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-md border border-white/5">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-[#1DB954] p-4 rounded-full mb-4 shadow-lg shadow-[#1DB954]/20">
              <Music size={40} className="text-black" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Spotify Clone</h1>
            <p className="text-gray-400 mt-2 text-center">{t('millionsOfSongs')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-gray-300">{t('username')}</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#3E3E3E] border-none rounded p-3 focus:ring-2 focus:ring-white/20 outline-none transition-all"
                placeholder={t('enterUsername')}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold py-3 rounded-full transition-transform active:scale-95 shadow-lg"
            >
              {isLogin ? t('login') : t('signUp')}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-gray-400 text-sm">
              {isLogin ? t('dontHaveAccount') : t('alreadyHaveAccount')}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-white font-bold hover:underline"
              >
                {isLogin ? t('signUpForSpotify') : t('logInHere')}
              </button>
            </p>
          </div>
        </div>

        {/* Footer with social links */}
        <div className="mt-10 pb-8 text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">{t('prodBy')}</p>
          <div className="flex items-center justify-center space-x-8">
            <a 
              href="https://t.me/krakennc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#1DB954] transition-colors flex flex-col items-center space-y-1.5 group"
            >
              <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-[#1DB954] transition-colors">{t('telegram')}</span>
              <span className="text-xs font-medium">@krakennc</span>
            </a>
            <a 
              href="https://x.com/krakenmans" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#1DB954] transition-colors flex flex-col items-center space-y-1.5 group"
            >
              <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-[#1DB954] transition-colors">{t('twitter')}</span>
              <span className="text-xs font-medium">krakenmans</span>
            </a>
            <a 
              href="https://open.spotify.com/user/31xmen6lyx73vjrpe3rddsw65oka" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#1DB954] transition-colors flex flex-col items-center space-y-1.5 group"
            >
              <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-[#1DB954] transition-colors">{t('spotify')}</span>
              <span className="text-xs font-medium">@kraken</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
