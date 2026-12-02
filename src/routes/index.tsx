import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Check,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  Keyboard,
  Layers,
  LogOut,
  Menu,
  Monitor,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { LanguageSwitcher, type Lang } from "@/components/language-switcher";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BrandMark,
  DottedGlobe,
  GitHubIcon,
  PerspectiveGrid,
  SpiralWatermark,
  TelegramIcon,
  WinLogo,
} from "@/components/decorations";
import { COPY } from "@/data/translations";

const SITE_URL = "https://azamat-klaviatura.vercel.app";
const DOWNLOAD_URL =
  "https://github.com/Azamat-Raximov/azamat-klaviatura/releases/download/1.1/Azamat-klaviatura.exe";
const GITHUB_URL = "https://github.com/Azamat-Raximov/azamat-klaviatura";
const TELEGRAM_URL = "https://t.me/azamat_442";
const TITLE = "Azamat Klaviatura — Windows uchun avtomatik almashtirgich";
const DESC =
  "Yangi alifboga avtomatik o'tkazuvchi Windows dasturi: o' → ö, g' → ğ, sh → ş, ch → ç.";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Azamat Klaviatura",
  url: SITE_URL,
  description:
    "Free Windows 10/11 tray app that automatically converts Uzbek Latin text to the new Uzbek alphabet while you type (o' → ö, g' → ğ, sh → ş, ch → ç) in Telegram, Word, browsers and Notepad.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Windows 10, Windows 11",
  inLanguage: ["uz", "en", "ru"],
  downloadUrl: DOWNLOAD_URL,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: [
    "Runs quietly in the system tray",
    "Works in Telegram, Word, browsers, Notepad — anywhere",
    "Automatically converts o' → ö, g' → ğ, sh → ş, ch → ç as you type",
    "Capital letters become Ö, Ğ, Ş, Ç",
    "Understands every apostrophe type: ' ` ’ ʻ",
    "Smart memory keeps converting correctly after Backspace",
    "Does not break Russian words on a Cyrillic keyboard",
    "Pause or resume from the tray menu",
    "Starts automatically with Windows",
  ],
  video: {
    "@type": "VideoObject",
    name: "Azamat Klaviatura — how it works",
    embedUrl: "https://www.youtube.com/embed/svgKiBKf1m0",
    thumbnailUrl: "https://i.ytimg.com/vi/svgKiBKf1m0/hqdefault.jpg",
    uploadDate: "2026-11-20",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "Azamat Klaviatura, yangi alifbo, o'zbek lotin alifbosi, ö ğ ş ç, Windows klaviatura, Uzbek new alphabet, узбекский алфавит",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:locale", content: "uz_UZ" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
  component: Index,
});

function Index() {
  const [lang, setLang] = useState<Lang>("uz");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#demo", label: t.nav.demo },
    { href: "#features", label: t.nav.features },
    { href: "#how-it-works", label: t.nav.howItWorks },
    { href: "#faq", label: t.nav.faq },
  ];

  const metricIcons = [Keyboard, ShieldCheck, Monitor];
  const whyIcons = [Layers, Cpu, Sparkles];

  return (
    <div className="min-h-screen bg-background font-sans text-black-primary">
      {/* Floating White Pill Navbar (Score Up layout + real Azamat Klaviatura icon) */}
      <header
        className={`fixed right-0 left-0 z-50 px-3 transition-all duration-300 ease-in-out md:px-5 ${
          scrolled ? "top-[10px]" : "top-[16px] lg:top-[32px]"
        }`}
      >
        <div className="mx-auto max-w-[1380px]">
          <div className="flex h-[70px] items-center justify-between gap-3 rounded-[80px] border border-border bg-white px-4 shadow-[0_8px_32px_rgba(6,11,19,0.04)] md:h-[88px] md:px-8">
            {/* Brand */}
            <a href="#" className="flex shrink-0 items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <span className="text-base font-bold tracking-[0.04em] text-black-secondary uppercase sm:text-lg">
                AZAMAT KLAVIATURA
              </span>
            </a>

            {/* Center Nav Links */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-base font-medium text-black-secondary transition-colors hover:bg-black-secondary/10"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <LanguageSwitcher lang={lang} onChange={setLang} />

              <a
                href={DOWNLOAD_URL}
                className="hidden h-12 items-center gap-2 rounded-full bg-black-secondary px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-black-secondary/85 sm:inline-flex"
              >
                <WinLogo className="h-3.5 w-3.5" />
                <span>{t.nav.download}</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
                className="custom-primary-gradient inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-primary text-white lg:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="mt-2.5 rounded-[28px] border border-border bg-white p-4 shadow-[0_20px_60px_rgba(6,11,19,0.1)] lg:hidden">
              <nav className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-2xl px-4 py-3 text-base font-medium text-black-secondary transition-colors hover:bg-background"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <a
                href={DOWNLOAD_URL}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-black-secondary px-5 text-sm font-medium text-white"
              >
                <WinLogo className="h-4 w-4" />
                <span>
                  {t.nav.download} ({t.nav.downloadSub})
                </span>
              </a>
            </div>
          )}
        </div>
      </header>

      <main>
        {/* 1. HERO SECTION (#f7f8fa + 3D dotted globe + YouTube demo video) */}
        <section
          id="demo"
          className="relative scroll-mt-24 overflow-hidden bg-background pt-[132px] pb-[88px] lg:pt-[180px] lg:pb-[124px]"
        >
          <DottedGlobe className="absolute -right-24 -bottom-24 w-[680px] opacity-90 lg:-right-10 lg:-bottom-20 lg:w-[820px]" />

          <div className="relative z-10 mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Copy Column */}
              <div className="max-w-[600px] lg:col-span-6">
                <h1 className="text-[42px] leading-[1.18] font-semibold tracking-[-0.02em] text-black-primary sm:text-[52px] lg:text-[62px] lg:leading-[1.18]">
                  {t.hero.title}
                </h1>

                <p className="mt-6 text-lg leading-[1.55] font-normal text-black-light sm:text-xl lg:text-[22px] lg:leading-[1.48]">
                  {t.hero.subtitleBefore}
                  <strong className="font-semibold text-black-primary">{t.hero.subtitleBold}</strong>
                  {t.hero.subtitleAfter}
                </p>

                {/* Inline Trio (Fast • Safe • Free) */}
                <div className="mt-7 flex flex-wrap items-center gap-4 text-lg font-medium text-black-primary sm:text-xl">
                  <span>{t.hero.trio[0]}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-black-light-extra" aria-hidden />
                  <span>{t.hero.trio[1]}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-black-light-extra" aria-hidden />
                  <span>{t.hero.trio[2]}</span>
                </div>

                {/* Primary Score Up Gradient Pill CTA with white circular right-chevron */}
                <div className="mt-9 flex flex-col items-start gap-3">
                  <a
                    href={DOWNLOAD_URL}
                    className="custom-primary-gradient group inline-flex h-[64px] items-center gap-3 rounded-[40px] border border-primary pr-3.5 pl-6 text-base font-medium text-white shadow-[0_14px_34px_rgba(146,89,232,0.28)]"
                  >
                    <WinLogo className="h-4 w-4 text-white/95" />
                    <span>{t.hero.primaryCta}</span>
                    <span className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary transition-transform duration-200 group-hover:translate-x-0.5">
                      <ChevronRight className="h-5 w-5" />
                    </span>
                  </a>
                  <p className="pl-2 text-sm text-black-light">{t.hero.metaNote}</p>
                </div>
              </div>

              {/* Right Column: YouTube Demo Video inside Score Up double-bordered card */}
              <div className="lg:col-span-6">
                <div className="rounded-[32px] border border-border bg-white p-2 shadow-[0_24px_64px_rgba(6,11,19,0.07)]">
                  <div className="rounded-[24px] border border-border bg-white p-4 sm:p-5">
                    {/* Card top header */}
                    <div className="mb-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <BrandMark className="h-7 w-7 rounded-[8px]" />
                        <span className="text-sm font-semibold text-black-primary sm:text-base">
                          {t.hero.videoTitle}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-skill-purple-bg px-3 py-1 text-xs font-semibold text-primary">
                        <Play className="h-3 w-3 fill-current" aria-hidden />
                        {t.hero.videoBadge}
                      </span>
                    </div>

                    {/* 16:9 YouTube Demo Video */}
                    <div className="aspect-video w-full overflow-hidden rounded-[18px] border border-border bg-[#0f172a]">
                      <iframe
                        className="h-full w-full"
                        src="https://www.youtube.com/embed/svgKiBKf1m0?autoplay=1&mute=1&loop=1&playlist=svgKiBKf1m0&rel=0"
                        title="Azamat Klaviatura"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                      />
                    </div>

                    {/* Open-source security note */}
                    <p className="mt-3.5 text-sm leading-relaxed text-black-light">
                      {t.hero.securityBefore}
                      <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-black-primary underline underline-offset-4 transition-colors hover:text-primary"
                      >
                        {t.hero.securityLink}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </a>
                      {t.hero.securityAfter}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. METRICS + PURPLE DOWNLOAD PROMO BANNER + WHY CHOOSE US (#ffffff) */}
        <div className="bg-white py-[96px] lg:py-[132px]">
          <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
            {/* 3-Column Metrics */}
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {t.metrics.map((metric, idx) => {
                const Icon = metricIcons[idx] ?? Keyboard;
                return (
                  <div key={metric.value} className="flex flex-col items-center text-center">
                    <div className="custom-primary-gradient custom-border-gradient mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 text-white shadow-[0_10px_24px_rgba(146,89,232,0.24)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="text-[32px] leading-[1.2] font-semibold text-black-primary lg:text-[40px]">
                      {metric.value}
                    </h2>
                    <p className="mt-2 text-base text-black-light lg:text-lg">{metric.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Purple Gradient Download & System Tray Promo Banner (Score Up Banner motif) */}
            <section
              className="relative mt-[88px] overflow-hidden rounded-[40px] px-6 py-10 text-white sm:px-10 sm:py-12 lg:mt-[112px] lg:px-14 lg:py-14"
              style={{
                background: "linear-gradient(135deg, #c197ff 0%, #9259e8 100%)",
              }}
            >
              {/* Decorative translucent circles */}
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/10"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -right-16 -bottom-28 h-96 w-96 rounded-full bg-white/10"
                aria-hidden
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h2 className="text-[34px] leading-[1.1] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[50px]">
                    {t.promo.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                    {t.promo.subtitle}
                  </p>

                  {/* Translucent Glassmorphic Action Buttons */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={DOWNLOAD_URL}
                      className="inline-flex items-center gap-3 rounded-[16px] border border-white/20 bg-white/15 px-5 py-3 text-left text-white backdrop-blur-xs transition-colors hover:bg-white/25"
                    >
                      <WinLogo className="h-6 w-6 shrink-0" />
                      <span className="flex flex-col leading-tight">
                        <span className="text-[11px] font-medium text-white/80">
                          {t.promo.downloadTop}
                        </span>
                        <span className="text-sm font-semibold">{t.promo.downloadLabel}</span>
                      </span>
                    </a>

                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-[16px] border border-white/20 bg-white/15 px-5 py-3 text-left text-white backdrop-blur-xs transition-colors hover:bg-white/25"
                    >
                      <GitHubIcon className="h-6 w-6 shrink-0" />
                      <span className="flex flex-col leading-tight">
                        <span className="text-[11px] font-medium text-white/80">
                          {t.promo.githubTop}
                        </span>
                        <span className="text-sm font-semibold">{t.promo.githubLabel}</span>
                      </span>
                    </a>
                  </div>
                </div>

                {/* Right: Clean white-framed Windows Tray & Letter Chips preview */}
                <div className="lg:col-span-5">
                  <div className="mx-auto max-w-[380px] rounded-[28px] border border-white/25 bg-white/15 p-2 backdrop-blur-xs">
                    <div className="rounded-[22px] bg-white p-5 text-black-primary shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
                      <div className="mb-4 flex items-center gap-3 border-b border-border/80 pb-3.5">
                        <BrandMark className="h-9 w-9 rounded-[10px]" />
                        <div>
                          <p className="text-sm font-bold text-black-primary">
                            {t.promo.trayTitle}
                          </p>
                          <p className="flex items-center gap-1.5 text-xs font-medium text-skill-green">
                            <span className="h-2 w-2 rounded-full bg-skill-green" />
                            {t.promo.trayActive}
                          </p>
                        </div>
                      </div>

                      <div className="mb-4 grid grid-cols-4 gap-2">
                        {[
                          { pair: "o'→ö", bg: "bg-skill-purple-bg", text: "text-skill-purple" },
                          { pair: "g'→ğ", bg: "bg-skill-blue-bg", text: "text-skill-blue" },
                          { pair: "sh→ş", bg: "bg-skill-orange-bg", text: "text-skill-orange" },
                          { pair: "ch→ç", bg: "bg-skill-green-bg", text: "text-skill-green" },
                        ].map((chip) => (
                          <div
                            key={chip.pair}
                            className={`rounded-xl ${chip.bg} py-2 text-center text-xs font-bold ${chip.text}`}
                          >
                            {chip.pair}
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1.5 text-xs sm:text-[13px]">
                        <div className="flex items-center gap-2.5 rounded-xl bg-background px-3 py-2 font-medium text-black-primary">
                          <Pause className="h-3.5 w-3.5 text-primary" />
                          <span>{t.promo.trayPause}</span>
                        </div>
                        <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-black-light">
                          <Terminal className="h-3.5 w-3.5" />
                          <span>{t.promo.trayTest}</span>
                        </div>
                        <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-black-primary">
                          <Check className="h-3.5 w-3.5 text-primary" />
                          <span>{t.promo.trayAutostart}</span>
                        </div>
                        <div className="flex items-center gap-2.5 rounded-xl border-t border-border/70 px-3 pt-2.5 pb-1 text-black-light">
                          <LogOut className="h-3.5 w-3.5" />
                          <span>{t.promo.trayExit}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Why Choose Azamat Klaviatura (3 Double-Bordered Cards) */}
            <section id="features" className="mt-[104px] scroll-mt-28 lg:mt-[132px]">
              <div className="mx-auto max-w-3xl text-center">
                <span className="scoreup-pill-badge">{t.why.badge}</span>
                <h2 className="mt-5 text-[36px] leading-[1.2] font-semibold text-black-primary sm:text-[44px] lg:text-[52px] lg:leading-[1.22]">
                  {t.why.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-black-light sm:text-xl">
                  {t.why.subtitle}
                </p>
              </div>

              <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
                {t.why.cards.map((card, idx) => {
                  const Icon = whyIcons[idx] ?? Layers;
                  return (
                    <div key={card.title} className="scoreup-card-shell flex">
                      <div className="scoreup-card-inner flex flex-1 flex-col items-center p-8 text-center lg:p-10">
                        <SpiralWatermark className="absolute -right-10 -bottom-10 h-48 w-48" />
                        <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-white text-primary shadow-2xs">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="relative z-10 text-2xl leading-8 font-semibold text-black-primary">
                          {card.title}
                        </h3>
                        <p className="relative z-10 mt-3.5 font-manrope text-base leading-7 text-black-light lg:text-[17px]">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>

        {/* 3. HOW IT WORKS — 4 SIMPLE STEPS (#how-it-works — #f7f8fa + Perspective Grids) */}
        <section
          id="how-it-works"
          className="relative scroll-mt-20 overflow-hidden bg-background py-[104px] lg:py-[140px]"
        >
          <PerspectiveGrid position="top" />
          <PerspectiveGrid position="bottom" />

          <div className="relative z-10 mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="scoreup-pill-badge">{t.howItWorks.badge}</span>
              <h2 className="mt-5 text-[36px] leading-[1.2] font-semibold text-black-primary sm:text-[44px] lg:text-[52px]">
                {t.howItWorks.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-black-light sm:text-xl">
                {t.howItWorks.subtitle}
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {t.howItWorks.steps.map((step, idx) => (
                <div key={step.title} className="flex flex-col items-center text-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-primary bg-white text-2xl font-semibold text-primary">
                    {idx + 1}
                  </div>
                  <h3 className="text-2xl leading-9 font-semibold text-black-primary">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-6 text-black-light sm:text-[17px]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. FAQ SECTION (#faq — #ffffff + Standalone Rounded-32px Cards) */}
        <section id="faq" className="scroll-mt-20 bg-white py-[104px] lg:py-[140px]">
          <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="scoreup-pill-badge">{t.faq.badge}</span>
              <h2 className="mt-5 text-[36px] leading-[1.2] font-semibold text-black-primary sm:text-[44px] lg:text-[52px]">
                {t.faq.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-black-light sm:text-xl">
                {t.faq.subtitle}
              </p>
            </div>

            <Accordion type="single" collapsible className="mt-14 space-y-5">
              {t.faq.items.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${idx}`}
                  className="rounded-[28px] border border-border bg-white px-6 py-1 shadow-[0_6px_24px_rgba(6,11,19,0.025)] sm:rounded-[32px] sm:px-8"
                >
                  <AccordionTrigger className="py-6 text-left text-lg font-medium text-black-primary hover:no-underline sm:text-[22px] sm:leading-8">
                    <span>
                      {idx + 1}. {item.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 font-manrope text-base leading-7 text-black-light sm:text-[18px] sm:leading-8">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 5. FINAL CTA SECTION (#f7f8fa + Centered 3D Dotted Globe) */}
        <section className="relative overflow-hidden bg-background py-[112px] lg:py-[148px]">
          <DottedGlobe className="absolute top-1/2 left-1/2 w-[760px] -translate-x-1/2 -translate-y-1/2 opacity-85 lg:w-[920px]" />

          <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-[36px] leading-[1.18] font-semibold text-black-primary sm:text-[46px] lg:text-[54px]">
              {t.finalCta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-black-light sm:text-xl">
              {t.finalCta.subtitle}
            </p>

            <div className="mt-9 flex flex-col items-center gap-3.5">
              <a
                href={DOWNLOAD_URL}
                className="custom-primary-gradient group inline-flex h-[68px] items-center gap-3 rounded-[40px] border border-primary pr-4 pl-7 text-base font-medium text-white shadow-[0_16px_38px_rgba(146,89,232,0.3)]"
              >
                <Download className="h-5 w-5" />
                <span>{t.finalCta.button}</span>
                <span className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary transition-transform duration-200 group-hover:translate-x-0.5">
                  <ChevronRight className="h-5 w-5" />
                </span>
              </a>
              <p className="text-sm font-medium text-black-light">{t.finalCta.caption}</p>
            </div>
          </div>
        </section>
      </main>

      {/* 6. FOOTER (#ffffff — Exact Score Up two-tier footer with real app icon) */}
      <footer className="border-t border-border bg-white pt-16 pb-12">
        <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
          {/* Top Row */}
          <div className="mb-10 flex flex-col justify-between gap-8 border-b border-border pb-10 lg:flex-row lg:items-center">
            <div className="max-w-sm">
              <a href="#" className="inline-flex items-center gap-3">
                <BrandMark className="h-10 w-10" />
                <span className="text-lg font-bold tracking-[0.04em] text-black-secondary uppercase">
                  AZAMAT KLAVIATURA
                </span>
              </a>
              <p className="mt-4 text-sm leading-6 text-black-light">{t.footer.tagline}</p>
            </div>

            <nav className="flex flex-wrap items-center gap-x-8 gap-y-3" aria-label="Footer navigation">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-base font-medium text-black-secondary transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="text-sm leading-6 text-black-light">
              <p>
                © {new Date().getFullYear()} {t.footer.rights}
              </p>
              <p>{t.footer.credit}</p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.telegramLabel}
                title={t.footer.telegramLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-border text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <TelegramIcon className="h-5 w-5" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.githubLabel}
                title={t.footer.githubLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-border text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
