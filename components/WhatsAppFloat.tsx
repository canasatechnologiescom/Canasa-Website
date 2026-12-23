'use client';

import { useEffect, useRef, useState } from 'react';
import { WHATSAPP_URL } from '@/lib/site';

const FIRST_DELAY = 3000; // ms after load before the bubble first appears
const VISIBLE_FOR = 6000; // ms the bubble stays out
const REPEAT_EVERY = 12000; // ms hidden before it comes back
const MAX_SHOWS = Number.POSITIVE_INFINITY; // keeps cycling until the visitor closes it
const DISMISS_KEY = 'wa-bubble-dismissed';

/** Floating WhatsApp button shown on every page, with a bubble that slides out now and then. */
export default function WhatsAppFloat() {
  const [bubble, setBubble] = useState(false);
  const shows = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      /* storage blocked: just show it */
    }
    if (dismissed) return;

    const clear = () => timers.current.forEach((t) => window.clearTimeout(t));
    const show = () => {
      if (shows.current >= MAX_SHOWS) return;
      shows.current += 1;
      setBubble(true);
      timers.current.push(
        window.setTimeout(() => {
          setBubble(false);
          if (shows.current < MAX_SHOWS) timers.current.push(window.setTimeout(show, REPEAT_EVERY));
        }, VISIBLE_FOR),
      );
    };
    timers.current.push(window.setTimeout(show, FIRST_DELAY));
    return clear;
  }, []);

  const dismiss = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    shows.current = MAX_SHOWS;
    setBubble(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  return (
    <div className={`wa-wrap${bubble ? ' has-bubble' : ''}`}>
      <div className="wa-bubble" aria-hidden={!bubble}>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="wa-bubble__text" tabIndex={bubble ? 0 : -1} onClick={dismiss}>
          <strong>Have a project in mind?</strong>
          <span>Chat with us on WhatsApp</span>
        </a>
        <button type="button" className="wa-bubble__close" aria-label="Hide this message" tabIndex={bubble ? 0 : -1} onClick={dismiss}>
          <span className="wa-bubble__x" aria-hidden="true" />
        </button>
      </div>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Canasa Technologies on WhatsApp"
        className="wa-float"
        onClick={dismiss}
      >
        <span className="wa-float__ring" aria-hidden="true" />
        <svg className="wa-float__icon" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="#FFFFFF">
          <path d="M16.04 3C9.4 3 4 8.33 4 14.9c0 2.3.66 4.45 1.82 6.28L4 29l8.06-1.76a12.2 12.2 0 0 0 3.98.66C22.68 27.9 28 22.57 28 16S22.68 3 16.04 3Zm0 22.7c-1.24 0-2.45-.2-3.6-.6l-.26-.09-4.78 1.05 1.07-4.6-.17-.27a9.6 9.6 0 0 1-1.6-5.29c0-5.36 4.39-9.72 9.34-9.72 5.15 0 9.56 4.36 9.56 9.72 0 5.43-4.41 9.8-9.56 9.8Zm5.26-7.27c-.29-.14-1.7-.83-1.96-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.9 1.12-.17.19-.33.21-.62.07-.29-.14-1.21-.44-2.3-1.41-.85-.75-1.43-1.68-1.6-1.96-.17-.29-.02-.44.12-.58.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.53-.88-2.1-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 .97-1 2.37 0 1.4 1.02 2.75 1.17 2.94.14.19 2.01 3.07 4.87 4.3.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33Z" />
        </svg>
      </a>
    </div>
  );
}
