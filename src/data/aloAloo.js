/**
 * ALO ALOO: flagship case study shown at the top of #work (project 01).
 *
 * Edit `metrics` as traction grows; labels live in METRIC_LABELS so only values change here.
 * Link buttons render only when `href` is an absolute http(s) URL, so the store buttons
 * stay hidden until the placeholders below are replaced with the real listing URLs.
 */

export const METRIC_LABELS = [
  { key: 'ordersPerDay', label: 'Orders per day' },
  { key: 'dailyVisitors', label: 'Daily visitors' },
  { key: 'activeDrivers', label: 'Active drivers' },
  { key: 'zones', label: 'Zones covered' },
];

export const aloAloo = {
  id: 'aloaloo',
  name: 'ALO ALOO',
  tagline: 'Tout votre quartier, livré en minutes.',
  taglineLang: 'fr',
  subline: 'Hyperlocal multi-category delivery platform, live in production',
  status: 'LIVE · iOS & Android',
  role: 'Lead & sole engineer (freelance, client project)',
  period: 'March 2026 – present',

  logo: {
    src: '/images/aloaloo/logo.png',
    webp: '/images/aloaloo/logo-480.webp',
    width: 1000,
    height: 472,
  },

  links: [
    { label: 'Website', href: 'https://aloaloo.tn', icon: 'language', primary: true },
    // TODO: replace with the App Store listing URL
    { label: 'App Store', href: 'APP_STORE_URL', icon: 'phone_iphone' },
    // TODO: replace with the Google Play listing URL
    { label: 'Google Play', href: 'PLAY_STORE_URL', icon: 'android' },
  ],

  summary:
    "Glovo-style delivery platform serving Mourouj 1–6 (Tunis). Food, flowers, and parcels from one cart and one courier, with live courier tracking and cash on delivery. I designed and built the whole system end to end: iOS and Android apps, backend, admin panel, and infrastructure. It's now running in production with real customers, merchants, and drivers.",

  metrics: {
    ordersPerDay: '30–50',
    dailyVisitors: '~700–2K',
    activeDrivers: '7–10',
    zones: '6',
  },
  metricsCaption: 'Live figures · Mourouj, Tunis · growing',

  highlights: [
    'Shipped native iOS and Android apps from one React Native (Expo) codebase, both live on the stores',
    "Multi-actor system: customer, driver, merchant, and admin flows with role-based guards; SMS OTP auth via Africa's Talking",
    'NestJS modular monolith backend with a 20-model Prisma schema on PostgreSQL (Supabase) and Decimal-safe financials end to end',
    'Zone-based delivery fee matrix across 6 zones; drivers earn 80% of each delivery fee, tracked per order',
    'Live courier tracking with Mapbox, push notifications via Firebase FCM, media on Cloudflare R2, caching with Upstash Redis',
    'Next.js admin panel for day-to-day operations',
    'Deployed with Docker Compose on a VPS',
  ],

  tags: ['React Native', 'Expo', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'Redis', 'Mapbox', 'Firebase', 'Docker'],

  // TODO: add real app screenshots at these paths (portrait, ~9:19.5, e.g. 1080x2340).
  // The phone area stays hidden until at least one of these files loads.
  screens: [
    { src: '/images/aloaloo/screen-1.png', alt: 'ALO ALOO app screenshot 1' },
    { src: '/images/aloaloo/screen-2.png', alt: 'ALO ALOO app screenshot 2' },
    { src: '/images/aloaloo/screen-3.png', alt: 'ALO ALOO app screenshot 3' },
  ],
};
