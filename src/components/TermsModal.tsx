import React from 'react';
import { X, FileText } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'am' | 'en';
}

export const TermsModal: React.FC<TermsModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
    >
      <div className="bg-[#17181b] border border-[#2a2c31] rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-[#2a2c31] flex items-center justify-between gap-4 bg-[#0f1012]">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-[#0a84ff]" />
            <h2
              id="terms-modal-title"
              className="text-base font-semibold text-[#f2f3f5] font-display"
            >
              {lang === 'am' ? 'የአገልግሎት ውሎች (Terms & Conditions)' : 'Amharic Subs — Terms & Conditions'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terms"
            className="w-8 h-8 rounded-lg border border-[#2a2c31] bg-[#17181b] text-[#f2f3f5] hover:bg-[#2a2c31] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#9aa0a9] leading-relaxed">
          {lang === 'am' ? (
            <>
              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">1. የፈቃድ አጠቃቀም (License Usage)</h3>
                <p>
                  Amharic Subs ፕለጊን ለአንድ ኮምፒውተር በአንድ ፍቃድ (License Key) ይሰራል። ፍቃዱን በሕገወጥ መንገድ ማባዛት ወይም ማሰራጨት የተከለከለ ነው።
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">2. ነፃ ሙከራ (Free Trial)</h3>
                <p>
                  እያንዳንዱ ተጠቃሚ ፕለጊኑን ለ 3 ቀናት በነፃ መሞከር ይችላል። ከፍቃድ ጊዜ ማብቂያ በኋላ ሙሉ አገልግሎት ለማግኘት ፈቃድ መግዛት ያስፈልጋል።
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">3. ተጠያቂነት (Limitation of Liability)</h3>
                <p>
                  የ Amharic Subs ፕለጊን በአዶቤ ፕሪሚየር ፕሮ (Adobe Premiere Pro) ውስጥ ለሚሰሩ ስራዎች ይረዳል፤ በሶፍትዌር አጠቃቀም ላይ ለሚደርሱ ድንገተኛ ኪሳራዎች ገንቢዎቹ ሃላፊነት አይወስዱም።
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">1. License & Usage</h3>
                <p>
                  Each Amharic Subs license key is valid for one computer. Unauthorized redistribution, resale, or reverse engineering of the plugin is strictly prohibited.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">2. Free Trial</h3>
                <p>
                  Users are entitled to a 3-day free trial. Continued use after the trial period requires purchasing a permanent license key via our official Telegram bot.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold text-[#f2f3f5]">3. Limitation of Liability</h3>
                <p>
                  Amharic Subs is provided for Adobe Premiere Pro video editing assistance. The developers are not liable for incidental project delays or system issues.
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
