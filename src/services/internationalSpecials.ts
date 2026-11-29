import type { Article, StoryCluster } from '../types';
import {
  INTERNATIONAL_SPECIALS,
  getDefaultInternationalSpecialConfig,
  getInternationalSpecialBySlug,
  type InternationalSpecial,
  type InternationalSpecialSlug,
} from '../data/international_specials';
import { supabase } from './supabase';

export interface InternationalSpecialsConfig {
  activeSlug: InternationalSpecialSlug | null;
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

    const matchedSpecial = getInternationalSpecialBySlug(data.active_slug);
    const validSlug: InternationalSpecialSlug | null = matchedSpecial ? matchedSpecial.slug : null;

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

export function isClusterRelevantToSpecial(
  special: InternationalSpecial,
  cluster: Pick<StoryCluster, 'neutralHeadline' | 'summary' | 'kicker' | 'articles'>
): boolean {
  if (
    special.isRelevantArticle({
      title: cluster.neutralHeadline,
      snippet: `${cluster.kicker || ''} ${cluster.summary || ''}`,
      url: '',
    })
  ) {
    return true;
  }
  return (cluster.articles || []).some((art) => special.isRelevantArticle(art));
}

export function getSpecialClusters(
  special: InternationalSpecial,
  liveClusters: StoryCluster[] = [],
  options: { isActive?: boolean } = {}
): StoryCluster[] {
  const { isActive = true } = options;

  // Archived specials with curated historical clusters preserve their archive
  // instead of being overwritten by unrelated recent mentions.
  if (!isActive && special.archivedClusters && special.archivedClusters.length > 0) {
    return special.archivedClusters;
  }

  const matchedLive = liveClusters.filter((cluster) => isClusterRelevantToSpecial(special, cluster));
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
  } = {},
  options: { isActive?: boolean } = {}
): Article[] {
  const { isActive = true } = options;

  if (!isActive && special.archivedDispatches && special.archivedDispatches.length > 0) {
    return special.archivedDispatches;
  }

  const specialOwn = (sources.specialFeedArticles || []).filter((art) => special.isRelevantArticle(art));
  const matchedLive = (sources.liveArticles || []).filter((art) => special.isRelevantArticle(art));
  const matchedForeign = (sources.foreignArticles || []).filter((art) => special.isRelevantArticle(art));

  const combined = [...specialOwn, ...matchedLive, ...matchedForeign];
  combined.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  const finalPool = combined.length > 0 ? combined : special.archivedDispatches || [];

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
