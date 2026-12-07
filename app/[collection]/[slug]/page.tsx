import { notFound } from 'next/navigation';
import { collections, items, item, html, label, titleOf, imageOf, summaryOf, dateOf } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { return collections().flatMap((collection) => items(collection).map((x) => ({ collection, slug: x.slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ collection: string; slug: string }> }) {
  const { collection, slug } = await params; const x = item(collection, slug);
  if (!x) return {};
  return { title: titleOf(x), description: summaryOf(x) || undefined, alternates: { canonical: `/${collection}/${slug}` }, openGraph: imageOf(x) ? { images: [imageOf(x)] } : undefined };
}

export default async function Page({ params }: { params: Promise<{ collection: string; slug: string }> }) {
  const { collection, slug } = await params;
  const x = item(collection, slug);
  if (!x) notFound();
  return (
    <article className="post">
      <a href={`/${collection}`} className="back">{label(collection)}</a>
      <h1>{titleOf(x)}</h1>
      {dateOf(x) && <time>{dateOf(x).slice(0, 10)}</time>}
      {summaryOf(x) && <p className="lead">{summaryOf(x)}</p>}
      {imageOf(x) && <img className="cover" src={imageOf(x)} alt="" />}
      <div className="prose" dangerouslySetInnerHTML={{ __html: html(x.body) }} />
    </article>
  );
}
