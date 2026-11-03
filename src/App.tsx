import React, { useState } from 'react';
import { Mic, Captions, Copy } from 'lucide-react';
import { BRAND_CONFIG } from './config/waitlistConfig';
import { WaitlistForm } from './components/WaitlistForm';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';

export default function App() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F7F7F5] text-[#242424]">
      {/* Minimalist Top Bar */}
      <header className="w-full border-b border-[#D6D6D6]/80 bg-[#F7F7F5]">
        <div className="max-w-[1080px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="text-lg font-bold tracking-tight text-[#242424] font-display">
              {BRAND_CONFIG.brandName}
            </span>
            <span className="text-[#BDBDBD]" aria-hidden="true">
              /
            </span>
            <span className="text-sm font-semibold text-[#1B294E]">
              {BRAND_CONFIG.pluginName}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#242424]/65 whitespace-nowrap">
            <span className="hidden sm:inline">
              {BRAND_CONFIG.productCategory}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-[#1B294E] font-semibold">
              {BRAND_CONFIG.releaseStatus}
            </span>
          </div>
        </div>
      </header>

      {/* Main Single-Page Waitlist + Real Plugin Preview Split */}
      <main className="flex-1 flex items-center justify-center px-6 py-10 sm:py-14">
        <div className="w-full max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Description, Waitlist Signup & Real Highlights */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#242424]/65">
                <span className="font-semibold text-[#1B294E]">
                  {BRAND_CONFIG.pluginName}
                </span>
                <span aria-hidden="true">·</span>
                <span>{BRAND_CONFIG.productCategory}</span>
                <span aria-hidden="true">·</span>
                <span>Early Access Waitlist</span>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-[#242424] leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)',
                  textWrap: 'balance',
                }}
              >
                {BRAND_CONFIG.heroHeadline}
              </h1>

              <p className="text-sm sm:text-base text-[#242424]/75 leading-relaxed max-w-[58ch]">
                {BRAND_CONFIG.heroDescription}
              </p>
            </div>

            {/* Direct Email Waitlist Form */}
            <WaitlistForm onOpenPrivacyPolicy={() => setIsPrivacyOpen(true)} />

            {/* 3 Real Feature Highlights Based on Amharic Sub Plugin */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
              <div className="p-3.5 rounded-xl bg-white/80 border border-[#D6D6D6]/80 space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1B294E]">
                  <Mic className="w-3.5 h-3.5 shrink-0" />
                  <span>Voice to Subtitle</span>
                </div>
                <p className="text-xs text-[#242424]/70 leading-relaxed">
                  Transcribes spoken sequence audio directly inside Premiere Pro.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/80 border border-[#D6D6D6]/80 space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1B294E]">
                  <Captions className="w-3.5 h-3.5 shrink-0" />
                  <span>One-Click Generation</span>
                </div>
                <p className="text-xs text-[#242424]/70 leading-relaxed">
                  Choose the spoken sequence language and generate subtitles in
                  one click.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/80 border border-[#D6D6D6]/80 space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1B294E]">
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                  <span>Instant Transcript</span>
                </div>
                <p className="text-xs text-[#242424]/70 leading-relaxed">
                  Review the full transcript in the panel and copy text
                  instantly.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Official Amharic Sub Premiere Pro Panel Screenshot */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[380px] rounded-2xl bg-white border border-[#D6D6D6] p-3 shadow-[0_8px_30px_rgba(27,41,78,0.08)]">
              <div className="px-2 pb-2.5 flex items-center justify-between text-[11px] font-medium text-[#242424]/60">
                <span>Premiere Pro Extension Panel</span>
                <span className="text-[#1B294E] font-semibold">
                  {BRAND_CONFIG.pluginName}
                </span>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#D6D6D6] bg-[#1E1E1E]">
                <img
                  src={BRAND_CONFIG.pluginScreenshotUrl}
                  alt="Amharic Sub plugin interface inside Adobe Premiere Pro showing language selector, Generate subtitles button, and Transcript box"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="w-full border-t border-[#D6D6D6]/80 bg-[#F7F7F5] py-4 px-6">
        <div className="max-w-[1080px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#242424]/60">
          <div>
            &copy; {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.brandName} &middot;{' '}
            {BRAND_CONFIG.pluginName} for Adobe Premiere Pro.
          </div>

          <button
            type="button"
            onClick={() => setIsPrivacyOpen(true)}
            className="hover:text-[#242424] underline underline-offset-4 transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
        </div>
      </footer>

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </div>
  );
}
