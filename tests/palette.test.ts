import { describe, expect, it } from 'vitest';
import pal from '../src/data/palette.json';

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (x: number) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const lum = (h: string) => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

describe('색상 토큰 (COLOR_BIBLE v1.1)', () => {
  it('HEX 형식', () => {
    const all = [...Object.values(pal.global), ...Object.values(pal.ui), ...Object.values(pal.glow).flat()];
    for (const h of all) expect(h).toMatch(/^#[0-9A-F]{6}$/);
  });
  it('UI 글자는 배경·패널 위에서 대비 4.5 이상', () => {
    for (const t of [pal.ui.text, pal.ui.text2, pal.ui.disabled, pal.ui.alert, pal.ui.active, pal.ui.discovery, pal.ui.recovery])
      for (const bg of [pal.ui.bg, pal.ui.panel]) expect(contrast(t, bg)).toBeGreaterThanOrEqual(4.5);
  });
  it('UI 활성색은 발광 계열을 쓰지 않는다', () => {
    expect(Object.values(pal.glow).flat()).not.toContain(pal.ui.active);
  });
});
