import type { Article, StoryCluster } from '../types';
import {
  INTERNATIONAL_SPECIALS,
  getDefaultInternationalSpecialConfig,
  getInternationalSpecialBySlug,
  type InternationalSpecial,
} from '../data/international_specials';
import { supabase } from './supabase';

export interface InternationalSpecialsConfig {
  activeSlug: string | null;
  featuredInHeader: boolean;
  updatedAt?: string;
  updatedBy?: string | null;
  source: 'supabase' | 'fallback';
}

const CONFIG_CACHE_TTL_MS = 60 * 1000;
let cachedConfig: { data: InternationalSpecialsConfig; expiresAt: number } | null = null;

export function invalidateInternationalSpecialsCache(): void {
  cachedConfig = null;
}

export async function getInternationalSpecialsConfig(): Promise<InternationalSpecialsConfig> {
  if (cachedConfig && Date.now() < cachedConfig.expiresAt) {
    return cachedConfig.data;
  }

  const fallbackDefaults = getDefaultInternationalSpecialConfig();
  const fallback: InternationalSpecialsConfig = {
    activeSlug: fallbackDefaults.activeSlug,
    featuredInHeader: fallbackDefaults.featuredInHeader,
    source: 'fallback',
  };

  if (!supabase) {
    return fallback;
  }

  try {
    const { data, error } = await supabase
      .from('international_specials_config')
      .select('active_slug, featured_in_header, updated_at, updated_by')
      .eq('id', 'default')
      .maybeSingle();

    if (error || !data) {
      return fallback;
    }

    const validSlug =
      data.active_slug && getInternationalSpecialBySlug(data.active_slug)
        ? data.active_slug
        : null;

    const resolved: InternationalSpecialsConfig = {
      activeSlug: validSlug,
      featuredInHeader: Boolean(data.featured_in_header && validSlug),
      updatedAt: data.updated_at || undefined,
      updatedBy: data.updated_by || null,
      source: 'supabase',
    };

    cachedConfig = {
      data: resolved,
      expiresAt: Date.now() + CONFIG_CACHE_TTL_MS,
    };

    return resolved;
  } catch (err) {
    console.warn('[InternationalSpecials] Failed reading Supabase config, using fallback:', err);
    return fallback;
  }
}

export async function getActiveInternationalSpecialState(): Promise<{
  config: InternationalSpecialsConfig;
  activeSpecial: InternationalSpecial | null;
  archivedSpecials: InternationalSpecial[];
}> {
  const config = await getInternationalSpecialsConfig();
  const activeSpecial = config.activeSlug ? getInternationalSpecialBySlug(config.activeSlug) || null : null;
  const archivedSpecials = INTERNATIONAL_SPECIALS.filter((s) => s.slug !== activeSpecial?.slug);

  return {
    config,
    activeSpecial,
    archivedSpecials,
  };
}

export function getSpecialClusters(
  special: InternationalSpecial,
  liveClusters: StoryCluster[] = []
): StoryCluster[] {
  const matchedLive = liveClusters.filter((cluster) => special.isRelevantCluster(cluster));

  if (matchedLive.length > 0) {
    return matchedLive;
  }

  return special.archivedClusters || [];
}

export function getSpecialDispatches(
  special: InternationalSpecial,
  sources: {
    specialFeedArticles?: Article[];
    liveArticles?: Article[];
    foreignArticles?: Article[];
  } = {}
): Article[] {
  const specialOwn = (sources.specialFeedArticles || []).filter((art) => special.isRelevantArticle(art));
  const matchedLive = (sources.liveArticles || []).filter((art) => special.isRelevantArticle(art));
  const matchedForeign = (sources.foreignArticles || []).filter((art) => special.isRelevantArticle(art));

  const combined = [...specialOwn, ...matchedLive, ...matchedForeign];
  combined.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  const archivedFallback = combined.length === 0 ? special.archivedDispatches || [] : [];
  const finalPool = combined.length > 0 ? combined : archivedFallback;

  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const unique: Article[] = [];

  for (const article of finalPool) {
    const cleanUrl = (article.url || '').split('?')[0].toLowerCase().trim();
    const normTitle = (article.title || '').toLowerCase().replace(/[^a-z0-9]/gi, '').slice(0, 42);
    if (!cleanUrl || seenUrls.has(cleanUrl) || (normTitle && seenTitles.has(normTitle))) continue;
    seenUrls.add(cleanUrl);
    if (normTitle) seenTitles.add(normTitle);
    unique.push(article);
  }

  return unique;
}
