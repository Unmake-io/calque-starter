import type { Metadata } from 'next';
import site from '@/site.config.json';
import { siteUrl } from '@/lib/site-url';
import { collections, label } from '@/lib/content';
import './globals.css';

export const metadata: Metadata = { metadataBase: new URL(siteUrl()), title: { default: site.name, template: `%s · ${site.name}` }, description: site.description };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cols = collections();
  return (
    <html lang="en">
      <body>
        <header className="top">
          <a href="/" className="brand">{site.name}</a>
          <nav>{cols.map((c) => <a key={c} href={`/${c}`}>{label(c)}</a>)}</nav>
        </header>
        <main>{children}</main>
        <footer className="foot"><span>© {new Date().getFullYear()} {site.name}</span></footer>
      </body>
    </html>
  );
}
