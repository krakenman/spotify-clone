
import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { useLanguage } from '../LanguageContext';
import { User as UserIcon, Settings, LogOut, Users, MessageCircle, CreditCard, Apple, Smartphone, Check, X, Edit2, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { SubscriptionType } from '../types';
import PaymentModal from './PaymentModal';

const Profile: React.FC = () => {
  const { user, logout, updateSubscription, cancelSubscription, updateUsername, updatePaymentMethod, allUsers, addFriend } = useAuth();
  const { t } = useLanguage();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionType | null>(null);
  const [paymentType, setPaymentType] = useState<'apple' | 'google'>('apple');
  
  const [isEditingName, setIsEditingName] = useState(false);
  const [newName, setNewName] = useState(user?.username || '');
  
  const [planIndex, setPlanIndex] = useState(0);
  const subscriptions: SubscriptionType[] = ['Free', 'Premium', 'Family', 'Student'];
  
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardNumber, setNewCardNumber] = useState('');

  useEffect(() => {
    if (user) {
      const idx = subscriptions.indexOf(user.subscription);
      setPlanIndex(idx >= 0 ? idx : 0);
    }
  }, [user]);

  if (!user) return null;

  const handleSaveName = () => {
    if (newName.trim()) {
      updateUsername(newName.trim());
      setIsEditingName(false);
    }
  };

  const nextPlan = () => {
    setPlanIndex((prev) => (prev + 1) % subscriptions.length);
  };

  const prevPlan = () => {
    setPlanIndex((prev) => (prev - 1 + subscriptions.length) % subscriptions.length);
  };

  const currentSelectedPlan = subscriptions[planIndex];

  const handlePlanSelect = () => {
    if (currentSelectedPlan === 'Free') {
      updateSubscription('Free');
      return;
    }
    setSelectedPlan(currentSelectedPlan);
  };

  const triggerPayment = (type: 'apple' | 'google') => {
    setPaymentType(type);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = () => {
    if (selectedPlan) {
      updateSubscription(selectedPlan, paymentType === 'apple' ? 'Apple Pay' : 'Google Pay');
      setSelectedPlan(null);
    }
  };

  const handleAddCard = () => {
    if (newCardNumber.length >= 16) {
      const masked = `Visa •••• ${newCardNumber.slice(-4)}`;
      updatePaymentMethod(masked);
      setIsAddingCard(false);
      setNewCardNumber('');
    }
  };

  const getRemainingDays = () => {
    if (!user.subscriptionEndDate) return 0;
    const diff = user.subscriptionEndDate - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const remainingDays = getRemainingDays();

  return (
    <div className="p-8 max-w-6xl mx-auto pb-32">
      <div className="flex flex-col md:flex-row items-center md:items-end space-y-6 md:space-y-0 md:space-x-8 mb-12">
        <div className="w-48 h-48 md:w-60 md:h-60 rounded-full overflow-hidden shadow-2xl border-4 border-white/10 group relative">
          <img src={user.avatarUrl} className="w-full h-full object-cover" alt={user.username} />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
            <span className="text-sm font-bold">{t('changePhoto')}</span>
          </div>
        </div>
        <div className="text-center md:text-left flex-1">
          <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1DB954] bg-[#1DB954]/10 px-3 py-1 rounded-full border border-[#1DB954]/20">
              {user.subscription} {t('profile')}
            </span>
          </div>
          {isEditingName ? (
            <div className="flex items-center mt-2 space-x-2 justify-center md:justify-start">
              <input 
                type="text" 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="bg-zinc-800 border-none rounded-lg px-4 py-2 text-4xl font-black focus:ring-2 focus:ring-[#1DB954] outline-none w-full max-w-md"
                autoFocus
              />
              <button onClick={handleSaveName} className="p-3 bg-[#1DB954] rounded-full hover:scale-105 transition-transform">
                <Check size={24} className="text-black" />
              </button>
              <button onClick={() => setIsEditingName(false)} className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors">
                <X size={24} />
              </button>
            </div>
          ) : (
            <div className="flex items-center mt-2 space-x-4 justify-center md:justify-start group">
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter">{user.username}</h1>
              <button 
                onClick={() => setIsEditingName(true)}
                className="p-2 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-white/10 transition-all"
              >
                <Edit2 size={20} />
              </button>
            </div>
          )}

          <div className="flex items-center justify-center md:justify-start space-x-4 text-sm font-medium text-gray-300 mt-4">
            <span className="flex items-center"><Users size={16} className="mr-1" /> {user.friends.length} {t('friends')}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Subscription Management */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center"><Settings size={24} className="mr-2 text-[#1DB954]" /> {t('subscriptionPlans')}</h2>
              {user.subscription !== 'Free' && (
                <div className="text-right">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{t('remainingDays')}</div>
                  <div className="text-2xl font-black text-[#1DB954]">{remainingDays}</div>
                </div>
              )}
            </div>

            <div className="relative flex items-center justify-center py-10 bg-black/40 rounded-xl border border-white/5 overflow-hidden group">
              <button onClick={prevPlan} className="absolute left-4 p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors z-10">
                <ChevronLeft size={24} />
              </button>
              
              <div className="text-center transition-all duration-500 transform">
                <div className="text-sm font-bold text-[#1DB954] uppercase tracking-[0.2em] mb-2">
                  {currentSelectedPlan === user.subscription ? t('currentPlan') : 'Available Plan'}
                </div>
                <h3 className="text-5xl font-black mb-4">{currentSelectedPlan}</h3>
                <p className="text-gray-400 max-w-xs mx-auto mb-8">
                  {currentSelectedPlan === 'Free' ? t('adSupported') : t('adFree')}
                </p>
                
                {currentSelectedPlan !== user.subscription ? (
                  <button 
                    onClick={handlePlanSelect}
                    className="px-10 py-3 bg-[#1DB954] text-black font-bold rounded-full hover:scale-105 transition-transform active:scale-95"
                  >
                    {t('selectPlan')}
                  </button>
                ) : (
                  user.subscription !== 'Free' && !user.isCancelled && (
                    <button 
                      onClick={cancelSubscription}
                      className="px-10 py-3 bg-red-500/10 text-red-500 border border-red-500/20 font-bold rounded-full hover:bg-red-500/20 transition-colors"
                    >
                      {t('cancelSubscription')}
                    </button>
                  )
                )}

                {user.subscription === currentSelectedPlan && user.isCancelled && (
                  <div className="mt-4 text-xs font-bold text-red-400 uppercase tracking-widest">
                    {t('subscriptionCancelled')} {new Date(user.subscriptionEndDate!).toLocaleDateString()}
                  </div>
                )}
              </div>

              <button onClick={nextPlan} className="absolute right-4 p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors z-10">
                <ChevronRight size={24} />
              </button>
            </div>

            {selectedPlan && (
              <div className="mt-8 p-6 bg-[#1DB954]/5 rounded-xl border border-[#1DB954]/20 animate-in fade-in slide-in-from-top-4">
                <h4 className="font-bold mb-4 flex items-center"><CreditCard size={18} className="mr-2" /> {t('payWith')}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => triggerPayment('apple')}
                    className="py-4 bg-black text-white rounded-xl flex items-center justify-center space-x-2 hover:bg-zinc-900 transition-colors border border-white/10"
                  >
                    <Apple size={20} />
                    <span className="font-bold">Apple Pay</span>
                  </button>
                  <button 
                    onClick={() => triggerPayment('google')}
                    className="py-4 bg-white text-black rounded-xl flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors"
                  >
                    <Smartphone size={20} />
                    <span className="font-bold">Google Pay</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Payment Methods */}
          <section className="bg-white/5 rounded-2xl p-8 border border-white/5">
            <h2 className="text-2xl font-bold mb-6 flex items-center"><CreditCard size={24} className="mr-2 text-[#1DB954]" /> {t('paymentMethod')}</h2>
            
            <div className="space-y-4">
              {user.paymentMethod && (
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-8 bg-zinc-800 rounded flex items-center justify-center text-[10px] font-bold">CARD</div>
                    <div>
                      <div className="font-bold">{user.paymentMethod}</div>
                      <div className="text-xs text-gray-500 uppercase tracking-widest">Primary Method</div>
                    </div>
                  </div>
                  <button className="p-2 text-gray-500 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              )}

              {isAddingCard ? (
                <div className="p-4 bg-white/5 rounded-xl border border-[#1DB954]/30 animate-in zoom-in-95 duration-200">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">{t('cardNumber')}</label>
                      <input 
                        type="text" 
                        placeholder="0000 0000 0000 0000"
                        value={newCardNumber}
                        onChange={(e) => setNewCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                        className="w-full bg-zinc-900 border-none rounded-lg px-4 py-3 focus:ring-1 focus:ring-[#1DB954] outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">{t('expiryDate')}</label>
                        <input type="text" placeholder="MM/YY" className="w-full bg-zinc-900 border-none rounded-lg px-4 py-3 focus:ring-1 focus:ring-[#1DB954] outline-none" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">{t('cvv')}</label>
                        <input type="text" placeholder="123" className="w-full bg-zinc-900 border-none rounded-lg px-4 py-3 focus:ring-1 focus:ring-[#1DB954] outline-none" />
                      </div>
                    </div>
                    <div className="flex space-x-2 pt-2">
                      <button 
                        onClick={handleAddCard}
                        disabled={newCardNumber.length < 16}
                        className="flex-1 py-3 bg-[#1DB954] text-black font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {t('addCard')}
                      </button>
                      <button 
                        onClick={() => setIsAddingCard(false)}
                        className="px-6 py-3 bg-zinc-800 text-white font-bold rounded-lg"
                      >
                        {t('cancel')}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setIsAddingCard(true)}
                  className="w-full py-4 border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center space-x-2 text-gray-400 hover:text-white hover:border-white/20 transition-all"
                >
                  <Plus size={20} />
                  <span className="font-bold">{t('addCard')}</span>
                </button>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar: Friends & Stats */}
        <div className="space-y-8">
          <section className="bg-white/5 rounded-2xl p-6 border border-white/5">
            <h2 className="text-xl font-bold mb-6 flex items-center"><Users size={20} className="mr-2 text-[#1DB954]" /> {t('suggestedFriends')}</h2>
            <div className="space-y-4">
              {allUsers.filter(u => u.id !== user.id && !user.friends.includes(u.id)).slice(0, 8).map(u => (
                <div key={u.id} className="flex items-center justify-between group">
                  <div className="flex items-center space-x-3">
                    <img src={u.avatarUrl} className="w-10 h-10 rounded-full shadow-lg" alt="" />
                    <div>
                      <h4 className="text-sm font-bold group-hover:text-[#1DB954] transition-colors">{u.username}</h4>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">{u.subscription}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => addFriend(u.id)}
                    className="p-2 bg-white/5 rounded-full hover:bg-[#1DB954] hover:text-black transition-all"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Stats Preview */}
          <section className="bg-gradient-to-br from-[#1DB954]/20 to-transparent rounded-2xl p-6 border border-[#1DB954]/10">
            <h2 className="text-xl font-bold mb-4">{t('musicCapsule')}</h2>
            <p className="text-xs text-gray-400 mb-6">Your listening habits at a glance.</p>
            <div className="space-y-4">
              <div className="bg-black/40 p-4 rounded-xl">
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{t('listeningTime')}</div>
                <div className="text-2xl font-black">1,240 <span className="text-xs font-normal text-gray-400">{t('minutes')}</span></div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl">
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{t('topArtists')}</div>
                <div className="text-sm font-bold">The Weeknd, Drake, SZA</div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        type={paymentType}
        amount={selectedPlan === 'Premium' ? '9.99 €' : selectedPlan === 'Family' ? '14.99 €' : '4.99 €'}
        onSuccess={handlePaymentSuccess}
      />

      <div className="mt-16 pt-8 border-t border-white/10 flex justify-center">
        <button 
          onClick={logout}
          className="flex items-center space-x-2 text-gray-400 hover:text-red-500 transition-colors font-bold uppercase tracking-widest text-sm"
        >
          <LogOut size={20} />
          <span>{t('logoutOfSpotify')}</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;
