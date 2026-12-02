import type { Lang } from "@/components/language-switcher";

export interface SiteCopy {
  nav: {
    demo: string;
    features: string;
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
    videoTitle: string;
    videoBadge: string;
    securityBefore: string;
    securityLink: string;
    securityAfter: string;
  };
  metrics: {
    value: string;
    label: string;
  }[];
  promo: {
    title: string;
    subtitle: string;
    downloadTop: string;
    downloadLabel: string;
    githubTop: string;
    githubLabel: string;
    trayTitle: string;
    trayActive: string;
    trayPause: string;
    trayTest: string;
    trayAutostart: string;
    trayExit: string;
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
      demo: "Video",
      features: "Imkoniyatlar",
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
      videoTitle: "Dastur qanday ishlaydi",
      videoBadge: "Demo video",
      securityBefore: "*dastur 100% xavfsiz va uni ochiq kodini ",
      securityLink: "github sahifada",
      securityAfter: " ko'rishingiz mumkin",
    },
    metrics: [
      { value: "4 ta harf", label: "o' → ö, g' → ğ, sh → ş, ch → ç" },
      { value: "100% Bepul", label: "Ochiq kodli va xavfsiz dastur" },
      { value: "Windows 10/11", label: "Istalgan dasturda ishlaydi" },
    ],
    promo: {
      title: "Bir marta o'rnating — hamma joyda ishlaydi.",
      subtitle:
        "Kompyuterning orqa fonida (tray rejimida) jimgina ishlaydi, barcha tutuq belgilarini (' ` ’ ʻ) tushunadi va kirill yozuvini buzmaydi.",
      downloadTop: "Windows 10 / 11",
      downloadLabel: "Azamat-klaviatura.exe",
      githubTop: "Ochiq manba kodi",
      githubLabel: "GitHub sahifasi",
      trayTitle: "Azamat Klaviatura",
      trayActive: "Azamat Klaviatura: Faol",
      trayPause: "Vaqtincha to'xtatish (Pauza)",
      trayTest: "Sinov oynasini ochish...",
      trayAutostart: "Windows bilan birga ishga tushish",
      trayExit: "Chiqish (Yopish)",
    },
    why: {
      badge: "Imkoniyatlar",
      title: "Nega aynan Azamat Klaviatura?",
      subtitle:
        "Kundalik ishingizga xalaqit bermaydigan, aqlli va yengil Windows dasturi bilan yangi alifboga soniyalarda o'ting.",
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
            "Backspace bilan xatoni o'chirsangiz ham to'g'ri almashtiradi, katta harflar (Ö, Ğ, Ş, Ç) va barcha tutuq belgilarini (' ` ’ ʻ) tushunadi, ruscha so'zlarni buzmaydi.",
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
          description:
            "Pastki o'ng burchakdagi menyu orqali pauza qiling, qayta yoqing yoki avtoyuklanishni sozlang.",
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
      demo: "Demo",
      features: "Features",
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
      videoTitle: "How it works",
      videoBadge: "Demo video",
      securityBefore: "*the app is 100% safe and you can inspect its open source code on the ",
      securityLink: "GitHub page",
      securityAfter: "",
    },
    metrics: [
      { value: "4 Letters", label: "o' → ö, g' → ğ, sh → ş, ch → ç" },
      { value: "100% Free", label: "Open-source & privacy-first" },
      { value: "Windows 10/11", label: "Works in any desktop app" },
    ],
    promo: {
      title: "Install once — works everywhere on Windows.",
      subtitle:
        "Runs quietly in your system tray, recognizes every apostrophe type (' ` ’ ʻ), and never breaks Russian words on a Cyrillic keyboard.",
      downloadTop: "Download for Windows 10/11",
      downloadLabel: "Azamat-klaviatura.exe",
      githubTop: "Inspect source code",
      githubLabel: "View on GitHub",
      trayTitle: "Azamat Klaviatura",
      trayActive: "Azamat Klaviatura: Active",
      trayPause: "Pause temporarily",
      trayTest: "Open test window...",
      trayAutostart: "Start automatically with Windows",
      trayExit: "Exit",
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
            "Keeps converting accurately after Backspace fixes, handles capitals (Ö, Ğ, Ş, Ç) and all apostrophes (' ` ’ ʻ), and never breaks Russian words.",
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
          description:
            "Right-click the bottom-right tray icon anytime to pause, resume, or toggle autostart.",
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
      tagline: "Automatic new Uzbek alphabet converter for Windows. Simple. Fast. Reliable.",
      rights: "Azamat Raximov. All rights reserved.",
      credit: "Open-source utility built for Windows 10 / 11.",
      telegramLabel: "Telegram: @azamat_442",
      githubLabel: "GitHub Repository",
    },
  },

  ru: {
    nav: {
      demo: "Видео",
      features: "Возможности",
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
      videoTitle: "Как это работает",
      videoBadge: "Демо-видео",
      securityBefore: "*программа на 100% безопасна — её открытый исходный код доступен на ",
      securityLink: "странице GitHub",
      securityAfter: "",
    },
    metrics: [
      { value: "4 буквы", label: "o' → ö, g' → ğ, sh → ş, ch → ç" },
      { value: "100% Бесплатно", label: "Открытый код и безопасность" },
      { value: "Windows 10/11", label: "Работает в любой программе" },
    ],
    promo: {
      title: "Запустите один раз — работает везде.",
      subtitle:
        "Тихо сидит в системном трее Windows, понимает все виды апострофа (' ` ’ ʻ) и совершенно не портит русские слова на кириллице.",
      downloadTop: "Скачать для Windows 10/11",
      downloadLabel: "Azamat-klaviatura.exe",
      githubTop: "Открытый исходный код",
      githubLabel: "Открыть GitHub",
      trayTitle: "Azamat Klaviatura",
      trayActive: "Azamat Klaviatura: Активно",
      trayPause: "Временно приостановить (Пауза)",
      trayTest: "Открыть окно проверки...",
      trayAutostart: "Автозапуск вместе с Windows",
      trayExit: "Выход",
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
            "Корректно заменяет даже после Backspace, поддерживает заглавные (Ö, Ğ, Ş, Ç) и все виды апострофа (' ` ’ ʻ), не портит русские слова.",
        },
      ],
    },
    howItWorks: {
      badge: "Как это работает",
      title: "Начните за 4 простых шага",
      subtitle: "Никаких сложных настроек — скачайте, запустите один раз и начните печатать.",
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
          description:
            "Через меню в правом нижнем углу можно ставить паузу, включать снова и настраивать автозапуск.",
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
