import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cookie, X } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Small delay before showing to not overwhelm the user immediately
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 pointer-events-none"
        >
          <div className="max-w-5xl mx-auto bg-stone-900 dark:bg-stone-800 text-stone-100 rounded-3xl shadow-2xl border border-stone-700/50 p-6 pointer-events-auto flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            
            <div className="flex-shrink-0 bg-emerald-500/20 p-4 rounded-full border border-emerald-500/20 relative z-10">
              <Cookie className="w-8 h-8 text-emerald-400" />
            </div>
            
            <div className="flex-grow text-center md:text-left relative z-10">
              <h3 className="text-xl font-bold mb-2 text-white">We value your privacy</h3>
              <p className="text-stone-400 text-sm leading-relaxed max-w-2xl">
                We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-shrink-0 relative z-10">
              <button
                onClick={handleDecline}
                className="px-6 py-3 rounded-xl text-sm font-medium text-stone-300 hover:text-white hover:bg-stone-800 dark:hover:bg-stone-700 transition-colors border border-stone-700"
              >
                Decline
              </button>
              <button
                onClick={handleAccept}
                className="px-6 py-3 rounded-xl text-sm font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-lg shadow-emerald-900/20"
              >
                Accept All
              </button>
            </div>
            
            <button 
              onClick={handleDecline}
              className="absolute top-4 right-4 text-stone-500 hover:text-stone-300 md:hidden z-10 p-2"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
