import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { POLITICIANS_LIST } from '../src/data/politicians';
import { isValidPromiseVotePayload } from '../src/utils/promiseVote';

interface PromiseRecord {
  id: string;
  candidate: string;
  coalition: string;
  role: string;
  category: string;
  promiseText: string;
  statedAt: string;
  status: 'cumplida' | 'en_progreso' | 'en_pausa' | 'incumplida';
  statusLabel: string;
  auditNotes: string;
  officialProof: string;
  sourceUrl: string;
  votes: { fulfilled: number; inProgress: number; broken: number };
}

const VALID_STATUS_LABELS: Record<PromiseRecord['status'], string> = {
  cumplida: 'Cumplida',
  en_progreso: 'En progreso',
  en_pausa: 'En pausa',
  incumplida: 'Incumplida',
};

const WAVE2_IDS = [
  'menem-recorte-gastos-hcdn',
  'adorni-suspension-pauta-oficial',
  'adorni-asuncion-banca-legislador-caba',
  'santilli-presupuesto-reforma-laboral-2026',
  'cfk-reorganizacion-pj-oposicion-unificada',
  'massa-inflacion-3-por-ciento-abril-2023',
  'massa-eliminacion-ganancias-cuarta-categoria',
  'lousteau-ley-financiamiento-universitario',
  'grabois-salario-basico-universal',
  'bregman-jornada-laboral-seis-horas',
];

const WAVE3_IDS = [
  'milei-privatizaciones-ley-bases',
  'milei-compromiso-no-subir-impuestos',
  'kicillof-rigi-bonaerense-inversiones-estrategicas',
  'kicillof-empresa-bonaerense-emergencias-salud-ebes',
  'caputo-eliminacion-definitiva-impuesto-pais',
  'sturzenegger-ley-hojarasca-derogacion',
  'pullaro-reforma-constitucional-santa-fe-2025',
  'llaryora-reclamo-caja-jubilaciones-cordoba',
  'jorge-macri-licitacion-linea-f-subte',
  'jorge-macri-alivio-ingresos-brutos-caba',
];

const MILEI_DEC2026_IDS = [
  'milei-reduccion-ministerios-planta-estado',
  'milei-reforma-modernizacion-laboral',
  'milei-baja-edad-imputabilidad-penal-juvenil',
  'milei-fin-obra-publica-esquema-concesiones',
  'milei-ficha-limpia-congreso-nacional',
  'milei-eliminacion-definitiva-paso',
];

test('Promesómetro 2027: promises.json tiene 46 promesas válidas, preserva prom-1..prom-20 y cumple esquema', () => {
  const promises: PromiseRecord[] = JSON.parse(
    fs.readFileSync('src/data/promises.json', 'utf8')
  );

  assert.equal(promises.length, 46, `Esperaba 46 promesas, hay ${promises.length}`);

  const ids = new Set<string>();
  const byId = new Map<string, PromiseRecord>();
  const politicianNames = new Set(POLITICIANS_LIST.map((p) => p.name));
  const wave2Set = new Set(WAVE2_IDS);
  const wave3Set = new Set([...WAVE3_IDS, ...MILEI_DEC2026_IDS]);

  for (const p of promises) {
    assert.ok(p.id && !ids.has(p.id), `ID inválido o duplicado: ${p.id}`);
    assert.match(p.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `ID no kebab-case: ${p.id}`);
    ids.add(p.id);
    byId.set(p.id, p);
    assert.ok(
      politicianNames.has(p.candidate),
      `El candidato "${p.candidate}" (${p.id}) no coincide con POLITICIANS_LIST`
    );
    assert.ok(p.coalition.trim().length > 0, `coalition vacío en ${p.id}`);
    assert.ok(p.statedAt.trim().length > 0, `statedAt vacío en ${p.id}`);
    assert.ok(p.status in VALID_STATUS_LABELS, `status inválido en ${p.id}: ${p.status}`);
    assert.ok(p.statusLabel.trim().length > 0, `statusLabel vacío en ${p.id}`);
    if (wave2Set.has(p.id)) {
      assert.equal(
        p.statusLabel,
        VALID_STATUS_LABELS[p.status],
        `statusLabel inconsistente en promesa Ola 2 ${p.id}`
      );
      assert.deepEqual(p.votes, { fulfilled: 0, inProgress: 0, broken: 0 });
    }
    if (wave3Set.has(p.id)) {
      assert.ok(
        p.statusLabel.startsWith(VALID_STATUS_LABELS[p.status]),
        `statusLabel en promesa Ola 3 ${p.id} debe iniciar con "${VALID_STATUS_LABELS[p.status]}"`
      );
      assert.deepEqual(p.votes, { fulfilled: 0, inProgress: 0, broken: 0 });
    }
    assert.ok(p.officialProof.trim().length > 5, `Falta officialProof en ${p.id}`);
    assert.match(p.sourceUrl, /^https?:\/\//, `sourceUrl inválido en ${p.id}`);
    assert.equal(
      isValidPromiseVotePayload(p.id, 'fulfilled'),
      true,
      `El ID "${p.id}" (${p.id.length} chars) no pasa la validación de /api/promises/vote`
    );
  }

  for (let i = 1; i <= 20; i++) {
    assert.ok(ids.has(`prom-${i}`), `Se perdió la promesa previa prom-${i}`);
  }

  for (const id of [...WAVE2_IDS, ...WAVE3_IDS, ...MILEI_DEC2026_IDS]) {
    assert.ok(ids.has(id), `Falta promesa esperada: ${id}`);
  }

  // Re-auditoría Cierre 2026 (incluye Ley 27.833 BCRA del 09/12/2026)
  assert.deepEqual(byId.get('prom-2')?.votes, { fulfilled: 0, inProgress: 1, broken: 0 });
  assert.equal(byId.get('prom-2')?.status, 'en_pausa');
  assert.match(byId.get('prom-2')?.officialProof ?? '', /27\.833/);
  assert.match(byId.get('prom-2')?.officialProof ?? '', /1446\/2026/);
  assert.equal(byId.get('prom-8')?.status, 'cumplida');
  assert.equal(byId.get('prom-18')?.status, 'cumplida');
  assert.equal(byId.get('prom-20')?.status, 'cumplida');
  assert.match(byId.get('prom-7')?.role ?? '', /Senadora Nacional/i);
  assert.match(byId.get('prom-8')?.role ?? '', /Senadora Nacional/i);
  assert.match(byId.get('prom-11')?.role ?? '', /Diputado de la Nación/i);
  assert.match(byId.get('prom-15')?.role ?? '', /Legislador de la Ciudad/i);
  assert.match(byId.get('prom-16')?.role ?? '', /Legislador de la Ciudad/i);
});

test('isValidPromiseVotePayload rechaza IDs inválidos o excesivamente largos y voteTypes desconocidos', () => {
  assert.equal(isValidPromiseVotePayload('massa-inflacion-3-por-ciento-abril-2023', 'broken'), true);
  assert.equal(isValidPromiseVotePayload('kicillof-rigi-bonaerense-inversiones-estrategicas', 'fulfilled'), true);
  assert.equal(isValidPromiseVotePayload('', 'fulfilled'), false);
  assert.equal(isValidPromiseVotePayload('a'.repeat(101), 'fulfilled'), false);
  assert.equal(isValidPromiseVotePayload('prom-1; DROP TABLE', 'fulfilled'), false);
  assert.equal(isValidPromiseVotePayload('prom-1', 'invalid'), false);
});
