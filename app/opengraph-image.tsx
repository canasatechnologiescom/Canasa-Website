import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Canasa Technologies: website development for businesses in the US, UK and India';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Social sharing image (LinkedIn, WhatsApp, X, Slack) built from the brand logo and colours. */
export default async function OpengraphImage() {
  const svg = await readFile(join(process.cwd(), 'public', 'canasa-logo.svg'), 'utf8');
  const white = svg.replace(/#035063/g, '#FFFFFF');
  const logo = `data:image/svg+xml;base64,${Buffer.from(white).toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#035063',
          padding: '72px 80px',
          color: '#FFFFFF',
        }}
      >
        <img src={logo} width={356} height={96} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 980 }}>
            We build your website, then stay on to keep it running.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: '#C7DDE1' }}>
            Website development for the US, UK and India. Live in 2 to 6 weeks.
          </div>
        </div>
        <div style={{ display: 'flex', borderTop: '2px solid #2E6676', paddingTop: 22, fontSize: 26, color: '#C7DDE1' }}>
          canasatechnologies.com
        </div>
      </div>
    ),
    size,
  );
}
