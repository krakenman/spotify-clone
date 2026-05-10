
import React from 'react';
import { Home, Search, Library, Plus, User } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { View } from '../types';

interface MobileNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ currentView, onViewChange }) => {
  const { t } = useLanguage();

  const navItems = [
    { id: 'home', icon: Home, label: t('home') },
    { id: 'search', icon: Search, label: t('search') },
    { id: 'library', icon: Library, label: t('library') },
    { id: 'create', icon: Plus, label: t('create') },
    { id: 'profile', icon: User, label: t('profile') },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-black/90 backdrop-blur-xl border-t border-white/5 pb-6 pt-3 px-2 sm:hidden">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={`flex flex-col items-center space-y-1 transition-all ${
              isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Icon size={24} className={isActive ? 'fill-current' : ''} />
            <span className="text-[10px] font-medium tracking-tight">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default MobileNav;
