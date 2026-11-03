import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Info,
  Loader2,
} from 'lucide-react';
import {
  WaitlistSubmissionResult,
  submitToWaitlist,
} from '../services/waitlistService';

interface WaitlistFormProps {
  onOpenPrivacyPolicy: () => void;
}

export const WaitlistForm: React.FC<WaitlistFormProps> = ({
  onOpenPrivacyPolicy,
}) => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<WaitlistSubmissionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const response = await submitToWaitlist({
      email,
      consent,
      honeypot,
      source: 'website-waitlist',
    });

    setResult(response);
    setIsSubmitting(false);

    if (response.status === 'success') {
      setEmail('');
    }
  };

  if (result?.status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full bg-white border border-[#D6D6D6] rounded-2xl p-6 sm:p-8 text-left transition-all duration-150"
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#1B294E] text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="space-y-1.5 flex-1">
            <h2 className="text-lg font-semibold text-[#242424] font-display">
              You&apos;re on the waitlist.
            </h2>
            <p className="text-sm text-[#242424]/75 leading-relaxed">
              {result.message}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setResult(null)}
                className="text-xs font-medium text-[#1B294E] underline underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap"
              >
                Add another email
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full bg-white border border-[#D6D6D6] rounded-2xl p-5 sm:p-7 text-left shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <div
        aria-hidden="true"
        className="absolute opacity-0 pointer-events-none -z-10 h-0 w-0 overflow-hidden"
      >
        <label htmlFor="waitlist-company-website">Company Website</label>
        <input
          id="waitlist-company-website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email address..."
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (result) setResult(null);
            }}
            disabled={isSubmitting}
            className="w-full h-12 px-4 bg-[#F7F7F5] border border-[#D6D6D6] rounded-xl text-sm text-[#242424] placeholder:text-[#242424]/45 focus:outline-none focus:bg-white focus:border-[#1B294E] focus:ring-2 focus:ring-[#1B294E]/15 transition-all disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 px-6 bg-[#1B294E] hover:bg-[#1B294E]/90 active:scale-[0.99] text-white text-sm font-medium rounded-xl inline-flex items-center justify-center gap-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B294E] focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Joining...</span>
            </>
          ) : (
            <>
              <span>Join the Waitlist</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Consent Checkbox */}
      <div className="mt-3.5 flex items-start gap-2.5">
        <input
          id="waitlist-consent"
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (result) setResult(null);
          }}
          disabled={isSubmitting}
          className="mt-0.5 h-4 w-4 rounded border-[#BDBDBD] text-[#1B294E] focus:ring-[#1B294E] cursor-pointer shrink-0 accent-[#1B294E]"
        />
        <label
          htmlFor="waitlist-consent"
          className="text-xs text-[#242424]/70 leading-relaxed cursor-pointer select-none"
        >
          Notify me by email when the ABGEEZ Premiere Pro plugin is released. No
          spam, unsubscribe anytime (
          <button
            type="button"
            onClick={onOpenPrivacyPolicy}
            className="text-[#1B294E] underline underline-offset-2 hover:opacity-80 font-medium"
          >
            Privacy Policy
          </button>
          ).
        </label>
      </div>

      {/* Feedback Banner */}
      {result && result.status !== 'success' && (
        <div
          role="alert"
          className="mt-4 p-3.5 rounded-xl bg-[#F7F7F5] border border-[#D6D6D6] flex items-start gap-2.5 text-xs text-[#242424]"
        >
          {result.status === 'duplicate' ? (
            <Info className="w-4 h-4 text-[#1B294E] shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-[#1B294E] shrink-0 mt-0.5" />
          )}
          <p className="text-[#242424]/85 leading-relaxed flex-1">
            {result.message}
          </p>
        </div>
      )}
    </form>
  );
};
