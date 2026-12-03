import type { MetadataRoute } from 'next';
import site from '@/site.config.json';
import { collections, items } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, '');
  return [{ url: `${base}/` }, ...collections().flatMap((c) => [{ url: `${base}/${c}` }, ...items(c).map((x) => ({ url: `${base}/${c}/${x.slug}` }))])];
}
