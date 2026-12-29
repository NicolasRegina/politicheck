import fs from 'node:fs';
import path from 'node:path';
import type { Article } from '../../types';
import { sanitizeArticle } from '../../utils/htmlEntities';
import { getStandardRssFeeds, getSpecialRssFeeds } from './sources';
import { parseFeed } from './parser';
import { isRelevantToArgentina } from './filters';

export interface SyncResult {
  timestamp: string;
  totalFetched: number;
  uniqueArticles: number;
  newArticlesCount?: number;
  foreignArticlesCount?: number;
  outletsCoverage: Record<string, number>;
  articles: Article[];
  foreignArticles: Article[];
}

const CACHE_FILE_PATH = path.resolve(process.cwd(), 'src/data/live_articles.json');
const FOREIGN_CACHE_FILE_PATH = path.resolve(process.cwd(), 'src/data/foreign_articles.json');

export async function syncAllRssFeeds(): Promise<SyncResult> {
  const standardFeeds = getStandardRssFeeds();
  console.log(`[RSS Sync] Starting parallel fetch of ${standardFeeds.length} official feeds (national and international)...`);
  const startTime = Date.now();

  const results = await Promise.allSettled(
    standardFeeds.map(feed => parseFeed(feed))
  );

  const nationalArticles: Article[] = [];
  const foreignArticles: Article[] = [];
  const outletsCoverage: Record<string, number> = {};

  results.forEach((res, idx) => {
    const feed = standardFeeds[idx];
    if (res.status === 'fulfilled') {
      const articles = res.value;
      outletsCoverage[feed.outletId] = (outletsCoverage[feed.outletId] || 0) + articles.length;

      if (feed.category === 'internacional') {
        // Filter international articles to retain only those covering Argentina, its leaders, and economy
        const relevant = articles.filter(art => isRelevantToArgentina(art));
        foreignArticles.push(...relevant);
      } else {
        nationalArticles.push(...articles);
      }
    } else {
      console.warn(`[RSS Sync] Failed feed ${feed.id}:`, res.reason);
    }
  });

  // De-duplicate by URL or normalized Title
  function deduplicate(list: Article[]): Article[] {
    const seenUrls = new Set<string>();
    const seenTitles = new Set<string>();
    const unique: Article[] = [];

    for (const art of list) {
      const cleanUrl = art.url.split('?')[0].toLowerCase();
      const normalizedTitle = art.title.toLowerCase().replace(/[^a-z0-9]/gi, '').slice(0, 40);

      if (!seenUrls.has(cleanUrl) && !seenTitles.has(normalizedTitle)) {
        seenUrls.add(cleanUrl);
        seenTitles.add(normalizedTitle);
        unique.push(art);
      }
    }
    return unique;
  }

  const uniqueNational = deduplicate(nationalArticles);
  const uniqueForeign = deduplicate(foreignArticles);

  // Sort strictly by timestamp descending (newest first across ALL outlets)
  uniqueNational.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  uniqueForeign.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  const combinedArticles = [...uniqueNational, ...uniqueForeign];
  combinedArticles.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  // Check how many are genuinely new compared to existing cache
  const existingArticles = getCachedArticles();
  const existingUrls = new Set(existingArticles.map(a => a.url.split('?')[0].toLowerCase()));
  const newArticlesCount = combinedArticles.filter(a => !existingUrls.has(a.url.split('?')[0].toLowerCase())).length;

  const syncResult: SyncResult = {
    timestamp: new Date().toISOString(),
    totalFetched: nationalArticles.length + foreignArticles.length,
    uniqueArticles: combinedArticles.length,
    newArticlesCount,
    foreignArticlesCount: uniqueForeign.length,
    outletsCoverage,
    articles: combinedArticles,
    foreignArticles: uniqueForeign
  };

  // Save live feed and foreign feed to Supabase cloud cache
  try {
    const { saveLiveArticlesToSupabase, saveLiveForeignArticlesToSupabase } = await import('../supabase');
    await Promise.all([
      saveLiveArticlesToSupabase(combinedArticles, syncResult.timestamp),
      saveLiveForeignArticlesToSupabase(uniqueForeign, syncResult.timestamp)
    ]);
    console.log(`[RSS Sync] Successfully saved ${combinedArticles.length} live articles and ${uniqueForeign.length} foreign articles to Supabase.`);
  } catch (supabaseErr) {
    console.warn('[RSS Sync] Could not save live feed to Supabase:', supabaseErr);
  }

  try {
    const dir = path.dirname(CACHE_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(CACHE_FILE_PATH, JSON.stringify(syncResult, null, 2), 'utf-8');
    fs.writeFileSync(FOREIGN_CACHE_FILE_PATH, JSON.stringify(uniqueForeign, null, 2), 'utf-8');
    console.log(`[RSS Sync] Saved ${combinedArticles.length} unique articles (${uniqueForeign.length} foreign on Argentina) in ${Date.now() - startTime}ms`);
  } catch (err: any) {
    if (err?.code !== 'EROFS') {
      console.error('[RSS Sync] Failed to write cache files:', err);
    }
  }

  return syncResult;
}

export function getCachedArticles(): Article[] {
  try {
    if (fs.existsSync(CACHE_FILE_PATH)) {
      const content = fs.readFileSync(CACHE_FILE_PATH, 'utf-8');
      const data: SyncResult = JSON.parse(content);
      return (data.articles || []).map(sanitizeArticle);
    }
  } catch (err) {
    console.warn('[RSS Sync] Could not read cache file, fallback to empty:', err);
  }
  return [];
}

export async function getCachedArticlesAsync(): Promise<Article[]> {
  try {
    const { getLiveArticlesFromSupabase } = await import('../supabase');
    const cloudFeed = await getLiveArticlesFromSupabase();
    if (cloudFeed && cloudFeed.articles.length > 0) {
      return cloudFeed.articles.map(sanitizeArticle);
    }
  } catch (err) {
    console.warn('[RSS Sync] Cloud feed read error, fallback to local:', err);
  }
  return getCachedArticles();
}

export function getCachedForeignArticles(): Article[] {
  try {
    if (fs.existsSync(FOREIGN_CACHE_FILE_PATH)) {
      const content = fs.readFileSync(FOREIGN_CACHE_FILE_PATH, 'utf-8');
      return ((JSON.parse(content) || []) as Article[]).map(sanitizeArticle);
    }
  } catch (err) {
    console.warn('[RSS Sync] Could not read foreign cache file, fallback to empty:', err);
  }
  return [];
}

export async function getCachedForeignArticlesAsync(): Promise<Article[]> {
  try {
    const { getLiveForeignArticlesFromSupabase } = await import('../supabase');
    const cloudForeign = await getLiveForeignArticlesFromSupabase();
    if (cloudForeign && cloudForeign.articles.length > 0) {
      return cloudForeign.articles.map(sanitizeArticle);
    }
  } catch (err) {
    console.warn('[RSS Sync] Cloud foreign feed read error, fallback to local:', err);
  }
  return getCachedForeignArticles();
}

export function getLastSyncTimestamp(): string | null {
  try {
    if (fs.existsSync(CACHE_FILE_PATH)) {
      const content = fs.readFileSync(CACHE_FILE_PATH, 'utf-8');
      const data: SyncResult = JSON.parse(content);
      return data.timestamp || null;
    }
  } catch (err) {
    console.warn('[RSS Sync] Could not read cache timestamp:', err);
  }
  return null;
}

export async function getLastSyncTimestampAsync(): Promise<string | null> {
  try {
    const { getLastSyncTimestampFromSupabase } = await import('../supabase');
    const cloudTs = await getLastSyncTimestampFromSupabase();
    if (cloudTs) {
      return cloudTs;
    }
  } catch {}
  return getLastSyncTimestamp();
}

const SPECIAL_FEED_CACHE_TTL_MS = 3 * 60 * 1000;
const specialFeedCache = new Map<string, { articles: Article[]; expiresAt: number }>();

/**
 * Fetches isolated RSS feeds scoped strictly to a specific International Special (ADR-0010).
 * Never mixes into national live_articles or general foreign_articles caches.
 */
export async function getSpecialFeedArticlesAsync(specialSlug: string): Promise<Article[]> {
  if (!specialSlug) return [];

  const cached = specialFeedCache.get(specialSlug);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.articles;
  }

  const specialFeeds = getSpecialRssFeeds(specialSlug);
  if (specialFeeds.length === 0) {
    return [];
  }

  const results = await Promise.allSettled(specialFeeds.map((feed) => parseFeed(feed)));
  const collected: Article[] = [];

  results.forEach((res, idx) => {
    if (res.status === 'fulfilled') {
      collected.push(...res.value);
    } else {
      console.warn(`[RSS Special Sync] Failed feed ${specialFeeds[idx].id}:`, res.reason);
    }
  });

  collected.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  specialFeedCache.set(specialSlug, {
    articles: collected,
    expiresAt: Date.now() + SPECIAL_FEED_CACHE_TTL_MS,
  });

  return collected;
}
