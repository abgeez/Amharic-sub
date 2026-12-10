import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { BUY_URL, SUPPORT_URL, TELEGRAM_CHANNEL_URL } from '../config/waitlistConfig';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'am' | 'en';
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen) return null;

  const renderWithLinks = (text: string) => {
    const parts = text.split(/(@AmharicSubsBot|@AmharicSubsSupportBot)/g);
    return parts.map((part, i) => {
      if (part === '@AmharicSubsBot') {
        return (
          <a
            key={i}
            href={BUY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0a84ff] underline hover:opacity-80 font-medium"
          >
            {part}
          </a>
        );
      }
      if (part === '@AmharicSubsSupportBot') {
        return (
          <a
            key={i}
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0a84ff] underline hover:opacity-80 font-medium"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
    >
      <div className="bg-[#17181b] border border-[#2a2c31] rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-[#2a2c31] flex items-center justify-between gap-4 bg-[#0f1012]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#0a84ff]" />
            <h2
              id="privacy-policy-title"
              className="text-base font-semibold text-[#f2f3f5] font-display"
            >
              {lang === 'am' ? 'የግላዊነት ፖሊሲ (Privacy Policy)' : 'Amharic Subs — Privacy Policy'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="w-8 h-8 rounded-lg border border-[#2a2c31] bg-[#17181b] text-[#f2f3f5] hover:bg-[#2a2c31] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#9aa0a9] leading-relaxed">
          {lang === 'am' ? (
            <>
              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">1. መረጃ አለብሰብሰብ (No Email Collection)</h3>
                <p>
                  የ Amharic Subs ፕለጊን ማውረጃ ገጽ ምንም አይነት የኢሜይል አድራሻ ወይም የግል መረጃ አይሰበስብም። 
                  ጎብኚዎች በቀጥታ የ Windows ፕለጊን ማዋቀሪያ (Setup) ፋይልን ያወርዳሉ።
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">2. ግዢ እና ፈቃድ (Purchases & Licensing)</h3>
                <p>
                  {renderWithLinks('ክፍያዎች በቴሌብር እና በንግድ ባንክ (CBE) በኩል በ Telegram ቦት (@AmharicSubsBot) ይፈጸማሉ። የግብይት ማረጋገጫዎች ለፈቃድ ቁልፍ (License Key) ማመንጫ ብቻ ያገለግላሉ።')}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">3. የቴክኒክ ድጋፍ (Support)</h3>
                <p>
                  {renderWithLinks('ለማንኛውም ጥያቄ ወይም እርዳታ በ Telegram support (@AmharicSubsSupportBot) ሊያገኙን ይችላሉ። ')}{' '}
                  <a
                    href={TELEGRAM_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0a84ff] underline hover:opacity-80 font-medium"
                  >
                    የTelegram ቻናላችን
                  </a>
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">1. No Email Collection</h3>
                <p>
                  The Amharic Subs download website no longer collects email addresses or personal user data. 
                  Visitors download the Windows installer directly without entering emails or joining waitlists.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">2. Purchases & Licensing</h3>
                <p>
                  {renderWithLinks('Purchases are processed via Telebirr and CBE through our official Telegram bot (@AmharicSubsBot). Transaction references are used solely for generating and verifying your plugin license key.')}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">3. Technical Support</h3>
                <p>
                  {renderWithLinks('For assistance or inquiries, you can reach out anytime via Telegram support (@AmharicSubsSupportBot). ')}{' '}
                  <a
                    href={TELEGRAM_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0a84ff] underline hover:opacity-80 font-medium"
                  >
                    Our Telegram channel
                  </a>
                </p>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-[#2a2c31] bg-[#0f1012] flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
          >
            {lang === 'am' ? 'ዝጋ' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
