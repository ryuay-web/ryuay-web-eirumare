import { describe, expect, it } from 'vitest';
import { clientToLogical, computeFit } from '../src/core/fit';
import { BAL } from '../src/data';

const none = { top: 0, right: 0, bottom: 0, left: 0 };
const base = { ...BAL.logicalSize, inset: none };

describe('화면 맞춤 (가로 고정)', () => {
  it('PC 1600×900: 정수 3배, 회전 없음', () => {
    const f = computeFit({ ...base, vw: 1600, vh: 900, dpr: 1, coarse: false });
    expect(f.rotate).toBe(false);
    expect(f.zoom).toBe(3);
    expect(Number.isInteger(f.zoom)).toBe(true);
    expect(f.cssW).toBeLessThanOrEqual(1600);
    expect(f.cssH).toBe(810);
  });
  it('PC 1920×1080: 정확히 4배', () => {
    const f = computeFit({ ...base, vw: 1920, vh: 1080, dpr: 1, coarse: false });
    expect(f.zoom).toBe(4);
    expect(f.cssH).toBe(1080);
  });
  it('폰을 세로로 들면 화면을 돌리고, 가로로 들었을 때와 같은 배치가 된다', () => {
    const p = computeFit({ ...base, vw: 390, vh: 844, dpr: 3, coarse: true });
    const l = computeFit({ ...base, vw: 844, vh: 390, dpr: 3, coarse: true });
    expect(p.rotate).toBe(true);
    expect(l.rotate).toBe(false);
    for (const k of ['zoom', 'lw', 'cssW', 'cssH', 'left', 'top', 'fontPx'] as const) expect(p[k]).toBe(l[k]);
    expect(p.cssH / 390).toBeGreaterThan(0.8);
  });
  it('PC의 세로 창은 돌리지 않는다', () => {
    expect(computeFit({ ...base, vw: 500, vh: 900, dpr: 1, coarse: false }).rotate).toBe(false);
  });
  it('보이는 폭은 safeWidth~worldWidth, 스크롤은 정수', () => {
    for (const [vw, vh, dpr] of [[844, 390, 3], [1600, 900, 1], [2000, 900, 1], [480, 600, 1], [360, 200, 1], [915, 412, 2.625]]) {
      const f = computeFit({ ...base, vw, vh, dpr, coarse: false });
      expect(f.lw).toBeGreaterThanOrEqual(BAL.logicalSize.safeWidth);
      expect(f.lw).toBeLessThanOrEqual(BAL.logicalSize.worldWidth);
      expect(Number.isInteger(f.scrollX)).toBe(true);
      expect(Number.isInteger(f.zoom)).toBe(true);
    }
  });
  it('회전 상태의 탭 좌표를 논리 좌표로 되돌린다', () => {
    const f = computeFit({ ...base, vw: 390, vh: 844, dpr: 3, coarse: true });
    // 게임 좌상단(논리 0,0)은 세로 화면에서 왼쪽 아래 근처에 있다
    const sx = f.top, sy = f.W - f.left;
    const p = clientToLogical(f, sx, sy);
    expect(Math.abs(p.x)).toBeLessThan(0.01);
    expect(Math.abs(p.y)).toBeLessThan(0.01);
    const q = clientToLogical(f, f.top + f.cssH / 2, f.W - (f.left + f.cssW / 2));
    expect(q.x).toBeCloseTo(f.lw / 2, 3);
    expect(q.y).toBeCloseTo(BAL.logicalSize.height / 2, 3);
  });
  it('세이프 영역(노치)을 피한다', () => {
    const f = computeFit({ ...base, vw: 390, vh: 844, dpr: 3, coarse: true, inset: { top: 47, right: 0, bottom: 34, left: 0 } });
    expect(f.left).toBeGreaterThanOrEqual(34);
    expect(f.left + f.cssW).toBeLessThanOrEqual(844 - 47 + 0.01);
  });
});
