import { notFound } from 'next/navigation';
import { collections, items, label, titleOf, imageOf, summaryOf, dateOf } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { return collections().map((collection) => ({ collection })); }
export async function generateMetadata({ params }: { params: Promise<{ collection: string }> }) { const { collection } = await params; return { title: label(collection), alternates: { canonical: `/${collection}` } }; }

export default async function List({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const list = items(collection);
  if (!list.length) notFound();
  return (
    <section className="block">
      <h1>{label(collection)}</h1>
      <div className="grid">{list.map((x) => (
        <a key={x.slug} href={`/${collection}/${x.slug}`} className="card">
          {imageOf(x) && <img src={imageOf(x)} alt="" loading="lazy" />}
          <h3>{titleOf(x)}</h3>
          {summaryOf(x) && <p>{summaryOf(x)}</p>}
          {dateOf(x) && <time>{dateOf(x).slice(0, 10)}</time>}
        </a>))}</div>
    </section>
  );
}
