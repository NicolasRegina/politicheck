import assert from 'node:assert/strict';
import {
  isRelevantToSpainElections2026,
  getInternationalSpecialBySlug,
} from '../src/data/international_specials';
import {
  getSpecialClusters,
  getSpecialDispatches,
} from '../src/services/internationalSpecials';
import { getStandardRssFeeds, getSpecialRssFeeds } from '../src/services/rss/sources';

// 1. Positive Spain 2026 cases
assert.equal(
  isRelevantToSpainElections2026({ title: 'Alta participación en las elecciones generales de España 29-N' }),
  true
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'Pedro Sánchez y Alberto Núñez Feijóo votan en Madrid' }),
  true
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'Ada Colau encabeza Frente Amplio en Barcelona rumbo al Congreso de los Diputados' }),
  true
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'Voto CERA en Argentina: récord de electores en el consulado de Buenos Aires' }),
  true
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'Escrutinio en Cataluña: cuántos escaños necesitan los pactos de investidura' }),
  true
);

// 2. Negative / false-positive sports, general & ambiguity cases
assert.equal(
  isRelevantToSpainElections2026({ title: 'Real Madrid goleó al Barcelona en el Bernabéu por La Liga' }),
  false
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'Carlos Alcaraz avanza en Madrid y Fernando Alonso prueba en Fórmula 1' }),
  false
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'El Frente Amplio uruguayo prepara su acto en Montevideo' }),
  false
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'Sánchez marcó dos goles en el torneo local' }),
  false
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'España busca sumar medallas en el campeonato europeo de natación' }),
  false
);
assert.equal(
  isRelevantToSpainElections2026({ title: 'Suspendieron el partido de tenis en Madrid por lluvia' }),
  false
);

// 3. Catalog lookup & archived special preservation (Brazil 2026 must not be overwritten by routine news)
const spain = getInternationalSpecialBySlug('elecciones-espana-2026');
const brazil = getInternationalSpecialBySlug('elecciones-brasil-2026');
assert.ok(spain);
assert.ok(brazil);
assert.equal(getInternationalSpecialBySlug('inexistente'), undefined);

const routineBrazilCluster: any = {
  id: 'routine-lula-today',
  kicker: 'INTERNACIONAL',
  neutralHeadline: 'Lula recibió a empresarios en Brasilia por acuerdos comerciales',
  summary: 'Agenda comercial habitual en Brasil.',
  articles: [],
};
const archivedBrazilClusters = getSpecialClusters(brazil!, [routineBrazilCluster], { isActive: false });
assert.equal(
  archivedBrazilClusters[0]?.id,
  'brasil-2026-balotaje-presidencial',
  'Archived special must preserve its curated historical archive'
);

const routineBrazilArticle: any = {
  id: 'art-routine-br',
  outletId: 'clarin',
  outletName: 'Clarín',
  title: 'Lula inauguró una planta en Brasil',
  snippet: 'Noticia rutinaria.',
  url: 'https://example.com/lula-planta',
  timestamp: Date.now(),
};
const archivedBrazilDispatches = getSpecialDispatches(
  brazil!,
  { liveArticles: [routineBrazilArticle] },
  { isActive: false }
);
assert.ok(
  archivedBrazilDispatches.every((a) => a.id !== 'art-routine-br'),
  'Archived special dispatches must preserve historical dispatches'
);

// 4. RSS Feed isolation (ADR-0010 §4)
const standard = getStandardRssFeeds();
const spainSpecial = getSpecialRssFeeds('elecciones-espana-2026');
assert.equal(
  standard.some((f) => Boolean(f.specialSlug)),
  false,
  'No special feed may leak into standard national/foreign feeds'
);
assert.equal(spainSpecial.length, 3, 'Expected 3 isolated Spanish domestic feeds');
assert.deepEqual(spainSpecial.map((f) => f.outletId).sort(), ['elmundo', 'elpais', 'lavanguardia']);

console.log('ALL_INTERNATIONAL_SPECIALS_SEAM_TESTS_PASSED (19 assertions)');
