'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  url: string;
  title: string;
  /** Width the site is rendered at before scaling down, in CSS pixels. */
  renderWidth?: number;
};

/**
 * Shows another website live, scaled down inside a simple browser frame, so the preview
 * always matches what is online. The frame loads only when it scrolls near the screen.
 * The whole preview links to the site; the embedded page itself can't be clicked.
 */
export default function LiveSitePreview({ url, title, renderWidth = 1440 }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const renderHeight = Math.round((renderWidth * 10) / 16);
  const host = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / renderWidth));
    ro.observe(el);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [renderWidth]);

  return (
    <a href={url} className="live-preview" aria-label={`Visit ${host} (opens the live site)`}>
      <span className="live-preview__bar" aria-hidden="true">
        <span className="live-preview__dots"><i /><i /><i /></span>
        <span className="live-preview__url">{host}</span>
        <span className="live-preview__live">Live</span>
      </span>
      <span ref={box} className="live-preview__screen" style={{ aspectRatio: '16 / 10' }}>
        {!loaded ? <span className="live-preview__wait">Loading {host}</span> : null}
        {visible && scale > 0 ? (
          <iframe
            src={url}
            title={title}
            tabIndex={-1}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin"
            onLoad={() => setLoaded(true)}
            style={{
              width: `${renderWidth}px`,
              height: `${renderHeight}px`,
              transform: `scale(${scale})`,
              transformOrigin: '0 0',
            }}
          />
        ) : null}
      </span>
    </a>
  );
}
