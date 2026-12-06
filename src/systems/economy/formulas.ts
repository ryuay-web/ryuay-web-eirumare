import { BAL } from '../../data';

const clampLevel = (lv: number) => Math.min(BAL.rod.maxLevel, Math.max(BAL.rod.minLevel, Math.floor(lv)));

/** 다음 단계 강화 비용: round(100 × 1.45^(레벨-1)). 최대 레벨이면 null */
export function rodUpgradeCost(level: number): number | null {
  const lv = clampLevel(level);
  if (lv >= BAL.rod.maxLevel) return null;
  return Math.round(BAL.rod.costBase * BAL.rod.costGrowth ** (lv - 1));
}

/** 낚시 주기(초): max(3, 6 × 0.94^(레벨-1)) */
export function fishingCycleSec(level: number): number {
  const lv = clampLevel(level);
  return Math.max(BAL.fishing.minCycleSec, BAL.fishing.baseCycleSec * BAL.fishing.cycleDecayPerLevel ** (lv - 1));
}

/** 낚시 기본 보상: round(10 × 1.12^(레벨-1)) */
export function fishingReward(level: number): number {
  const lv = clampLevel(level);
  return Math.round(BAL.rod.rewardBase * BAL.rod.rewardGrowth ** (lv - 1));
}

/** 오프라인 경과 시간(ms)을 0 ~ 8시간으로 제한. 음수·비정상 값은 0 */
export function clampOfflineMs(lastSavedAt: number, now: number): number {
  const d = now - lastSavedAt;
  if (!Number.isFinite(d) || d <= 0) return 0;
  return Math.min(d, BAL.offline.maxHours * 3600_000);
}
