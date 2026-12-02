export interface SitemapSpecialInput {
  slug: string;
  defaultStatus?: 'active' | 'archived';
}

export interface SitemapGuideInput {
  slug: string;
  status?: string;
  isoUpdatedAt?: string;
}

export interface SitemapPoliticianInput {
  slug: string;
}

export interface SitemapPromiseInput {
  id: string;
}

export interface SitemapStoryInput {
  id: string;
  timestamp?: number | string | null;
}

export interface BuildSitemapInput {
  baseUrl?: string;
  today?: string;
  specials: SitemapSpecialInput[];
  guides: SitemapGuideInput[];
  politicians: SitemapPoliticianInput[];
  promises: SitemapPromiseInput[];
  stories: SitemapStoryInput[];
  archiveStories?: SitemapStoryInput[];
}

interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

export function selectNonEmptyOrFallback<T>(
  primary: T[] | null | undefined,
  fallback: T[]
): T[] {
  return Array.isArray(primary) && primary.length > 0 ? primary : fallback;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveDateOnly(value: number | string | null | undefined, fallback: string): string {
  if (value === null || value === undefined) return fallback;
  let parsed: Date | null = null;
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    parsed = new Date(value);
  } else if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return fallback;
    parsed = /^\d+$/.test(trimmed) ? new Date(Number(trimmed)) : new Date(trimmed);
  }
  if (parsed && !Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().split('T')[0];
  }
  return fallback;
}

export function buildSitemapXml(input: BuildSitemapInput): string {
  const baseUrl = (input.baseUrl || 'https://www.politicheck.com.ar').replace(/\/+$/, '');
  const today = input.today || new Date().toISOString().split('T')[0];

  const urls: SitemapUrl[] = [
    { loc: `${baseUrl}/`, lastmod: today, changefreq: 'hourly', priority: '1.0' },
    { loc: `${baseUrl}/guias`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/politicos`, lastmod: today, changefreq: 'daily', priority: '0.95' },
    { loc: `${baseUrl}/promesas`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${baseUrl}/mirada-exterior`, lastmod: today, changefreq: 'hourly', priority: '0.9' },
    { loc: `${baseUrl}/metodologia`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${baseUrl}/terminos`, lastmod: '2026-09-27', changefreq: 'monthly', priority: '0.4' },
  ];

  for (const special of input.specials) {
    if (!special?.slug) continue;
    urls.push({
      loc: `${baseUrl}/especial/${encodeURIComponent(special.slug)}`,
      lastmod: today,
      changefreq: special.defaultStatus === 'active' ? 'hourly' : 'monthly',
      priority: special.defaultStatus === 'active' ? '0.95' : '0.7',
    });
  }

  for (const guide of input.guides) {
    if (!guide?.slug || guide.status !== 'publicado') continue;
    urls.push({
      loc: `${baseUrl}/guias/${encodeURIComponent(guide.slug)}`,
      lastmod: resolveDateOnly(guide.isoUpdatedAt, today),
      changefreq: 'weekly',
      priority: '0.9',
    });
  }

  for (const pol of input.politicians) {
    if (!pol?.slug) continue;
    urls.push({
      loc: `${baseUrl}/politico/${encodeURIComponent(pol.slug)}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.85',
    });
  }

  for (const promise of input.promises) {
    if (!promise?.id) continue;
    urls.push({
      loc: `${baseUrl}/promesa/${encodeURIComponent(promise.id)}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.7',
    });
  }

  for (const story of input.stories) {
    if (!story?.id) continue;
    urls.push({
      loc: `${baseUrl}/historia/${encodeURIComponent(story.id)}`,
      lastmod: resolveDateOnly(story.timestamp, today),
      changefreq: 'daily',
      priority: '0.8',
    });
  }

  for (const story of input.archiveStories || []) {
    if (!story?.id) continue;
    urls.push({
      loc: `${baseUrl}/historia/${encodeURIComponent(story.id)}`,
      lastmod: resolveDateOnly(story.timestamp, today),
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  const seenLocs = new Set<string>();
  const dedupedUrls: SitemapUrl[] = [];
  for (const entry of urls) {
    if (seenLocs.has(entry.loc)) continue;
    seenLocs.add(entry.loc);
    dedupedUrls.push(entry);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${dedupedUrls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
}
