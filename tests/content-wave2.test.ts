import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIAS_ARTICLES, matchGuidesForOutlets } from '../src/data/guias';
import { OUTLETS_REGISTRY } from '../src/utils/outlets';
import { buildSitemapXml } from '../src/utils/sitemap';

const WAVE2_SLUGS = [
  'quien-es-el-dueno-de-cronica-grupo-olmos',
  'quien-es-el-dueno-de-la-derecha-diario',
  'quien-financia-eldiarioar-y-cenital',
] as const;

test('Ticket 001: las 3 nuevas guías de Ola 2 están publicadas con FAQ, fuentes y aparecen en el sitemap', () => {
  for (const slug of WAVE2_SLUGS) {
    const guide = GUIAS_ARTICLES.find((g) => g.slug === slug);
    assert.ok(guide, `Falta la guía ${slug} en GUIAS_ARTICLES`);
    assert.equal(guide.status, 'publicado');
    assert.ok(guide.faq.length >= 4, `${slug} debe tener al menos 4 FAQs`);
    assert.ok(guide.sources.length >= 3, `${slug} debe citar al menos 3 fuentes`);
    assert.ok(guide.content.sections.length >= 3, `${slug} debe tener al menos 3 secciones`);
    assert.equal(guide.canonicalUrl, `https://www.politicheck.com.ar/guias/${slug}`);
  }

  const xml = buildSitemapXml({
    baseUrl: 'https://www.politicheck.com.ar',
    today: '2026-12-02',
    specials: [],
    guides: GUIAS_ARTICLES,
    politicians: [],
    promises: [],
    stories: [],
  });

  for (const slug of WAVE2_SLUGS) {
    assert.match(xml, new RegExp(`/guias/${slug}</loc>`));
  }
});

test('Ticket 001: Pillar Page enlaza a las 3 nuevas guías y outlets.ts refleja propiedad verificada a dic 2026', () => {
  const pillar = GUIAS_ARTICLES.find((g) => g.slug === 'mapa-de-medios-argentina');
  assert.ok(pillar);
  const pillarHtml = pillar.content.sections.map((s) => s.bodyHtml).join('\n');
  for (const slug of WAVE2_SLUGS) {
    assert.match(pillarHtml, new RegExp(`/guias/${slug}`), `Pillar Page debe enlazar a /guias/${slug}`);
  }

  assert.match(OUTLETS_REGISTRY.derechadiario.ownership.group, /Javier Negre/i);
  assert.equal(OUTLETS_REGISTRY.derechadiario.ownership.fundingType, 'privado_corporativo');
  assert.match(OUTLETS_REGISTRY.eldiarioar.ownership.group, /Prensa Digital/i);
  assert.match(OUTLETS_REGISTRY.cenital.ownership.group, /P35SUR/i);
});

test('Ticket 001: matchGuidesForOutlets mapea los nuevos medios sin colisionar Infobae con BAE Negocios', () => {
  const infobaeOnly = matchGuidesForOutlets(['Infobae']).map((g) => g.slug);
  assert.deepEqual(infobaeOnly, ['quien-es-el-dueno-de-infobae']);

  const wave2Matches = matchGuidesForOutlets(['BAE Negocios', 'La Derecha Diario', 'Cenital']).map((g) => g.slug);
  assert.deepEqual(wave2Matches, [...WAVE2_SLUGS]);
});
