import React, { useState, useEffect } from 'react';

interface CookieBannerProps {
  lang: 'am' | 'en';
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ lang }) => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem('amharic_subs_cookie_consent');
    if (!consent) {
      setAccepted(false);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('amharic_subs_cookie_consent', 'true');
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-[#17181b] border-t border-[#2a2c31] shadow-2xl animate-slide-up">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#9aa0a9]">
        <p className="leading-relaxed text-center sm:text-left">
          {lang === 'am'
            ? 'ይህ ድረ-ገጽ የተሻለ አገልግሎት ለመስጠት ኩኪዎችን (Cookies) ይጠቀማል።'
            : 'We use cookies to ensure you get the best experience on our website.'}
        </p>
        <button
          onClick={handleAccept}
          className="px-5 py-2 rounded-xl bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {lang === 'am' ? 'እስማማለሁ (Accept)' : 'Accept'}
        </button>
      </div>
    </div>
  );
};
