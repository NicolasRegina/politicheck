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
import { generateHemicycleLayout } from '../src/utils/hemicycle';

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

// 5. Parliament Results & Hemicycle SVG Geometry (Spec 002)
assert.ok(spain?.parliamentResults, 'Spain 2026 must include parliamentResults');
assert.equal(brazil?.parliamentResults, undefined, 'Brazil 2026 (presidential runoff) must not define parliamentResults');

const results = spain!.parliamentResults!;
const seatsSum = results.parties.reduce((acc, p) => acc + p.seats, 0);
assert.equal(seatsSum, results.totalSeats, 'Sum of party seats must equal totalSeats (350)');
assert.equal(results.totalSeats, 350);
assert.equal(results.majoritySeats, 176);

const hemicycle = generateHemicycleLayout(results.parties);
assert.equal(hemicycle.seats.length, 350, 'Hemicycle must generate exactly 350 seat coordinates');
for (let i = 0; i < hemicycle.seats.length; i++) {
  const s = hemicycle.seats[i];
  assert.ok(Number.isFinite(s.x) && s.x >= 0 && s.x <= hemicycle.width, `Seat ${i} x out of bounds`);
  assert.ok(Number.isFinite(s.y) && s.y >= 0 && s.y <= hemicycle.height, `Seat ${i} y out of bounds`);
  if (i > 0) {
    assert.ok(
      s.angleDeg <= hemicycle.seats[i - 1].angleDeg + 0.01,
      `Seats must be ordered left-to-right (descending angle) at index ${i}`
    );
  }
}

const partyMap = new Map(results.parties.map((p) => [p.id, p]));
for (const preset of results.presets || []) {
  for (const id of preset.partyIds) {
    assert.ok(partyMap.has(id), `Preset "${preset.label}" references unknown partyId "${id}"`);
  }
}
const ppVoxSum = (partyMap.get('pp')?.seats || 0) + (partyMap.get('vox')?.seats || 0);
assert.equal(ppVoxSum, 181, 'PP + Vox provisional total must equal 181');
assert.ok(ppVoxSum >= results.majoritySeats, 'PP + Vox must exceed 176 majority threshold');

console.log('ALL_INTERNATIONAL_SPECIALS_SEAM_TESTS_PASSED (29+ assertions)');
