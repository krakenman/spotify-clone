
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, UserCircle, Plus, Zap, Clock, Bell, Settings, 
  MessageSquare, ChevronRight, Crown 
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onViewChange: (view: any) => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose, onViewChange }) => {
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'addAccount', icon: Plus, label: t('addAccount') },
    { id: 'yourPremium', icon: Crown, label: t('yourPremium'), color: 'text-yellow-500' },
    { id: 'whatsNew', icon: Zap, label: t('whatsNew') },
    { id: 'musicCapsule', icon: UserCircle, label: t('musicCapsule') },
    { id: 'recent', icon: Clock, label: t('recent') },
    { id: 'updates', icon: Bell, label: t('updates') },
    { id: 'settings', icon: Settings, label: t('settingsAndPrivacy') },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative w-[280px] h-full bg-[#121212] flex flex-col shadow-2xl overflow-y-auto"
          >
            {/* User Header */}
            <div className="p-6 pb-4 flex items-center space-x-4 border-b border-white/5">
              <img 
                src={user?.avatarUrl || 'https://picsum.photos/seed/user/100/100'} 
                className="w-12 h-12 rounded-full shadow-lg" 
                alt="Avatar" 
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-lg truncate">{user?.username}</h3>
                <button 
                  onClick={() => { onViewChange('profile'); onClose(); }}
                  className="text-gray-400 text-xs hover:text-white transition-colors"
                >
                  {t('profile')}
                </button>
              </div>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex-1 py-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'settings') onViewChange('settings');
                      else if (item.id === 'yourPremium') onViewChange('profile');
                      else if (item.id === 'whatsNew') onViewChange('whats-new');
                      else if (item.id === 'musicCapsule') onViewChange('music-capsule');
                      else if (item.id === 'recent') onViewChange('recent');
                      onClose();
                    }}
                    className="w-full flex items-center space-x-4 px-6 py-4 hover:bg-white/5 transition-colors group"
                  >
                    <Icon size={22} className={item.color || 'text-gray-300 group-hover:text-white'} />
                    <span className="flex-1 text-left text-white font-medium text-sm">{item.label}</span>
                  </button>
                );
              })}

              <div className="mt-8 px-6">
                <h4 className="text-white font-bold text-lg mb-4">{t('messages')}</h4>
                <p className="text-gray-400 text-xs mb-6 leading-relaxed">
                  {t('shareFavoriteContent')}
                </p>
                <button 
                  onClick={() => { onViewChange('friends'); onClose(); }}
                  className="flex items-center space-x-3 text-white font-bold text-sm bg-white/10 hover:bg-white/20 px-4 py-3 rounded-xl transition-all w-full justify-center"
                >
                  <MessageSquare size={18} />
                  <span>{t('newMessage')}</span>
                </button>
              </div>
            </div>

            {/* Logout */}
            <div className="p-6 border-t border-white/5">
              <button 
                onClick={() => { logout(); onClose(); }}
                className="w-full text-left text-red-500 font-bold text-sm hover:text-red-400 transition-colors"
              >
                {t('logout')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SideMenu;
