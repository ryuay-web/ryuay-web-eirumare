import type { LocationDefinition, RarityId, SpeciesDefinition } from '../../data';
import { RARITY_ORDER } from '../../data';
import type { Rng } from '../../core/rng';

export interface TableRow { rarity: RarityId; p: number; species: { id: string; p: number }[] }

/** 해역 확률표. 희귀도 판정 → 그 희귀도 안에서 종 판정. 합은 항상 1. */
export function buildTable(loc: LocationDefinition, byId: Map<string, SpeciesDefinition>): TableRow[] {
  const rows: TableRow[] = [];
  let total = 0;
  for (const r of RARITY_ORDER) {
    const w = loc.rarityTable[r] ?? 0;
    const sp = loc.speciesSpawnTable.filter((e) => byId.get(e.speciesId)?.rarity === r);
    if (w > 0 && sp.length) { rows.push({ rarity: r, p: w, species: sp.map((e) => ({ id: e.speciesId, p: e.weight })) }); total += w; }
  }
  for (const row of rows) {
    row.p /= total;
    const sw = row.species.reduce((a, s) => a + s.p, 0);
    row.species.forEach((s) => (s.p = (row.p * s.p) / sw));
  }
  return rows;
}

export function tableSum(rows: TableRow[]): number {
  return rows.reduce((a, r) => a + r.species.reduce((b, s) => b + s.p, 0), 0);
}

/** 희귀도 → 종 순서로 판정 */
export function rollSpecies(rows: TableRow[], rng: Rng): { speciesId: string; rarity: RarityId } {
  let x = rng();
  for (const row of rows) {
    if (x < row.p) {
      const inner = row.species.reduce((a, s) => a + s.p, 0);
      let y = rng() * inner;
      for (const s of row.species) { if (y < s.p) return { speciesId: s.id, rarity: row.rarity }; y -= s.p; }
      return { speciesId: row.species[row.species.length - 1].id, rarity: row.rarity };
    }
    x -= row.p;
  }
  const last = rows[rows.length - 1];
  return { speciesId: last.species[last.species.length - 1].id, rarity: last.rarity };
}
