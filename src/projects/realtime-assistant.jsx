/**
 * Entry for /projects/realtime-assistant (second HTML entry, see vite.config.js).
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import CaseStudyPage from '../components/case-study/CaseStudyPage';
import { realtimeAssistant } from '../data/realtimeAssistant';

import '../index.css';
import 'lenis/dist/lenis.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CaseStudyPage study={realtimeAssistant} />
  </StrictMode>
);
