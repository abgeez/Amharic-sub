import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/waitlistConfig';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#242424]/50 backdrop-blur-[2px]"
    >
      <div className="bg-white border border-[#D6D6D6] rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-[#D6D6D6] flex items-center justify-between gap-4 bg-[#F7F7F5]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#1B294E]" />
            <h2
              id="privacy-policy-title"
              className="text-base font-semibold text-[#242424] font-display"
            >
              {BRAND_CONFIG.brandName} — Waitlist Privacy Policy
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="w-8 h-8 rounded-lg border border-[#D6D6D6] bg-white text-[#242424] hover:bg-[#F7F7F5] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#242424]/85 leading-relaxed">
          <div className="space-y-1.5">
            <h3 className="font-semibold text-[#242424]">
              1. Information We Collect
            </h3>
            <p>
              When you join the {BRAND_CONFIG.brandName} Premiere Pro plugin
              waitlist, we collect only your email address, registration
              timestamp, form section source, and explicit opt-in consent
              status.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-semibold text-[#242424]">
              2. How We Use Your Email Address
            </h3>
            <p>
              Your email address is used strictly to send you product launch
              notifications, early-access availability details, and important
              release updates regarding the {BRAND_CONFIG.brandName} plugin for
              Adobe Premiere Pro.Launch announcements are delivered via Brevo.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-semibold text-[#242424]">
              3. Private Storage &amp; Security
            </h3>
            <p>
              Waitlist records are stored in a private, access-restricted Google
              Sheet managed exclusively by {BRAND_CONFIG.brandName}. Public read
              access is disabled, and we never sell, rent, or share your email
              address with third-party advertisers.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-semibold text-[#242424]">
              4. Unsubscribing &amp; Data Removal
            </h3>
            <p>
              Every launch announcement email includes a one-click unsubscribe
              link. You may also request immediate removal of your email address
              at any time by contacting{' '}
              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                className="text-[#1B294E] underline underline-offset-2 font-medium"
              >
                {BRAND_CONFIG.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-[#D6D6D6] bg-[#F7F7F5] flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-[#1B294E] text-white text-xs font-medium rounded-lg hover:bg-[#1B294E]/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
