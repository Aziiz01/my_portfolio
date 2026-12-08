/**
 * Real-time AI interview assistant: featured case study 01 at the top of #work.
 *
 * Anonymous on purpose: no product name, product URL or logo in copy, alt text or metadata
 * (see the content rules in realtimeAssistant.js). Title, tags and the source note come from that
 * module so the card and the case study page stay in step.
 *
 * The loop is referenced by fixed paths: to replace it (e.g. with a masked cut), overwrite
 * public/projects/realtime-assistant/assistant-loop.mp4 and assistant-loop-poster.webp
 * with files of the same name and 16:7 ratio. No code change is needed.
 */

import { realtimeAssistant } from './realtimeAssistant';

const ASSET_DIR = `/projects/${realtimeAssistant.slug}`;

export const realtimeAssistantFeatured = {
  id: realtimeAssistant.slug,
  name: realtimeAssistant.title,
  tagline: 'Know what to say next, live.',
  subline: 'Windows overlay that answers interview questions in real time.',
  status: 'LIVE · Windows',
  role: 'Founder and sole builder: desktop app, backend, website, marketing',
  period: '2026 – present',

  video: {
    src: `${ASSET_DIR}/assistant-loop.mp4`,
    poster: `${ASSET_DIR}/assistant-loop-poster.webp`,
    width: 1600,
    height: 700,
    alt: 'Screen recording: the overlay transcribes an interviewer’s question during a video call and streams a short answer below it',
  },

  links: [
    { label: 'Case study', href: `/projects/${realtimeAssistant.slug}`, icon: 'arrow_forward', primary: true },
  ],
  note: realtimeAssistant.sourceNote,

  summary:
    "A desktop overlay that listens to a live interview, transcribes it, and writes a short answer on screen while the interviewer is still talking, grounded in the user's CV and documents. I designed, built and sell it alone: the Electron app, the Next.js site and API, payments, support and the marketing.",

  metrics: [
    { value: '58K', label: 'Views on one video, no ad spend' },
    { value: '910', label: 'Shares of that video' },
    { value: '$0.007', label: 'Cost per live answer' },
    { value: 'NOV 2026', label: 'First paying customers' },
  ],

  highlights: [
    'Always-on-top Electron overlay, excluded from screen sharing by default',
    'Live transcription of microphone and system audio, with answers streamed word by word',
    "Answers grounded in the user's uploaded CV and notes, with prompt caching to keep each answer under one cent",
    'Sold as 24-hour, 48-hour and 7-day passes instead of a subscription, because buyers need it for one interview',
    'Launched in Tunisia with local mobile-wallet payment, a market international tools cannot charge',
    'Usage metering, rate limits and an admin panel for payments and access',
    'One animated short video reached 58K views and 910 shares with no ad spend',
  ],

  tags: realtimeAssistant.tags,
};
