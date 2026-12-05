import site from '@/site.config.json';

// The site's address: site.config.json's url once it is set, else the address Vercel gives the production deployment,
// so the sitemap and robots.txt point at the real site from the first deploy (example.com sent scanners nowhere).
export function siteUrl() {
  const set = site.url && !/example\.com/.test(site.url) ? site.url : '';
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '';
  return (set || (vercel ? `https://${vercel}` : 'http://localhost:3000')).replace(/\/$/, '');
}
