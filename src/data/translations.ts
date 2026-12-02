import type { Lang } from "@/components/language-switcher";

export type AccentKey = "purple" | "blue" | "orange" | "green";

export interface AlphabetCardData {
  id: AccentKey;
  from: string;
  to: string;
  upperFrom: string;
  upperTo: string;
  title: string;
  description: string;
  examples: [string, string][];
  sampleInput: string;
  ctaLabel: string;
}

export interface SiteCopy {
  nav: {
    features: string;
    alphabet: string;
    demo: string;
    howItWorks: string;
    faq: string;
    download: string;
    downloadSub: string;
  };
  hero: {
    title: string;
    subtitleBefore: string;
    subtitleBold: string;
    subtitleAfter: string;
    trio: [string, string, string];
    primaryCta: string;
    metaNote: string;
    sandbox: {
      badge: string;
      statusActive: string;
      statusPaused: string;
      placeholder: string;
      trySample: string;
      clear: string;
      sampleText: string;
      hint: string;
    };
    tray: {
      active: string;
      paused: string;
      togglePause: string;
      toggleResume: string;
      testWindow: string;
      autostart: string;
    };
  };
  metrics: {
    value: string;
    label: string;
  }[];
  promo: {
    title: string;
    subtitle: string;
    downloadLabel: string;
    downloadTop: string;
    githubLabel: string;
    githubTop: string;
    securityBefore: string;
    securityLink: string;
    securityAfter: string;
  };
  why: {
    badge: string;
    title: string;
    subtitle: string;
    cards: {
      title: string;
      description: string;
    }[];
  };
  alphabet: {
    badge: string;
    title: string;
    subtitle: string;
    items: AlphabetCardData[];
  };
  howItWorks: {
    badge: string;
    title: string;
    subtitle: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  finalCta: {
    title: string;
    subtitle: string;
    button: string;
    caption: string;
  };
  footer: {
    tagline: string;
    rights: string;
    credit: string;
    telegramLabel: string;
    githubLabel: string;
  };
}

export const COPY: Record<Lang, SiteCopy> = {
  uz: {
    nav: {
      features: "Imkoniyatlar",
      alphabet: "Yangi alifbo",
      demo: "Video",
      howItWorks: "Qanday ishlaydi",
      faq: "FAQ",
      download: "Yuklab olish",
      downloadSub: "Windows 10/11",
    },
    hero: {
      title: "Yangi alifboda yozish endi oson!",
      subtitleBefore: "Telegram, Word, brauzer yoki bloknot — qayerda yozmang, ",
      subtitleBold: "Azamat Klaviatura",
      subtitleAfter: " matningizni bir zumda yangi alifboga almashtiradi.",
      trio: ["Tez", "Xavfsiz", "Bepul"],
      primaryCta: "Dasturni yuklash",
      metaNote: "Windows 10 / 11 · 100% bepul va ochiq kodli",
      sandbox: {
        badge: "Jonli sinov oynasi",
        statusActive: "Faol",
        statusPaused: "Pauzada",
        placeholder: "Shu yerda yozib sinab ko'ring: o'zbekiston, shahar, g'alaba, chiroyli...",
        trySample: "Namuna matn",
        clear: "Tozalash",
        sampleText: "O'zbekiston shaharlari g'oyat chiroyli!",
        hint: "o', g', sh, ch yozing — darhol ö, ğ, ş, ç ga aylanadi",
      },
      tray: {
        active: "Azamat Klaviatura: Faol",
        paused: "Azamat Klaviatura: Pauza",
        togglePause: "Vaqtincha to'xtatish (Pauza)",
        toggleResume: "Qayta yoqish (Faol)",
        testWindow: "Sinov oynasini ochish...",
        autostart: "Windows bilan birga ishga tushish",
      },
    },
    metrics: [
      { value: "4 ta harf", label: "o' → ö, g' → ğ, sh → ş, ch → ç" },
      { value: "100% Bepul", label: "Ochiq kodli va xavfsiz dastur" },
      { value: "Windows 10/11", label: "Istalgan dasturda ishlaydi" },
    ],
    promo: {
      title: "Dastur qanday ishlashini ko'ring.",
      subtitle:
        "Bir marta o'rnating va barcha dasturlarda — Telegram, Word, brauzer hamda bloknotda — yangi o'zbek alifbosida bemalol yozing.",
      downloadTop: "Windows 10 / 11",
      downloadLabel: "Azamat-klaviatura.exe",
      githubTop: "Ochiq manba kodi",
      githubLabel: "GitHub sahifasi",
      securityBefore: "*dastur 100% xavfsiz va uni ochiq kodini ",
      securityLink: "github sahifada",
      securityAfter: " ko'rishingiz mumkin",
    },
    why: {
      badge: "Imkoniyatlar",
      title: "Nega aynan Azamat Klaviatura?",
      subtitle:
        "Kundalik ishingizga xalaqit bermaydigan, aqlli va engil Windows dasturi bilan yangi alifboga soniyalarda o'ting.",
      cards: [
        {
          title: "Istalgan dasturda ishlaydi",
          description:
            "Telegram, Microsoft Word, brauzerlar, Excel va Bloknot — Windows'dagi barcha oynalarda bir zumda ishlaydi.",
        },
        {
          title: "Orqa fonda jimgina ishlaydi",
          description:
            "Tray rejimida xalaqit bermaydi, kompyuter yoqilganda avtomatik ishga tushadi va istalgan payt pauza qilish mumkin.",
        },
        {
          title: "Aqlli xotira va Kirill himoyasi",
          description:
            "Backspace bilan xatoni o'chirsangiz ham to'g'ri almashtiradi, barcha tutuq belgilarini (' ` ’ ʻ) tushunadi va ruscha so'zlarni buzmaydi.",
        },
      ],
    },
    alphabet: {
      badge: "Yangi alifbo",
      title: "Barcha 4 ta yangi harf avtomatik almashtiriladi",
      subtitle:
        "Kichik va katta harflar birdek aniq ishlaydi — qo'shimcha tugma bosish yoki klaviatura tilini o'zgartirish shart emas.",
      items: [
        {
          id: "purple",
          from: "o'",
          to: "ö",
          upperFrom: "O'",
          upperTo: "Ö",
          title: "o' → ö  va  O' → Ö",
          description:
            "Tutuq belgisining barcha turlarini (' , ` , ’ , ʻ) taniydi. Oddiy o' yozishingiz bilan darhol ö ga aylanadi.",
          examples: [
            ["O'zbekiston", "Özbekiston"],
            ["o'qish", "öqiş"],
          ],
          sampleInput: "O'zbekiston yoshlari o'qishga intiladi",
          ctaLabel: "Sinab ko'rish",
        },
        {
          id: "blue",
          from: "g'",
          to: "ğ",
          upperFrom: "G'",
          upperTo: "Ğ",
          title: "g' → ğ  va  G' → Ğ",
          description:
            "Kichik g' ham, katta G' ham avtomatik ğ / Ğ harfiga o'tadi. Barcha apostrof belgilari to'liq qo'llab-quvvatlanadi.",
          examples: [
            ["g'alaba", "ğalaba"],
            ["G'afur", "Ğafur"],
          ],
          sampleInput: "G'oyat go'zal g'alaba muborak!",
          ctaLabel: "Sinab ko'rish",
        },
        {
          id: "orange",
          from: "sh",
          to: "ş",
          upperFrom: "Sh / SH",
          upperTo: "Ş",
          title: "sh → ş  va  Sh / SH → Ş",
          description:
            "Ikki harfli sh birikmasi bir zumda ş harfiga aylanadi. Katta Sh va SH ham mos ravishda Ş ga o'zgaradi.",
          examples: [
            ["shahar", "şahar"],
            ["Toshkent", "Toşkent"],
          ],
          sampleInput: "Toshkent shahri kundan-kunga yashnamoqda",
          ctaLabel: "Sinab ko'rish",
        },
        {
          id: "green",
          from: "ch",
          to: "ç",
          upperFrom: "Ch / CH",
          upperTo: "Ç",
          title: "ch → ç  va  Ch / CH → Ç",
          description:
            "Har qanday matnda ch birikmasini darhol ç ga, Ch va CH ni esa Ç ga almashtiradi. Backspace bilan tuzatishda ham adashmaydi.",
          examples: [
            ["chiroyli", "çiroyli"],
            ["Chorsu", "Çorsu"],
          ],
          sampleInput: "Chorsuda chiroyli choyxonalar ko'p",
          ctaLabel: "Sinab ko'rish",
        },
      ],
    },
    howItWorks: {
      badge: "Qanday ishlaydi",
      title: "4 ta oddiy qadamda boshlang",
      subtitle:
        "Murakkab sozlamalar yo'q — yuklab oling, ishga tushiring va yangi alifboda yozishni boshlang.",
      steps: [
        {
          title: "Dasturni yuklab oling",
          description: "Windows 10 yoki 11 uchun rasmiy Azamat-klaviatura.exe faylini yuklang.",
        },
        {
          title: "Bir marta ishga tushiring",
          description: "Faylni oching — dastur darhol kompyuterning orqa fonida (tray) ishga tushadi.",
        },
        {
          title: "Odatdagidek yozing",
          description: "Telegram, Word, brauzer yoki bloknotda o', g', sh, ch yozsangiz kifoya.",
        },
        {
          title: "Istalgan payt boshqaring",
          description: "Pastki o'ng burchakdagi menyu orqali pauza qiling, qayta yoqing yoki avtoyuklanishni sozlang.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Ko'p beriladigan savollar",
      subtitle: "Dastur xavfsizligi, imkoniyatlari va ishlatish tartibi haqida eng muhim javoblar.",
      items: [
        {
          q: "Dastur kompyuterim uchun xavfsizmi?",
          a: "Ha, 100% xavfsiz. Dastur butunlay ochiq kodli (Open Source) bo'lib, uning to'liq C# manba kodini GitHub sahifamizda tekshirishingiz mumkin. Internetga hech qanday ma'lumot yubormaydi.",
        },
        {
          q: "Qaysi dasturlarda va Windows versiyalarida ishlaydi?",
          a: "Windows 10 va Windows 11 tizimlarida ishlaydi. Telegram, Microsoft Word, Excel, Chrome, Edge, Bloknot va boshqa istalgan matn kiritish maydonida ishlayveradi.",
        },
        {
          q: "Kirill (ruscha) klaviaturada yozganda xalaqit bermaydimi?",
          a: "Yo'q. Azamat Klaviatura faqat lotin klaviaturasidagi mos birikmalarni qayta ishlaydi va kirill alifbosida ruscha yoki o'zbekcha yozayotganingizda so'zlarni umuman buzmaydi.",
        },
        {
          q: "Tutuq belgisining qaysi turlarini qo'llab-quvvatlaydi?",
          a: "Barcha keng tarqalgan tutuq belgilarini: standart ('), tilda yonidagi (`), egri (’) hamda (ʻ) belgilarini tushunadi. Shuningdek, aqlli xotira tufayli Backspace bilan xatoni o'chirsangiz ham to'g'ri almashtirishda davom etadi.",
        },
        {
          q: "Dasturni vaqtincha to'xtatish yoki yopish qanday amalga oshiriladi?",
          a: "Ekranning pastki o'ng burchagidagi (soat yonidagi tray) Azamat Klaviatura belgisini o'ng tugma bilan bosing. U yerdan pauza qilish, qayta yoqish, sinov oynasini ochish, avtoyuklanishni boshqarish yoki dasturdan chiqish mumkin.",
        },
      ],
    },
    finalCta: {
      title: "Yangi alifboda yozishni hoziroq boshlang!",
      subtitle:
        "Azamat Klaviaturani bepul yuklab oling va Windows kompyuteringizda o' → ö, g' → ğ, sh → ş, ch → ç harflarini avtomatik yozing.",
      button: "Dasturni yuklash",
      caption: "Windows 10 / 11 · Bepul · Ochiq kodli",
    },
    footer: {
      tagline:
        "Windows uchun yangi o'zbek alifbosiga avtomatik almashtirgich. Sodda. Tez. Ishonchli.",
      rights: "Azamat Raximov. Barcha huquqlar himoyalangan.",
      credit: "Ochiq kodli loyiha — Windows 10 / 11 uchun yaratilgan.",
      telegramLabel: "Telegram: @azamat_442",
      githubLabel: "GitHub repozitoriy",
    },
  },

  en: {
    nav: {
      features: "Features",
      alphabet: "New Alphabet",
      demo: "Demo",
      howItWorks: "How it works",
      faq: "FAQ",
      download: "Download",
      downloadSub: "Windows 10/11",
    },
    hero: {
      title: "Typing in the new alphabet is now easy!",
      subtitleBefore: "Telegram, Word, browser or Notepad — wherever you type, ",
      subtitleBold: "Azamat Klaviatura",
      subtitleAfter: " instantly converts your text to the new Uzbek alphabet.",
      trio: ["Fast", "Safe", "Free"],
      primaryCta: "Download the app",
      metaNote: "Windows 10 / 11 · 100% Free & Open Source",
      sandbox: {
        badge: "Live interactive preview",
        statusActive: "Active",
        statusPaused: "Paused",
        placeholder: "Try typing here: o'zbekiston, shahar, g'alaba, chiroyli...",
        trySample: "Try sample",
        clear: "Clear",
        sampleText: "O'zbekiston shaharlari g'oyat chiroyli!",
        hint: "Type o', g', sh, ch — they instantly turn into ö, ğ, ş, ç",
      },
      tray: {
        active: "Azamat Klaviatura: Active",
        paused: "Azamat Klaviatura: Paused",
        togglePause: "Pause temporarily",
        toggleResume: "Resume conversion",
        testWindow: "Open test window...",
        autostart: "Start automatically with Windows",
      },
    },
    metrics: [
      { value: "4 Letters", label: "o' → ö, g' → ğ, sh → ş, ch → ç" },
      { value: "100% Free", label: "Open-source & privacy-first" },
      { value: "Windows 10/11", label: "Works in any desktop app" },
    ],
    promo: {
      title: "See how it works in seconds.",
      subtitle:
        "Install once and type effortlessly in the new Uzbek alphabet inside Telegram, Microsoft Word, browsers, and Notepad.",
      downloadTop: "Download for Windows 10/11",
      downloadLabel: "Azamat-klaviatura.exe",
      githubTop: "Inspect source code",
      githubLabel: "View on GitHub",
      securityBefore: "*the app is 100% safe and you can inspect its open source code on the ",
      securityLink: "GitHub page",
      securityAfter: "",
    },
    why: {
      badge: "Features",
      title: "Why Choose Azamat Klaviatura?",
      subtitle:
        "A lightweight, intelligent Windows tray utility built to stay out of your way while you type.",
      cards: [
        {
          title: "Works in any app",
          description:
            "Telegram, Microsoft Word, web browsers, Excel, and Notepad — converts text seamlessly everywhere on Windows.",
        },
        {
          title: "Quietly runs in the tray",
          description:
            "Sits unobtrusively in your system tray, launches automatically with Windows, and pauses in one click anytime.",
        },
        {
          title: "Smart memory & Cyrillic safe",
          description:
            "Keeps converting accurately even after Backspace fixes, understands every apostrophe (' ` ’ ʻ), and never breaks Russian words.",
        },
      ],
    },
    alphabet: {
      badge: "New Alphabet",
      title: "All Four Core Letters Converted Automatically",
      subtitle:
        "Both lowercase and uppercase letters convert instantly — no extra keyboard layouts or hotkeys to memorize.",
      items: [
        {
          id: "purple",
          from: "o'",
          to: "ö",
          upperFrom: "O'",
          upperTo: "Ö",
          title: "o' → ö  and  O' → Ö",
          description:
            "Recognizes every apostrophe variant (' , ` , ’ , ʻ). Just type o' normally and get ö immediately.",
          examples: [
            ["O'zbekiston", "Özbekiston"],
            ["o'qish", "öqiş"],
          ],
          sampleInput: "O'zbekiston yoshlari o'qishga intiladi",
          ctaLabel: "Try it live",
        },
        {
          id: "blue",
          from: "g'",
          to: "ğ",
          upperFrom: "G'",
          upperTo: "Ğ",
          title: "g' → ğ  and  G' → Ğ",
          description:
            "Automatically converts lowercase g' and uppercase G' into ğ / Ğ with full support for all apostrophe keys.",
          examples: [
            ["g'alaba", "ğalaba"],
            ["G'afur", "Ğafur"],
          ],
          sampleInput: "G'oyat go'zal g'alaba muborak!",
          ctaLabel: "Try it live",
        },
        {
          id: "orange",
          from: "sh",
          to: "ş",
          upperFrom: "Sh / SH",
          upperTo: "Ş",
          title: "sh → ş  and  Sh / SH → Ş",
          description:
            "Turns the two-letter sh digraph into ş on the fly, preserving capitalization for Sh and SH as Ş.",
          examples: [
            ["shahar", "şahar"],
            ["Toshkent", "Toşkent"],
          ],
          sampleInput: "Toshkent shahri kundan-kunga yashnamoqda",
          ctaLabel: "Try it live",
        },
        {
          id: "green",
          from: "ch",
          to: "ç",
          upperFrom: "Ch / CH",
          upperTo: "Ç",
          title: "ch → ç  and  Ch / CH → Ç",
          description:
            "Converts ch to ç and Ch / CH to Ç effortlessly in any window, even after fixing typos with Backspace.",
          examples: [
            ["chiroyli", "çiroyli"],
            ["Chorsu", "Çorsu"],
          ],
          sampleInput: "Chorsuda chiroyli choyxonalar ko'p",
          ctaLabel: "Try it live",
        },
      ],
    },
    howItWorks: {
      badge: "How it works",
      title: "Up and Running in 4 Simple Steps",
      subtitle:
        "Zero complex setup — download the lightweight executable, launch it once, and start typing.",
      steps: [
        {
          title: "Download the app",
          description: "Grab the official Azamat-klaviatura.exe release for Windows 10 or 11.",
        },
        {
          title: "Launch once",
          description: "Open the file — it immediately starts running quietly in your system tray.",
        },
        {
          title: "Type naturally",
          description: "Type o', g', sh, and ch in Telegram, Word, browsers, or Notepad as usual.",
        },
        {
          title: "Control from tray",
          description: "Right-click the bottom-right tray icon anytime to pause, resume, or toggle autostart.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about security, compatibility, and daily usage.",
      items: [
        {
          q: "Is Azamat Klaviatura safe to run on my PC?",
          a: "Yes, 100% safe. It is completely open-source — you can audit the entire C# source code on GitHub. It runs strictly locally and sends zero data over the internet.",
        },
        {
          q: "Which Windows versions and apps are supported?",
          a: "It supports Windows 10 and Windows 11 and works inside any desktop application: Telegram, Microsoft Word, Excel, Chrome, Edge, Notepad, and more.",
        },
        {
          q: "Will it interfere when I type Russian on a Cyrillic layout?",
          a: "Never. Azamat Klaviatura only transforms matching Latin sequences and never breaks Russian or Cyrillic words.",
        },
        {
          q: "Which apostrophe keys does it recognize?",
          a: "It recognizes every common apostrophe: straight ('), backtick (`), curly (’), and modifier letter (ʻ). Smart memory also keeps conversions accurate after Backspace edits.",
        },
        {
          q: "How do I pause, resume, or disable autostart?",
          a: "Right-click the Azamat Klaviatura icon in the bottom-right Windows system tray near the clock to pause/resume, open the test window, toggle autostart, or exit.",
        },
      ],
    },
    finalCta: {
      title: "Ready to Type in the New Alphabet?",
      subtitle:
        "Download Azamat Klaviatura for free and automatically convert o' → ö, g' → ğ, sh → ş, ch → ç across Windows.",
      button: "Download the app",
      caption: "Windows 10 / 11 · Free · Open Source",
    },
    footer: {
      tagline:
        "Automatic new Uzbek alphabet converter for Windows. Simple. Fast. Reliable.",
      rights: "Azamat Raximov. All rights reserved.",
      credit: "Open-source utility built for Windows 10 / 11.",
      telegramLabel: "Telegram: @azamat_442",
      githubLabel: "GitHub Repository",
    },
  },

  ru: {
    nav: {
      features: "Возможности",
      alphabet: "Новый алфавит",
      demo: "Видео",
      howItWorks: "Как работает",
      faq: "FAQ",
      download: "Скачать",
      downloadSub: "Windows 10/11",
    },
    hero: {
      title: "Писать на новом алфавите теперь легко!",
      subtitleBefore: "Telegram, Word, браузер или блокнот — где бы вы ни писали, ",
      subtitleBold: "Azamat Klaviatura",
      subtitleAfter: " мгновенно переводит текст на новый узбекский алфавит.",
      trio: ["Быстро", "Безопасно", "Бесплатно"],
      primaryCta: "Скачать программу",
      metaNote: "Windows 10 / 11 · 100% бесплатно и с открытым кодом",
      sandbox: {
        badge: "Интерактивная проверка",
        statusActive: "Активно",
        statusPaused: "Пауза",
        placeholder: "Попробуйте набрать здесь: o'zbekiston, shahar, g'alaba, chiroyli...",
        trySample: "Пример текста",
        clear: "Очистить",
        sampleText: "O'zbekiston shaharlari g'oyat chiroyli!",
        hint: "Введите o', g', sh, ch — они сразу станут ö, ğ, ş, ç",
      },
      tray: {
        active: "Azamat Klaviatura: Активно",
        paused: "Azamat Klaviatura: Пауза",
        togglePause: "Временно приостановить (Пауза)",
        toggleResume: "Возобновить работу",
        testWindow: "Открыть окно проверки...",
        autostart: "Автозапуск вместе с Windows",
      },
    },
    metrics: [
      { value: "4 буквы", label: "o' → ö, g' → ğ, sh → ş, ch → ç" },
      { value: "100% Бесплатно", label: "Открытый код и безопасность" },
      { value: "Windows 10/11", label: "Работает в любой программе" },
    ],
    promo: {
      title: "Посмотрите, как это работает.",
      subtitle:
        "Запустите один раз и свободно печатайте на новом узбекском алфавите в Telegram, Microsoft Word, браузере и блокноте.",
      downloadTop: "Скачать для Windows 10/11",
      downloadLabel: "Azamat-klaviatura.exe",
      githubTop: "Открытый исходный код",
      githubLabel: "Открыть GitHub",
      securityBefore: "*программа на 100% безопасна — её открытый исходный код доступен на ",
      securityLink: "странице GitHub",
      securityAfter: "",
    },
    why: {
      badge: "Возможности",
      title: "Почему Azamat Klaviatura?",
      subtitle:
        "Лёгкая и умная утилита для Windows, которая незаметно помогает каждый день и не мешает работе.",
      cards: [
        {
          title: "Работает абсолютно везде",
          description:
            "Telegram, Microsoft Word, браузеры, Excel и Блокнот — мгновенная замена в любом приложении Windows.",
        },
        {
          title: "Тихо работает в трее",
          description:
            "Не мешает в системном трее, запускается автоматически вместе с Windows и ставится на паузу в один клик.",
        },
        {
          title: "Умная память и защита кириллицы",
          description:
            "Корректно заменяет даже после исправления через Backspace, понимает все виды апострофа (' ` ’ ʻ) и не портит русские слова.",
        },
      ],
    },
    alphabet: {
      badge: "Новый алфавит",
      title: "Все 4 новые буквы заменяются автоматически",
      subtitle:
        "Строчные и заглавные буквы работают одинаково точно — без переключения раскладки и лишних клавиш.",
      items: [
        {
          id: "purple",
          from: "o'",
          to: "ö",
          upperFrom: "O'",
          upperTo: "Ö",
          title: "o' → ö  и  O' → Ö",
          description:
            "Понимает любые виды апострофа (' , ` , ’ , ʻ). Просто наберите o' как обычно — и сразу получите ö.",
          examples: [
            ["O'zbekiston", "Özbekiston"],
            ["o'qish", "öqiş"],
          ],
          sampleInput: "O'zbekiston yoshlari o'qishga intiladi",
          ctaLabel: "Попробовать",
        },
        {
          id: "blue",
          from: "g'",
          to: "ğ",
          upperFrom: "G'",
          upperTo: "Ğ",
          title: "g' → ğ  и  G' → Ğ",
          description:
            "Строчная g' и заглавная G' автоматически превращаются в ğ и Ğ с поддержкой всех вариантов апострофа.",
          examples: [
            ["g'alaba", "ğalaba"],
            ["G'afur", "Ğafur"],
          ],
          sampleInput: "G'oyat go'zal g'alaba muborak!",
          ctaLabel: "Попробовать",
        },
        {
          id: "orange",
          from: "sh",
          to: "ş",
          upperFrom: "Sh / SH",
          upperTo: "Ş",
          title: "sh → ş  и  Sh / SH → Ş",
          description:
            "Сочетание sh моментально заменяется на ş, а заглавные Sh и SH автоматически становятся Ş.",
          examples: [
            ["shahar", "şahar"],
            ["Toshkent", "Toşkent"],
          ],
          sampleInput: "Toshkent shahri kundan-kunga yashnamoqda",
          ctaLabel: "Попробовать",
        },
        {
          id: "green",
          from: "ch",
          to: "ç",
          upperFrom: "Ch / CH",
          upperTo: "Ç",
          title: "ch → ç  и  Ch / CH → Ç",
          description:
            "Мгновенно переводит ch в ç, а Ch и CH в Ç в любом окне — даже если вы исправили опечатку через Backspace.",
          examples: [
            ["chiroyli", "çiroyli"],
            ["Chorsu", "Çorsu"],
          ],
          sampleInput: "Chorsuda chiroyli choyxonalar ko'p",
          ctaLabel: "Попробовать",
        },
      ],
    },
    howItWorks: {
      badge: "Как это работает",
      title: "Начните за 4 простых шага",
      subtitle:
        "Никаких сложных настроек — скачайте, запустите один раз и начните печатать.",
      steps: [
        {
          title: "Скачайте программу",
          description: "Загрузите официальный файл Azamat-klaviatura.exe для Windows 10 или 11.",
        },
        {
          title: "Запустите один раз",
          description: "Откройте файл — программа сразу свернётся в системный трей и начнёт работу.",
        },
        {
          title: "Печатайте как обычно",
          description: "Просто набирайте o', g', sh, ch в Telegram, Word, браузере или блокноте.",
        },
        {
          title: "Управляйте из трея",
          description: "Через меню в правом нижнем углу можно ставить паузу, включать снова и настраивать автозапуск.",
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Часто задаваемые вопросы",
      subtitle: "Всё, что нужно знать о безопасности, совместимости и использовании программы.",
      items: [
        {
          q: "Безопасна ли программа для компьютера?",
          a: "Да, на 100%. Исходный код полностью открыт (Open Source) и доступен на GitHub — вы можете проверить его лично. Программа работает локально и ничего не отправляет в интернет.",
        },
        {
          q: "Какие версии Windows и приложения поддерживаются?",
          a: "Поддерживаются Windows 10 и Windows 11. Программа работает в Telegram, Microsoft Word, Excel, Chrome, Edge, Блокноте и любом другом окне ввода текста.",
        },
        {
          q: "Не мешает ли программа при наборе на русском (кириллице)?",
          a: "Нет. Azamat Klaviatura обрабатывает только нужные латинские сочетания и совершенно не портит русские слова при наборе на кириллице.",
        },
        {
          q: "Какие виды апострофа понимает программа?",
          a: "Все распространённые: обычный ('), обратный (`), типографский (’) и модификатор (ʻ). Благодаря умной памяти замена не сбивается даже после нажатия Backspace.",
        },
        {
          q: "Как поставить на паузу или отключить автозапуск?",
          a: "Нажмите правой кнопкой мыши по значку Azamat Klaviatura в системном трее (в правом нижнем углу рядом с часами), чтобы поставить паузу, открыть окно проверки, управлять автозапуском или выйти.",
        },
      ],
    },
    finalCta: {
      title: "Готовы писать на новом алфавите?",
      subtitle:
        "Скачайте Azamat Klaviatura бесплатно и автоматически печатайте ö, ğ, ş, ç в любой программе на Windows.",
      button: "Скачать программу",
      caption: "Windows 10 / 11 · Бесплатно · Открытый код",
    },
    footer: {
      tagline:
        "Автоматический конвертер на новый узбекский алфавит для Windows. Просто. Быстро. Надёжно.",
      rights: "Azamat Raximov. Все права защищены.",
      credit: "Утилита с открытым исходным кодом для Windows 10 / 11.",
      telegramLabel: "Telegram: @azamat_442",
      githubLabel: "Репозиторий GitHub",
    },
  },
};
