import { locationById, speciesById } from '../../data';
import { mulberry32, newId } from '../../core/rng';
import { buildTable, rollSpecies, type TableRow } from './probability';
import { createInstance, type CatchResult } from './catchFactory';
import { fishingReward } from '../economy/formulas';
import type { Collection, CommitOutcome } from '../collection/Collection';

/** 판정 순서: 해역 → 희귀도 → 종 → 크기 → (변이) → 성격·잠재 → ID → 기록 확정. 연출 전에 저장까지 끝낸다. */
export class FishingService {
  private tables = new Map<string, TableRow[]>();
  readonly outcomes = new Map<string, CommitOutcome>();

  constructor(private col: Collection, private seedSource: () => number = randomSeed) {}

  table(locationId: string): TableRow[] {
    if (!this.tables.has(locationId)) {
      const loc = locationById.get(locationId);
      if (!loc) throw new Error(`없는 해역: ${locationId}`);
      this.tables.set(locationId, buildTable(loc, speciesById));
    }
    return this.tables.get(locationId)!;
  }

  decide = (): CatchResult => {
    const m = this.col.meta;
    const seed = this.seedSource() >>> 0;
    const rng = mulberry32(seed ^ 0xa5a5a5a5);
    const { speciesId, rarity } = rollSpecies(this.table(m.currentLocationId), rng);
    const instance = createInstance(speciesById.get(speciesId)!, m.currentLocationId, seed, Date.now());
    const result: CatchResult = { eventId: newId('ev'), rarity, instance };
    this.outcomes.set(result.eventId, this.col.commit(result, fishingReward(m.rodLevel)));
    return result;
  };
}

function randomSeed(): number {
  try { return crypto.getRandomValues(new Uint32Array(1))[0]; } catch { return Math.floor(Math.random() * 2 ** 32); }
}
