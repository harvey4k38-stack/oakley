import React, { useState, useEffect } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('oakley_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('oakley_cookie_consent', 'accepted');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-stone-900/95 text-white p-5 rounded-2xl shadow-2xl border border-stone-800 backdrop-blur-md animate-in slide-in-from-bottom-5 duration-300 font-sans">
      <div className="flex items-start gap-3">
        <Cookie className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-sm text-white">We Value Your Privacy</h4>
          <p className="text-xs text-stone-300 leading-relaxed">
            We use essential cookies to optimize site performance and deliver local tree surgery quote requests smoothly.
          </p>
        </div>
        <button
          onClick={handleAccept}
          className="p-1 text-stone-400 hover:text-white shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-[10px] text-stone-400 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          No tracking ads
        </span>
        <button
          onClick={handleAccept}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs transition-colors shadow-md"
        >
          Accept Cookies
        </button>
      </div>
    </div>
  );
};
