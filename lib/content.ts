// The site's content: one folder per collection under content/, one Markdown file per item. The front matter holds
// the item's fields (title, dates, pictures, references…), the rest of the file is its text. Calque's CMS edits these
// files; the pages below read them at build time.
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

export type Item = { collection: string; slug: string; fields: Record<string, string | string[]>; body: string };
const ROOT = path.join(process.cwd(), 'content');

// A small front matter reader: `key: value` lines (quoted or not) and block lists (`key:` then `  - a`).
function parse(text: string): { fields: Record<string, string | string[]>; body: string } {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!m) return { fields: {}, body: text };
  const fields: Record<string, string | string[]> = {};
  let list: string | null = null;
  const unquote = (v: string) => {
    const t = v.trim();
    if (t.startsWith('"') && t.endsWith('"')) { try { return JSON.parse(t); } catch { return t.slice(1, -1); } }
    if (t.startsWith("'") && t.endsWith("'")) return t.slice(1, -1).replace(/''/g, "'");
    return t;
  };
  for (const line of m[1].split('\n')) {
    const item = /^\s+-\s+(.*)$/.exec(line);
    if (item && list) { (fields[list] as string[]).push(unquote(item[1])); continue; }
    const kv = /^([A-Za-z_][\w-]*):\s?(.*)$/.exec(line);
    if (!kv) continue;
    if (kv[2].trim() === '') { list = kv[1]; fields[kv[1]] = []; continue; }
    list = null; fields[kv[1]] = unquote(kv[2]);
  }
  return { fields, body: text.slice(m[0].length) };
}

export function collections(): string[] {
  if (!fs.existsSync(ROOT)) return [];
  return fs.readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory() && items(d.name).length > 0).map((d) => d.name).sort();
}

export function items(collection: string): Item[] {
  const dir = path.join(ROOT, collection);
  if (!/^[\w-]+$/.test(collection) || !fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f)).map((f) => {
    const { fields, body } = parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    return { collection, slug: f.replace(/\.mdx?$/, ''), fields, body };
  }).filter((x) => x.fields.draft !== 'true').sort((a, b) => dateOf(b).localeCompare(dateOf(a)) || titleOf(a).localeCompare(titleOf(b)));
}

export const item = (collection: string, slug: string) => items(collection).find((x) => x.slug === slug) || null;
export const html = (md: string) => marked.parse(md, { async: false }) as string;
export const label = (c: string) => c.replace(/[-_]+/g, ' ').replace(/^./, (x) => x.toUpperCase());
export const titleOf = (x: Item) => String(x.fields.title || x.slug);

const pick = (x: Item, re: RegExp) => { const k = Object.keys(x.fields).find((f) => re.test(f) && typeof x.fields[f] === 'string' && x.fields[f]); return k ? String(x.fields[k]) : ''; };
export const dateOf = (x: Item) => pick(x, /^(date|published|publish-date|published-on|created)$/i);
export const summaryOf = (x: Item) => pick(x, /^(description|summary|excerpt|preview|intro|lead|subtitle)$/i);
// the item's picture: a field named like one, else the first field holding an image path
export const imageOf = (x: Item) => pick(x, /^(image|cover|thumbnail|picture|photo|hero|illu|og-?image)$/i)
  || Object.values(x.fields).find((v): v is string => typeof v === 'string' && /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(v)) || '';
