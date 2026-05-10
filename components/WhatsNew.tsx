
import React from 'react';
import { useLanguage } from '../LanguageContext';
import { ChevronLeft, Info, Star } from 'lucide-react';

interface WhatsNewProps {
  onBack: () => void;
}

const WhatsNew: React.FC<WhatsNewProps> = ({ onBack }) => {
  const { t } = useLanguage();

  const updates = [
    {
      version: '2.5.0',
      date: '2026-03-24',
      title: 'New Search & Profile Features',
      description: 'We\'ve improved search results with a new list view and added the ability to change your username and manage your subscription more easily.',
      features: ['List search results', 'Username editing', 'Subscription management', 'New tracks added']
    },
    {
      version: '2.4.0',
      date: '2026-03-10',
      title: 'Payment Methods & Animations',
      description: 'Added support for Apple Pay and Google Pay with realistic animations and sounds.',
      features: ['Apple Pay support', 'Google Pay support', 'Payment animations', 'Success/Failure sounds']
    },
    {
      version: '2.3.0',
      date: '2026-02-25',
      title: 'Friend Activity & Chat',
      description: 'Connect with your friends and see what they are listening to in real-time.',
      features: ['Friend activity feed', 'Real-time status', 'Friend chat (Beta)']
    }
  ];

  return (
    <div className="p-4 sm:p-8">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-3xl font-black tracking-tight">{t('whatsNew')}</h2>
      </div>

      <div className="space-y-8 max-w-3xl">
        {updates.map((update, index) => (
          <div key={update.version} className="bg-white/5 rounded-3xl p-6 border border-white/5 relative overflow-hidden group">
            {index === 0 && (
              <div className="absolute top-0 right-0 bg-[#1DB954] text-black text-[10px] font-black px-4 py-1 rounded-bl-xl uppercase tracking-widest">
                {t('latest')}
              </div>
            )}
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[#1DB954] font-black text-sm uppercase tracking-widest mb-1 block">{t('version')} {update.version}</span>
                <h3 className="text-xl font-black tracking-tight">{update.title}</h3>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">{update.date}</p>
              </div>
              <div className="bg-white/10 p-3 rounded-2xl">
                <Star size={24} className="text-[#1DB954]" />
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">{update.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {update.features.map(feature => (
                <div key={feature} className="flex items-center space-x-2 text-sm text-gray-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1DB954]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-[#1DB954]/10 rounded-3xl border border-[#1DB954]/20 flex items-center space-x-4 max-w-3xl">
        <div className="bg-[#1DB954] p-3 rounded-2xl">
          <Info size={24} className="text-black" />
        </div>
        <div>
          <h4 className="font-black text-white">{t('comingSoon')}</h4>
          <p className="text-sm text-gray-400">{t('stayTuned')}</p>
        </div>
      </div>
    </div>
  );
};

export default WhatsNew;
