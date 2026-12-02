import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  Keyboard,
  Layers,
  Menu,
  Monitor,
  ShieldCheck,
  Sparkles,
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
import { LiveConverterCard, convertNewUzbek } from "@/components/live-converter-card";
import { COPY, type AccentKey } from "@/data/translations";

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

const ACCENT_STYLES: Record<
  AccentKey,
  {
    text: string;
    bg: string;
    button: string;
    border: string;
    chip: string;
  }
> = {
  purple: {
    text: "text-skill-purple",
    bg: "bg-skill-purple-bg",
    button: "bg-skill-purple hover:bg-skill-purple/90",
    border: "border-skill-purple/20",
    chip: "bg-skill-purple-bg text-skill-purple",
  },
  blue: {
    text: "text-skill-blue",
    bg: "bg-skill-blue-bg",
    button: "bg-skill-blue hover:bg-skill-blue/90",
    border: "border-skill-blue/20",
    chip: "bg-skill-blue-bg text-skill-blue",
  },
  orange: {
    text: "text-skill-orange",
    bg: "bg-skill-orange-bg",
    button: "bg-skill-orange hover:bg-skill-orange/90",
    border: "border-skill-orange/20",
    chip: "bg-skill-orange-bg text-skill-orange",
  },
  green: {
    text: "text-skill-green",
    bg: "bg-skill-green-bg",
    button: "bg-skill-green hover:bg-skill-green/90",
    border: "border-skill-green/20",
    chip: "bg-skill-green-bg text-skill-green",
  },
};

function LazyVideo() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="aspect-video w-full overflow-hidden rounded-[24px] border-4 border-white/25 bg-[#0f172a] shadow-[0_24px_64px_rgba(15,23,42,0.28)]"
    >
      {started && (
        <iframe
          className="h-full w-full"
          src="https://www.youtube.com/embed/svgKiBKf1m0?autoplay=1&mute=1&loop=1&playlist=svgKiBKf1m0&rel=0"
          title="Azamat Klaviatura"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}

function Index() {
  const [lang, setLang] = useState<Lang>("uz");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sandboxText, setSandboxText] = useState("");
  const [sandboxPaused, setSandboxPaused] = useState(false);
  const sandboxRef = useRef<HTMLTextAreaElement>(null);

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
    { href: "#features", label: t.nav.features },
    { href: "#alphabet", label: t.nav.alphabet },
    { href: "#demo", label: t.nav.demo },
    { href: "#how-it-works", label: t.nav.howItWorks },
    { href: "#faq", label: t.nav.faq },
  ];

  const handleTryLetter = (sampleInput: string) => {
    setSandboxPaused(false);
    setSandboxText(convertNewUzbek(sampleInput));
    const el = document.getElementById("live-sandbox");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => sandboxRef.current?.focus(), 450);
  };

  const metricIcons = [Keyboard, ShieldCheck, Monitor];
  const whyIcons = [Layers, Cpu, Sparkles];

  return (
    <div className="min-h-screen bg-background font-sans text-black-primary">
      {/* Floating White Pill Navbar (Exact Score Up pattern) */}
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
        {/* 1. HERO SECTION (#f7f8fa + dotted wireframe globe bottom-right) */}
        <section className="relative overflow-hidden bg-background pt-[132px] pb-[84px] lg:pt-[180px] lg:pb-[116px]">
          <DottedGlobe className="absolute -right-24 -bottom-24 w-[680px] opacity-90 lg:-right-10 lg:-bottom-20 lg:w-[820px]" />

          <div className="relative z-10 mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">
              {/* Left Copy Column */}
              <div className="max-w-[600px]">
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

              {/* Right Interactive Overlapping Mockups */}
              <div>
                <LiveConverterCard
                  copy={t.hero}
                  value={sandboxText}
                  onChange={setSandboxText}
                  paused={sandboxPaused}
                  onTogglePause={() => setSandboxPaused((p) => !p)}
                  textareaRef={sandboxRef}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. METRICS + PURPLE VIDEO PROMO BANNER + WHY CHOOSE US (#ffffff) */}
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

            {/* Purple Gradient Video Promo Banner (Score Up App Banner motif) */}
            <section
              id="demo"
              className="relative mt-[88px] scroll-mt-28 overflow-hidden rounded-[40px] px-6 py-10 text-white sm:px-10 sm:py-12 lg:mt-[112px] lg:px-14 lg:py-14"
              style={{
                background: "linear-gradient(135deg, #c197ff 0%, #9259e8 100%)",
              }}
            >
              {/* Decorative translucent circles (exact Score Up banner motif) */}
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/10"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -right-16 -bottom-28 h-96 w-96 rounded-full bg-white/10"
                aria-hidden
              />

              <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h2 className="text-[36px] leading-[1.08] font-bold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[50px]">
                    {t.promo.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                    {t.promo.subtitle}
                  </p>

                  {/* Translucent Glassmorphic Store-Style Action Buttons */}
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

                <div className="lg:col-span-7">
                  <LazyVideo />
                  <p className="mt-3.5 text-center text-sm text-white/90 lg:text-left">
                    {t.promo.securityBefore}
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-4 hover:text-white/80"
                    >
                      {t.promo.securityLink}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                    {t.promo.securityAfter}
                  </p>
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

        {/* 3. FOUR CORE LETTER CONVERSIONS (#alphabet — #f7f8fa + Perspective Grids) */}
        <section
          id="alphabet"
          className="relative scroll-mt-20 overflow-hidden bg-background py-[104px] lg:py-[140px]"
        >
          <PerspectiveGrid position="top" />
          <PerspectiveGrid position="bottom" />

          <div className="relative z-10 mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="scoreup-pill-badge">{t.alphabet.badge}</span>
              <h2 className="mt-5 text-[36px] leading-[1.2] font-semibold text-black-primary sm:text-[44px] lg:text-[52px] lg:leading-[1.22]">
                {t.alphabet.title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-black-light sm:text-xl">
                {t.alphabet.subtitle}
              </p>
            </div>

            <div className="mt-14 space-y-6 md:space-y-10">
              {t.alphabet.items.map((item, idx) => {
                const style = ACCENT_STYLES[item.id];
                const isReversed = idx % 2 === 1;

                return (
                  <div
                    key={item.id}
                    className={`flex flex-col gap-6 md:items-stretch ${
                      isReversed ? "md:flex-row-reverse" : "md:flex-row"
                    }`}
                  >
                    {/* Wide Double-Bordered Content Card */}
                    <div className="scoreup-card-shell-white flex-1">
                      <div className="scoreup-card-inner flex h-full flex-col justify-between p-7 sm:p-10">
                        <SpiralWatermark className="absolute -right-8 -bottom-8 h-52 w-52" />

                        <div className="relative z-10">
                          <div className="flex items-center gap-4">
                            <span
                              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-white text-2xl font-bold ${style.text}`}
                            >
                              {item.to}
                            </span>
                            <h3 className="text-2xl font-semibold text-black-primary sm:text-[26px]">
                              {item.title}
                            </h3>
                          </div>

                          <p className="mt-6 max-w-xl text-lg leading-8 text-black-primary/90">
                            {item.description}
                          </p>

                          {/* Example word transformation pills */}
                          <div className="mt-5 flex flex-wrap gap-2.5">
                            {item.examples.map(([raw, converted]) => (
                              <span
                                key={raw}
                                className={`inline-flex items-center gap-2 rounded-full border ${style.border} ${style.chip} px-4 py-1.5 text-sm font-semibold`}
                              >
                                <span className="opacity-75">{raw}</span>
                                <span aria-hidden>→</span>
                                <span>{converted}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="relative z-10 mt-8">
                          <button
                            type="button"
                            onClick={() => handleTryLetter(item.sampleInput)}
                            className={`inline-flex h-12 cursor-pointer items-center gap-2 rounded-[40px] px-6 text-sm font-medium text-white transition-all ${style.button}`}
                          >
                            <span>{item.ctaLabel}</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Pastel Sculptural Glyph Card (mirrors Score Up's 286px 3D illustration tile) */}
                    <div className="scoreup-card-shell-white md:w-[286px] md:shrink-0">
                      <div
                        className={`relative flex h-full min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-[32px] border border-border/60 p-6 ${style.bg}`}
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="text-3xl font-semibold text-black-light/70">
                            {item.from}
                          </span>
                          <span className={`text-2xl font-bold ${style.text}`} aria-hidden>
                            →
                          </span>
                          <span
                            className={`text-[84px] leading-none font-bold tracking-tight ${style.text}`}
                          >
                            {item.to}
                          </span>
                        </div>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-1.5 text-sm font-semibold text-black-primary shadow-2xs">
                          <span className="text-black-light">{item.upperFrom}</span>
                          <span className={style.text} aria-hidden>
                            →
                          </span>
                          <span className={style.text}>{item.upperTo}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS — 4 SIMPLE STEPS (#how-it-works — #ffffff) */}
        <section id="how-it-works" className="scroll-mt-20 bg-white py-[104px] lg:py-[140px]">
          <div className="mx-auto max-w-[1296px] px-4 sm:px-6 lg:px-8">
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
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-primary bg-background text-2xl font-semibold text-primary">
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

        {/* 5. FAQ SECTION (#faq — #f7f8fa + Perspective Grids + Standalone Rounded-32px Cards) */}
        <section
          id="faq"
          className="relative scroll-mt-20 overflow-hidden bg-background py-[104px] lg:py-[140px]"
        >
          <PerspectiveGrid position="top" />
          <PerspectiveGrid position="bottom" />

          <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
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

        {/* 6. FINAL CTA SECTION (#ffffff + Centered Dotted Globe) */}
        <section className="relative overflow-hidden bg-white py-[112px] lg:py-[148px]">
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

      {/* 7. FOOTER (#ffffff — Exact Score Up two-tier footer) */}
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
