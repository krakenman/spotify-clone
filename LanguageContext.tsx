
import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'ru';

interface Translations {
  [key: string]: {
    en: string;
    ru: string;
  };
}

export const translations: Translations = {
  home: { en: 'Home', ru: 'Главная' },
  search: { en: 'Search', ru: 'Поиск' },
  library: { en: 'Your Library', ru: 'Ваша медиатека' },
  createPlaylist: { en: 'Create Playlist', ru: 'Создать плейлист' },
  likedSongs: { en: 'Liked Songs', ru: 'Любимые треки' },
  friends: { en: 'Friends', ru: 'Друзья' },
  settings: { en: 'Settings', ru: 'Настройки' },
  goodEvening: { en: 'Good evening', ru: 'Добрый вечер' },
  madeForYou: { en: 'Made For You', ru: 'Сделано для вас' },
  playlist: { en: 'Playlist', ru: 'Плейлист' },
  songs: { en: 'songs', ru: 'песен' },
  likes: { en: 'likes', ru: 'лайков' },
  title: { en: 'Title', ru: 'Название' },
  album: { en: 'Album', ru: 'Альбом' },
  enterPlaylistName: { en: 'Enter playlist name:', ru: 'Введите название плейлиста:' },
  create: { en: 'Create', ru: 'Создать' },
  cancel: { en: 'Cancel', ru: 'Отмена' },
  language: { en: 'Language', ru: 'Язык' },
  profile: { en: 'Profile', ru: 'Профиль' },
  logout: { en: 'Logout', ru: 'Выйти' },
  upgrade: { en: 'Upgrade', ru: 'Обновить подписку' },
  selectPlaylist: { en: 'Select a track to start listening', ru: 'Выберите трек, чтобы начать слушать' },
  comingSoon: { en: 'Coming Soon', ru: 'Скоро будет' },
  // Auth
  millionsOfSongs: { en: 'Millions of songs, free on Spotify.', ru: 'Миллионы песен, бесплатно в Spotify.' },
  enterUsername: { en: 'Enter your username', ru: 'Введите имя пользователя' },
  login: { en: 'Log In', ru: 'Войти' },
  signUp: { en: 'Sign Up', ru: 'Зарегистрироваться' },
  dontHaveAccount: { en: "Don't have an account?", ru: 'Нет аккаунта?' },
  alreadyHaveAccount: { en: 'Already have an account?', ru: 'Уже есть аккаунт?' },
  signUpForSpotify: { en: 'Sign up for Spotify', ru: 'Зарегистрироваться в Spotify' },
  logInHere: { en: 'Log in here', ru: 'Войти здесь' },
  // Profile
  changePhoto: { en: 'Change Photo', ru: 'Изменить фото' },
  subscriptionPlans: { en: 'Subscription Plans', ru: 'Тарифные планы' },
  adSupported: { en: 'Ad-supported listening', ru: 'Прослушивание с рекламой' },
  adFree: { en: 'Ad-free music listening', ru: 'Музыка без рекламы' },
  currentPlan: { en: 'Current Plan', ru: 'Текущий план' },
  selectPlan: { en: 'Select Plan', ru: 'Выбрать план' },
  suggestedFriends: { en: 'Suggested Friends', ru: 'Рекомендуемые друзья' },
  listener: { en: 'listener', ru: 'слушатель' },
  addFriend: { en: 'Add Friend', ru: 'Добавить в друзья' },
  logoutOfSpotify: { en: 'Logout of Spotify', ru: 'Выйти из Spotify' },
  // Friends
  noFriends: { en: 'No friends yet. Add some from your profile!', ru: 'Друзей пока нет. Добавьте их в профиле!' },
  listeningTo: { en: 'Listening to', ru: 'Слушает' },
  activeNow: { en: 'Active Now', ru: 'В сети' },
  startConversation: { en: 'Start a conversation with', ru: 'Начните беседу с' },
  shareTracks: { en: 'Share tracks and chat about music', ru: 'Делитесь треками и общайтесь о музыке' },
  messagePlaceholder: { en: 'Message', ru: 'Сообщение' },
  yourConversations: { en: 'Your Conversations', ru: 'Ваши беседы' },
  selectFriendToChat: { en: 'Select a friend to start chatting and sharing music.', ru: 'Выберите друга, чтобы начать чат и делиться музыкой.' },
  // Settings
  account: { en: 'Account', ru: 'Аккаунт' },
  username: { en: 'Username', ru: 'Имя пользователя' },
  email: { en: 'Email', ru: 'Электронная почта' },
  subscription: { en: 'Subscription', ru: 'Подписка' },
  playback: { en: 'Playback', ru: 'Воспроизведение' },
  audioQuality: { en: 'Audio Quality', ru: 'Качество звука' },
  veryHigh: { en: 'Very High', ru: 'Очень высокое' },
  crossfade: { en: 'Crossfade', ru: 'Кроссфейд' },
  defaultPlaylist: { en: 'Default Playlist', ru: 'Плейлист по умолчанию' },
  selectDefaultPlaylist: { en: 'Select Default Playlist', ru: 'Выберите плейлист по умолчанию' },
  notifications: { en: 'Notifications', ru: 'Уведомления' },
  pushNotifications: { en: 'Push Notifications', ru: 'Push-уведомления' },
  emailNotifications: { en: 'Email Notifications', ru: 'Email-уведомления' },
  enabled: { en: 'Enabled', ru: 'Включено' },
  disabled: { en: 'Disabled', ru: 'Выключено' },
  premiumBenefit: { en: 'Premium Benefit', ru: 'Преимущество Premium' },
  upgradeExperience: { en: 'Upgrade Your Experience', ru: 'Улучшите свой опыт' },
  premiumDescription: { en: 'Get ad-free music, offline playback, and high-quality audio.', ru: 'Музыка без рекламы, офлайн-режим и высокое качество звука.' },
  getPremium: { en: 'Get Premium', ru: 'Получить Premium' },
  // AI DJ
  aiDJ: { en: 'AI Music Assistant', ru: 'AI Музыкальный Ассистент' },
  aiDescription: { en: 'Tell me your mood or activity, and I\'ll craft the perfect playlist for you.', ru: 'Расскажите о своем настроении или занятии, и я создам для вас идеальный плейлист.' },
  moodPlaceholder: { en: 'How are you feeling? (e.g., "Chill evening", "High energy workout")', ru: 'Как вы себя чувствуете? (например, "Спокойный вечер", "Энергичная тренировка")' },
  thinking: { en: 'Thinking...', ru: 'Думаю...' },
  generate: { en: 'Generate', ru: 'Создать' },
  aiSelection: { en: 'AI Selection', ru: 'Выбор ИИ' },
  // Categories
  category: { en: 'Category', ru: 'Категория' },
  pop: { en: 'Pop', ru: 'Поп' },
  rock: { en: 'Rock', ru: 'Рок' },
  hiphop: { en: 'Hip-Hop', ru: 'Хип-хоп' },
  rap: { en: 'Rap', ru: 'Рэп' },
  chill: { en: 'Chill', ru: 'Чилл' },
  workout: { en: 'Workout', ru: 'Тренировка' },
  foreignpop: { en: 'Foreign Pop', ru: 'Иностранный поп' },
  electronic: { en: 'Electronic', ru: 'Электроника' },
  selectCategory: { en: 'Select Category', ru: 'Выберите категорию' },
  tracks: { en: 'Tracks', ru: 'Треки' },
  all: { en: 'All', ru: 'Все' },
  durationInfo: { en: 'about 2 hr 45 min', ru: 'около 2 ч. 45 мин.' },
  // Mobile Menu
  addAccount: { en: 'Add account', ru: 'Добавить аккаунт' },
  yourPremium: { en: 'Your Premium subscription', ru: 'Твоя Premium-подписка' },
  whatsNew: { en: 'What\'s new', ru: 'Что нового' },
  musicCapsule: { en: 'Your music capsule', ru: 'Твоя музыкальная капсула' },
  recent: { en: 'Recent', ru: 'Недавние' },
  updates: { en: 'Updates', ru: 'Обновления' },
  settingsAndPrivacy: { en: 'Settings and privacy', ru: 'Настройки и конфиденциальность' },
  shareFavoriteContent: { en: 'Share your favorite content with loved ones directly from Spotify', ru: 'Делись любимым контентом с близкими прямо из Spotify' },
  newMessage: { en: 'New message', ru: 'Новое сообщение' },
  // Payment
  paymentMethod: { en: 'Payment Method', ru: 'Способ оплаты' },
  applePay: { en: 'Apple Pay', ru: 'Apple Pay' },
  googlePay: { en: 'Google Pay', ru: 'Google Pay' },
  payWith: { en: 'Pay with', ru: 'Оплатить с помощью' },
  confirmPayment: { en: 'Confirm Payment', ru: 'Подтвердить оплату' },
  paymentFailed: { en: 'Payment failed', ru: 'Перевод не выполнен' },
  tryAgain: { en: 'Try again', ru: 'Попробовать снова' },
  changePaymentMethod: { en: 'Change payment method', ru: 'Изменить способ оплаты' },
  payCompany: { en: 'Pay company', ru: 'Оплатить компании' },
  remainingDays: { en: 'Remaining days', ru: 'Осталось дней' },
  cancelSubscription: { en: 'Cancel Subscription', ru: 'Отменить подписку' },
  subscriptionCancelled: { en: 'Subscription will end on', ru: 'Подписка закончится' },
  editName: { en: 'Edit Name', ru: 'Изменить имя' },
  save: { en: 'Save', ru: 'Сохранить' },
  cardNumber: { en: 'Card Number', ru: 'Номер карты' },
  expiryDate: { en: 'Expiry Date', ru: 'Срок действия' },
  cvv: { en: 'CVV', ru: 'CVV' },
  addCard: { en: 'Add Card', ru: 'Добавить карту' },
  topArtists: { en: 'Top Artists', ru: 'Топ артистов' },
  topTracks: { en: 'Top Tracks', ru: 'Топ треков' },
  listeningTime: { en: 'Listening Time', ru: 'Время прослушивания' },
  minutes: { en: 'minutes', ru: 'минут' },
  versionHistory: { en: 'Version History', ru: 'История версий' },
  chatWithFriends: { en: 'Chat with Friends', ru: 'Чат с друзьями' },
  results: { en: 'Results', ru: 'Результаты' },
  noResults: { en: 'No results found', ru: 'Ничего не найдено' },
  prodBy: { en: 'prod by kraken', ru: 'prod by kraken' },
  telegram: { en: 'Telegram', ru: 'Телеграм' },
  twitter: { en: 'X (Twitter)', ru: 'X (Твиттер)' },
  spotifyProfile: { en: 'Spotify Profile', ru: 'Профиль Spotify' },
  plan: { en: 'Plan', ru: 'План' },
  music: { en: 'Music', ru: 'Музыка' },
  podcasts: { en: 'Podcasts', ru: 'Подкасты' },
  latest: { en: 'Latest', ru: 'Последнее' },
  version: { en: 'Version', ru: 'Версия' },
  rewindComing: { en: 'Your 2026 Rewind is coming!', ru: 'Твой Rewind 2026 уже скоро!' },
  rewindDescription: { en: 'We are tracking your musical journey. Keep listening to your favorite tracks to see your personalized year-end summary.', ru: 'Мы следим за твоим музыкальным путешествием. Продолжай слушать любимые треки, чтобы увидеть свой персональный итог года.' },
  listenTopTracks: { en: 'Listen to your top tracks', ru: 'Слушать свои топ-треки' },
  stayTuned: { en: 'We are constantly working on new features to improve your music experience. Stay tuned!', ru: 'Мы постоянно работаем над новыми функциями, чтобы улучшить ваш музыкальный опыт. Оставайтесь с нами!' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('spotify_language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('spotify_language', language);
  }, [language]);

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
