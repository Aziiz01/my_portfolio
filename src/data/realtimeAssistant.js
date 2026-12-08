/**
 * Case study: Real-Time AI Interview Assistant (served at /projects/realtime-assistant).
 *
 * Content rules for this project: private/commercial product, so no external links, no source link,
 * and no product brand or logo anywhere (copy, alt text, metadata, or images). The screenshots and
 * GIF in /public/projects/realtime-assistant/ have the product mark masked out.
 */

const ASSET_DIR = '/projects/realtime-assistant';

export const realtimeAssistant = {
  slug: 'realtime-assistant',
  title: 'Real-Time AI Interview Assistant',
  summary:
    "Windows desktop app that turns a live call into real-time, context-aware answers grounded in the user's own CV and documents.",
  tags: ['Electron', 'Next.js', 'Supabase', 'Deepgram', 'Claude API', 'Vercel'],
  sourceNote: 'Source private (commercial product)',

  demo: {
    src: `${ASSET_DIR}/demo-live-answer.gif`,
    width: 1100,
    height: 640,
    alt: 'Animated demo: the overlay listens to a call, shows the live transcript, then streams an answer',
    caption: 'Live transcript → streamed answer',
  },

  problem:
    'Candidates preparing for job, Ausbildung and university admission interviews needed live AI support during real calls, in French/German/English, with local payment options.',

  // TODO: update these numbers as the product grows (value = big text, label = small caption).
  results: [
    { value: '~40', label: 'signups' },
    { value: 'First', label: 'paying customers' },
    { value: 'Solo', label: 'product → code → marketing' },
  ],

  architecture: {
    pipeline: [
      { title: 'Mic + system audio', detail: 'Windows loopback' },
      { title: 'Streaming STT', detail: 'Deepgram' },
      { title: 'Context builder', detail: 'transcript + user docs, prompt-cached', highlight: true },
      { title: 'LLM', detail: 'Claude' },
      { title: 'Always-on-top overlay UI', detail: 'Electron' },
    ],
    platform: [
      { title: 'Supabase', detail: 'auth, access passes, sessions' },
      { title: 'Next.js API', detail: 'on Vercel' },
      { title: 'Admin dashboard', detail: 'verify payments, grant access' },
    ],
  },

  hardProblems: [
    'Capturing mic + system audio together on Windows and streaming it with low latency.',
    'Time-based access passes with heartbeats, session handoff and outage grace, so users never lose a live session.',
    'Abuse and cost control: per-minute/daily rate limits and token caps; ~$0.007 per answer, >80% margin.',
    'No-Stripe market: manual D17/postal payments with an admin dashboard to verify and grant access.',
  ],

  screenshots: [
    {
      src: `${ASSET_DIR}/app-live-transcript.png`,
      width: 1160,
      height: 248,
      alt: 'Overlay toolbar with the live transcript of the interviewer’s last question',
      caption: 'Live transcript',
      mobileMinWidth: 640,
    },
    {
      src: `${ASSET_DIR}/app-live-answer.png`,
      width: 1760,
      height: 674,
      alt: 'Overlay showing the transcribed question and the streamed answer below it',
      caption: 'Streamed answer',
      mobileMinWidth: 720,
    },
    {
      src: `${ASSET_DIR}/app-context-docs.png`,
      width: 872,
      height: 620,
      alt: 'Document panel listing the user’s uploaded files used as context for answers',
      caption: 'Context from user documents',
    },
  ],

  role: {
    title: 'Sole founder & engineer',
    scope: ['desktop app', 'backend', 'database', 'pricing', 'payments', 'marketing'],
  },

  cta: {
    title: 'Want a live demo?',
    label: 'Contact me',
    href: '/#contact',
  },
};
