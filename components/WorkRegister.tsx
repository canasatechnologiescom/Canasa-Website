'use client';

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import Link from 'next/link';
import LaptopMockup from './LaptopMockup';
import { PROJECTS } from '@/lib/projects';

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/**
 * A ruled project register, like the revision table on an engineering drawing.
 * Desktop: rows on the left, a live laptop preview of the selected row on the right.
 * Phone: each row carries its own screenshot and links.
 */
export default function WorkRegister() {
  const [active, setActive] = useState(0);
  const p = PROJECTS[active];

  return (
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
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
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
      </div>

      <div className="reg__preview" id="reg-preview" aria-live="polite">
        <LaptopMockup key={p.image} src={p.image} alt={p.alt} eager />
        <div className="reg__caption">
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          <span className="reg__links">
            {p.caseStudy ? <Link href={p.caseStudy}>Read the case study</Link> : null}
            <a href={p.site}>Visit {host(p.site)}</a>
          </span>
        </div>
      </div>
    </div>
  );
}
