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
