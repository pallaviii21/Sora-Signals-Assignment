export const OFFICIAL_URLS = {
  home: "https://sorasignals.com/",
  login: "https://sorasignals.com/login",
  signup: "https://sorasignals.com/signup",
  pricing: "https://sorasignals.com/pricing",
  exchanges: "https://sorasignals.com/exchanges",
  pairTrading: "https://sorasignals.com/pair-trading",
  ai: "https://sorasignals.com/ai",
  alerts: "https://sorasignals.com/alerts",
  watchlists: "https://sorasignals.com/watchlists",
  blog: "https://sorasignals.com/blog",
  guides: "https://sorasignals.com/guides",
  referral: "https://sorasignals.com/referral-reward-program",
  community: "https://sorasignals.com/chat",
  contact: "https://sorasignals.com/contact",
  privacy: "https://sorasignals.com/privacy-policy",
  terms: "https://sorasignals.com/terms-and-conditions",
  discord: "https://discord.gg/JCMMwuWCS3",
  telegram: "https://t.me/sorasignals",
  x: "https://x.com/sorasignals",
} as const;

export const NAV_PRODUCT_ITEMS = [
  {
    label: "Arbitrage Screener",
    description: "Real-time multi-exchange spreads with fee deductions",
    href: "#scanner",
  },
  {
    label: "Profit Simulator",
    description: "Model trading, withdrawal, and gas costs before sizing",
    href: "#simulator",
  },
  {
    label: "Pair Trading",
    description: "Cointegration, Z-scores, and mean-reversion analytics",
    href: "#pair-trading",
  },
  {
    label: "SoraPilot AI",
    description: "Natural-language queries across routes and liquidity",
    href: "#sorapilot",
  },
  {
    label: "Alerts & Watchlists",
    description: "Telegram, email, and JSON webhook threshold triggers",
    href: "#alerts",
  },
] as const;

export const NAV_RESOURCE_ITEMS = [
  {
    label: "Blog",
    description: "Quantitative market notes and strategy breakdowns",
    href: OFFICIAL_URLS.blog,
    external: true,
  },
  {
    label: "Guides",
    description: "Walkthroughs on fees, spreads, and alert setup",
    href: OFFICIAL_URLS.guides,
    external: true,
  },
  {
    label: "FAQ",
    description: "Answers on custody, depth, and calculations",
    href: "#faq",
    external: false,
  },
  {
    label: "Community",
    description: "Trader discussions and verified trade rewards",
    href: "#community",
    external: false,
  },
] as const;
