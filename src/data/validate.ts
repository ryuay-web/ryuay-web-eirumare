import type { Balance, GlossaryEntry } from './index';

// 데이터 검증. 오류가 하나라도 있으면 테스트와 빌드를 멈춘다.
export function validateGlossary(entries: GlossaryEntry[]): string[] {
  const errs: string[] = [];
  const ids = new Set<string>();
  for (const e of entries) {
    if (ids.has(e.id)) errs.push(`용어 id 중복: ${e.id}`);
    ids.add(e.id);
    if (!e.name) errs.push(`이름 없음: ${e.id}`);
    if (!e.stages.length) errs.push(`설명 단계 없음: ${e.id}`);
  }
  for (const e of entries) for (const r of e.related) if (!ids.has(r)) errs.push(`없는 관련 용어: ${e.id} → ${r}`);
  return errs;
}

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;

export function validateBalance(b: Balance): string[] {
  const errs: string[] = [];
  if (!near(sum(b.rarity.map((r) => r.weight)), 100)) errs.push('희귀도 비중 합이 100이 아님');
  if (!near(sum(b.variantTiers.map((v) => v.weight)), 100)) errs.push('변이 단계 비중 합이 100이 아님');
  if (b.rod.successRate !== 1) errs.push('강화 성공률은 100%여야 함');
  if (b.fishing.minCycleSec < 3) errs.push('낚시 시간 하한은 3초');
  const g = b.growth.stagesMin;
  if (!(g.juvenile < g.growing && g.growing < g.adult && g.adult < g.complete)) errs.push('성장 단계 시간 순서 오류');
  return errs;
}

import type { LocationDefinition, SpeciesDefinition } from './index';
import { RARITY_ORDER } from './index';

/** 해역별 확률표 검증: 희귀도 합 100, 희귀도마다 종이 하나 이상, 존재하지 않는 종 참조 금지 */
export function validateLocations(locs: LocationDefinition[], species: SpeciesDefinition[]): string[] {
  const errs: string[] = [];
  const byId = new Map(species.map((s) => [s.id, s]));
  for (const loc of locs) {
    const total = RARITY_ORDER.reduce((a, r) => a + (loc.rarityTable[r] ?? 0), 0);
    if (Math.abs(total - 100) > 1e-9) errs.push(`${loc.id}: 희귀도 합 ${total}`);
    for (const e of loc.speciesSpawnTable) {
      if (!byId.has(e.speciesId)) errs.push(`${loc.id}: 없는 종 ${e.speciesId}`);
      if (!(e.weight > 0)) errs.push(`${loc.id}: 가중치 0 이하 ${e.speciesId}`);
    }
    for (const r of RARITY_ORDER) {
      if (!(loc.rarityTable[r] > 0)) continue;
      const n = loc.speciesSpawnTable.filter((e) => byId.get(e.speciesId)?.rarity === r).length;
      if (n === 0) errs.push(`${loc.id}: ${r} 희귀도에 종이 없음`);
    }
  }
  for (const s of species) {
    if (s.minLength > s.maxLength || s.minWeight > s.maxWeight) errs.push(`${s.id}: 크기 범위 오류`);
  }
  return errs;
}
