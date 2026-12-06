import { describe, expect, it } from 'vitest';
import { clampOfflineMs, fishingCycleSec, fishingReward, rodUpgradeCost } from '../src/systems/economy/formulas';

// docs/GAME_DESIGN.md 2·8절 절대 규칙과 공식
describe('성장 공식', () => {
  it('강화 비용 = round(100 × 1.45^(레벨-1))', () => {
    expect(rodUpgradeCost(1)).toBe(100);
    expect(rodUpgradeCost(2)).toBe(145);
    expect(rodUpgradeCost(5)).toBe(Math.round(100 * 1.45 ** 4));
    expect(rodUpgradeCost(10)).toBeNull();
  });
  it('낚시 시간은 6초에서 시작해 3초 아래로 내려가지 않는다', () => {
    expect(fishingCycleSec(1)).toBe(6);
    for (let lv = 1; lv <= 10; lv++) expect(fishingCycleSec(lv)).toBeGreaterThanOrEqual(3);
  });
  it('기본 보상 = round(10 × 1.12^(레벨-1))', () => {
    expect(fishingReward(1)).toBe(10);
    expect(fishingReward(10)).toBe(Math.round(10 * 1.12 ** 9));
  });
});

describe('오프라인 보상 방어', () => {
  const H = 3600_000;
  it('최대 8시간', () => expect(clampOfflineMs(0, 20 * H)).toBe(8 * H));
  it('음수·비정상 시간은 0', () => {
    expect(clampOfflineMs(10 * H, 0)).toBe(0);
    expect(clampOfflineMs(Number.NaN, 5)).toBe(0);
  });
});
