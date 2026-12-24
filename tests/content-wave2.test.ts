import fs from 'node:fs';
import path from 'node:path';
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

const WAVE3_SLUGS = [
  'quien-es-el-dueno-de-la-izquierda-diario',
  'quien-es-el-dueno-de-el-economista',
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

test('Fase 2: las 2 guías de Ola 3 están publicadas, enlazadas en Pillar Page y cubren el 100% de los 15 medios nacionales', () => {
  const mediosGuides = GUIAS_ARTICLES.filter((g) => g.cluster === 'medios');
  assert.equal(mediosGuides.length, 13, `Esperaba 13 guías de medios tradicionales, hay ${mediosGuides.length}`);

  const pillar = GUIAS_ARTICLES.find((g) => g.slug === 'mapa-de-medios-argentina');
  assert.ok(pillar);
  const pillarHtml = pillar.content.sections.map((s) => s.bodyHtml).join('\n');

  for (const slug of WAVE3_SLUGS) {
    const guide = GUIAS_ARTICLES.find((g) => g.slug === slug);
    assert.ok(guide, `Falta la guía ${slug}`);
    assert.equal(guide.status, 'publicado');
    assert.ok(guide.faq.length >= 4, `${slug} debe tener al menos 4 FAQs`);
    assert.ok(guide.sources.length >= 3, `${slug} debe citar al menos 3 fuentes`);
    assert.ok(guide.content.sections.length >= 3, `${slug} debe tener al menos 3 secciones`);
    assert.equal(guide.canonicalUrl, `https://www.politicheck.com.ar/guias/${slug}`);
    assert.match(pillarHtml, new RegExp(`/guias/${slug}`), `Pillar Page debe enlazar a /guias/${slug}`);
  }

  assert.match(OUTLETS_REGISTRY.izquierdadiario.ownership.group, /Nuevas Noticias/i);
  assert.match(OUTLETS_REGISTRY.eleconomista.ownership.group, /Esecom S\.A\./i);

  const xml = buildSitemapXml({
    baseUrl: 'https://www.politicheck.com.ar',
    today: '2026-12-03',
    specials: [],
    guides: GUIAS_ARTICLES,
    politicians: [],
    promises: [],
    stories: [],
  });

  for (const slug of WAVE3_SLUGS) {
    assert.match(xml, new RegExp(`/guias/${slug}</loc>`));
  }

  const nationalOutlets = Object.values(OUTLETS_REGISTRY).filter((o) => o.category === 'nacional');
  assert.equal(nationalOutlets.length, 15);
  for (const outlet of nationalOutlets) {
    const matched = matchGuidesForOutlets([outlet.name]);
    assert.equal(
      matched.length,
      1,
      `El medio nacional "${outlet.name}" debe mapear exactamente 1 guía (obtuvo ${matched.length})`
    );
  }
});

test('Vertical Streamings Políticos: 1 guía pilar + 12 monografías publicadas con logos verificados, sourceLinks e inclusión en sitemap', () => {
  const STREAMING_SLUGS = [
    'quien-es-el-dueno-de-carajo',
    'quien-es-el-dueno-de-neura',
    'quien-es-el-dueno-de-gelatina',
    'quien-es-el-dueno-de-carnaval-stream',
    'quien-es-el-dueno-de-blender',
    'quien-es-el-dueno-de-olga',
    'quien-es-el-dueno-de-luzu-tv',
    'quien-es-el-dueno-de-el-destape',
    'quien-es-el-dueno-de-futurock',
    'quien-es-el-dueno-de-vorterix',
    'quien-es-el-dueno-de-bondi-live',
    'quien-es-el-dueno-de-la-casa-streaming',
  ] as const;

  assert.equal(GUIAS_ARTICLES.length, 26, `Esperaba 26 guías totales (13 medios + 13 streamings), hay ${GUIAS_ARTICLES.length}`);
  assert.equal(GUIAS_ARTICLES.filter((g) => g.cluster === 'medios').length, 13);
  const streamingGuides = GUIAS_ARTICLES.filter((g) => g.cluster === 'streamings');
  assert.equal(streamingGuides.length, 13);

  const pillar = GUIAS_ARTICLES.find((g) => g.slug === 'mapa-de-streamings-politicos-argentina');
  assert.ok(pillar, 'Falta la guía pilar mapa-de-streamings-politicos-argentina');
  assert.equal(pillar.isPillar, true);
  assert.equal(pillar.status, 'publicado');
  const pillarHtml = pillar.content.sections.map((s) => s.bodyHtml).join('\n');
  for (const slug of [...STREAMING_SLUGS, 'quien-financia-eldiarioar-y-cenital']) {
    assert.match(pillarHtml, new RegExp(`/guias/${slug}`), `Pilar Streamings debe enlazar a /guias/${slug}`);
  }

  for (const guide of streamingGuides) {
    assert.equal(guide.status, 'publicado');
    assert.ok(guide.faq.length >= 4, `${guide.slug} debe tener al menos 4 FAQs`);
    assert.ok(guide.sourceLinks && guide.sourceLinks.length >= 4, `${guide.slug} debe tener al menos 4 sourceLinks`);
    for (const link of guide.sourceLinks) {
      assert.match(link.url, /^https:\/\//, `URL inválida en ${guide.slug}: ${link.url}`);
    }
  }

  for (const slug of STREAMING_SLUGS) {
    const guide = GUIAS_ARTICLES.find((g) => g.slug === slug);
    assert.ok(guide, `Falta la monografía ${slug}`);
    assert.ok(guide.logoUrl, `Falta logoUrl en ${slug}`);
    const diskPath = path.join(process.cwd(), 'public', guide.logoUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Logo no encontrado en disco: ${diskPath}`);
    assert.ok(fs.statSync(diskPath).size > 3000, `Logo demasiado pequeño/genérico: ${diskPath}`);
  }

  for (const capsuleLogo of ['cenital.jpg', 'urbana-play.jpg']) {
    const logoPath = path.join(process.cwd(), 'public', 'images', 'streamings', capsuleLogo);
    assert.ok(fs.existsSync(logoPath), `Falta public/images/streamings/${capsuleLogo}`);
    assert.ok(fs.statSync(logoPath).size > 3000, `${capsuleLogo} parece un avatar genérico`);
  }

  const xml = buildSitemapXml({
    baseUrl: 'https://www.politicheck.com.ar',
    today: '2026-12-24',
    specials: [],
    guides: GUIAS_ARTICLES,
    politicians: [],
    promises: [],
    stories: [],
  });
  for (const g of streamingGuides) {
    assert.match(xml, new RegExp(`/guias/${g.slug}</loc>`));
  }
});
