import type { Metadata } from 'next';
import { collections, items, label, titleOf, imageOf, summaryOf } from '@/lib/content';

// The home page's own words are written here, once each, so Calque can change them in place (7 Dec 2026: read from
// site.config.json, they were shared with the header, the footer and every title, and every change went to an AI).
export const metadata: Metadata = {
  title: { absolute: 'My site' },
  description: 'A site built with Next.js, edited with Calque.',
  alternates: { canonical: '/' },
};

export default function Home() {
  const cols = collections();
  return (
    <>
      <section className="hero">
        <h1>Welcome to my site</h1>
        <p>A site built with Next.js, edited with Calque.</p>
      </section>
      {cols.map((c) => {
        const list = items(c).slice(0, 3);
        return (
          <section key={c} className="block">
            <div className="blockhead"><h2>{label(c)}</h2><a href={`/${c}`}>See all</a></div>
            <div className="grid">{list.map((x) => (
              <a key={x.slug} href={`/${c}/${x.slug}`} className="card">
                {imageOf(x) && <img src={imageOf(x)} alt={titleOf(x)} loading="lazy" />}
                <h3>{titleOf(x)}</h3>{summaryOf(x) && <p>{summaryOf(x)}</p>}
              </a>))}</div>
          </section>
        );
      })}
      {!cols.length && <p className="empty">Add content in content/&lt;collection&gt;/ to see it here.</p>}
    </>
  );
}
