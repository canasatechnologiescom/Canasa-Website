'use client';

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import LaptopMockup from './LaptopMockup';
import { PROJECTS } from '@/lib/projects';

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const N = PROJECTS.length;
/** Scroll distance per project while the register is pinned, as a share of the viewport height. */
const STEP_VH = 55;
/** Pin only where the whole register fits on screen. */
const PIN_QUERY = '(min-width: 901px) and (min-height: 720px)';

/**
 * A ruled project register, like the revision table on an engineering drawing.
 * Desktop: the block pins while you scroll; the highlight walks down the list and the laptop
 * turns in 3D to show each site. Short screens and phones get a static list.
 */
export default function WorkRegister() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const p = PROJECTS[active];

  // Decide whether to pin (wide and tall enough screen).
  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Scroll position drives the active row and the laptop's tilt.
  useEffect(() => {
    if (!pinned) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = outer.current;
        if (!el) return;
        const total = el.offsetHeight - window.innerHeight;
        const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / Math.max(1, total)));
        const pos = progress * N;
        const idx = Math.min(N - 1, Math.floor(pos));
        setActive(idx);
        // -1 … 1 across each project's stretch of scroll, used for the 3D turn.
        const local = idx === N - 1 && progress >= 1 ? 0 : (pos - idx) * 2 - 1;
        stage.current?.style.setProperty('--t', local.toFixed(3));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pinned]);

  // Choosing a row: scroll to its place when pinned, otherwise just show it.
  const choose = useCallback(
    (i: number) => {
      const el = outer.current;
      if (pinned && el) {
        const total = el.offsetHeight - window.innerHeight;
        const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / N) * total;
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
      } else {
        setActive(i);
      }
    },
    [pinned],
  );

  const screens = (
    <div className="reg__screens">
      {PROJECTS.map((x, i) => (
        <img
          key={x.image}
          src={x.image}
          alt={i === active ? x.alt : ''}
          aria-hidden={i === active ? undefined : true}
          width={1440}
          height={900}
          loading={i < 2 ? 'eager' : 'lazy'}
          className={i === active ? 'is-active' : i < active ? 'is-before' : 'is-after'}
        />
      ))}
    </div>
  );

  return (
    <div
      ref={outer}
      className={pinned ? 'reg-scroll is-pinned' : 'reg-scroll'}
      style={pinned ? { height: `calc(${N * STEP_VH}vh + 100vh)` } : undefined}
    >
      <div className="reg">
        <div className="reg__list">
          <div className="reg__head" aria-hidden="true">
            <span>Client</span>
            <span>Industry</span>
            <span>What we built</span>
            <span>Built with</span>
          </div>
          <ul>
            {PROJECTS.map((x, i) => (
              <li key={x.name} className={i === active ? 'reg__row is-active' : 'reg__row'}>
                <button
                  type="button"
                  className="reg__btn"
                  aria-pressed={i === active}
                  aria-controls="reg-preview"
                  onClick={() => choose(i)}
                  onMouseEnter={pinned ? undefined : () => setActive(i)}
                  onFocus={pinned ? undefined : () => setActive(i)}
                >
                  <span className="reg__name">{x.name}</span>
                  <span>{x.industry}</span>
                  <span>{x.built}</span>
                  <span>{x.stack}</span>
                </button>
                <div className="reg__mobile">
                  <img src={x.image} alt={x.alt} width={1440} height={900} loading="lazy" />
                  <p>{x.summary}</p>
                  <span className="reg__links">
                    {x.caseStudy ? <Link href={x.caseStudy}>Case study</Link> : null}
                    <a href={x.site}>Visit {host(x.site)}</a>
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="reg__swipe" aria-hidden="true">Swipe to see all {N} sites</p>
          {pinned ? (
            <p className="reg__count" aria-hidden="true">
              {String(active + 1).padStart(2, '0')} of {String(N).padStart(2, '0')}
            </p>
          ) : null}
        </div>

        <div className="reg__preview" id="reg-preview" aria-live="polite">
          <div className="reg__stage" ref={stage}>
            <LaptopMockup screen={screens} bodyClassName="reg__laptop" />
          </div>
          <div className="reg__caption" key={p.name}>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <span className="reg__links">
              {p.caseStudy ? <Link href={p.caseStudy}>Read the case study</Link> : null}
              <a href={p.site}>Visit {host(p.site)}</a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
