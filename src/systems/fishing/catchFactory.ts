import type { RarityId, SpeciesDefinition } from '../../data';
import { hashString, mulberry32, type Rng } from '../../core/rng';

export const PERSONALITIES = ['calm', 'lively', 'curious', 'shy', 'playful'] as const;

export interface FishInstance {
  instanceId: string; speciesId: string; originalSpeciesId: string; seed: number; nickname: string;
  length: number; weight: number; variantId: string; paletteId: string; patternId: string;
  personalityId: string; potential: number; caughtAt: number; caughtLocationId: string;
  growthStage: 'juvenile' | 'growing' | 'adult' | 'complete'; accumulatedGrowthTime: number;
  evolutionHistory: string[]; aquariumId: string | null;
}

export interface CatchResult { eventId: string; rarity: RarityId; instance: FishInstance }

/**
 * 판정 순서 4~7단계: 몸길이·몸무게 → (변이: 5단계에서 구현) → 성격·잠재 시드 → 개체 ID.
 * 같은 시드면 항상 같은 개체가 나온다.
 */
export function createInstance(sp: SpeciesDefinition, locationId: string, seed: number, now: number): FishInstance {
  const r: Rng = mulberry32(seed);
  const u = r() ** 1.6; // 큰 개체일수록 드묾
  const length = round1(sp.minLength + (sp.maxLength - sp.minLength) * u);
  const k = sp.maxLength > sp.minLength ? (length - sp.minLength) / (sp.maxLength - sp.minLength) : 0;
  const weight = round1(clamp(sp.minWeight + (sp.maxWeight - sp.minWeight) * k ** 2.2 * (0.9 + r() * 0.2), sp.minWeight, sp.maxWeight));
  const personalityId = PERSONALITIES[Math.floor(r() * PERSONALITIES.length)];
  const potential = Math.round(r() * 1000) / 1000;
  return {
    instanceId: `fi_${seed.toString(36)}_${hashString(sp.id + now).toString(36)}`,
    speciesId: sp.id, originalSpeciesId: sp.id, seed, nickname: '', length, weight,
    variantId: 'base', paletteId: 'base', patternId: 'base', personalityId, potential,
    caughtAt: now, caughtLocationId: locationId, growthStage: 'juvenile', accumulatedGrowthTime: 0,
    evolutionHistory: [], aquariumId: null,
  };
}

const round1 = (v: number) => Math.round(v * 10) / 10;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
