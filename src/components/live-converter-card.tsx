import { Check, Pause, Play, RotateCcw, Sparkles, Terminal } from "lucide-react";
import type { SiteCopy } from "@/data/translations";

const APOSTROPHES = `['\`’ʻʼ‘]`;

/**
 * Matches AzamatKlaviatura.cs real-time conversion rules:
 * o'/O' -> ö/Ö, g'/G' -> ğ/Ğ, sh/Sh/SH -> ş/Ş, ch/Ch/CH -> ç/Ç
 */
export function convertNewUzbek(input: string): string {
  return input
    .replace(new RegExp(`O${APOSTROPHES}`, "g"), "Ö")
    .replace(new RegExp(`o${APOSTROPHES}`, "g"), "ö")
    .replace(new RegExp(`G${APOSTROPHES}`, "g"), "Ğ")
    .replace(new RegExp(`g${APOSTROPHES}`, "g"), "ğ")
    .replace(/SH|Sh/g, "Ş")
    .replace(/sh/g, "ş")
    .replace(/CH|Ch/g, "Ç")
    .replace(/ch/g, "ç");
}

interface LiveConverterCardProps {
  copy: SiteCopy["hero"];
  value: string;
  onChange: (next: string) => void;
  paused: boolean;
  onTogglePause: () => void;
  textareaRef?: React.RefObject<HTMLTextAreaElement | null>;
}

export function LiveConverterCard({
  copy,
  value,
  onChange,
  paused,
  onTogglePause,
  textareaRef,
}: LiveConverterCardProps) {
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const raw = e.target.value;
    onChange(paused ? raw : convertNewUzbek(raw));
  };

  const handleSample = () => {
    const converted = paused ? copy.sandbox.sampleText : convertNewUzbek(copy.sandbox.sampleText);
    onChange(converted);
    textareaRef?.current?.focus();
  };

  return (
    <div id="live-sandbox" className="relative mx-auto w-full max-w-[590px] scroll-mt-28">
      {/* Main white-framed desktop window mockup (Score Up back card) */}
      <div className="rounded-[28px] border border-border bg-white p-2 shadow-[0_24px_64px_rgba(6,11,19,0.06)]">
        <div className="rounded-[22px] border border-border bg-white p-5 sm:p-6">
          {/* Window top bar */}
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-border/80 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="ml-1 text-xs font-semibold tracking-wide text-black-primary sm:text-sm">
                {copy.sandbox.badge}
              </span>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                paused
                  ? "bg-amber-50 text-amber-700"
                  : "bg-skill-green-bg text-skill-green"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  paused ? "bg-amber-500" : "bg-skill-green animate-pulse"
                }`}
              />
              {paused ? copy.sandbox.statusPaused : copy.sandbox.statusActive}
            </span>
          </div>

          {/* 4 colorful conversion mini-pills (mirrors Score Up dashboard stat chips) */}
          <div className="mb-4 grid grid-cols-4 gap-2">
            {[
              { pair: "o' → ö", bg: "bg-skill-purple-bg", text: "text-skill-purple" },
              { pair: "g' → ğ", bg: "bg-skill-blue-bg", text: "text-skill-blue" },
              { pair: "sh → ş", bg: "bg-skill-orange-bg", text: "text-skill-orange" },
              { pair: "ch → ç", bg: "bg-skill-green-bg", text: "text-skill-green" },
            ].map((chip) => (
              <div
                key={chip.pair}
                className={`rounded-2xl ${chip.bg} px-2 py-2.5 text-center text-xs font-bold sm:text-sm ${chip.text}`}
              >
                {chip.pair}
              </div>
            ))}
          </div>

          {/* Interactive typing textarea */}
          <div className="rounded-[18px] border border-border bg-background p-3.5 transition-colors focus-within:border-primary/60 focus-within:bg-white">
            <textarea
              ref={textareaRef}
              value={value}
              onChange={handleInput}
              rows={3}
              placeholder={copy.sandbox.placeholder}
              aria-label={copy.sandbox.badge}
              className="w-full resize-none bg-transparent text-base leading-relaxed font-medium text-black-primary placeholder:font-normal placeholder:text-black-light/80 focus:outline-none sm:text-lg"
            />
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5">
              <span className="text-xs text-black-light">{copy.sandbox.hint}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleSample}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-skill-purple-bg px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  <Sparkles className="h-3 w-3" aria-hidden />
                  {copy.sandbox.trySample}
                </button>
                {value && (
                  <button
                    type="button"
                    onClick={() => onChange("")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 text-xs font-medium text-black-light transition-colors hover:text-black-primary"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden />
                    {copy.sandbox.clear}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Staggered Windows Tray Menu Card cleanly tucked below-right without occluding any controls */}
      <div className="relative z-10 mt-4 ml-auto w-full max-w-[330px] rounded-[24px] border border-border bg-white p-1.5 shadow-[0_20px_54px_rgba(6,11,19,0.08)] sm:mr-3">
        <div className="rounded-[18px] border border-border bg-white p-3.5">
          <div className="mb-2 flex items-center justify-between border-b border-border/70 pb-2">
            <span className="flex items-center gap-2 text-xs font-semibold text-black-primary sm:text-[13px]">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  paused ? "bg-amber-500" : "bg-skill-green"
                }`}
              />
              {paused ? copy.tray.paused : copy.tray.active}
            </span>
          </div>

          <div className="space-y-1 text-xs sm:text-[13px]">
            <button
              type="button"
              onClick={onTogglePause}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left font-medium text-black-primary transition-colors hover:bg-skill-purple-bg hover:text-primary"
            >
              <span className="flex items-center gap-2">
                {paused ? (
                  <Play className="h-3.5 w-3.5 text-skill-green" />
                ) : (
                  <Pause className="h-3.5 w-3.5 text-primary" />
                )}
                {paused ? copy.tray.toggleResume : copy.tray.togglePause}
              </span>
            </button>

            <div className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-black-light">
              <Terminal className="h-3.5 w-3.5 text-black-light/80" />
              <span>{copy.tray.testWindow}</span>
            </div>

            <div className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-black-primary">
              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-primary" />
                {copy.tray.autostart}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
