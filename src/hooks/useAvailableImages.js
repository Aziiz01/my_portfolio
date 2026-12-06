import { useEffect, useState } from 'react';

/**
 * Resolves which optional images actually load, so media slots can hide when files are missing.
 * A missing file fires `onerror` (including SPA hosts that answer with index.html), and is
 * dropped from the result on purpose: absence is an expected state, not a failure to report.
 *
 * @template {{ src: string }} T
 * @param {T[]} images   candidates, in display order (pass a stable array, e.g. from a data module)
 * @param {boolean} [enabled=true]  start probing only when true (e.g. once the block nears the viewport)
 * @returns {T[]} the candidates that loaded, in their original order
 */
export const useAvailableImages = (images, enabled = true) => {
  const [available, setAvailable] = useState([]);

  useEffect(() => {
    if (!enabled || images.length === 0) return undefined;
    let cancelled = false;

    const probe = (image) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(image);
        img.onerror = () => resolve(null);
        img.src = image.src;
      });

    Promise.all(images.map(probe)).then((results) => {
      if (!cancelled) setAvailable(results.filter(Boolean));
    });

    return () => {
      cancelled = true;
    };
  }, [images, enabled]);

  return available;
};
