import { BAL, type RarityId } from '../../data';
import { fishingCycleSec } from '../economy/formulas';
import type { CatchResult } from './catchFactory';
import { mulberry32 } from '../../core/rng';

/** IDLE → CASTING → WAITING → BITE → REELING → REVEAL → COMPLETE → IDLE. 실패 상태는 없다. */
export const FISHING_STATES = ['IDLE', 'CASTING', 'WAITING', 'BITE', 'REELING', 'REVEAL', 'COMPLETE'] as const;
export type FishingState = (typeof FISHING_STATES)[number];

export interface Timing { CASTING: number; WAITING: number; BITE: number; REELING: number; REVEAL: number }

export function computeTiming(rarity: RarityId, rodLevel: number, seed: number): Timing {
  const f = BAL.fishing;
  const ph = f.phaseSec;
  const cycle = fishingCycleSec(rodLevel);
  const [a, b] = f.revealSec[rarity];
  const r = mulberry32(seed ^ 0x9e3779b9);
  return {
    CASTING: ph.cast,
    WAITING: Math.max(ph.minWait, cycle - ph.cast - ph.bite - ph.reel),
    BITE: ph.bite,
    REELING: ph.reel,
    REVEAL: a + (b - a) * r(),
  };
}

export interface MachineDeps {
  /** 결과를 판정하고 저장까지 끝낸 뒤 돌려준다 (연출 전에 확정). */
  decide: () => CatchResult;
  rodLevel: () => number;
  onState?: (s: FishingState, result: CatchResult | null) => void;
}

export class FishingMachine {
  state: FishingState = 'IDLE';
  elapsed = 0;
  result: CatchResult | null = null;
  timing: Timing | null = null;

  constructor(private deps: MachineDeps) {}

  /** 진행 중이면 무시한다 (중복 실행 방지). */
  start(): boolean {
    if (this.state !== 'IDLE') return false;
    this.result = this.deps.decide();
    this.timing = computeTiming(this.result.rarity, this.deps.rodLevel(), this.result.instance.seed);
    this.set('CASTING');
    return true;
  }

  update(dt: number): void {
    if (this.state === 'IDLE' || this.state === 'COMPLETE' || !this.timing) return;
    this.elapsed += dt;
    const dur = this.timing[this.state as keyof Timing];
    if (this.elapsed >= dur) {
      const next = FISHING_STATES[FISHING_STATES.indexOf(this.state) + 1];
      this.set(next);
    }
  }

  /** 끌어올리기·공개 연출 건너뛰기 */
  skip(): void {
    if (this.state === 'REELING' || this.state === 'REVEAL') this.set('COMPLETE');
  }

  /** 결과 확인 후 대기 상태로 */
  finish(): void {
    if (this.state !== 'COMPLETE') return;
    this.result = null;
    this.timing = null;
    this.set('IDLE');
  }

  progress(): number {
    if (!this.timing || this.state === 'IDLE' || this.state === 'COMPLETE') return 0;
    return Math.min(1, this.elapsed / this.timing[this.state as keyof Timing]);
  }

  private set(s: FishingState): void {
    this.state = s;
    this.elapsed = 0;
    this.deps.onState?.(s, this.result);
  }
}

/** 자동 낚시: 화면이 활성일 때만 다음 사이클을 시작한다. 이미 시작한 낚시는 끝까지 진행한다. */
export class AutoFishing {
  enabled = false;
  active = true;
  private wait = 0;
  private hold = 0;

  constructor(private m: FishingMachine, private isHighlight: (r: CatchResult) => boolean) {}

  setEnabled(v: boolean): void { this.enabled = v; this.wait = BAL.fishing.autoStartDelaySec; }
  setActive(v: boolean): void { this.active = v; }

  update(dt: number): void {
    if (!this.enabled) return;
    if (this.m.state === 'COMPLETE') {
      if (this.hold <= 0) {
        const h = BAL.fishing.completeHoldSec;
        this.hold = this.m.result && this.isHighlight(this.m.result) ? h.autoHighlight : h.auto;
      }
      this.hold -= dt;
      if (this.hold <= 0) { this.hold = 0; this.m.finish(); this.wait = BAL.fishing.autoStartDelaySec; }
      return;
    }
    if (this.m.state === 'IDLE' && this.active) {
      this.wait -= dt;
      if (this.wait <= 0) this.m.start();
    }
  }
}
