// Page metadata. Every page builds its `Metadata` through
// `pageMetadata()`; no page builds `Metadata` by hand. It covers the title,
// description, canonical URL, robots, Open Graph and Twitter card tags.
// JSON-LD builders live in `structured-data.ts`.
import type { Metadata } from 'next';
import { siteIndexable } from './site-config';
import { absoluteUrl } from './site-url';

export const SITE_NAME = 'Salmon UI';

/** The default Open Graph image (`app/og.png/route.tsx`), shared by every page. */
export const OG_IMAGE = {
  path: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Salmon UI: one React library, from a button to a million-row grid',
} as const;

export type PageKind = 'landing' | 'docs' | 'reference' | 'demo' | 'not-found';

export type PageMetadataInput = {
  /**
   * Page title without the site suffix; for the landing page, the tagline.
   * Several candidates, in order of preference, let `pickTitle()` choose
   * the first whose full title has a search-friendly length.
   */
  title: string | readonly string[];
  /** Fitted to `DESCRIPTION_LENGTH` by `fitDescription()`. */
  description: string;
  /** Sentences `fitDescription()` appends, in order, to a description shorter than the minimum. */
  descriptionContext?: readonly string[];
  /** Site path, for example `/docs/data-grid/sorting` (`/` for the landing page). */
  path: string;
  kind: PageKind;
  /**
   * Site path of the page's Markdown version, emitted as `<link rel="alternate" type="text/markdown">`.
   */
  markdownPath?: string;
};

/** `<page title> | Salmon UI`; the landing page is `Salmon UI: <tagline>`. */
export function pageTitle(title: string, kind: PageKind): string {
  return kind === 'landing' ? `${SITE_NAME}: ${title}` : `${title} | ${SITE_NAME}`;
}

/** Full titles (with the site suffix) of this length are neither cut short in results nor too thin to say what the page is. */
export const TITLE_LENGTH = { min: 30, max: 60 } as const;
/** Meta descriptions: long enough to describe the page, short enough not to be cut in results. */
export const DESCRIPTION_LENGTH = { min: 70, max: 160 } as const;

/**
 * The first candidate whose full title is within `TITLE_LENGTH`; when none
 * is, the shortest one of at least the minimum, else the longest.
 */
export function pickTitle(candidates: string | readonly string[], kind: PageKind): string {
  const list = typeof candidates === 'string' ? [candidates] : candidates;
  const length = (title: string) => pageTitle(title, kind).length;
  const fits = list.find((title) => length(title) >= TITLE_LENGTH.min && length(title) <= TITLE_LENGTH.max);
  if (fits !== undefined) return fits;
  const longEnough = list.filter((title) => length(title) >= TITLE_LENGTH.min).sort((a, b) => length(a) - length(b));
  return longEnough[0] ?? [...list].sort((a, b) => length(b) - length(a))[0]!;
}

/** Words a cut description must not end on. */
const DANGLING = /\s+(?:a|an|and|as|at|by|for|from|in|into|its|of|on|or|over|the|their|to|with|without)$/i;

/** Plain text: no Markdown code ticks, one space between words. */
const plain = (text: string) => text.replace(/`/g, '').replace(/\s+/g, ' ').trim();

/** Ends a sentence with a period unless it already ends with terminal punctuation. */
const sentence = (text: string) => (/[.!?…]$/.test(text) ? text : `${text}.`);

/**
 * Cuts `text` to at most `max` characters: after the last whole sentence
 * that is long enough, else on a word boundary (never inside an open
 * bracket or quote, never after a dangling word or separator) with an
 * ellipsis.
 */
function cut(text: string, max: number): string {
  const ends = [...text.matchAll(/[.!?](?=\s)/g)].map((match) => match.index! + 1).filter((end) => end <= max + 1);
  const last = ends.at(-1);
  if (last !== undefined && last >= DESCRIPTION_LENGTH.min) return text.slice(0, last);
  let head = text.slice(0, max);
  if (text[max] !== ' ' && head.includes(' ')) head = head.slice(0, head.lastIndexOf(' '));
  for (;;) {
    const before = head;
    if ((head.match(/\(/g) ?? []).length > (head.match(/\)/g) ?? []).length) head = head.slice(0, head.lastIndexOf('('));
    if ((head.match(/"/g) ?? []).length % 2 === 1) head = head.slice(0, head.lastIndexOf('"'));
    head = head.replace(/[\s,;:–—\-/(&+.]+$/, '').replace(DANGLING, '');
    if (head === before) break;
  }
  return `${head}…`;
}

/**
 * A meta description within `DESCRIPTION_LENGTH`: a long one is cut on a
 * sentence or word boundary, a short one gets the `context` sentences
 * appended while they fit.
 */
export function fitDescription(description: string, context: readonly string[] = []): string {
  let text = plain(description);
  if (text.length > DESCRIPTION_LENGTH.max) {
    // Asides in parentheses go first: they are details, and a cut inside one loses the rest of it.
    const lean = text.replace(/\s*\([^()]*\)/g, '');
    if (lean.length <= DESCRIPTION_LENGTH.max && lean.length >= DESCRIPTION_LENGTH.min) return lean;
    return cut(lean.length >= DESCRIPTION_LENGTH.min ? lean : text, DESCRIPTION_LENGTH.max - 1);
  }
  for (const extra of context) {
    if (text.length >= DESCRIPTION_LENGTH.min) break;
    const next = `${sentence(text)} ${sentence(plain(extra))}`;
    if (next.length <= DESCRIPTION_LENGTH.max) text = next;
  }
  return text;
}

export function pageMetadata({ title: titles, description: rawDescription, descriptionContext, path, kind, markdownPath }: PageMetadataInput): Metadata {
  const title = pickTitle(titles, kind);
  const description = fitDescription(rawDescription, descriptionContext);
  const fullTitle = pageTitle(title, kind);
  const url = absoluteUrl(path);
  const image = { url: absoluteUrl(OG_IMAGE.path), width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt, type: 'image/png' };
  // The 404 page is served at every missing URL: a canonical (or og:url)
  // would point all of them at `/404`. The landing page renders its own
  // (`https://salmonui.dev/`): Next.js would print the root without its slash.
  const notFound = kind === 'not-found';
  const ownUrl = notFound || kind === 'landing';
  const alternates = { ...(ownUrl ? {} : { canonical: url }), ...(markdownPath ? { types: { 'text/markdown': absoluteUrl(markdownPath) } } : {}) };
  return {
    title: { absolute: fullTitle },
    description,
    ...(Object.keys(alternates).length > 0 ? { alternates } : {}),
    ...(notFound || !siteIndexable ? { robots: { index: false } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      ...(ownUrl ? {} : { url }),
      siteName: SITE_NAME,
      type: kind === 'landing' ? 'website' : 'article',
      locale: 'en_US',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
