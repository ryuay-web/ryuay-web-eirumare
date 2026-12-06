/** 재현 가능한 난수. 개체 특징은 시드로 결정하고 다시 계산하지 않는다. */
export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function newId(prefix: string, rng: Rng = Math.random): string {
  const r = Math.floor(rng() * 0xffffffff).toString(36).padStart(7, '0');
  return `${prefix}_${Date.now().toString(36)}${r}`;
}
