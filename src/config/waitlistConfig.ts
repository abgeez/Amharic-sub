export const DOWNLOAD_URL =
  'https://pub-a557fbd8062e4b4ea0a94914d8ac9862.r2.dev/AmharicSubs_Setup.exe';
export const ASSETS = 'https://pub-a557fbd8062e4b4ea0a94914d8ac9862.r2.dev/';

export const TELEGRAM_BOT_URL = 'https://t.me/AmharicSubsBot';
export const TELEGRAM_SUPPORT_URL = 'https://t.me/AmharicSubsSupportBot';

export const ASSET_URLS = {
  logo: ASSETS + 'logo_2048.png',
  favicon: ASSETS + 'AmharicSubs_icon_512.png',
  panelSubtitles: ASSETS + 'panel_subtitles.png',
  panelTranslate: ASSETS + 'panel_translate.png',
  panelSilence: ASSETS + 'panel_silence.png',
  panelSettings: ASSETS + 'panel_settings.png',
  payTelebirr: ASSETS + 'pay_example_telebirr.png',
  payCbe: ASSETS + 'pay_example_cbe.png',
};

export const CONTENT = {
  am: {
    nav: {
      features: 'ባህሪያት',
      pricing: 'ዋጋ',
      faq: 'ጥያቄዎች',
      download: 'Download',
    },
    hero: {
      badge: 'Adobe Premiere Pro Plugin · Windows',
      headline: 'የአማርኛ Subtitle በደቂቃዎች — በPremiere Pro ውስጥ',
      description:
        'AI ቪዲዮዎን ያዳምጣል፣ ይጽፋል፣ captions በቀጥታ timeline ላይ ያስቀምጣል። አማርኛ፣ Afaan Oromoo፣ ትግርኛ እና English።',
      downloadBtn: '⬇ Download for Windows',
      buyBtn: 'Telegram ላይ ይግዙ',
      subText: 'Windows 10/11 · Premiere Pro 2023+ · 3 ቀን በነፃ ይሞክሩ',
      fileDetails: 'AmharicSubs_Setup.exe · 3.5 MB · Windows 10/11',
      mobileWarning:
        'ፕለጊኑ የሚሰራው በWindows ኮምፒውተር ላይ ነው – ሊንኩን ለኮምፒውተርዎ ያስቀምጡ',
      copyLinkBtn: 'ሊንክ ኮፒ አድርግ',
      linkCopied: 'ሊንኩ ተኮርጇል ✓',
    },
    features: {
      title: 'ቁልፍ ባህሪያት',
      subtitle: 'ለሰነድ፣ ዩቲዩብ እና ፊልም አዘጋጆች የተሰራ ኃይለኛ የ Premiere Pro ፕለጊን',
      items: [
        {
          title: 'Subtitle በAI',
          desc: 'አማርኛ፣ Oromo፣ ትግርኛ እና English በድምፅ ማወቂያ በሰንኮንዶች ያዘጋጁ።',
        },
        {
          title: 'ትክክለኛ ጊዜ',
          desc: 'captions ከድምፁ ጋር በትክክል ይገጥማሉ (Timecode sync)።',
        },
        {
          title: 'ትርጉም',
          desc: 'subtitleን ከአንዱ ቋንቋ ወደ ሌላው በቀላሉ መተርጎም ይችላሉ።',
        },
        {
          title: 'ዝምታ ማስወገጃ',
          desc: 'በቪዲዮው ውስጥ ፀጥታ ያለባቸውን (silence) ቦታዎች በፍጥነት ያገኛል/ያጸዳል።',
        },
        {
          title: 'Offline አማርኛ',
          desc: 'ያለ ኢንተርኔት (locally) በአማርኛ መስራት ይችላሉ።',
        },
        {
          title: 'የራስዎ ቅርፅ',
          desc: 'የመስመር ርዝመትና 1 ወይም 2 መስመር እንዲሆን በምርጫዎ ያስተካክሉ።',
        },
      ],
    },
    howItWorks: {
      title: 'እንዴት እንደሚሰራ',
      subtitle: 'በ3 ቀላል እርምጃዎች ጀምር',
      steps: [
        {
          step: '01',
          title: 'ያውርዱና ይጫኑ',
          desc: 'Setup ፋይሉን አውርደው በኮምፒውተርዎ ይጫኑ።',
        },
        {
          step: '02',
          title: 'Premiere ውስጥ ይክፈቱ',
          desc: 'Premiere › Window › Extensions › Amharic Subs ይምረጡ።',
        },
        {
          step: '03',
          title: 'Captions ይፍጠሩ',
          desc: '"Generate subtitles" ይጫኑ › ቅርፁን ይምረጡ › "Create captions".',
        },
      ],
    },
    screenshots: {
      title: 'የፕለጊኑ ገጽታዎች',
      subtitle: 'ቀላል እና ዘመናዊ የ Premiere Pro ፓነል',
      items: [
        {
          img: ASSET_URLS.panelSubtitles,
          caption: '1. Subtitles & Timelines – ቋንቋ ይምረጡና ጽሁፍ ያመንጩ',
        },
        {
          img: ASSET_URLS.panelTranslate,
          caption: '2. Translation – ጽሁፍን ወደ ተለያዩ ቋንቋዎች መተርጎም',
        },
        {
          img: ASSET_URLS.panelSilence,
          caption: '3. Silence Remover – የጸጥታ ቦታዎችን ማስተካከል',
        },
        {
          img: ASSET_URLS.panelSettings,
          caption: '4. Settings & Activation – የቁልፍ ማግበር እና ምርጫዎች',
        },
      ],
    },
    pricing: {
      title: 'ቀላል እና ግልጽ ዋጋ',
      badge: '3 ቀን በነፃ – ክፍያ አይጠየቅም',
      price: '400 ብር',
      per: 'አንድ ጊዜ ክፍያ · ለአንድ ኮምፒውተር',
      features: [
        'ሁሉም ባህሪያት ተካትተዋል',
        'Offline አማርኛ ሁነታ',
        'ነፃ ዝማኔዎች (Free Updates)',
        'Telegram የቴክኒክ ድጋፍ',
      ],
      buyBtn: 'Telegram ላይ ይግዙ',
      paymentNote: 'ክፍያ፦ ቴሌብር ወይም ንግድ ባንክ (CBE)',
    },
    howToPay: {
      title: 'እንዴት እንደሚከፍሉ',
      subtitle: 'በ3 ደቂቃ ውስጥ ቁልፍዎን ያግኙ',
      steps: [
        {
          num: '1',
          title: 'በቴሌብር ወይም በንግድ ባንክ ይክፈሉ',
          desc: 'ከታች ያሉትን የሂሳብ ቁጥሮች በመጠቀም ክፍያውን ይፈጽሙ።',
        },
        {
          num: '2',
          title: 'ቁጥሩን ለቦቱ ይላኩ',
          desc: 'የግብይት ቁጥሩን ለ @AmharicSubsBot ይላኩ (ንግድ ባንክ ሲጠየቁ የሂሳብ ቁጥርዎ የመጨረሻ 4 አሃዞች)።',
        },
        {
          num: '3',
          title: 'ቁልፉን ያስገቡ',
          desc: 'የፈቃድ ቁልፍ (License Key) ያገኛሉ › Settings › Activate ይበሉ።',
        },
      ],
      telebirrLabel: 'ቴሌብር (Telebirr)',
      cbeLabel: 'ንግድ ባንክ (CBE)',
    },
    installHelp: {
      title: 'የመጫኛ እርዳታ',
      tipTitle: "Windows 'protected your PC' ካለ፦",
      tipDesc: 'More info የሚለውን በመጫን Run anyway የሚለውን ይምረጡ።',
      stepsTitle: 'የመጫኛ ቅደም ተከተል፦',
      steps: [
        'Adobe Premiere Pro መዘጋቱን ያረጋግጡ',
        'AmharicSubs_Setup.exe ን ያስኪዱ',
        'Online ወይም Online + Offline ሞጁል ይምረጡ',
        'Install በማድረግ ጨርሱ',
      ],
    },
    faq: {
      title: 'ተደጋጋሚ ጥያቄዎች',
      items: [
        {
          q: 'Gemini API key ምንድነው?',
          a: 'ነፃ ነው፤ በGmail ከ aistudio.google.com/apikey በ2 ደቂቃ ማግኘት ይችላሉ። Offline ሁነታ ሲጠቀሙ ግን key አያስፈልገውም።',
        },
        {
          q: 'ያለ ኢንተርኔት ይሰራል?',
          a: 'አዎ፣ Offline አማርኛ ሞጁሉን አንድ ጊዜ ካወረዱ በኋላ ያለ ኢንተርኔት ሙሉ በሙሉ መስራት ይችላሉ።',
        },
        {
          q: 'Mac ላይ ይሰራል?',
          a: 'ለአሁኑ Windows (10/11) ብቻ የተሰራ ነው።',
        },
        {
          q: 'ቁልፉን ወደ ሌላ ኮምፒውተር ማዛወር ይቻላል?',
          a: 'አዎ፣ አስፈላጊ ሲሆን @AmharicSubsSupportBot ን በማነጋገር ማዛወር ይችላሉ።',
        },
        {
          q: 'ሌላ ችግር ቢያጋጥመኝ የዴት እረዳት አገኛለሁ?',
          a: 'በማንኛውም ሰዓት @AmharicSubsSupportBot ን ማነጋገር ይችላሉ።',
        },
      ],
    },
    finalBand: {
      title: 'ዛሬውኑ ይሞክሩ – 3 ቀን በነፃ',
      downloadBtn: '⬇ Download for Windows',
    },
    footer: {
      copy: '© 2026 Amharic Subs · by Abgeez',
      buyLink: 'ይግዙ (@AmharicSubsBot)',
      supportLink: 'እርዳታ (@AmharicSubsSupportBot)',
      privacy: 'Privacy Policy',
    },
  },
  en: {
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      faq: 'FAQ',
      download: 'Download',
    },
    hero: {
      badge: 'Adobe Premiere Pro Plugin · Windows',
      headline: 'Amharic subtitles in minutes — right inside Premiere Pro',
      description:
        'AI listens to your video, transcribes, and places captions directly on the timeline. Supports Amharic, Afaan Oromoo, Tigrinya, and English.',
      downloadBtn: '⬇ Download for Windows',
      buyBtn: 'Buy on Telegram',
      subText: 'Windows 10/11 · Premiere Pro 2023+ · Try free for 3 days',
      fileDetails: 'AmharicSubs_Setup.exe · 3.5 MB · Windows 10/11',
      mobileWarning:
        'The plugin runs on Windows computers – save this link for your computer',
      copyLinkBtn: 'Copy Link',
      linkCopied: 'Link Copied ✓',
    },
    features: {
      title: 'Key Features',
      subtitle: 'A powerful Premiere Pro plugin built for video editors and creators',
      items: [
        {
          title: 'AI Subtitles',
          desc: 'Generate Amharic, Oromo, Tigrinya, and English captions instantly using AI speech recognition.',
        },
        {
          title: 'Precise Timecode',
          desc: 'Captions sync perfectly with your audio track automatically.',
        },
        {
          title: 'Translation',
          desc: 'Easily translate subtitles from one language to another inside the panel.',
        },
        {
          title: 'Silence Remover',
          desc: 'Quickly detect and clean up silent gaps in your video timeline.',
        },
        {
          title: 'Offline Amharic',
          desc: 'Work locally in Amharic without requiring an internet connection.',
        },
        {
          title: 'Custom Formatting',
          desc: 'Customize line length and choose between 1 or 2 lines per caption.',
        },
      ],
    },
    howItWorks: {
      title: 'How It Works',
      subtitle: 'Get started in 3 simple steps',
      steps: [
        {
          step: '01',
          title: 'Download & Install',
          desc: 'Download the setup file and install it on your PC.',
        },
        {
          step: '02',
          title: 'Open in Premiere',
          desc: 'Go to Premiere › Window › Extensions › Amharic Subs.',
        },
        {
          step: '03',
          title: 'Create Captions',
          desc: 'Click "Generate subtitles" › select style › "Create captions".',
        },
      ],
    },
    screenshots: {
      title: 'Plugin Screenshots',
      subtitle: 'Clean and modern Premiere Pro panel interface',
      items: [
        {
          img: ASSET_URLS.panelSubtitles,
          caption: '1. Subtitles & Timelines – Choose language and transcribe',
        },
        {
          img: ASSET_URLS.panelTranslate,
          caption: '2. Translation – Translate subtitles across languages',
        },
        {
          img: ASSET_URLS.panelSilence,
          caption: '3. Silence Remover – Clean up timeline silence',
        },
        {
          img: ASSET_URLS.panelSettings,
          caption: '4. Settings & Activation – License key and preferences',
        },
      ],
    },
    pricing: {
      title: 'Simple, Transparent Pricing',
      badge: '3 Days Free – No Payment Required',
      price: '400 ETB',
      per: 'One-time payment · For one computer',
      features: [
        'All features included',
        'Offline Amharic mode',
        'Free updates',
        'Telegram technical support',
      ],
      buyBtn: 'Buy on Telegram',
      paymentNote: 'Payment: Telebirr or Commercial Bank of Ethiopia (CBE)',
    },
    howToPay: {
      title: 'How to Pay',
      subtitle: 'Get your license key in 3 minutes',
      steps: [
        {
          num: '1',
          title: 'Pay via Telebirr or CBE',
          desc: 'Send payment using the official account numbers.',
        },
        {
          num: '2',
          title: 'Send receipt to Bot',
          desc: 'Send transaction reference to @AmharicSubsBot (CBE: last 4 digits of your account when prompted).',
        },
        {
          num: '3',
          title: 'Activate Key',
          desc: 'Receive your license key › go to Settings › Activate.',
        },
      ],
      telebirrLabel: 'Telebirr',
      cbeLabel: 'CBE Bank',
    },
    installHelp: {
      title: 'Installation Help',
      tipTitle: "If Windows shows 'protected your PC':",
      tipDesc: 'Click More info and select Run anyway.',
      stepsTitle: 'Installation steps:',
      steps: [
        'Make sure Adobe Premiere Pro is closed',
        'Run AmharicSubs_Setup.exe',
        'Select Online or Online + Offline components',
        'Click Install to finish',
      ],
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'What is a Gemini API key?',
          a: 'It is free and takes 2 minutes with Gmail at aistudio.google.com/apikey. Offline mode does not require an API key.',
        },
        {
          q: 'Does it work offline?',
          a: 'Yes, once you download the Offline Amharic model, you can work fully offline.',
        },
        {
          q: 'Does it support Mac?',
          a: 'Currently available for Windows (10/11) only.',
        },
        {
          q: 'Can I transfer my license to another PC?',
          a: 'Yes, contact @AmharicSubsSupportBot when you need to transfer.',
        },
        {
          q: 'Need help or support?',
          a: 'Contact @AmharicSubsSupportBot at any time.',
        },
      ],
    },
    finalBand: {
      title: 'Try it today – 3 days free',
      downloadBtn: '⬇ Download for Windows',
    },
    footer: {
      copy: '© 2026 Amharic Subs · by Abgeez',
      buyLink: 'Buy (@AmharicSubsBot)',
      supportLink: 'Support (@AmharicSubsSupportBot)',
      privacy: 'Privacy Policy',
    },
  },
};
