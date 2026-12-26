import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const read = (rel: string) => fs.readFileSync(path.join(process.cwd(), rel), 'utf8');

test('origin transfer guard: homepage does not SSR-render duplicate hidden PromiseCard grid and uses >= 1800s s-maxage', () => {
  const indexAstro = read('src/pages/index.astro');
  assert.doesNotMatch(indexAstro, /import PromiseCard from/);
  assert.doesNotMatch(indexAstro, /<PromiseCard\b/);
  assert.match(indexAstro, /s-maxage=1800/);
  assert.match(indexAstro, /href="\/promesas"/);
});

test('origin transfer guard: /api/news/latest omits unused latestArticles payload and caches >= 300s', () => {
  const latestApi = read('src/pages/api/news/latest.ts');
  assert.doesNotMatch(latestApi, /latestArticles/);
  assert.match(latestApi, /s-maxage=300/);
});

test('origin transfer guard: speculation-rules.json only prefetches static /guias/* routes', () => {
  const rules = JSON.parse(read('public/speculation-rules.json'));
  const andClause = rules?.prefetch?.[0]?.where?.and ?? [];
  const hrefMatch = andClause.find((c: any) => typeof c?.href_matches === 'string');
  assert.equal(hrefMatch?.href_matches, '/guias/*');
});

test('origin transfer guard: SSR listing routes and archived specials use extended s-maxage TTLs', () => {
  for (const file of [
    'src/pages/mirada-exterior.astro',
    'src/pages/politicos.astro',
    'src/pages/promesas.astro',
  ]) {
    assert.match(read(file), /s-maxage=1800/, `${file} must set s-maxage=1800`);
  }
  assert.match(read('src/pages/sitemap.xml.ts'), /s-maxage=3600/);
  assert.match(read('src/pages/especial/[slug].astro'), /s-maxage=86400/);
});
