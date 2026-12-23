import Link from 'next/link';

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <main className="lp">
      <nav aria-label="Breadcrumb" className="lp-crumbs">
        <ol>
          <li><Link href="/">Home</Link>{' /'}</li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>
      <article className="lp-wrap legal" style={{ paddingTop: 48 }}>
        <h1>{title}</h1>
        <p className="legal__updated">Last updated {updated}</p>
        {children}
      </article>
    </main>
  );
}
