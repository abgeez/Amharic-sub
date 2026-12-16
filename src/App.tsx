import React, { useState, useEffect } from 'react';
import {
  Download,
  Sparkles,
  Languages,
  Scissors,
  Cpu,
  Sliders,
  Settings,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Copy,
  Check,
  ShieldAlert,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  DOWNLOAD_URL,
  ASSET_URLS,
  BUY_URL,
  SUPPORT_URL,
  TELEGRAM_CHANNEL_URL,
  ZIP_PASSWORD,
  T,
} from './config/waitlistConfig';

import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { TermsModal } from './components/TermsModal';
import { CookieBanner } from './components/CookieBanner';
import { Analytics } from '@vercel/analytics/react';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const trackEvent = (eventName: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName);
  }
};

const TelegramIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export default function App() {
  const [lang, setLang] = useState<'am' | 'en'>(() => {
    try {
      const saved = localStorage.getItem('amharic_subs_lang');
      if (saved === 'am' || saved === 'en') return saved;
    } catch {}
    return 'am';
  });

  useEffect(() => {
    try {
      localStorage.setItem('amharic_subs_lang', lang);
    } catch {}
  }, [lang]);

  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedZipPassword, setCopiedZipPassword] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const t = T[lang];

  const handleDownloadClick = (_e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent('download_zip');
    setToastMessage(t.toast);
    setTimeout(() => {
      setToastMessage(null);
    }, 6000);
  };

  const handleCopyZipPassword = () => {
    trackEvent('copy_password');
    navigator.clipboard.writeText(ZIP_PASSWORD);
    setCopiedZipPassword(true);
    setTimeout(() => {
      setCopiedZipPassword(false);
    }, 2000);
  };

  const screenshotList = [
    {
      title: t.screenshots.captions[0] || 'Subtitles',
      url: ASSET_URLS.panelSubtitles,
    },
    {
      title: t.screenshots.captions[1] || 'ጽሑፍ ማረሚያ',
      url: ASSET_URLS.panelCheckFix,
    },
    {
      title: t.screenshots.captions[2] || 'Caption style',
      url: ASSET_URLS.panelCaptionStyle,
    },
    {
      title: t.screenshots.captions[3] || 'Design style',
      url: ASSET_URLS.panelDesignStyle,
    },
    {
      title: t.screenshots.captions[4] || 'Translate',
      url: ASSET_URLS.panelTranslate,
    },
    {
      title: t.screenshots.captions[5] || 'Silence',
      url: ASSET_URLS.panelSilence,
    },
    {
      title: t.screenshots.captions[6] || 'Settings',
      url: ASSET_URLS.panelSettings,
    },
  ];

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

  const renderCreditText = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s)]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) => {
      if (part.startsWith('http')) {
        return (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0a84ff] underline hover:opacity-80 break-all font-mono text-[11px]"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#0f1012] text-[#f2f3f5] font-sans selection:bg-[#0a84ff] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-[#17181b] border border-[#0a84ff]/40 text-[#f2f3f5] p-4 rounded-xl shadow-2xl flex items-start gap-3 animate-fade-in">
          <div className="w-6 h-6 rounded-full bg-[#0a84ff]/20 text-[#0a84ff] flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div className="text-xs sm:text-sm leading-relaxed flex-1">
            {toastMessage}
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-[#9aa0a9] hover:text-[#f2f3f5] text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* 1. TOP BAR */}
      <header className="sticky top-0 z-40 w-full bg-[#0f1012]/90 backdrop-blur-md border-b border-[#2a2c31]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={ASSET_URLS.logo}
              alt="Amharic Subs Logo"
              className="w-8 h-8 rounded-lg object-contain bg-[#17181b] p-0.5 border border-[#2a2c31]"
            />
            <span className="text-base sm:text-lg font-bold tracking-tight font-display text-[#f2f3f5] group-hover:text-[#0a84ff] transition-colors">
              Amharic Subs
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#9aa0a9]">
            <a href="#features" className="hover:text-[#f2f3f5] transition-colors">
              {t.nav.features}
            </a>
            <a href="#pricing" className="hover:text-[#f2f3f5] transition-colors">
              {t.nav.pricing}
            </a>
            <a href="#faq" className="hover:text-[#f2f3f5] transition-colors">
              {t.nav.faq}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'am' ? 'en' : 'am')}
              className="px-2.5 py-1 rounded-lg bg-[#17181b] border border-[#2a2c31] text-xs font-semibold text-[#9aa0a9] hover:text-[#f2f3f5] hover:border-[#0a84ff] transition-all cursor-pointer"
            >
              {lang === 'am' ? 'EN' : 'አማ'}
            </button>

            <a
              href={DOWNLOAD_URL}
              download="AmharicSubs_Setup.zip"
              onClick={handleDownloadClick}
              className="px-3.5 sm:px-4 py-2 rounded-[10px] bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(10,132,255,0.3)] whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{t.nav.download}</span>
            </a>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {/* 2. HERO */}
        <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 px-6 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#0a84ff]/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17181b] border border-[#2a2c31] text-xs font-medium text-[#0a84ff]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.hero.label}</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[#f2f3f5] leading-[1.15]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {t.hero.title}
              </h1>

              <p className="text-base sm:text-lg text-[#9aa0a9] leading-relaxed max-w-[58ch]">
                {t.hero.text}
              </p>

              <div className="pt-2 space-y-3.5">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3.5">
                  <div className="flex flex-col gap-2.5">
                    <a
                      href={DOWNLOAD_URL}
                      download="AmharicSubs_Setup.zip"
                      onClick={handleDownloadClick}
                      className="px-6 py-3.5 rounded-[10px] bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all shadow-[0_0_25px_rgba(10,132,255,0.4)] cursor-pointer"
                    >
                      <Download className="w-5 h-5" />
                      <span>{t.hero.downloadBtn}</span>
                    </a>

                    <div className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-[10px] bg-[#17181b] border border-[#2a2c31] text-xs">
                      <div className="flex items-center gap-1.5 text-[#9aa0a9]">
                        <span>{t.hero.zipPasswordLabel}</span>
                        <code className="font-mono font-semibold text-[#f2f3f5] select-all tracking-wide bg-[#0f1012] px-1.5 py-0.5 rounded border border-[#2a2c31]">
                          {ZIP_PASSWORD}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyZipPassword}
                        className="px-2.5 py-1 rounded-md bg-[#2a2c31]/70 hover:bg-[#0a84ff] text-[#f2f3f5] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                      >
                        {copiedZipPassword ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{t.hero.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t.hero.copyBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <a
                    href={TELEGRAM_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('telegram_exe')}
                    className="px-6 py-3.5 rounded-[10px] bg-transparent hover:bg-[#17181b] border border-[#2a2c31] hover:border-[#0a84ff]/60 text-[#f2f3f5] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                  >
                    <TelegramIcon className="w-5 h-5 text-[#0a84ff]" />
                    <span>{t.hero.telegramExeBtn}</span>
                  </a>
                </div>

                <div>
                  <a
                    href={BUY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('buy_telegram')}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-[10px] bg-[#17181b] hover:bg-[#2a2c31] border border-[#2a2c31] text-[#f2f3f5] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                  >
                    <span>{t.hero.buyBtn}</span>
                    <ExternalLink className="w-4 h-4 text-[#9aa0a9]" />
                  </a>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <p className="text-xs text-[#9aa0a9]">{t.hero.small}</p>
              </div>
            </div>

            {/* Right Column: Hero Screenshot */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[380px]">
                <div className="absolute inset-0 bg-[#0a84ff]/25 blur-[40px] rounded-3xl pointer-events-none" />

                <div className="relative rounded-[14px] bg-[#17181b] border border-[#2a2c31] p-3 shadow-2xl">
                  <div className="px-3 py-2 flex items-center justify-between border-b border-[#2a2c31] mb-2 text-xs font-medium text-[#9aa0a9]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2a2c31]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2a2c31]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2a2c31]" />
                    </div>
                    <span>Amharic Subs</span>
                    <span className="text-[#0a84ff] font-mono">v1.3.0</span>
                  </div>

                  <div className="rounded-[10px] overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center">
                    <img
                      src={ASSET_URLS.panelSubtitles}
                      alt="Amharic Subs v1.3.0 panel"
                      className="w-full max-w-[360px] max-h-[500px] object-contain block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FEATURES (7 Items for v1.3.0) */}
        <section
          id="features"
          className="py-20 px-6 border-t border-[#2a2c31] bg-[#0f1012]"
        >
          <div className="max-w-[1200px] mx-auto space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {t.features.map((feat, idx) => {
                const featureIcons = [
                  <Cpu className="w-5 h-5 text-[#0a84ff]" />,
                  <Languages className="w-5 h-5 text-[#0a84ff]" />,
                  <Sparkles className="w-5 h-5 text-[#0a84ff]" />,
                  <Sliders className="w-5 h-5 text-[#0a84ff]" />,
                  <Languages className="w-5 h-5 text-[#0a84ff]" />,
                  <Scissors className="w-5 h-5 text-[#0a84ff]" />,
                  <Settings className="w-5 h-5 text-[#0a84ff]" />,
                ];
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-[14px] bg-[#17181b] border border-[#2a2c31] hover:border-[#0a84ff]/50 transition-all space-y-4"
                  >
                    <div className="w-10 h-10 rounded-[10px] bg-[#0a84ff]/10 border border-[#0a84ff]/20 flex items-center justify-center">
                      {featureIcons[idx] || (
                        <Sparkles className="w-5 h-5 text-[#0a84ff]" />
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-[#f2f3f5] font-display">
                        {feat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9aa0a9] leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* NEW IN v1.3.0 */}
        <section
          id="whats-new"
          className="py-20 px-6 border-t border-[#2a2c31] bg-[#17181b]/30"
        >
          <div className="max-w-[1200px] mx-auto space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.whatsNew.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.whatsNew.items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-[14px] bg-[#17181b] border border-[#2a2c31] hover:border-[#0a84ff]/50 transition-all flex items-start gap-3.5"
                >
                  <span className="text-xl leading-none shrink-0 mt-0.5">
                    {item.emoji}
                  </span>
                  <p className="text-xs sm:text-sm text-[#f2f3f5] font-medium leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS (4 steps + settings tip) */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-[#17181b]/40">
          <div className="max-w-[1200px] mx-auto space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.howItWorks.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.howItWorks.steps.map((stepText, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-[14px] bg-[#17181b] border border-[#2a2c31] space-y-4 relative"
                >
                  <div className="text-2xl font-bold font-mono text-[#0a84ff]/70">
                    0{idx + 1}
                  </div>
                  <p className="text-sm sm:text-base text-[#f2f3f5] font-medium leading-relaxed">
                    {stepText}
                  </p>
                </div>
              ))}
            </div>

            {t.howItWorks.settingsTip && (
              <div className="flex items-center justify-center gap-2.5 text-xs sm:text-sm text-[#9aa0a9] bg-[#17181b] border border-[#2a2c31] rounded-[12px] p-4 max-w-xl mx-auto text-center">
                <Settings className="w-4 h-4 text-[#0a84ff] shrink-0" />
                <span>{t.howItWorks.settingsTip}</span>
              </div>
            )}
          </div>
        </section>

        {/* 5. SCREENSHOTS GALLERY (7 v1.3.0 panels with tabs + slider) */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-[#0f1012]">
          <div className="max-w-[1200px] mx-auto space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.screenshots.title}
              </h2>
            </div>

            {/* Interactive tabs for all 7 panels */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {screenshotList.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActivePanelIndex(idx);
                    const el = document.getElementById(`screenshot-${idx}`);
                    el?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'nearest',
                      inline: 'center',
                    });
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    activePanelIndex === idx
                      ? 'bg-[#0a84ff] text-white shadow-[0_0_15px_rgba(10,132,255,0.4)]'
                      : 'bg-[#17181b] border border-[#2a2c31] text-[#9aa0a9] hover:text-[#f2f3f5] hover:border-[#0a84ff]'
                  }`}
                >
                  {idx + 1}. {item.title}
                </button>
              ))}
            </div>

            {/* Active Panel Showcase Slider */}
            <div className="flex items-center justify-center gap-3 sm:gap-6">
              <button
                type="button"
                aria-label="Previous panel screenshot"
                onClick={() =>
                  setActivePanelIndex((prev) =>
                    prev === 0 ? screenshotList.length - 1 : prev - 1
                  )
                }
                className="p-2.5 rounded-full bg-[#17181b] border border-[#2a2c31] text-[#9aa0a9] hover:text-[#f2f3f5] hover:border-[#0a84ff] transition-all cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div
                onClick={() => setLightboxImage(screenshotList[activePanelIndex])}
                className="w-full max-w-[360px] rounded-[14px] bg-[#17181b] border border-[#2a2c31] hover:border-[#0a84ff]/50 p-3 shadow-2xl transition-all cursor-zoom-in"
              >
                <div className="px-2 py-1.5 flex items-center justify-between border-b border-[#2a2c31] mb-2.5 text-[11px] font-medium text-[#9aa0a9]">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#2a2c31]" />
                    <span className="w-2 h-2 rounded-full bg-[#2a2c31]" />
                    <span className="w-2 h-2 rounded-full bg-[#2a2c31]" />
                  </div>
                  <span className="truncate">
                    {screenshotList[activePanelIndex].title}
                  </span>
                  <span className="text-[#0a84ff] font-mono text-[10px]">
                    v1.3.0
                  </span>
                </div>

                <div className="rounded-[10px] overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center p-1 min-h-[420px]">
                  <img
                    src={screenshotList[activePanelIndex].url}
                    alt={screenshotList[activePanelIndex].title}
                    className="w-full h-auto max-h-[600px] object-contain block rounded"
                  />
                </div>

                <div className="pt-3 text-center">
                  <p className="text-xs sm:text-sm font-semibold text-[#f2f3f5] font-display">
                    {activePanelIndex + 1}. {screenshotList[activePanelIndex].title}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Next panel screenshot"
                onClick={() =>
                  setActivePanelIndex((prev) =>
                    prev === screenshotList.length - 1 ? 0 : prev + 1
                  )
                }
                className="p-2.5 rounded-full bg-[#17181b] border border-[#2a2c31] text-[#9aa0a9] hover:text-[#f2f3f5] hover:border-[#0a84ff] transition-all cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnail strip for quick visual overview */}
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 pt-2 scrollbar-none justify-start lg:justify-center">
              {screenshotList.map((item, idx) => (
                <button
                  id={`screenshot-${idx}`}
                  key={idx}
                  type="button"
                  onClick={() => setActivePanelIndex(idx)}
                  className={`shrink-0 w-[125px] snap-center rounded-[10px] bg-[#17181b] border p-2 transition-all cursor-pointer text-center space-y-1.5 ${
                    activePanelIndex === idx
                      ? 'border-[#0a84ff] shadow-[0_0_15px_rgba(10,132,255,0.25)]'
                      : 'border-[#2a2c31] opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="rounded-[6px] overflow-hidden bg-[#0f1012] border border-[#2a2c31] h-[160px] flex items-center justify-center p-0.5">
                    <img
                      src={item.url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-contain block"
                    />
                  </div>
                  <p className="text-[11px] font-medium text-[#f2f3f5] truncate">
                    {idx + 1}. {item.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 6. MODELS (4 Modes) */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-[#17181b]/30">
          <div className="max-w-[1200px] mx-auto space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.models.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.models.items.map((m, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-[14px] bg-[#17181b] border border-[#2a2c31] space-y-3"
                >
                  <h3 className="text-sm font-semibold text-[#f2f3f5] font-display">
                    {m.title}
                  </h3>
                  <p className="text-xs text-[#9aa0a9] leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. PRICE */}
        <section
          id="pricing"
          className="py-20 px-6 border-t border-[#2a2c31] bg-[#0f1012]"
        >
          <div className="max-w-[700px] mx-auto space-y-12">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#17181b] border border-[#2a2c31] relative overflow-hidden space-y-8 shadow-2xl">
              <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-[#0a84ff]/10 border border-[#0a84ff]/30 text-xs font-semibold text-[#0a84ff]">
                {t.pricing.badge}
              </div>

              <div className="space-y-2">
                <div className="text-4xl sm:text-5xl font-extrabold font-display text-[#f2f3f5]">
                  {t.pricing.price}
                </div>
                <div className="text-xs sm:text-sm text-[#9aa0a9]">
                  {t.pricing.per}
                </div>
              </div>

              <div className="pt-2 border-t border-[#2a2c31] text-xs sm:text-sm text-[#f2f3f5]">
                {t.pricing.list}
              </div>

              <div className="space-y-3 pt-4">
                <a
                  href={BUY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('buy_telegram')}
                  className="w-full py-4 rounded-[10px] bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white font-bold text-base flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(10,132,255,0.4)] cursor-pointer"
                >
                  <span>{t.pricing.button}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <p className="text-xs text-center text-[#9aa0a9]">
                  {t.pricing.small}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. HOW TO PAY */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-[#17181b]/40">
          <div className="max-w-[1000px] mx-auto space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.howToPay.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.howToPay.steps.map((stepText, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-[14px] bg-[#17181b] border border-[#2a2c31] space-y-4"
                >
                  <div className="w-8 h-8 rounded-[10px] bg-[#0a84ff]/10 text-[#0a84ff] font-bold font-mono flex items-center justify-center">
                    0{idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-[#9aa0a9] leading-relaxed">
                    {renderWithLinks(stepText)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[800px] mx-auto">
              <div className="p-4 rounded-[14px] bg-[#17181b] border border-[#2a2c31] space-y-3 text-center">
                <span className="text-xs font-semibold text-[#0a84ff]">
                  {t.howToPay.telebirrLabel}
                </span>
                <div className="rounded-[10px] overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center p-2">
                  <img
                    src={ASSET_URLS.payTelebirr}
                    alt="Telebirr Payment Example"
                    className="w-full max-h-[320px] object-contain block"
                  />
                </div>
              </div>

              <div className="p-4 rounded-[14px] bg-[#17181b] border border-[#2a2c31] space-y-3 text-center">
                <span className="text-xs font-semibold text-[#0a84ff]">
                  {t.howToPay.cbeLabel}
                </span>
                <div className="rounded-[10px] overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center p-2">
                  <img
                    src={ASSET_URLS.payCbe}
                    alt="CBE Bank Payment Example"
                    className="w-full max-h-[320px] object-contain block"
                  />
                </div>
              </div>
            </div>

            {t.howToPay.ussdNote && (
              <p className="text-xs text-center text-[#9aa0a9] pt-2">
                {t.howToPay.ussdNote}
              </p>
            )}
          </div>
        </section>

        {/* 9. INSTALL HELP */}
        <section className="py-16 px-6 border-t border-[#2a2c31] bg-[#0f1012]">
          <div className="max-w-[800px] mx-auto">
            <div className="p-6 sm:p-8 rounded-[14px] bg-[#17181b] border border-[#2a2c31] space-y-6">
              <div className="flex items-center gap-3 border-b border-[#2a2c31] pb-4">
                <div className="w-10 h-10 rounded-[10px] bg-[#0a84ff]/10 text-[#0a84ff] flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[#f2f3f5] font-display">
                  {t.installHelp.title}
                </h3>
              </div>

              {/* Numbered Steps */}
              <div className="space-y-3.5">
                {t.installHelp.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#0a84ff]/15 text-[#0a84ff] border border-[#0a84ff]/30 text-xs font-bold font-mono flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-[#f2f3f5] leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              {/* Side by side images on desktop, stacked on mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="p-3 sm:p-4 rounded-[14px] bg-[#0f1012] border border-[#2a2c31] space-y-3 flex flex-col items-center">
                  <div className="w-full rounded-[10px] overflow-hidden bg-[#17181b] border border-[#2a2c31] flex items-center justify-center">
                    <img
                      src={ASSET_URLS.smartscreen1}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          ASSET_URLS.smartscreen1Fallback;
                      }}
                      alt={t.installHelp.img1Caption}
                      loading="lazy"
                      className="w-full h-auto object-contain block"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#f2f3f5] text-center">
                    {t.installHelp.img1Caption}
                  </p>
                </div>

                <div className="p-3 sm:p-4 rounded-[14px] bg-[#0f1012] border border-[#2a2c31] space-y-3 flex flex-col items-center">
                  <div className="w-full rounded-[10px] overflow-hidden bg-[#17181b] border border-[#2a2c31] flex items-center justify-center">
                    <img
                      src={ASSET_URLS.smartscreen2}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          ASSET_URLS.smartscreen2Fallback;
                      }}
                      alt={t.installHelp.img2Caption}
                      loading="lazy"
                      className="w-full h-auto object-contain block"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#f2f3f5] text-center">
                    {t.installHelp.img2Caption}
                  </p>
                </div>
              </div>

              {/* Small Note Under Images */}
              <p className="text-xs text-center text-[#9aa0a9] pt-1">
                {t.installHelp.securityNote}
              </p>
            </div>
          </div>
        </section>

        {/* 10. FAQ */}
        <section
          id="faq"
          className="py-20 px-6 border-t border-[#2a2c31] bg-[#17181b]/40"
        >
          <div className="max-w-[800px] mx-auto space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.faq.title}
              </h2>
            </div>

            <div className="space-y-4">
              {t.faq.items.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-[14px] bg-[#17181b] border border-[#2a2c31] overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-[#f2f3f5] hover:text-[#0a84ff] transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#9aa0a9] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0a84ff]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-xs sm:text-sm text-[#9aa0a9] leading-relaxed border-t border-[#2a2c31]/50 pt-3">
                        {renderWithLinks(item.a)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11. FINAL BAND */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-gradient-to-b from-[#0f1012] to-[#17181b]/60 text-center">
          <div className="max-w-[800px] mx-auto space-y-8">
            <h2 className="text-2xl sm:text-4xl font-bold font-display text-[#f2f3f5]">
              {t.finalBand.title}
            </h2>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-start justify-center gap-4">
                <div className="flex flex-col gap-2.5">
                  <a
                    href={DOWNLOAD_URL}
                    download="AmharicSubs_Setup.zip"
                    onClick={handleDownloadClick}
                    className="px-8 py-4 rounded-[10px] bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white font-bold text-base inline-flex items-center justify-center gap-2.5 transition-all shadow-[0_0_30px_rgba(10,132,255,0.4)] cursor-pointer"
                  >
                    <Download className="w-5 h-5" />
                    <span>{t.finalBand.button}</span>
                  </a>

                  <div className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-[10px] bg-[#17181b] border border-[#2a2c31] text-xs">
                    <div className="flex items-center gap-1.5 text-[#9aa0a9]">
                      <span>{t.hero.zipPasswordLabel}</span>
                      <code className="font-mono font-semibold text-[#f2f3f5] select-all tracking-wide bg-[#0f1012] px-1.5 py-0.5 rounded border border-[#2a2c31]">
                        {ZIP_PASSWORD}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyZipPassword}
                      className="px-2.5 py-1 rounded-md bg-[#2a2c31]/70 hover:bg-[#0a84ff] text-[#f2f3f5] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                    >
                      {copiedZipPassword ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{t.hero.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.hero.copyBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('telegram_exe')}
                  className="px-8 py-4 rounded-[10px] bg-transparent hover:bg-[#17181b] border border-[#2a2c31] hover:border-[#0a84ff]/60 text-[#f2f3f5] font-semibold text-base inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <TelegramIcon className="w-5 h-5 text-[#0a84ff]" />
                  <span>{t.hero.telegramExeBtn}</span>
                </a>
              </div>

              <div>
                <a
                  href={BUY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('buy_telegram')}
                  className="w-full sm:w-auto px-8 py-4 rounded-[10px] bg-[#17181b] hover:bg-[#2a2c31] border border-[#2a2c31] text-[#f2f3f5] font-semibold text-base inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>{t.hero.buyBtn}</span>
                  <ExternalLink className="w-4 h-4 text-[#9aa0a9]" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CREDITS SECTION */}
        <section
          id="credits"
          className="py-12 px-6 border-t border-[#2a2c31] bg-[#0f1012]"
        >
          <div className="max-w-[850px] mx-auto space-y-4">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#f2f3f5] font-display">
              {t.credits.title}
            </h3>

            <div className="space-y-3 text-xs text-[#9aa0a9] leading-relaxed">
              {t.credits.items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#0a84ff] text-base leading-none mt-0.5">•</span>
                  <div className="whitespace-pre-line flex-1">
                    {renderCreditText(item)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 12. FOOTER */}
      <footer className="w-full border-t border-[#2a2c31] bg-[#0f1012] py-8 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9aa0a9]">
          <div className="flex items-center gap-2">
            <img
              src={ASSET_URLS.logo}
              alt="Amharic Subs Logo"
              className="w-5 h-5 rounded object-contain"
            />
            <span>{t.footer.copy}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={BUY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f2f3f5] transition-colors"
            >
              {t.footer.buy}
            </a>
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f2f3f5] transition-colors"
            >
              {t.footer.help}
            </a>
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f2f3f5] transition-colors"
            >
              {t.footer.channel}
            </a>
            <a
              href="#credits"
              className="hover:text-[#f2f3f5] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.credits}
            </a>
            <button
              onClick={() => setIsPrivacyOpen(true)}
              className="hover:text-[#f2f3f5] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.privacy}
            </button>
            <button
              onClick={() => setIsTermsOpen(true)}
              className="hover:text-[#f2f3f5] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.terms}
            </button>
          </div>
        </div>
      </footer>

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        lang={lang}
      />
      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        lang={lang}
      />
      <CookieBanner lang={lang} />
      <Analytics />

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-2xl bg-[#17181b] border border-[#2a2c31] p-4 shadow-2xl space-y-3 cursor-default"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#2a2c31] pb-2.5">
              <span className="text-sm font-semibold text-[#f2f3f5] font-display">
                {lightboxImage.title}
              </span>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxImage(null)}
                className="w-8 h-8 rounded-lg border border-[#2a2c31] bg-[#0f1012] text-[#f2f3f5] hover:bg-[#2a2c31] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center p-2">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="max-h-[75vh] w-auto object-contain block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
