import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Cookie, ShieldCheck } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem('cookie-consent', 'rejected');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-[100]"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-stone-100 p-6 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-safari-600" />
            
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="flex items-start gap-4">
              <div className="bg-safari-50 p-3 rounded-xl text-safari-600 flex-shrink-0">
                <Cookie size={24} />
              </div>
              <div className="flex-grow">
                <h3 className="text-stone-900 font-bold text-lg mb-2 flex items-center gap-2">
                  Cookie Settings
                  <ShieldCheck size={16} className="text-emerald-600" />
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  We use cookies to enhance your experience, analyze site traffic, and serve personalized content. By clicking "Accept", you consent to our use of cookies.
                  <a href="#" className="text-safari-600 hover:underline ml-1 font-medium">Privacy Policy</a>
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleAccept}
                    className="flex-grow bg-safari-600 hover:bg-safari-700 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-lg shadow-safari-600/20 active:scale-95"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={handleReject}
                    className="flex-grow bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-2.5 px-6 rounded-xl transition-all active:scale-95"
                  >
                    Reject Optional
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
