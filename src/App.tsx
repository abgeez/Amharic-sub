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
  HOW_TO_USE_VIDEO_EMBED_URL,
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
    <div className="min-h-screen flex flex-col justify-between bg-[#08090b] text-[#f3f4f6] font-sans selection:bg-[#0a84ff] selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-[#101216] border border-[#0a84ff]/40 text-[#f3f4f6] p-4 rounded-xl shadow-2xl flex items-start gap-3 animate-fade-in">
          <div className="w-6 h-6 rounded-full bg-[#0a84ff]/20 text-[#0a84ff] flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div className="text-xs sm:text-sm leading-relaxed flex-1">
            {toastMessage}
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-[#a0a6b2] hover:text-[#f3f4f6] text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* 1. TOP BAR */}
      <header className="sticky top-0 z-40 w-full bg-[#08090b]/88 backdrop-blur-md border-b border-[#23262e]">
        <div className="max-w-[1180px] mx-auto px-[22px] h-[62px] flex items-center justify-between gap-5">
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={ASSET_URLS.logo}
              alt="Amharic Subs Logo"
              className="w-8 h-8 rounded-lg object-contain bg-[#101216] p-0.5 border border-[#23262e]"
            />
            <span className="text-[18px] font-bold tracking-tight font-display text-[#f3f4f6] group-hover:text-[#0a84ff] transition-colors">
              Amharic Subs
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-5 ml-auto text-[15px] font-medium text-[#a0a6b2]">
            <a href="#premiere" className="hover:text-white transition-colors">Premiere Pro</a>
            <a href="#aftereffects" className="hover:text-white transition-colors">After Effects</a>
            <a href="#windows" className="hover:text-white transition-colors">
              {lang === 'am' ? 'ለ CapCut እና DaVinci' : 'CapCut and DaVinci'}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'am' ? 'en' : 'am')}
              className="bg-transparent border border-[#23262e] text-[#f3f4f6] rounded-[8px] px-[13px] py-[7px] text-[14px] font-semibold hover:border-[#0a84ff] transition-all cursor-pointer whitespace-nowrap"
            >
              {lang === 'am' ? 'English' : 'አማርኛ'}
            </button>

            <a
              href={DOWNLOAD_URL}
              download="AmharicSubs_Setup.zip"
              onClick={handleDownloadClick}
              className="bg-[#0a84ff] text-white font-semibold px-4 py-2 rounded-[10px] text-xs sm:text-sm inline-flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(10,132,255,0.3)] whitespace-nowrap hover:opacity-90"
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
        <div className="max-w-[1180px] mx-auto px-[22px] text-center pt-[76px] pb-[30px]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101216] border border-[#23262e] text-xs font-medium text-[#0a84ff] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.hero.label}</span>
          </div>

          <h1 className="text-[clamp(34px,5.6vw,62px)] font-bold tracking-tight leading-[1.18] mb-[18px]">
            {t.hero.title}
          </h1>

          <p className="max-w-[660px] mx-auto mb-[26px] text-[19px] text-[#a0a6b2] leading-relaxed">
            {t.hero.text}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <a
              className="inline-block bg-[#0a84ff] text-white font-semibold px-6 py-[13px] rounded-[10px] no-underline hover:opacity-90 transition-all shadow-[0_0_25px_rgba(10,132,255,0.35)]"
              href={DOWNLOAD_URL}
              download="AmharicSubs_Setup.zip"
              onClick={handleDownloadClick}
            >
              {t.hero.downloadBtn}
            </a>
            <a
              className="inline-block bg-transparent border border-[#3a3f4b] text-white font-semibold px-6 py-[13px] rounded-[10px] no-underline hover:bg-[#101216] transition-all"
              href={BUY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('buy_telegram')}
            >
              {t.hero.buyBtn}
            </a>
          </div>

          <div className="flex flex-col items-center justify-center gap-2 mb-[34px]">
            <p className="text-[14.5px] text-[#a0a6b2]">
              <span>{t.hero.zipPasswordLabel}</span>
              <code className="bg-[#1a1d24] text-white rounded-md px-2 py-0.5 mx-1.5 font-mono select-all border border-[#23262e]">
                {ZIP_PASSWORD}
              </code>
              · Windows 10, 11 · {t.hero.small}
            </p>
            <button
              type="button"
              onClick={handleCopyZipPassword}
              className="text-xs text-[#0a84ff] hover:underline inline-flex items-center gap-1 cursor-pointer"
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

          <div className="rounded-[16px] overflow-hidden border border-[#23262e] bg-[#101216] shadow-2xl">
            <img
              src={ASSET_URLS.heroAll}
              alt="Amharic Subs in Premiere Pro, After Effects and as a Windows program"
              width="2400"
              height="1300"
              onClick={() => setLightboxImage({ url: ASSET_URLS.heroAll, title: t.hero.title })}
              className="w-full h-auto block cursor-zoom-in"
            />
          </div>
        </div>

        {/* PREMIERE PRO SECTION */}
        <section id="premiere" className="py-[78px] border-t border-[#23262e]">
          <div className="max-w-[1180px] mx-auto px-[22px]">
            <h2 className="text-[clamp(27px,3.6vw,40px)] font-bold leading-[1.25] mb-3">
              {t.worksInThree.premiereTitle}
            </h2>
            <p className="max-w-[680px] text-[18px] text-[#a0a6b2] mb-[38px] leading-relaxed">
              {t.worksInThree.premiereDesc}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] gap-[26px_54px] items-start">
              <div
                onClick={() => setLightboxImage({ url: ASSET_URLS.premiereCaptions, title: 'Premiere Pro Captions' })}
                className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] max-w-[470px] cursor-zoom-in shadow-lg"
              >
                <img
                  loading="lazy"
                  src={ASSET_URLS.premiereCaptions}
                  alt="Amharic Subs panel in Premiere Pro with caption list and designs"
                  width="940"
                  height="1100"
                  className="w-full h-auto block"
                />
              </div>

              <div className="grid gap-[44px]">
                <div className="item">
                  <h3 className="text-[20px] font-bold mb-[6px] leading-[1.4]">
                    {lang === 'am' ? 'ዝምታን በአንድ ጊዜ ያስወግዱ' : 'Remove pauses in one go'}
                  </h3>
                  <p className="text-[#a0a6b2] text-[17px] leading-relaxed">
                    {lang === 'am'
                      ? 'በንግግሩ መካከል ያሉ ፋታዎች በዝርዝሩ ውስጥ ይታያሉ። የማይፈልጉትን መርጠው ያጥፉ።'
                      : 'Pauses in the speech appear in the list. Choose the ones you do not want and delete them.'}
                  </p>
                  <div
                    onClick={() => setLightboxImage({ url: ASSET_URLS.premierePauses, title: 'Remove Pauses' })}
                    className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] max-w-[470px] mt-4 cursor-zoom-in shadow-lg"
                  >
                    <img
                      loading="lazy"
                      src={ASSET_URLS.premierePauses}
                      alt="Pause remover in the caption list"
                      width="940"
                      height="600"
                      className="w-full h-auto block"
                    />
                  </div>
                </div>

                <div className="item">
                  <h3 className="text-[20px] font-bold mb-[6px] leading-[1.4]">
                    {lang === 'am' ? 'ወደ ሌላ ቋንቋ ይተርጉሙ' : 'Translate to another language'}
                  </h3>
                  <p className="text-[#a0a6b2] text-[17px] leading-relaxed">
                    {lang === 'am'
                      ? 'የተዘጋጀውን ሰብታይትል በዚያው ፓነል ውስጥ ይተርጉሙ። ኢንተርኔት ያስፈልጋል።'
                      : 'Translate the finished subtitles in the same panel. Needs internet.'}
                  </p>
                  <div
                    onClick={() => setLightboxImage({ url: ASSET_URLS.premiereTranslate, title: 'Translate' })}
                    className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] max-w-[470px] mt-4 cursor-zoom-in shadow-lg"
                  >
                    <img
                      loading="lazy"
                      src={ASSET_URLS.premiereTranslate}
                      alt="Translate page"
                      width="940"
                      height="600"
                      className="w-full h-auto block"
                    />
                  </div>
                </div>

                <div className="item">
                  <h3 className="text-[20px] font-bold mb-[6px] leading-[1.4]">
                    {lang === 'am' ? 'ዲዛይን እና ቅንብሮች' : 'Design & Settings'}
                  </h3>
                  <p className="text-[#a0a6b2] text-[17px] leading-relaxed">
                    {lang === 'am'
                      ? 'የፊደል ቅርጽ፣ መጠን እና ቀለሞችን በቀላሉ ያስተካክሉ።'
                      : 'Customize font style, size and colors easily.'}
                  </p>
                  <div
                    onClick={() => setLightboxImage({ url: ASSET_URLS.premiereStyle, title: 'Design Settings' })}
                    className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] max-w-[470px] mt-4 cursor-zoom-in shadow-lg"
                  >
                    <img
                      loading="lazy"
                      src={ASSET_URLS.premiereStyle}
                      alt="Design settings"
                      width="940"
                      height="600"
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AFTER EFFECTS SECTION */}
        <section id="aftereffects" className="py-[78px] border-t border-[#23262e]">
          <div className="max-w-[1180px] mx-auto px-[22px]">
            <h2 className="text-[clamp(27px,3.6vw,40px)] font-bold leading-[1.25] mb-3">
              {t.worksInThree.afterEffectsTitle}
            </h2>
            <p className="max-w-[680px] text-[18px] text-[#a0a6b2] mb-[38px] leading-relaxed">
              {t.worksInThree.afterEffectsDesc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px_28px]">
              <div
                onClick={() => setLightboxImage({ url: ASSET_URLS.aftereffectsCaptions, title: 'After Effects Captions' })}
                className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] max-w-[560px] cursor-zoom-in shadow-lg"
              >
                <img
                  loading="lazy"
                  src={ASSET_URLS.aftereffectsCaptions}
                  alt="Amharic Subs panel in After Effects"
                  width="1000"
                  height="1100"
                  className="w-full h-auto block"
                />
              </div>

              <div>
                <h3 className="text-[20px] font-bold mb-[6px] leading-[1.4]">
                  {lang === 'am' ? 'ዲዛይኑን እንደፈለጉ ያድርጉ' : 'Make the design yours'}
                </h3>
                <p className="text-[#a0a6b2] text-[17px] leading-relaxed mb-4">
                  {lang === 'am'
                    ? 'ፎንት፣ መጠን፣ ቦታ እና የሚነገረው ቃል ቀለም። ለውጡን ወዲያው በቅድመ እይታው ያዩታል።'
                    : 'Font, size, position and how the spoken word is highlighted. The preview shows each change at once.'}
                </p>
                <div
                  onClick={() => setLightboxImage({ url: ASSET_URLS.aftereffectsStyle, title: 'After Effects Style' })}
                  className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] max-w-[560px] cursor-zoom-in shadow-lg"
                >
                  <img
                    loading="lazy"
                    src={ASSET_URLS.aftereffectsStyle}
                    alt="Design style with live preview"
                    width="1000"
                    height="600"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WINDOWS PROGRAM FOR CAPCUT AND DAVINCI SECTION */}
        <section id="windows" className="py-[78px] border-t border-[#23262e]">
          <div className="max-w-[1180px] mx-auto px-[22px]">
            <h2 className="text-[clamp(27px,3.6vw,40px)] font-bold leading-[1.25] mb-3">
              {t.worksInThree.windowsTitle}
            </h2>
            <p className="max-w-[680px] text-[18px] text-[#a0a6b2] mb-[38px] leading-relaxed">
              {t.worksInThree.windowsDesc}
            </p>

            <div className="mb-[46px]">
              <h3 className="text-[20px] font-bold mb-[6px] leading-[1.4]">
                {lang === 'am' ? 'ቃላቱን፣ ቪዲዮውን እና timeline-ኡን በአንድ ገጽ' : 'Words, video and timeline on one screen'}
              </h3>
              <p className="text-[#a0a6b2] text-[17px] leading-relaxed mb-3">
                {lang === 'am' ? 'ቃል ይፈልጉ፣ ያርሙ፣ ውጤቱን ወዲያው ይመልከቱ።' : 'Search a word, fix it, and see the result at once.'}
              </p>
              <div
                onClick={() => setLightboxImage({
                  url: lang === 'am' ? ASSET_URLS.desktopCaptionsAm : ASSET_URLS.desktopCaptions,
                  title: 'Windows Program - Captions'
                })}
                className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] cursor-zoom-in shadow-lg"
              >
                <img
                  loading="lazy"
                  src={lang === 'am' ? ASSET_URLS.desktopCaptionsAm : ASSET_URLS.desktopCaptions}
                  alt="Windows program with caption list, preview and timeline"
                  width="1800"
                  height="1000"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px_28px] mb-[46px]">
              <div>
                <h3 className="text-[20px] font-bold mb-[6px] leading-[1.4]">
                  {lang === 'am' ? 'ከ30 በላይ ዲዛይኖች' : 'More than 30 designs'}
                </h3>
                <p className="text-[#a0a6b2] text-[17px] leading-relaxed mb-3">
                  {lang === 'am' ? 'ይምረጡ፣ በቪዲዮዎ ላይ ወዲያው ይታያል።' : 'Pick one and it shows on your video.'}
                </p>
                <div
                  onClick={() => setLightboxImage({
                    url: lang === 'am' ? ASSET_URLS.desktopDesignsAm : ASSET_URLS.desktopDesigns,
                    title: 'Windows Program - Designs'
                  })}
                  className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] cursor-zoom-in shadow-lg"
                >
                  <img
                    loading="lazy"
                    src={lang === 'am' ? ASSET_URLS.desktopDesignsAm : ASSET_URLS.desktopDesigns}
                    alt="Caption designs"
                    width="1000"
                    height="600"
                    className="w-full h-auto block"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-[20px] font-bold mb-[6px] leading-[1.4]">
                  {lang === 'am' ? 'በሦስት ዓይነት ያውጡ' : 'Three ways to export'}
                </h3>
                <p className="text-[#a0a6b2] text-[17px] leading-relaxed mb-3">
                  {lang === 'am' ? '.srt፣ ጀርባው ባዶ የሆነ .mov፣ ወይም ሙሉ .mp4 ቪዲዮ።' : '.srt, .mov with a see-through background, or the full .mp4 video.'}
                </p>
                <div
                  onClick={() => setLightboxImage({
                    url: lang === 'am' ? ASSET_URLS.desktopExportAm : ASSET_URLS.desktopExport,
                    title: 'Windows Program - Export'
                  })}
                  className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] cursor-zoom-in shadow-lg"
                >
                  <img
                    loading="lazy"
                    src={lang === 'am' ? ASSET_URLS.desktopExportAm : ASSET_URLS.desktopExport}
                    alt="Export page"
                    width="1000"
                    height="600"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>

            <div className="mt-[46px]">
              <h3 className="text-[20px] font-bold mb-[6px] leading-[1.4]">
                {lang === 'am' ? 'አራት ቋንቋዎች፣ በኢንተርኔት ወይም ያለ ኢንተርኔት' : 'Four languages, online or offline'}
              </h3>
              <p className="text-[#a0a6b2] text-[17px] leading-relaxed mb-3">
                {lang === 'am'
                  ? 'አማርኛ እና English ያለ ኢንተርኔትም ይሠራሉ። Afaan Oromoo እና ትግርኛ በኢንተርኔት ብቻ ይሠራሉ፤ ውጤቱን አንብበው ያርሙ።'
                  : 'Amharic and English also work offline. Afaan Oromoo and Tigrinya are online only; please check their words.'}
              </p>
              <div
                onClick={() => setLightboxImage({
                  url: lang === 'am' ? ASSET_URLS.desktopGenerateAm : ASSET_URLS.desktopGenerate,
                  title: 'Windows Program - Generate'
                })}
                className="border border-[#23262e] rounded-[12px] overflow-hidden bg-[#0f1013] cursor-zoom-in shadow-lg"
              >
                <img
                  loading="lazy"
                  src={lang === 'am' ? ASSET_URLS.desktopGenerateAm : ASSET_URLS.desktopGenerate}
                  alt="Mode and language choice"
                  width="1800"
                  height="1000"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHAT IS NEW IN 1.4.0 */}
        <section id="features" className="py-[78px] border-t border-[#23262e] bg-[#101216]/50">
          <div className="max-w-[1180px] mx-auto px-[22px] space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-[28px] sm:text-[36px] font-bold font-display">
                {t.whatsNew.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.whatsNew.items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-[12px] bg-[#101216] border border-[#23262e] hover:border-[#0a84ff]/50 transition-all flex items-start gap-3.5 shadow-md"
                >
                  <span className="text-xl leading-none shrink-0 mt-0.5">
                    {item.emoji}
                  </span>
                  <p className="text-xs sm:text-sm text-[#f3f4f6] font-medium leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. HOW TO INSTALL & USE */}
        <section className="py-[78px] border-t border-[#23262e]">
          <div className="max-w-[850px] mx-auto px-[22px] space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-[28px] sm:text-[36px] font-bold font-display">
                {t.howItWorks.title}
              </h2>
            </div>

            <div className="p-6 sm:p-8 rounded-[16px] bg-[#101216] border border-[#23262e] space-y-6 shadow-xl">
              <div className="space-y-4">
                {t.howItWorks.steps.map((stepText, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#0a84ff]/15 text-[#0a84ff] border border-[#0a84ff]/30 text-xs font-bold font-mono flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </div>
                    <p className="text-sm sm:text-base text-[#f3f4f6] leading-relaxed pt-1">
                      {stepText}
                    </p>
                  </div>
                ))}
              </div>

              {t.howItWorks.settingsTip && (
                <div className="text-xs sm:text-sm text-[#a0a6b2] bg-[#08090b] border border-[#23262e] rounded-[10px] p-4 text-center">
                  <span>{t.howItWorks.settingsTip}</span>
                </div>
              )}
            </div>

            <div className="pt-4 space-y-4">
              <h3 className="text-center text-lg sm:text-xl font-semibold font-display">
                {t.howItWorks.videoTitle}
              </h3>
              <div className="rounded-[16px] bg-[#101216] border border-[#23262e] p-3 shadow-2xl">
                <div className="relative w-full aspect-video rounded-[10px] overflow-hidden bg-[#08090b] border border-[#23262e]">
                  <iframe
                    src={HOW_TO_USE_VIDEO_EMBED_URL}
                    title={t.howItWorks.videoTitle}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PRICE */}
        <section id="pricing" className="py-[78px] border-t border-[#23262e] bg-[#101216]/40">
          <div className="max-w-[700px] mx-auto px-[22px] space-y-12">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#101216] border border-[#23262e] relative overflow-hidden space-y-8 shadow-2xl">
              <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-[#0a84ff]/10 border border-[#0a84ff]/30 text-xs font-semibold text-[#0a84ff]">
                {t.pricing.badge}
              </div>

              <div className="space-y-2">
                <div className="text-4xl sm:text-5xl font-extrabold font-display text-[#f3f4f6]">
                  {t.pricing.price}
                </div>
                <div className="text-xs sm:text-sm text-[#a0a6b2]">
                  {t.pricing.per}
                </div>
              </div>

              <div className="pt-2 border-t border-[#23262e] text-xs sm:text-sm text-[#f3f4f6]">
                {t.pricing.list}
              </div>

              <div className="space-y-3 pt-4">
                <a
                  href={BUY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('buy_telegram')}
                  className="w-full py-4 rounded-[10px] bg-[#0a84ff] hover:opacity-90 text-white font-bold text-base flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(10,132,255,0.4)] cursor-pointer"
                >
                  <span>{t.pricing.button}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <p className="text-xs text-center text-[#a0a6b2]">
                  {t.pricing.small}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. HOW TO PAY */}
        <section className="py-[78px] border-t border-[#23262e]">
          <div className="max-w-[1000px] mx-auto px-[22px] space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-[28px] sm:text-[36px] font-bold font-display">
                {t.howToPay.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.howToPay.steps.map((stepText, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-[14px] bg-[#101216] border border-[#23262e] space-y-4 shadow-lg"
                >
                  <div className="w-8 h-8 rounded-[10px] bg-[#0a84ff]/10 text-[#0a84ff] font-bold font-mono flex items-center justify-center">
                    0{idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-[#a0a6b2] leading-relaxed">
                    {renderWithLinks(stepText)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[800px] mx-auto">
              <div className="p-4 rounded-[14px] bg-[#101216] border border-[#23262e] space-y-3 text-center shadow-lg">
                <span className="text-xs font-semibold text-[#0a84ff]">
                  {t.howToPay.telebirrLabel}
                </span>
                <div className="rounded-[10px] overflow-hidden bg-[#08090b] border border-[#23262e] flex items-center justify-center p-2">
                  <img
                    src={ASSET_URLS.payTelebirr}
                    alt="Telebirr Payment Example"
                    className="w-full max-h-[320px] object-contain block"
                  />
                </div>
              </div>

              <div className="p-4 rounded-[14px] bg-[#101216] border border-[#23262e] space-y-3 text-center shadow-lg">
                <span className="text-xs font-semibold text-[#0a84ff]">
                  {t.howToPay.cbeLabel}
                </span>
                <div className="rounded-[10px] overflow-hidden bg-[#08090b] border border-[#23262e] flex items-center justify-center p-2">
                  <img
                    src={ASSET_URLS.payCbe}
                    alt="CBE Bank Payment Example"
                    className="w-full max-h-[320px] object-contain block"
                  />
                </div>
              </div>
            </div>

            {t.howToPay.ussdNote && (
              <p className="text-xs text-center text-[#a0a6b2] pt-2">
                {t.howToPay.ussdNote}
              </p>
            )}
          </div>
        </section>

        {/* 7. INSTALL HELP */}
        <section className="py-[78px] border-t border-[#23262e] bg-[#101216]/30">
          <div className="max-w-[800px] mx-auto px-[22px]">
            <div className="p-6 sm:p-8 rounded-[16px] bg-[#101216] border border-[#23262e] space-y-6 shadow-xl">
              <div className="flex items-center gap-3 border-b border-[#23262e] pb-4">
                <div className="w-10 h-10 rounded-[10px] bg-[#0a84ff]/10 text-[#0a84ff] flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold font-display">
                  {t.installHelp.title}
                </h3>
              </div>

              <div className="space-y-3.5">
                {t.installHelp.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#0a84ff]/15 text-[#0a84ff] border border-[#0a84ff]/30 text-xs font-bold font-mono flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-[#f3f4f6] leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="p-3 sm:p-4 rounded-[14px] bg-[#08090b] border border-[#23262e] space-y-3 flex flex-col items-center">
                  <div className="w-full rounded-[10px] overflow-hidden bg-[#101216] border border-[#23262e] flex items-center justify-center">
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
                  <p className="text-xs sm:text-sm font-semibold text-center">
                    {t.installHelp.img1Caption}
                  </p>
                </div>

                <div className="p-3 sm:p-4 rounded-[14px] bg-[#08090b] border border-[#23262e] space-y-3 flex flex-col items-center">
                  <div className="w-full rounded-[10px] overflow-hidden bg-[#101216] border border-[#23262e] flex items-center justify-center">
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
                  <p className="text-xs sm:text-sm font-semibold text-center">
                    {t.installHelp.img2Caption}
                  </p>
                </div>
              </div>

              <p className="text-xs text-center text-[#a0a6b2] pt-1">
                {t.installHelp.securityNote}
              </p>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section id="faq" className="py-[78px] border-t border-[#23262e]">
          <div className="max-w-[800px] mx-auto px-[22px] space-y-10">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-[28px] sm:text-[36px] font-bold font-display">
                {t.faq.title}
              </h2>
            </div>

            <div className="space-y-4">
              {t.faq.items.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-[14px] bg-[#101216] border border-[#23262e] overflow-hidden transition-all shadow-md"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-semibold hover:text-[#0a84ff] transition-colors cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#a0a6b2] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0a84ff]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-xs sm:text-sm text-[#a0a6b2] leading-relaxed border-t border-[#23262e]/50 pt-3">
                        {renderWithLinks(item.a)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. FINAL BAND */}
        <section className="py-[78px] border-t border-[#23262e] bg-gradient-to-b from-[#08090b] to-[#101216]/60 text-center">
          <div className="max-w-[800px] mx-auto px-[22px] space-y-8">
            <h2 className="text-2xl sm:text-4xl font-bold font-display">
              {t.finalBand.title}
            </h2>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-start justify-center gap-4">
                <div className="flex flex-col gap-2.5">
                  <a
                    href={DOWNLOAD_URL}
                    download="AmharicSubs_Setup.zip"
                    onClick={handleDownloadClick}
                    className="px-8 py-4 rounded-[10px] bg-[#0a84ff] hover:opacity-90 text-white font-bold text-base inline-flex items-center justify-center gap-2.5 transition-all shadow-[0_0_30px_rgba(10,132,255,0.4)] cursor-pointer"
                  >
                    <Download className="w-5 h-5" />
                    <span>{t.finalBand.button}</span>
                  </a>

                  <div className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-[10px] bg-[#101216] border border-[#23262e] text-xs">
                    <div className="flex items-center gap-1.5 text-[#a0a6b2]">
                      <span>{t.hero.zipPasswordLabel}</span>
                      <code className="font-mono font-semibold text-[#f3f4f6] select-all tracking-wide bg-[#08090b] px-1.5 py-0.5 rounded border border-[#23262e]">
                        {ZIP_PASSWORD}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyZipPassword}
                      className="px-2.5 py-1 rounded-md bg-[#23262e]/70 hover:bg-[#0a84ff] text-[#f3f4f6] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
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
                  className="px-8 py-4 rounded-[10px] bg-transparent hover:bg-[#101216] border border-[#23262e] hover:border-[#0a84ff]/60 text-[#f3f4f6] font-semibold text-base inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer"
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
                  className="w-full sm:w-auto px-8 py-4 rounded-[10px] bg-[#101216] hover:bg-[#23262e] border border-[#23262e] text-[#f3f4f6] font-semibold text-base inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>{t.hero.buyBtn}</span>
                  <ExternalLink className="w-4 h-4 text-[#a0a6b2]" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CREDITS SECTION */}
        <section id="credits" className="py-12 px-[22px] border-t border-[#23262e] bg-[#08090b]">
          <div className="max-w-[850px] mx-auto space-y-4">
            <h3 className="text-xs font-semibold tracking-wider uppercase font-display">
              {t.credits.title}
            </h3>

            <div className="space-y-3 text-xs text-[#a0a6b2] leading-relaxed">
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

      {/* 10. FOOTER */}
      <footer className="w-full border-t border-[#23262e] bg-[#08090b] py-8 px-[22px]">
        <div className="max-w-[1180px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a0a6b2]">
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
              className="hover:text-white transition-colors"
            >
              {t.footer.buy}
            </a>
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {t.footer.help}
            </a>
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {t.footer.channel}
            </a>
            <a
              href="#credits"
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.credits}
            </a>
            <button
              onClick={() => setIsPrivacyOpen(true)}
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer bg-transparent border-0 p-0 text-inherit font-inherit"
            >
              {t.footer.privacy}
            </button>
            <button
              onClick={() => setIsTermsOpen(true)}
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer bg-transparent border-0 p-0 text-inherit font-inherit"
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
            className="relative max-w-4xl w-full rounded-2xl bg-[#101216] border border-[#23262e] p-4 shadow-2xl space-y-3 cursor-default"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#23262e] pb-2.5">
              <span className="text-sm font-semibold text-[#f3f4f6] font-display">
                {lightboxImage.title}
              </span>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxImage(null)}
                className="w-8 h-8 rounded-lg border border-[#23262e] bg-[#08090b] text-[#f3f4f6] hover:bg-[#23262e] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden bg-[#08090b] border border-[#23262e] flex items-center justify-center p-2">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="max-h-[80vh] w-auto object-contain block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
