import { useEffect } from 'react';

// Layout keeps shifting briefly after load (lazy sections mount, images arrive), so keep
// re-aligning to the target for a short window, and stop as soon as the visitor takes over.
const SETTLE_WINDOW_MS = 2500;
const USER_INPUT_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'];

/**
 * Scrolls to the section named by the URL hash (e.g. "/#contact") after the page has rendered.
 * The browser's own fragment jump runs before React mounts, so deep links from other pages
 * (such as the case study pages) would otherwise land at the top of the home page.
 */
const useScrollToHash = () => {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return undefined;

    // "instant": a deep link should land, not animate (and smooth scrolling would restart on every re-align)
    const alignToTarget = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    const observer = new ResizeObserver(alignToTarget);
    const timer = window.setTimeout(stopAligning, SETTLE_WINDOW_MS);

    function stopAligning() {
      observer.disconnect();
      window.clearTimeout(timer);
      USER_INPUT_EVENTS.forEach((type) => window.removeEventListener(type, stopAligning));
    }

    alignToTarget();
    observer.observe(document.body);
    USER_INPUT_EVENTS.forEach((type) =>
      window.addEventListener(type, stopAligning, { passive: true })
    );

    return stopAligning;
  }, []);
};

export default useScrollToHash;
