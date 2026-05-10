
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'apple' | 'google';
  amount: string;
  onSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, type, amount, onSuccess }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<'info' | 'processing' | 'failed' | 'success'>('info');

  const playSound = (soundType: 'success' | 'fail') => {
    const audio = new Audio(
      soundType === 'success' 
        ? 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3' // Success chime
        : 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3' // Fail sound
    );
    audio.play().catch(e => console.log('Audio play failed', e));
  };

  const handlePay = () => {
    setStep('processing');
    setTimeout(() => {
      // Simulate failure first to show the "Перевод не выполнен" screen as in the screenshot
      setStep('failed');
      playSound('fail');
    }, 2000);
  };

  const handleRetry = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      playSound('success');
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1500);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full max-w-md bg-[#1c1c1e] rounded-t-[20px] sm:rounded-[20px] overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/5">
              <div className="flex items-center space-x-2">
                {type === 'apple' ? (
                  <div className="flex items-center text-white font-bold text-xl">
                    <span className="mr-1"></span> Pay
                  </div>
                ) : (
                  <div className="flex items-center text-white font-bold text-xl">
                    <span className="text-blue-500">G</span>
                    <span className="text-red-500">o</span>
                    <span className="text-yellow-500">o</span>
                    <span className="text-blue-500">g</span>
                    <span className="text-green-500">l</span>
                    <span className="text-red-500">e</span>
                    <span className="ml-1">Pay</span>
                  </div>
                )}
              </div>
              <button onClick={onClose} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <X size={20} className="text-white" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {step === 'info' && (
                <>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl group cursor-pointer hover:bg-white/10 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-8 bg-gradient-to-br from-blue-600 to-indigo-800 rounded flex items-center justify-center text-[10px] font-bold text-white">
                          CardsPay
                        </div>
                        <div>
                          <div className="text-white font-medium">CardsPay</div>
                          <div className="text-gray-400 text-xs">2551 Vista June...enis Tomachenko</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-white font-medium">•••• 2014</span>
                        <ChevronRight size={18} className="text-gray-500" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl cursor-pointer hover:bg-white/10 transition-colors">
                      <span className="text-white font-medium">{t('changePaymentMethod')}</span>
                      <ChevronRight size={18} className="text-gray-500" />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-gray-400 text-sm">{t('payCompany')} «Anthropic, PBC»</div>
                      <div className="text-white text-3xl font-bold">{amount}</div>
                    </div>

                    <button
                      onClick={handlePay}
                      className="w-full py-4 bg-white text-black font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
                    >
                      {type === 'apple' ? (
                        <>
                          <span className="text-xl"></span>
                          <span>Pay</span>
                        </>
                      ) : (
                        <span>Google Pay</span>
                      )}
                    </button>
                  </div>
                </>
              )}

              {step === 'processing' && (
                <div className="flex flex-col items-center justify-center py-12 space-y-6">
                  <div className="relative w-20 h-20">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      className="absolute inset-0 border-4 border-white/10 border-t-white rounded-full"
                    />
                  </div>
                  <div className="text-white font-medium text-lg animate-pulse">
                    {t('confirmPayment')}...
                  </div>
                </div>
              )}

              {step === 'failed' && (
                <div className="flex flex-col items-center justify-center py-12 space-y-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center"
                  >
                    <AlertCircle size={48} className="text-red-500" />
                  </motion.div>
                  <div className="text-center space-y-2">
                    <div className="text-white font-bold text-xl">{t('paymentFailed')}</div>
                    <div className="text-gray-400 text-sm px-8">
                      Please check your card details or try another payment method.
                    </div>
                  </div>
                  <button
                    onClick={handleRetry}
                    className="px-8 py-3 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-colors"
                  >
                    {t('tryAgain')}
                  </button>
                </div>
              )}

              {step === 'success' && (
                <div className="flex flex-col items-center justify-center py-12 space-y-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center"
                  >
                    <CheckCircle2 size={48} className="text-green-500" />
                  </motion.div>
                  <div className="text-white font-bold text-xl">Payment Successful!</div>
                </div>
              )}
            </div>

            {/* Bottom Bar Indicator (iOS style) */}
            <div className="h-1.5 w-32 bg-white/20 mx-auto mb-2 rounded-full" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
