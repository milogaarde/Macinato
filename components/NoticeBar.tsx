'use client';

import { useEffect, useState } from 'react';
import { site } from '@/content/site';

/**
 * Site-wide "not trading yet" notice.
 *
 * Deliberately off-palette: the rest of the site is warm neutrals and near-
 * black, so a neon bar is the one thing that cannot be mistaken for design.
 * It is a temporary notice and should look like one.
 *
 * Sits at the bottom because both layouts already own the top edge — the front
 * page has its fixed nav there and the interior pages their header. A top bar
 * would collide with the wordmark on every page.
 *
 * Dismissal persists, so it does not reappear on every navigation. Clearing
 * `localStorage` (or a new browser) brings it back, which is the right
 * behaviour for a notice this important.
 */

const KEY = 'macinato:notice-dismissed';

export default function NoticeBar() {
  // Starts hidden and is only shown after the check, so a dismissed bar never
  // flashes on screen during hydration.
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(KEY) !== '1') setShow(true);
    } catch {
      // Private mode — show it. Better seen twice than never.
      setShow(true);
    }
  }, []);

  const dismiss = () => {
    setShow(false);
    try {
      window.localStorage.setItem(KEY, '1');
    } catch {
      /* nothing to persist to; it will return next load. */
    }
  };

  if (!show) return null;

  return (
    <div className="notice-bar" role="status" aria-live="polite">
      <p className="notice-bar__text">{site.notice.text}</p>

      <button
        type="button"
        onClick={dismiss}
        className="notice-bar__close"
        aria-label={site.notice.dismissLabel}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M1 1L13 13M13 1L1 13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
