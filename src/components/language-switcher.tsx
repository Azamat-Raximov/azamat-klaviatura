import { Check, ChevronDown, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type Lang = "uz" | "en" | "ru";

const LANGUAGES: { code: Lang; short: string; name: string }[] = [
  { code: "uz", short: "O'ZB", name: "O'zbekcha" },
  { code: "en", short: "ENG", name: "English" },
  { code: "ru", short: "РУС", name: "Русский" },
];

export function LanguageSwitcher({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (lang: Lang) => void;
}) {
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0]!;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Til / Language: ${current.name}`}
        className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-medium text-black-secondary transition-colors hover:bg-black-secondary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        <Globe className="h-4 w-4 text-primary" aria-hidden />
        <span>{current.short}</span>
        <ChevronDown className="h-3.5 w-3.5 text-black-light" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-40 rounded-2xl border border-border bg-white p-1.5 shadow-[0_16px_48px_rgba(6,11,19,0.08)]"
      >
        {LANGUAGES.map((l) => (
          <DropdownMenuItem
            key={l.code}
            onSelect={() => onChange(l.code)}
            lang={l.code}
            className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-medium text-black-primary focus:bg-skill-purple-bg focus:text-primary"
          >
            <span>{l.name}</span>
            {l.code === lang && <Check className="h-4 w-4 text-primary" aria-hidden />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
