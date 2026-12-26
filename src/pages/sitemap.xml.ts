import type { APIRoute } from 'astro';
import { GUIAS_ARTICLES } from '../data/guias';
import { POLITICIANS_LIST } from '../data/politicians';
import rawPromises from '../data/promises.json';
import rawStories from '../data/clustered_stories.json';
import { INTERNATIONAL_SPECIALS } from '../data/international_specials';
import { brazilElectionClusters } from '../data/brasil_election';
import { getNewsClustersFromSupabase } from '../services/supabase';
import { getAllPoliticians } from '../services/politicians';
import { buildSitemapXml, selectNonEmptyOrFallback } from '../utils/sitemap';

export const prerender = false;

export const GET: APIRoute = async () => {
  const [liveClusters, activePoliticians] = await Promise.all([
    getNewsClustersFromSupabase({ maxAgeDays: 30, limit: 200 }).catch(() => null),
    getAllPoliticians().catch(() => POLITICIANS_LIST),
  ]);

  const fallbackStories = Array.isArray(rawStories) ? rawStories : [];
  const stories = selectNonEmptyOrFallback(liveClusters, fallbackStories);
  const politicians = selectNonEmptyOrFallback(activePoliticians, POLITICIANS_LIST);

  const sitemapXml = buildSitemapXml({
    baseUrl: 'https://www.politicheck.com.ar',
    specials: INTERNATIONAL_SPECIALS,
    guides: GUIAS_ARTICLES,
    politicians,
    promises: Array.isArray(rawPromises) ? rawPromises : [],
    stories,
    archiveStories: brazilElectionClusters,
  });

  return new Response(sitemapXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
};
