
import React from 'react';
import { useAuth } from '../AuthContext';
import { useLanguage } from '../LanguageContext';
import { Settings as SettingsIcon, Shield, Bell, Smartphone, Globe, Music, CheckCircle2, ChevronRight } from 'lucide-react';

const Settings: React.FC = () => {
  const { user, playlists, setDefaultPlaylist, updateSubscription } = useAuth();
  const { t } = useLanguage();

  if (!user) return null;

  const settingsSections = [
    { 
      title: t('account'), 
      icon: <Shield size={20} />, 
      items: [
        { label: t('username'), value: user.username },
        { label: t('email'), value: `${user.username.toLowerCase()}@example.com` },
        { label: t('subscription'), value: user.subscription, action: () => {} },
      ]
    },
    { 
      title: t('playback'), 
      icon: <Music size={20} />, 
      items: [
        { label: t('audioQuality'), value: t('veryHigh') },
        { label: t('crossfade'), value: '12s' },
        { label: t('defaultPlaylist'), value: playlists.find(p => p.id === user.defaultPlaylistId)?.name || 'None', isPlaylist: true },
      ]
    },
    { 
      title: t('notifications'), 
      icon: <Bell size={20} />, 
      items: [
        { label: t('pushNotifications'), value: t('enabled') },
        { label: t('emailNotifications'), value: t('disabled') },
      ]
    }
  ];

  return (
    <div className="p-12 max-w-4xl mx-auto">
      <div className="flex items-center space-x-4 mb-12">
        <div className="bg-[#1DB954] p-3 rounded-2xl shadow-lg shadow-[#1DB954]/20">
          <SettingsIcon size={32} className="text-black" />
        </div>
        <h1 className="text-5xl font-black tracking-tighter">{t('settings')}</h1>
      </div>

      <div className="space-y-12">
        {settingsSections.map((section, idx) => (
          <section key={idx} className="bg-white/5 rounded-3xl p-8 border border-white/5 shadow-xl">
            <div className="flex items-center space-x-3 mb-8 text-[#1DB954]">
              {section.icon}
              <h2 className="text-xl font-black uppercase tracking-widest">{section.title}</h2>
            </div>
            
            <div className="space-y-2">
              {section.items.map((item, i) => (
                <div key={i} className="group flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/10">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-lg font-medium text-white">{item.value}</p>
                  </div>
                  
                  {item.isPlaylist ? (
                    <select 
                      value={user.defaultPlaylistId || ''} 
                      onChange={(e) => setDefaultPlaylist(e.target.value)}
                      className="bg-[#282828] text-white text-sm font-bold p-3 rounded-xl border border-white/10 outline-none focus:ring-2 focus:ring-[#1DB954]/50 transition-all appearance-none pr-10 relative"
                      style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0/0 24 24\' fill=\'none\' stroke=\'white\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px' }}
                    >
                      <option value="">{t('selectDefaultPlaylist')}</option>
                      {playlists.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  ) : (
                    <ChevronRight size={20} className="text-gray-600 group-hover:text-white transition-colors" />
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="bg-gradient-to-br from-[#1DB954] to-[#1ed760] rounded-3xl p-10 text-black shadow-2xl shadow-[#1DB954]/20 relative overflow-hidden group">
          <div className="absolute -right-10 -top-10 w-64 h-64 bg-white/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-4">
              <CheckCircle2 size={24} />
              <span className="font-black uppercase tracking-widest text-sm">{t('premiumBenefit')}</span>
            </div>
            <h2 className="text-4xl font-black mb-4 tracking-tight">{t('upgradeExperience')}</h2>
            <p className="text-lg font-medium mb-8 max-w-md leading-relaxed opacity-90">{t('premiumDescription')}</p>
            <button 
              onClick={() => updateSubscription('Premium')}
              className="bg-black text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 transition-transform active:scale-95 shadow-xl"
            >
              {t('getPremium')}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;
