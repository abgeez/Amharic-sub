export const DOWNLOAD_URL =
  'https://pub-a557fbd8062e4b4ea0a94914d8ac9862.r2.dev/AmharicSubs_Setup.exe';

export const BUY_URL = 'https://t.me/AmharicSubsBot';
export const SUPPORT_URL = 'https://t.me/AmharicSubsSupportBot';

export const ASSET_URLS = {
  logo: '/assets/aistudio/logo_2048__1__59e6870e.png',
  favicon: '/assets/aistudio/AmharicSubs_icon_512__1__c81deb62.png',
  panelSubtitles: '/assets/aistudio/panel_subtitles_2332e977.png',
  panelTranslate: '/assets/aistudio/panel_translate_ebf9860a.png',
  panelSilence: '/assets/aistudio/panel_silence_2038f118.png',
  panelSettings: '/assets/aistudio/panel_settings_4d2ed281.png',
  payTelebirr: '/assets/aistudio/pay_example_telebirr__1__2851920e.png',
  payCbe: '/assets/aistudio/pay_example_cbe__1__02c10038.png',
};

export const T = {
  am: {
    nav: {
      features: 'ምን ይሰራል?',
      pricing: 'ዋጋ',
      faq: 'ጥያቄዎች',
      download: 'አውርድ',
    },
    hero: {
      label: 'ለPremiere Pro · Windows',
      title: 'የአማርኛ subtitle በደቂቃዎች',
      text: 'ቪዲዮዎን AI ያዳምጣል፣ ይጽፋል፣ subtitle ን በቀጥታ timeline ላይ ያስቀምጣል። አማርኛ፣ Afaan Oromoo፣ ትግርኛ እና English።',
      downloadBtn: '⬇ ለWindows አውርድ',
      buyBtn: 'በTelegram ይግዙ',
      small:
        'AmharicSubs_Setup.exe · 3.6 MB · Windows 10/11 · Premiere Pro 2023+ · 3 ቀን በነፃ',
      phoneNote:
        'ፕለጊኑ የሚሰራው በWindows ኮምፒውተር ላይ ነው – ሊንኩን ኮፒ አድርገው በኮምፒውተርዎ ይክፈቱ።',
      copyLinkBtn: 'ሊንክ ኮፒ አድርግ',
      linkCopied: 'ሊንኩ ተኮርጇል ✓',
    },
    features: [
      {
        title: 'AI subtitle',
        desc: 'ቪዲዮውን ሰምቶ ይጽፋል።',
      },
      {
        title: 'ትክክለኛ ሰዓት',
        desc: 'ጽሑፉ ከድምፁ ጋር እኩል ይመጣል (Gemini 3.5)።',
      },
      {
        title: 'ትርጉም',
        desc: 'subtitle ን ወደ ሌላ ቋንቋ ይተረጉማል (ኢንተርኔት ያስፈልጋል)።',
      },
      {
        title: 'ዝምታ ማጥፊያ',
        desc: 'ዝም ያሉ ቦታዎችን ያገኛል።',
      },
      {
        title: 'ያለ ኢንተርኔት',
        desc: 'አንዴ ካወረዱ በኋላ አማርኛን ያለ ኢንተርኔት ይሰራል።',
      },
      {
        title: 'የራስዎ ቅርፅ',
        desc: 'የመስመሩን ርዝመት እና 1 ወይም 2 መስመር ይመርጣሉ።',
      },
    ],
    howItWorks: {
      title: 'እንዴት እንደሚሰራ',
      steps: [
        'አውርደው ይጫኑ',
        'Premiere ውስጥ፦ Window › Extensions › Amharic Subs',
        'Generate ይጫኑ → መጠኑን ይምረጡ → Create captions',
      ],
    },
    screenshots: {
      title: 'የፕለጊኑ ገጽታዎች',
      captions: ['Subtitles', 'Translate', 'Silence', 'Settings'],
    },
    models: {
      title: 'የሚደግፏቸው የAI ሞዴሎች',
      items: [
        {
          title: 'Gemini 3.5 — ትክክለኛ ሰዓት (የሚመከር)',
          desc: 'ለተሻለ የሰዓት ግጥም እና ጥራት።',
        },
        {
          title: 'Gemini 2.5 Flash-Lite — ፈጣን፣ ሰዓቱ ግን ትንሽ ያንሳል',
          desc: 'ለፈጣን ዝግጅት።',
        },
        {
          title:
            'Offline — ያለ ኢንተርኔት፣ API key አያስፈልገውም (Small 0.4 GB ወይም Best 2.5 GB)',
          desc: 'ያለ ዋይፋይ ሙሉ በሙሉ በኮምፒውተርዎ ውስጥ ይሰራል።',
        },
      ],
    },
    pricing: {
      title: 'የአንድ ጊዜ ክፍያ',
      price: '400 ብር',
      per: 'አንዴ ብቻ ይከፍላሉ · ለአንድ ኮምፒውተር',
      list: 'ሁሉም ባህሪያት · Offline አማርኛ · ነፃ update · የTelegram እገዛ',
      badge: '3 ቀን በነፃ ይሞክሩ – ክፍያ አይጠየቅም',
      button: 'በTelegram ይግዙ',
      small: 'በቴሌብር ወይም በንግድ ባንክ',
    },
    howToPay: {
      title: 'እንዴት እንደሚከፍሉ',
      steps: [
        'በቴሌብር ወይም በንግድ ባንክ ይክፈሉ',
        'የክፍያ ቁጥሩን (Transaction ID) ለ@AmharicSubsBot ይላኩ። ንግድ ባንክ ከሆነ ሲጠየቁ የከፈሉበትን ሂሳብ የመጨረሻ 4 ቁጥሮች ይላኩ።',
        'ቁልፍ ይደርስዎታል → Settings › Activate',
      ],
      exampleNote: 'ምሳሌ ብቻ ነው – የግል መረጃ ተደብቋል',
      telebirrLabel: 'ቴሌብር (Telebirr)',
      cbeLabel: 'ንግድ ባንክ (CBE)',
    },
    installHelp: {
      title: 'የመጫኛ እርዳታ',
      tip: "Windows 'protected your PC' ካለ፦ More info › Run anyway ይጫኑ።",
      steps:
        'Premiere ን ይዝጉ → AmharicSubs_Setup.exe ን ይክፈቱ → Online ወይም Online + Offline ይምረጡ → Install → Finish',
      updateNote:
        'አዲስ version ሲወጣ ፕለጊኑ ራሱ ያሳውቅዎታል (Update now)።',
    },
    faq: {
      title: 'ተደጋጋሚ ጥያቄዎች',
      items: [
        {
          q: 'API key ምንድነው? ይከፈልበትን?',
          a: 'ነፃ ነው። በGmail ከ aistudio.google.com/apikey በ2 ደቂቃ ያገኙታል። Offline ሲጠቀሙ አያስፈልግም።',
        },
        {
          q: 'ያለ ኢንተርኔት ይሰራል?',
          a: 'አዎ፣ Offline ሞዴሉን አንዴ ካወረዱ subtitle ይሰራል። ትርጉም ግን ኢንተርኔት ይፈልጋል።',
        },
        {
          q: "'DAILY limit' ቢለኝ?",
          a: "የዛሬው ነፃ ገደብ አልቋል። ሌላ ሞዴል (2.5) ይምረጡ ወይም በAI Studio 'Create API key in new project' ብለው አዲስ key ያውጡ።",
        },
        {
          q: 'Mac ላይ ይሰራል?',
          a: 'ለአሁን Windows ብቻ።',
        },
        {
          q: 'ኮምፒውተር ብቀይርስ?',
          a: '@AmharicSubsSupportBot ን ያናግሩ፤ ቁልፍዎን እናዛውራለን።',
        },
      ],
    },
    finalBand: {
      title: 'ዛሬውኑ ይሞክሩ – 3 ቀን በነፃ',
      button: '⬇ ለWindows አውርድ',
    },
    footer: {
      buy: 'ይግዙ',
      help: 'እገዛ',
      copy: '© 2026 Amharic Subs · by Abgeez',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
    },
    toast:
      'ማውረድ ጀምሯል ✓ ፋይሉን ይክፈቱ። Windows ቢያስጠነቅቅ፦ More info › Run anyway',
  },
  en: {
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      faq: 'FAQ',
      download: 'Download',
    },
    hero: {
      label: 'For Premiere Pro · Windows',
      title: 'Amharic subtitles in minutes',
      text: 'The AI listens to your video, writes the words and puts the subtitles right on your timeline. Amharic, Afaan Oromoo, Tigrinya and English.',
      downloadBtn: '⬇ Download for Windows',
      buyBtn: 'Buy on Telegram',
      small:
        'AmharicSubs_Setup.exe · 3.6 MB · Windows 10/11 · Premiere Pro 2023+ · 3 days free',
      phoneNote:
        'The plugin runs on a Windows computer – copy the link and open it on your PC.',
      copyLinkBtn: 'Copy Link',
      linkCopied: 'Link Copied ✓',
    },
    features: [
      {
        title: 'AI subtitle',
        desc: 'It listens and writes the words.',
      },
      {
        title: 'Accurate timing',
        desc: 'Text appears together with the voice (Gemini 3.5).',
      },
      {
        title: 'Translate',
        desc: 'Translates your subtitles (needs internet).',
      },
      {
        title: 'Silence remover',
        desc: 'Finds the silent parts.',
      },
      {
        title: 'Works offline',
        desc: 'After one download, Amharic works without internet.',
      },
      {
        title: 'Your style',
        desc: 'Choose the line length and 1 or 2 lines.',
      },
    ],
    howItWorks: {
      title: 'How it works',
      steps: [
        'Download and install',
        'In Premiere: Window › Extensions › Amharic Subs',
        'Press Generate → choose the size → Create captions',
      ],
    },
    screenshots: {
      title: 'Plugin screenshots',
      captions: ['Subtitles', 'Translate', 'Silence', 'Settings'],
    },
    models: {
      title: 'Supported AI Models',
      items: [
        {
          title: 'Gemini 3.5 — best timing (recommended)',
          desc: 'For top-tier accuracy and timing sync.',
        },
        {
          title: 'Gemini 2.5 Flash-Lite — fast, timing a bit less accurate',
          desc: 'For quick rough cuts.',
        },
        {
          title: 'Offline — no internet, no API key (Small 0.4 GB or Best 2.5 GB)',
          desc: 'Runs 100% locally on your machine without Wi-Fi.',
        },
      ],
    },
    pricing: {
      title: 'One-time payment',
      price: '400 Birr',
      per: 'Pay once · for one computer',
      list: 'All features · Offline Amharic · Free updates · Telegram support',
      badge: 'Try 3 days free – no payment needed',
      button: 'Buy on Telegram',
      small: 'Pay with telebirr or CBE',
    },
    howToPay: {
      title: 'How to pay',
      steps: [
        'Pay with telebirr or CBE',
        'Send the Transaction ID to @AmharicSubsBot. For CBE, when asked, send the last 4 digits of the account you paid from.',
        'You get a key → Settings › Activate',
      ],
      exampleNote: 'Examples only – personal details hidden',
      telebirrLabel: 'Telebirr',
      cbeLabel: 'CBE Bank',
    },
    installHelp: {
      title: 'Installation help',
      tip: "If Windows says 'protected your PC': click More info › Run anyway.",
      steps:
        'Close Premiere → open AmharicSubs_Setup.exe → choose Online or Online + Offline → Install → Finish',
      updateNote: 'When a new version is out, the plugin tells you (Update now).',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'What is the API key? Do I pay?',
          a: 'It is free. Get it in 2 minutes at aistudio.google.com/apikey with Gmail. Not needed for offline.',
        },
        {
          q: 'Does it work without internet?',
          a: 'Yes, after downloading the offline model once. Translation still needs internet.',
        },
        {
          q: "It says 'DAILY limit'?",
          a: "Today's free limit is used. Choose another model (2.5) or create a new key with 'Create API key in new project'.",
        },
        {
          q: 'Does it work on Mac?',
          a: 'Windows only for now.',
        },
        {
          q: 'I changed my computer?',
          a: 'Message @AmharicSubsSupportBot and we move your key.',
        },
      ],
    },
    finalBand: {
      title: 'Try it today – 3 days free',
      button: '⬇ Download for Windows',
    },
    footer: {
      buy: 'Buy',
      help: 'Help',
      copy: '© 2026 Amharic Subs · by Abgeez',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
    },
    toast:
      'Download started ✓ Open the file. If Windows warns: More info › Run anyway',
  },
};
