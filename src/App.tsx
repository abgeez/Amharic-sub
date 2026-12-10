import React, { useState } from 'react';
import {
  Download,
  Sparkles,
  Clock,
  Languages,
  Scissors,
  Cpu,
  Sliders,
  ChevronDown,
  CheckCircle,
  Copy,
  Check,
  ShieldAlert,
  ExternalLink,
} from 'lucide-react';
import {
  DOWNLOAD_URL,
  ASSET_URLS,
  TELEGRAM_BOT_URL,
  TELEGRAM_SUPPORT_URL,
  CONTENT,
} from './config/waitlistConfig';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { TermsModal } from './components/TermsModal';
import { CookieBanner } from './components/CookieBanner';

export default function App() {
  const [lang, setLang] = useState<'am' | 'en'>('am');
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const t = CONTENT[lang];

  const handleDownloadClick = (_e: React.MouseEvent<HTMLAnchorElement>) => {
    const msg =
      lang === 'am'
        ? 'ማውረድ ጀምሯል ✓ ፋይሉን ይክፈቱ። Windows "protected your PC" ካለ › More info › Run anyway'
        : 'Download started ✓ Open the file. If Windows shows "protected your PC": More info › Run anyway';
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 6000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(DOWNLOAD_URL);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const screenshots = t.screenshots.items;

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
            className="text-[#9aa0a9] hover:text-[#f2f3f5] text-sm"
          >
            ✕
          </button>
        </div>
      )}

      {/* TOP BAR */}
      <header className="sticky top-0 z-40 w-full bg-[#0f1012]/90 backdrop-blur-md border-b border-[#2a2c31]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo + Name */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={ASSET_URLS.logo}
              alt="Amharic Subs Brand Logo"
              className="w-8 h-8 rounded-lg object-contain bg-[#17181b] p-0.5 border border-[#2a2c31]"
            />
            <span className="text-base sm:text-lg font-bold tracking-tight font-display text-[#f2f3f5] group-hover:text-[#0a84ff] transition-colors">
              Amharic Subs
            </span>
          </a>

          {/* Desktop Nav Links */}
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

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'am' ? 'en' : 'am')}
              className="px-2.5 py-1 rounded-lg bg-[#17181b] border border-[#2a2c31] text-xs font-semibold text-[#9aa0a9] hover:text-[#f2f3f5] hover:border-[#0a84ff] transition-all cursor-pointer"
              title="Switch Language"
            >
              {lang === 'am' ? 'EN' : 'አማ'}
            </button>

            {/* Download Button */}
            <a
              href={DOWNLOAD_URL}
              download="AmharicSubs_Setup.exe"
              onClick={handleDownloadClick}
              className="px-4 py-2 rounded-xl bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(10,132,255,0.3)]"
            >
              <Download className="w-4 h-4" />
              <span>{t.nav.download}</span>
            </a>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {/* HERO */}
        <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 px-6 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#0a84ff]/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
            {/* Left Column: Text & Buttons */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17181b] border border-[#2a2c31] text-xs font-medium text-[#0a84ff]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.hero.badge}</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[#f2f3f5] leading-[1.15]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#9aa0a9] leading-relaxed max-w-[58ch]">
                {t.hero.description}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={DOWNLOAD_URL}
                  download="AmharicSubs_Setup.exe"
                  onClick={handleDownloadClick}
                  className="px-6 py-3.5 rounded-xl bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all shadow-[0_0_25px_rgba(10,132,255,0.4)] cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  <span>{t.hero.downloadBtn}</span>
                </a>

                <a
                  href={TELEGRAM_BOT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-[#17181b] hover:bg-[#2a2c31] border border-[#2a2c31] text-[#f2f3f5] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <span>{t.hero.buyBtn}</span>
                  <ExternalLink className="w-4 h-4 text-[#9aa0a9]" />
                </a>
              </div>

              {/* Subtext under buttons */}
              <div className="space-y-2 pt-1">
                <p className="text-xs text-[#9aa0a9]">
                  {t.hero.subText}{' '}
                  <span className="text-[#f2f3f5] font-mono">
                    ({t.hero.fileDetails})
                  </span>
                </p>

                {/* Mobile helper warning & copy link */}
                <div className="p-3 rounded-xl bg-[#17181b] border border-[#2a2c31] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <span className="text-xs text-[#9aa0a9]">
                    {t.hero.mobileWarning}
                  </span>
                  <button
                    onClick={handleCopyLink}
                    className="px-3 py-1.5 rounded-lg bg-[#2a2c31] hover:bg-[#0a84ff]/20 text-xs font-medium text-[#f2f3f5] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedLink ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedLink ? t.hero.linkCopied : t.hero.copyLinkBtn}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Real Screenshot Inside Dark Window with Soft Blue Glow */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[400px]">
                <div className="absolute inset-0 bg-[#0a84ff]/25 blur-[40px] rounded-3xl pointer-events-none" />

                <div className="relative rounded-2xl bg-[#17181b] border border-[#2a2c31] p-3 shadow-2xl">
                  <div className="px-3 py-2 flex items-center justify-between border-b border-[#2a2c31] mb-2 text-xs font-medium text-[#9aa0a9]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2a2c31]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2a2c31]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#2a2c31]" />
                    </div>
                    <span>Amharic Subs — Premiere Pro Panel</span>
                    <span className="text-[#0a84ff]">v1.0</span>
                  </div>

                  <div className="rounded-xl overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center">
                    <img
                      src={ASSET_URLS.panelSubtitles}
                      alt="Amharic Subs Premiere Pro Extension Panel Interface"
                      className="w-full max-h-[520px] object-contain block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES (6 cards) */}
        <section
          id="features"
          className="py-20 px-6 border-t border-[#2a2c31] bg-[#0f1012]"
        >
          <div className="max-w-[1200px] mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.features.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9aa0a9]">
                {t.features.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.features.items.map((feat, idx) => {
                const icons = [
                  <Sparkles className="w-5 h-5 text-[#0a84ff]" />,
                  <Clock className="w-5 h-5 text-[#0a84ff]" />,
                  <Languages className="w-5 h-5 text-[#0a84ff]" />,
                  <Scissors className="w-5 h-5 text-[#0a84ff]" />,
                  <Cpu className="w-5 h-5 text-[#0a84ff]" />,
                  <Sliders className="w-5 h-5 text-[#0a84ff]" />,
                ];
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-[#17181b] border border-[#2a2c31] hover:border-[#0a84ff]/50 transition-all space-y-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0a84ff]/10 border border-[#0a84ff]/20 flex items-center justify-center">
                      {icons[idx]}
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

        {/* HOW IT WORKS */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-[#17181b]/40">
          <div className="max-w-[1200px] mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.howItWorks.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9aa0a9]">
                {t.howItWorks.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.howItWorks.steps.map((st, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#17181b] border border-[#2a2c31] space-y-4 relative"
                >
                  <div className="text-2xl font-bold font-mono text-[#0a84ff]/60">
                    {st.step}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-[#f2f3f5] font-display">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9aa0a9] leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SCREENSHOTS GALLERY */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-[#0f1012]">
          <div className="max-w-[1000px] mx-auto space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.screenshots.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9aa0a9]">
                {t.screenshots.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-center space-y-6">
              <div className="w-full max-w-[360px] rounded-2xl bg-[#17181b] border border-[#2a2c31] p-3 shadow-2xl">
                <div className="rounded-xl overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center">
                  <img
                    src={screenshots[activeGalleryIndex].img}
                    alt={screenshots[activeGalleryIndex].caption}
                    className="w-full max-h-[500px] object-contain block"
                  />
                </div>
              </div>
              <p className="text-sm font-medium text-[#f2f3f5] text-center">
                {screenshots[activeGalleryIndex].caption}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {screenshots.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveGalleryIndex(idx)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      activeGalleryIndex === idx
                        ? 'bg-[#0a84ff] text-white shadow-[0_0_15px_rgba(10,132,255,0.4)]'
                        : 'bg-[#17181b] border border-[#2a2c31] text-[#9aa0a9] hover:text-[#f2f3f5]'
                    }`}
                  >
                    {idx + 1}. {s.caption.split(' – ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section
          id="pricing"
          className="py-20 px-6 border-t border-[#2a2c31] bg-[#17181b]/40"
        >
          <div className="max-w-[700px] mx-auto space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.pricing.title}
              </h2>
            </div>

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

              <div className="space-y-3 pt-2 border-t border-[#2a2c31]">
                {t.pricing.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-xs sm:text-sm text-[#f2f3f5]"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#0a84ff]/20 text-[#0a84ff] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4">
                <a
                  href={TELEGRAM_BOT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white font-bold text-base flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(10,132,255,0.4)] cursor-pointer"
                >
                  <span>{t.pricing.buyBtn}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <p className="text-xs text-center text-[#9aa0a9]">
                  {t.pricing.paymentNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW TO PAY */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-[#0f1012]">
          <div className="max-w-[1000px] mx-auto space-y-12">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#f2f3f5]">
                {t.howToPay.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9aa0a9]">
                {t.howToPay.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.howToPay.steps.map((st, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#17181b] border border-[#2a2c31] space-y-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#0a84ff]/10 text-[#0a84ff] font-bold font-mono flex items-center justify-center">
                    {st.num}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-[#f2f3f5] font-display">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9aa0a9] leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[800px] mx-auto">
              <div className="p-4 rounded-2xl bg-[#17181b] border border-[#2a2c31] space-y-3 text-center">
                <span className="text-xs font-semibold text-[#0a84ff]">
                  {t.howToPay.telebirrLabel}
                </span>
                <div className="rounded-xl overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center p-2">
                  <img
                    src={ASSET_URLS.payTelebirr}
                    alt="Telebirr Payment Receipt Example Screenshot"
                    className="w-full max-h-[320px] object-contain block"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#17181b] border border-[#2a2c31] space-y-3 text-center">
                <span className="text-xs font-semibold text-[#0a84ff]">
                  {t.howToPay.cbeLabel}
                </span>
                <div className="rounded-xl overflow-hidden bg-[#0f1012] border border-[#2a2c31] flex items-center justify-center p-2">
                  <img
                    src={ASSET_URLS.payCbe}
                    alt="Commercial Bank of Ethiopia Payment Example Screenshot"
                    className="w-full max-h-[320px] object-contain block"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INSTALL HELP */}
        <section className="py-16 px-6 border-t border-[#2a2c31] bg-[#17181b]/30">
          <div className="max-w-[800px] mx-auto">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#17181b] border border-[#2a2c31] space-y-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#f2f3f5] font-display">
                    {t.installHelp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9aa0a9] leading-relaxed">
                    <span className="text-[#f2f3f5] font-medium">
                      {t.installHelp.tipTitle}
                    </span>{' '}
                    {t.installHelp.tipDesc}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#2a2c31] space-y-3">
                <h4 className="text-xs sm:text-sm font-semibold text-[#f2f3f5]">
                  {t.installHelp.stepsTitle}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#9aa0a9]">
                  {t.installHelp.steps.map((step, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0a84ff]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="py-20 px-6 border-t border-[#2a2c31] bg-[#0f1012]"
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
                    className="rounded-2xl bg-[#17181b] border border-[#2a2c31] overflow-hidden transition-all"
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
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL BAND */}
        <section className="py-20 px-6 border-t border-[#2a2c31] bg-gradient-to-b from-[#0f1012] to-[#17181b]/60 text-center">
          <div className="max-w-[800px] mx-auto space-y-8">
            <h2 className="text-2xl sm:text-4xl font-bold font-display text-[#f2f3f5]">
              {t.finalBand.title}
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={DOWNLOAD_URL}
                download="AmharicSubs_Setup.exe"
                onClick={handleDownloadClick}
                className="px-8 py-4 rounded-xl bg-[#0a84ff] hover:bg-[#0a84ff]/90 text-white font-bold text-base inline-flex items-center gap-2.5 transition-all shadow-[0_0_30px_rgba(10,132,255,0.4)] cursor-pointer"
              >
                <Download className="w-5 h-5" />
                <span>{t.finalBand.downloadBtn}</span>
              </a>

              <a
                href={TELEGRAM_BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-[#17181b] hover:bg-[#2a2c31] border border-[#2a2c31] text-[#f2f3f5] font-semibold text-base inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>{t.hero.buyBtn}</span>
                <ExternalLink className="w-4 h-4 text-[#9aa0a9]" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="w-full border-t border-[#2a2c31] bg-[#0f1012] py-8 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9aa0a9]">
          <div>{t.footer.copy}</div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={TELEGRAM_BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f2f3f5] transition-colors"
            >
              {t.footer.buyLink}
            </a>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f2f3f5] transition-colors"
            >
              {t.footer.supportLink}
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
              {lang === 'am' ? 'የአገልግሎት ውሎች' : 'Terms & Conditions'}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Cookie Banner */}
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
    </div>
  );
}
