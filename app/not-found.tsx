import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ maxWidth: 1200, margin: '0 auto', padding: '120px 24px' }}>
      <p style={{ margin: '0 0 16px', fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0F766E' }}>404</p>
      <h1 style={{ fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif", margin: 0, fontSize: 48, letterSpacing: '-0.02em' }}>This page doesn&apos;t exist.</h1>
      <p style={{ margin: '20px 0 0', color: '#3B3F45' }}><Link href="/">Back to the home page</Link></p>
    </main>
  );
}
