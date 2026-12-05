import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site-url';
import { collections, items } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [{ url: `${base}/` }, ...collections().flatMap((c) => [{ url: `${base}/${c}` }, ...items(c).map((x) => ({ url: `${base}/${c}/${x.slug}` }))])];
}
