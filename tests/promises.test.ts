import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { POLITICIANS_LIST } from '../src/data/politicians';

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

test('Ticket 002: promises.json tiene 30 promesas válidas, preserva prom-1..prom-20 y cumple esquema', () => {
  const promises: PromiseRecord[] = JSON.parse(
    fs.readFileSync('src/data/promises.json', 'utf8')
  );

  assert.equal(promises.length, 30, `Esperaba 30 promesas, hay ${promises.length}`);

  const ids = new Set<string>();
  const politicianNames = new Set(POLITICIANS_LIST.map((p) => p.name));
  const wave2Set = new Set(WAVE2_IDS);

  for (const p of promises) {
    assert.ok(p.id && !ids.has(p.id), `ID inválido o duplicado: ${p.id}`);
    assert.match(p.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `ID no kebab-case: ${p.id}`);
    ids.add(p.id);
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
    assert.ok(p.officialProof.trim().length > 5, `Falta officialProof en ${p.id}`);
    assert.match(p.sourceUrl, /^https?:\/\//, `sourceUrl inválido en ${p.id}`);
  }

  for (let i = 1; i <= 20; i++) {
    assert.ok(ids.has(`prom-${i}`), `Se perdió la promesa previa prom-${i}`);
  }

  for (const id of WAVE2_IDS) {
    assert.ok(ids.has(id), `Falta promesa Ola 2: ${id}`);
  }
});
