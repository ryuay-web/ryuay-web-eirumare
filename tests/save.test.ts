import { describe, expect, it } from 'vitest';
import { Collection, migrate, SCHEMA_VERSION } from '../src/systems/collection/Collection';
import { MemoryInstances, MemoryKV } from '../src/systems/save/storage';
import { FishingService } from '../src/systems/fishing/FishingService';
import { BAL } from '../src/data';

describe('저장', () => {
  it('다시 열어도 기록이 유지된다 (새로고침)', async () => {
    const kv = new MemoryKV(), store = new MemoryInstances();
    const a = new Collection(kv, store, 0);
    const svc = new FishingService(a, () => 99);
    const r = svc.decide();
    const b = new Collection(kv, store, 1);
    expect(b.meta.totalCatchCount).toBe(1);
    expect(b.meta.currency).toBe(a.meta.currency);
    expect(b.meta.discoveredSpecies[r.instance.speciesId].count).toBe(1);
    expect((await b.instances()).map((i) => i.instanceId)).toContain(r.instance.instanceId);
    expect(b.meta.recentEventIds).toContain(r.eventId);
  });
  it('저장된 메타에 버전이 있다', () => {
    const kv = new MemoryKV();
    new Collection(kv, new MemoryInstances(), 0).saveMeta();
    expect(JSON.parse(kv.get(BAL.save.metaKey)!).schemaVersion).toBe(SCHEMA_VERSION);
  });
  it('모르는 종 기록과 깨진 값이 있어도 열린다 (지우지 않음)', () => {
    const m = migrate({ discoveredSpecies: { removed_species: { firstAt: 0, firstLocationId: 'x', count: 3, maxLength: 1, minLength: 1 } }, settings: null, recentEventIds: 'bad' }, 0);
    expect(m.discoveredSpecies.removed_species.count).toBe(3);
    expect(Array.isArray(m.recentEventIds)).toBe(true);
    expect(m.settings.auto).toBe(false);
  });
  it('저장소를 쓸 수 없으면 알린다', () => {
    const c = new Collection(null, new MemoryInstances(), 0);
    let msg = '';
    c.events.on('saveError', (e) => (msg = e.message));
    expect(c.saveMeta()).toBe(false);
    expect(msg).not.toBe('');
  });
});
