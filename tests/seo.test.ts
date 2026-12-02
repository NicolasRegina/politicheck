import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSitemapXml, selectNonEmptyOrFallback } from '../src/utils/sitemap';
import { resolveNotFoundPolicy } from '../src/utils/seo';

test('buildSitemapXml incluye rutas core e Historias dinámicas con lastmod ISO desde timestamp numérico o string', () => {
  const xml = buildSitemapXml({
    baseUrl: 'https://www.politicheck.com.ar',
    today: '2026-12-02',
    specials: [{ slug: 'elecciones-espana-2026', defaultStatus: 'active' }],
    guides: [],
    politicians: [{ slug: 'javier-milei' }],
    promises: [{ id: 'milei-inflacion' }],
    stories: [
      { id: 'dolar-hoy-2026', timestamp: Date.UTC(2026, 11, 1, 15, 30, 0) },
      { id: 'presupuesto-2027', timestamp: String(Date.UTC(2026, 10, 28, 12, 0, 0)) },
    ],
    archiveStories: [],
  });

  assert.match(xml, /<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<loc>https:\/\/www\.politicheck\.com\.ar\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/www\.politicheck\.com\.ar\/especial\/elecciones-espana-2026<\/loc>/);
  assert.match(xml, /<loc>https:\/\/www\.politicheck\.com\.ar\/politico\/javier-milei<\/loc>/);
  assert.match(xml, /<loc>https:\/\/www\.politicheck\.com\.ar\/promesa\/milei-inflacion<\/loc>/);
  assert.match(
    xml,
    /<loc>https:\/\/www\.politicheck\.com\.ar\/historia\/dolar-hoy-2026<\/loc>\s*<lastmod>2026-12-01<\/lastmod>/
  );
  assert.match(
    xml,
    /<loc>https:\/\/www\.politicheck\.com\.ar\/historia\/presupuesto-2027<\/loc>\s*<lastmod>2026-11-28<\/lastmod>/
  );
});

test('buildSitemapXml deduplica loc, excluye guías borrador y aplica percent-encoding RFC 3986 + escape XML', () => {
  const xml = buildSitemapXml({
    baseUrl: 'https://www.politicheck.com.ar',
    today: '2026-12-02',
    specials: [],
    guides: [
      { slug: 'guia-publicada', status: 'publicado', isoUpdatedAt: '2026-11-10T10:00:00Z' },
      { slug: 'guia-borrador', status: 'borrador', isoUpdatedAt: '2026-11-10T10:00:00Z' },
    ],
    politicians: [
      { slug: 'javier-milei' },
      { slug: 'javier-milei' },
    ],
    promises: [],
    stories: [
      { id: 'historia-dup', timestamp: Date.UTC(2026, 11, 2) },
      { id: 'historia año & 2026', timestamp: Date.UTC(2026, 11, 2) },
    ],
    archiveStories: [
      { id: 'historia-dup', timestamp: Date.UTC(2026, 10, 1) },
    ],
  });

  assert.match(xml, /<loc>https:\/\/www\.politicheck\.com\.ar\/guias\/guia-publicada<\/loc>\s*<lastmod>2026-11-10<\/lastmod>/);
  assert.doesNotMatch(xml, /guia-borrador/);

  const mileiMatches = xml.match(/\/politico\/javier-milei<\/loc>/g) || [];
  assert.equal(mileiMatches.length, 1);

  const dupStoryMatches = xml.match(/\/historia\/historia-dup<\/loc>/g) || [];
  assert.equal(dupStoryMatches.length, 1);

  assert.match(
    xml,
    /<loc>https:\/\/www\.politicheck\.com\.ar\/historia\/historia%20a%C3%B1o%20%26%202026<\/loc>/
  );
});

test('selectNonEmptyOrFallback usa fallback cuando Supabase devuelve null o lista vacía', () => {
  const fallback = [{ id: 'local-1' }];
  assert.deepEqual(selectNonEmptyOrFallback(null, fallback), fallback);
  assert.deepEqual(selectNonEmptyOrFallback([], fallback), fallback);
  assert.deepEqual(selectNonEmptyOrFallback([{ id: 'live-1' }], fallback), [{ id: 'live-1' }]);
});

test('resolveNotFoundPolicy devuelve 404 + noindex + caché corto cuando el recurso no existe', () => {
  const missing = resolveNotFoundPolicy(false, 'public, s-maxage=3600, stale-while-revalidate=86400');
  assert.deepEqual(missing, {
    status: 404,
    cacheControl: 'public, s-maxage=60',
    noindex: true,
  });

  const existing = resolveNotFoundPolicy(true, 'public, s-maxage=3600, stale-while-revalidate=86400');
  assert.deepEqual(existing, {
    status: 200,
    cacheControl: 'public, s-maxage=3600, stale-while-revalidate=86400',
    noindex: false,
  });
});
