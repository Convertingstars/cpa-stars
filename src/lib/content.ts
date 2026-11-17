import 'server-only';

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked } from 'marked';

// Blog articles and legal pages are stored as Markdown in src/content/{blog,legal}/<slug>.md.
// The file name is the URL slug (old WordPress slugs, typos included).

const CONTENT_DIR = path.join(process.cwd(), 'src/content');
const marked = new Marked({ gfm: true });

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  /** Small image in the purple header band of the article */
  image: string;
  imageWidth: number;
  imageHeight: number;
  /** Image of the card on /blog/ */
  cardImage: string;
  cardImageWidth: number;
  cardImageHeight: number;
  /** Position on /blog/ (1 = the big "THE LATEST" card) */
  order: number;
  html: string;
};

export type LegalDoc = { slug: string; title: string; html: string };

function readMarkdown(dir: string, slug: string) {
  const file = path.join(CONTENT_DIR, dir, `${slug}.md`);
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  return { data, html: marked.parse(content, { async: false }) };
}

function listSlugs(dir: string) {
  return fs
    .readdirSync(path.join(CONTENT_DIR, dir))
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.slice(0, -3));
}

export function getPost(slug: string): Post {
  const { data, html } = readMarkdown('blog', slug);
  return {
    slug,
    title: String(data.title),
    date: String(data.date),
    excerpt: String(data.excerpt ?? ''),
    image: String(data.image),
    imageWidth: Number(data.imageWidth),
    imageHeight: Number(data.imageHeight),
    cardImage: String(data.cardImage ?? data.image),
    cardImageWidth: Number(data.cardImageWidth ?? data.imageWidth),
    cardImageHeight: Number(data.cardImageHeight ?? data.imageHeight),
    order: Number(data.order ?? 99),
    html,
  };
}

export function getPostSlugs() {
  return listSlugs('blog');
}

export function getPosts(): Post[] {
  return getPostSlugs()
    .map(getPost)
    .sort((a, b) => a.order - b.order);
}

export function getLegal(slug: string): LegalDoc {
  const { data, html } = readMarkdown('legal', slug);
  return { slug, title: String(data.title), html };
}
