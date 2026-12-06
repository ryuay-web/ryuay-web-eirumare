import { BAL, speciesById, type RarityId } from '../../data';
import type { CatchResult, FishInstance } from '../fishing/catchFactory';
import type { InstanceStore, KeyValue } from '../save/storage';
import { Emitter } from '../../core/events';

export const SCHEMA_VERSION = 1;

export interface SpeciesRecord { firstAt: number; firstLocationId: string; count: number; maxLength: number; minLength: number }
export interface SaveMeta {
  schemaVersion: number; playerId: string; currency: number; rodLevel: number; totalCatchCount: number;
  unlockedLocations: string[]; currentLocationId: string; discoveredSpecies: Record<string, SpeciesRecord>;
  recentEventIds: string[]; settings: { auto: boolean; reducedMotion: boolean };
  lastSavedAt: number; lastRewardClaimAt: number;
}

export function defaultMeta(now: number): SaveMeta {
  return {
    schemaVersion: SCHEMA_VERSION, playerId: `p_${now.toString(36)}`, currency: 0, rodLevel: BAL.rod.minLevel,
    totalCatchCount: 0, unlockedLocations: ['ripple_colony'], currentLocationId: 'ripple_colony',
    discoveredSpecies: {}, recentEventIds: [], settings: { auto: false, reducedMotion: false },
    lastSavedAt: now, lastRewardClaimAt: now,
  };
}

/** 이전 버전 저장을 현재 구조로 올린다. 모르는 종 기록은 지우지 않고 그대로 둔다. */
export function migrate(raw: unknown, now: number): SaveMeta {
  const base = defaultMeta(now);
  if (!raw || typeof raw !== 'object') return base;
  const m = { ...base, ...(raw as Partial<SaveMeta>) };
  m.settings = { ...base.settings, ...(m.settings ?? {}) };
  m.discoveredSpecies = { ...(m.discoveredSpecies ?? {}) };
  if (!Array.isArray(m.recentEventIds)) m.recentEventIds = [];
  // v1 → v2 이후 변환은 여기에 단계별로 추가한다.
  m.schemaVersion = SCHEMA_VERSION;
  return m;
}

export interface CommitOutcome { duplicate: boolean; isNew: boolean; reward: number; record: SpeciesRecord | null; maxUp: boolean }
type Ev = { saved: { ok: boolean }; saveError: { message: string }; commit: { result: CatchResult; outcome: CommitOutcome } } & Record<string, unknown>;

export class Collection {
  meta: SaveMeta;
  readonly events = new Emitter<Ev>();
  private key = BAL.save.metaKey;

  constructor(private kv: KeyValue | null, private store: InstanceStore, now = Date.now()) {
    let raw: unknown = null;
    try { const s = kv?.get(this.key); raw = s ? JSON.parse(s) : null; } catch { raw = null; }
    this.meta = migrate(raw, now);
  }

  get persistent(): boolean { return !!this.kv && this.store.persistent; }

  /** 같은 eventId는 한 번만 반영한다 (재화·기록 중복 방지). */
  commit(result: CatchResult, reward: number): CommitOutcome {
    const m = this.meta;
    if (m.recentEventIds.includes(result.eventId)) return { duplicate: true, isNew: false, reward: 0, record: m.discoveredSpecies[result.instance.speciesId] ?? null, maxUp: false };
    const i = result.instance;
    const prev = m.discoveredSpecies[i.speciesId];
    const isNew = !prev;
    const bonus = isNew ? BAL.rewards.newSpeciesBonus : 0;
    const rec: SpeciesRecord = prev
      ? { ...prev, count: prev.count + 1, maxLength: Math.max(prev.maxLength, i.length), minLength: Math.min(prev.minLength, i.length) }
      : { firstAt: i.caughtAt, firstLocationId: i.caughtLocationId, count: 1, maxLength: i.length, minLength: i.length };
    const maxUp = !!prev && i.length > prev.maxLength;
    m.discoveredSpecies[i.speciesId] = rec;
    m.currency += reward + bonus;
    m.totalCatchCount += 1;
    m.recentEventIds = [...m.recentEventIds, result.eventId].slice(-BAL.save.recentEventIds);
    const outcome = { duplicate: false, isNew, reward: reward + bonus, record: rec, maxUp };
    this.saveMeta();
    this.store.put(i).catch((e) => this.events.emit('saveError', { message: String(e) }));
    this.events.emit('commit', { result, outcome });
    return outcome;
  }

  saveMeta(now = Date.now()): boolean {
    this.meta.lastSavedAt = now;
    if (!this.kv) { this.events.emit('saveError', { message: '이 브라우저에서는 기록을 저장할 수 없어요.' }); return false; }
    try { this.kv.set(this.key, JSON.stringify(this.meta)); this.events.emit('saved', { ok: true }); return true; }
    catch (e) { this.events.emit('saveError', { message: String(e) }); return false; }
  }

  instances(): Promise<FishInstance[]> { return this.store.all(); }

  knownSpeciesCount(): number { return Object.keys(this.meta.discoveredSpecies).filter((id) => speciesById.has(id)).length; }
}

export const isHighlightRarity = (r: RarityId) => r === 'legend' || r === 'mystery' || r === 'epic';
