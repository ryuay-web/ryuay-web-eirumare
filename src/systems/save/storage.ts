import type { FishInstance } from '../fishing/catchFactory';

/** 설정·메타는 localStorage, 개체는 IndexedDB. 둘 다 실패하면 메모리에만 두고 사용자에게 알린다. */
export interface KeyValue { get(k: string): string | null; set(k: string, v: string): void }
export interface InstanceStore { put(i: FishInstance): Promise<void>; all(): Promise<FishInstance[]>; readonly persistent: boolean }

export class MemoryKV implements KeyValue {
  private m = new Map<string, string>();
  get(k: string) { return this.m.get(k) ?? null; }
  set(k: string, v: string) { this.m.set(k, v); }
}

export function browserKV(): KeyValue | null {
  try {
    const t = '__eiru_test';
    localStorage.setItem(t, '1');
    localStorage.removeItem(t);
    return { get: (k) => localStorage.getItem(k), set: (k, v) => localStorage.setItem(k, v) };
  } catch { return null; }
}

export class MemoryInstances implements InstanceStore {
  readonly persistent = false;
  private m = new Map<string, FishInstance>();
  async put(i: FishInstance) { this.m.set(i.instanceId, structuredClone(i)); }
  async all() { return [...this.m.values()]; }
}

export class IdbInstances implements InstanceStore {
  readonly persistent = true;
  private constructor(private db: IDBDatabase) {}
  static open(name: string): Promise<IdbInstances | null> {
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(name, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          for (const s of ['instances', 'discoveries', 'glossary']) if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: s === 'instances' ? 'instanceId' : 'id' });
        };
        req.onsuccess = () => resolve(new IdbInstances(req.result));
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }
  put(i: FishInstance): Promise<void> {
    return new Promise((res, rej) => {
      const tx = this.db.transaction('instances', 'readwrite');
      tx.objectStore('instances').put(i);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
  }
  all(): Promise<FishInstance[]> {
    return new Promise((res, rej) => {
      const r = this.db.transaction('instances').objectStore('instances').getAll();
      r.onsuccess = () => res(r.result as FishInstance[]);
      r.onerror = () => rej(r.error);
    });
  }
}
