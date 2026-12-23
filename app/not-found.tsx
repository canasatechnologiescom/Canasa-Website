import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ maxWidth: 1200, margin: '0 auto', padding: '120px 24px' }}>
      <p style={{ margin: '0 0 16px', fontFamily: "var(--sans)", fontSize: 13, color: '#035063' }}>404</p>
      <h1 style={{ fontStretch: "118%", fontFamily: "var(--sans)", margin: 0, fontSize: 48, letterSpacing: '-0.02em' }}>This page doesn&apos;t exist.</h1>
      <p style={{ margin: '20px 0 0', color: '#2F3E40' }}><Link href="/">Back to the home page</Link></p>
    </main>
  );
}
