
import React, { useState } from 'react';
import { useAuth } from '../AuthContext';
import { useLanguage } from '../LanguageContext';
import { MessageCircle, Music, Send, User as UserIcon, Clock, ChevronLeft } from 'lucide-react';
import { MOCK_TRACKS } from '../constants';

const Friends: React.FC = () => {
  const { user, allUsers, messages, sendMessage } = useAuth();
  const { t } = useLanguage();
  const [selectedFriendId, setSelectedFriendId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');

  if (!user) return null;

  const friends = allUsers.filter(u => user.friends.includes(u.id));
  const selectedFriend = friends.find(f => f.id === selectedFriendId);

  const conversation = messages.filter(m => 
    (m.senderId === user.id && m.receiverId === selectedFriendId) ||
    (m.senderId === selectedFriendId && m.receiverId === user.id)
  ).sort((a, b) => a.timestamp - b.timestamp);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedFriendId) return;
    sendMessage(selectedFriendId, messageText);
    setMessageText('');
  };

  return (
    <div className="flex h-full bg-black/20 backdrop-blur-xl relative">
      {/* Friends List */}
      <div className={`w-full sm:w-80 border-r border-white/10 p-6 overflow-y-auto ${selectedFriendId ? 'hidden sm:block' : 'block'}`}>
        <h2 className="text-2xl font-black mb-8 tracking-tight">{t('friends')}</h2>
        <div className="space-y-4">
          {friends.length === 0 ? (
            <div className="text-center py-12 px-4 bg-white/5 rounded-2xl border border-white/5">
              <UserIcon size={40} className="mx-auto mb-4 text-gray-500" />
              <p className="text-sm text-gray-400 font-medium">{t('noFriends')}</p>
            </div>
          ) : (
            friends.map(friend => (
              <div 
                key={friend.id}
                onClick={() => setSelectedFriendId(friend.id)}
                className={`flex items-center space-x-4 p-4 rounded-2xl cursor-pointer transition-all border ${selectedFriendId === friend.id ? 'bg-white/10 border-white/10 shadow-lg' : 'hover:bg-white/5 border-transparent'}`}
              >
                <div className="relative">
                  <img src={friend.avatarUrl} className="w-12 h-12 rounded-full shadow-lg" alt="" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#1DB954] border-2 border-black rounded-full shadow-sm"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold truncate">{friend.username}</h4>
                  <p className="text-xs text-[#1DB954] font-bold uppercase tracking-wider">{t('listeningTo')} Pop</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className={`flex-1 flex flex-col ${selectedFriendId ? 'block' : 'hidden sm:flex'}`}>
        {selectedFriend ? (
          <>
            <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setSelectedFriendId(null)}
                  className="sm:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <img src={selectedFriend.avatarUrl} className="w-10 h-10 rounded-full shadow-md" alt="" />
                <div>
                  <h3 className="font-bold text-lg">{selectedFriend.username}</h3>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">{t('activeNow')}</p>
                </div>
              </div>
              <div className="flex space-x-4 text-gray-400">
                <MessageCircle size={20} className="hover:text-white cursor-pointer transition-colors" />
                <Music size={20} className="hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 flex flex-col">
              {conversation.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center opacity-50">
                  <MessageCircle size={64} className="mb-4" />
                  <p className="text-lg font-bold">{t('startConversation')} {selectedFriend.username}</p>
                  <p className="text-sm">{t('shareTracks')}</p>
                </div>
              ) : (
                conversation.map(msg => {
                  const isMe = msg.senderId === user.id;
                  const sharedTrack = msg.trackId ? MOCK_TRACKS.find(t => t.id === msg.trackId) : null;
                  
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] sm:max-w-[70%] ${isMe ? 'bg-[#1DB954] text-black' : 'bg-[#282828] text-white'} p-4 rounded-2xl shadow-xl relative group`}>
                        <p className="text-sm font-medium leading-relaxed">{msg.content}</p>
                        
                        {sharedTrack && (
                          <div className={`mt-3 p-3 rounded-xl flex items-center space-x-3 border ${isMe ? 'bg-black/10 border-black/10' : 'bg-black/20 border-white/5'} hover:scale-[1.02] transition-transform cursor-pointer`}>
                            <img src={sharedTrack.coverUrl} className="w-12 h-12 rounded shadow-lg" alt="" />
                            <div className="min-w-0">
                              <p className="text-xs font-black truncate uppercase tracking-tight">{sharedTrack.title}</p>
                              <p className={`text-[10px] font-bold uppercase tracking-wider ${isMe ? 'text-black/60' : 'text-gray-400'}`}>{sharedTrack.artist}</p>
                            </div>
                          </div>
                        )}
                        
                        <div className={`text-[10px] mt-2 font-bold uppercase tracking-widest ${isMe ? 'text-black/40' : 'text-gray-500'}`}>
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 sm:p-6 bg-black/40 backdrop-blur-md border-t border-white/10">
              <div className="flex items-center space-x-4 bg-[#282828] p-2 rounded-full border border-white/5 focus-within:border-white/20 transition-all shadow-inner">
                <input 
                  type="text" 
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-sm font-medium placeholder:text-gray-500"
                  placeholder={`${t('messagePlaceholder')} ${selectedFriend.username}...`}
                />
                <button 
                  type="submit"
                  className="bg-white text-black p-2 rounded-full hover:scale-110 transition-transform active:scale-95 shadow-lg"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center opacity-30 p-12 text-center">
            <div className="bg-white/5 p-8 rounded-full mb-6">
              <MessageCircle size={80} />
            </div>
            <h2 className="text-3xl font-black mb-4 tracking-tight">{t('yourConversations')}</h2>
            <p className="text-lg max-w-md font-medium leading-relaxed">{t('selectFriendToChat')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Friends;
