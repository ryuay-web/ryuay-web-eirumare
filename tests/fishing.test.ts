import { describe, expect, it } from 'vitest';
import { LOCATIONS, SPECIES, speciesById, locationById } from '../src/data';
import { validateLocations } from '../src/data/validate';
import { buildTable, rollSpecies, tableSum } from '../src/systems/fishing/probability';
import { createInstance } from '../src/systems/fishing/catchFactory';
import { FISHING_STATES, FishingMachine, AutoFishing, type FishingState } from '../src/systems/fishing/FishingMachine';
import { FishingService } from '../src/systems/fishing/FishingService';
import { Collection } from '../src/systems/collection/Collection';
import { MemoryInstances, MemoryKV } from '../src/systems/save/storage';
import { mulberry32 } from '../src/core/rng';

describe('확률표', () => {
  it('해역 데이터 오류 없음', () => expect(validateLocations(LOCATIONS, SPECIES)).toEqual([]));
  it('해역마다 확률 합 100%', () => {
    for (const loc of LOCATIONS) expect(Math.abs(tableSum(buildTable(loc, speciesById)) - 1)).toBeLessThan(1e-12);
  });
  it('종이 없는 희귀도는 데이터 오류', () => {
    const loc = structuredClone(LOCATIONS[0]);
    loc.speciesSpawnTable = loc.speciesSpawnTable.filter((e) => speciesById.get(e.speciesId)!.rarity !== 'mystery');
    expect(validateLocations([loc], SPECIES).some((e) => e.includes('mystery'))).toBe(true);
  });
  it('판정 분포가 표를 따른다 (20만 회)', () => {
    const rows = buildTable(LOCATIONS[0], speciesById), rng = mulberry32(42), n = 200_000;
    const cnt: Record<string, number> = {};
    for (let i = 0; i < n; i++) { const r = rollSpecies(rows, rng); cnt[r.rarity] = (cnt[r.rarity] ?? 0) + 1; }
    expect(cnt.common / n).toBeCloseTo(0.65, 2);
    expect(cnt.uncommon / n).toBeCloseTo(0.23, 2);
    expect(cnt.rare / n).toBeCloseTo(0.09, 2);
  });
});

describe('개체 생성', () => {
  it('같은 시드면 같은 개체 (새로고침해도 다시 계산되지 않음)', () => {
    const sp = SPECIES[0];
    const a = createInstance(sp, 'ripple_colony', 12345, 1000), b = createInstance(sp, 'ripple_colony', 12345, 1000);
    expect(a).toEqual(b);
    expect(a.length).toBeGreaterThanOrEqual(sp.minLength);
    expect(a.length).toBeLessThanOrEqual(sp.maxLength);
  });
});

function setup(seed = 7) {
  const col = new Collection(new MemoryKV(), new MemoryInstances(), 0);
  let s = seed;
  const svc = new FishingService(col, () => (s = (s * 1103515245 + 12345) >>> 0));
  const seen: FishingState[] = [];
  const m = new FishingMachine({ decide: svc.decide, rodLevel: () => col.meta.rodLevel, onState: (st) => seen.push(st) });
  return { col, svc, m, seen };
}

describe('낚시 상태', () => {
  it('실패 상태가 없고 순서대로 진행한다', () => {
    expect([...FISHING_STATES]).toEqual(['IDLE', 'CASTING', 'WAITING', 'BITE', 'REELING', 'REVEAL', 'COMPLETE']);
    const { m, seen } = setup();
    m.start();
    for (let i = 0; i < 400; i++) m.update(0.05);
    expect(seen).toEqual(['CASTING', 'WAITING', 'BITE', 'REELING', 'REVEAL', 'COMPLETE']);
  });
  it('기본 낚시 주기는 약 6초 (공개 연출 제외)', () => {
    const { m } = setup();
    m.start();
    const t = m.timing!;
    expect(t.CASTING + t.WAITING + t.BITE + t.REELING).toBeCloseTo(6, 5);
  });
  it('진행 중 다시 눌러도 중복 실행되지 않는다', () => {
    const { m, col } = setup();
    expect(m.start()).toBe(true);
    expect(m.start()).toBe(false);
    expect(col.meta.totalCatchCount).toBe(1);
  });
  it('결과는 연출 전에 저장된다', () => {
    const { m, col } = setup();
    m.start();
    expect(m.state).toBe('CASTING');
    expect(col.meta.totalCatchCount).toBe(1);
    expect(Object.keys(col.meta.discoveredSpecies).length).toBe(1);
  });
  it('연출을 건너뛰어도 결과가 같다', () => {
    const { m } = setup();
    m.start();
    const r = m.result;
    for (let i = 0; i < 60; i++) m.update(0.05);
    m.skip();
    expect(m.state === 'COMPLETE' || m.state === 'WAITING' || m.state === 'BITE').toBe(true);
    expect(m.result).toBe(r);
  });
});

describe('이벤트 ID 중복 방지', () => {
  it('같은 결과를 두 번 반영해도 한 번만 계산된다', () => {
    const { m, col } = setup();
    m.start();
    const before = { ...col.meta, discoveredSpecies: structuredClone(col.meta.discoveredSpecies) };
    const again = col.commit(m.result!, 10);
    expect(again.duplicate).toBe(true);
    expect(col.meta.currency).toBe(before.currency);
    expect(col.meta.totalCatchCount).toBe(before.totalCatchCount);
    expect(col.meta.discoveredSpecies).toEqual(before.discoveredSpecies);
  });
});

describe('자동 낚시', () => {
  it('한 사이클이 끝나면 다음을 시작하고, 비활성이면 새로 시작하지 않는다', () => {
    const { m, col } = setup();
    const a = new AutoFishing(m, () => false);
    a.setEnabled(true);
    for (let i = 0; i < 20 * 20; i++) { m.update(0.05); a.update(0.05); }
    const n = col.meta.totalCatchCount;
    expect(n).toBeGreaterThanOrEqual(2);
    a.setActive(false);
    for (let i = 0; i < 30 * 20; i++) { m.update(0.05); a.update(0.05); }
    expect(col.meta.totalCatchCount).toBeLessThanOrEqual(n + 1); // 이미 시작한 낚시만 마무리
    expect(m.state === 'IDLE' || m.state === 'COMPLETE').toBe(true);
  });
});

describe('해역', () => {
  it('MVP 3곳과 해금 조건', () => {
    expect(locationById.get('ripple_colony')!.unlockCondition.totalCatch).toBe(0);
    expect(locationById.get('glass_coral')!.unlockCondition.totalCatch).toBe(15);
    expect(locationById.get('moonlight_reach')!.unlockCondition.totalCatch).toBe(40);
  });
});
