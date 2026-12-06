/**
 * 화면 맞춤 계산 (DOM·Phaser 없음, 테스트 대상).
 * 게임은 항상 가로. 높이 270 고정, 폭은 safeWidth~worldWidth 사이에서 화면비에 맞춰 늘린다.
 * 배율은 기기 픽셀 기준 정수. 터치 기기를 세로로 들면 화면 전체를 -90° 돌린다(폰을 왼쪽으로 눕히면 가로).
 */
export interface FitInput {
  vw: number; vh: number; dpr: number; coarse: boolean;
  inset: { top: number; right: number; bottom: number; left: number };
  height: number; safeWidth: number; worldWidth: number; uiFontPx: number; fontGridPx: number;
}
export interface Fit {
  rotate: boolean;
  /** 돌린 뒤 기준(게임 방향)의 무대 크기, CSS px */
  W: number; H: number;
  /** 기기 픽셀당 논리 픽셀 배율(정수) */
  zoom: number;
  /** 보이는 논리 폭 */
  lw: number;
  /** 월드에서 보이는 영역의 왼쪽 x */
  scrollX: number;
  cssW: number; cssH: number; left: number; top: number;
  /** UI 글자 크기, CSS px (기기 픽셀 기준 fontGridPx 배수) */
  fontPx: number;
  dpr: number;
}

export function computeFit(i: FitInput): Fit {
  const dpr = i.dpr > 0 ? i.dpr : 1;
  const rotate = i.coarse && i.vh > i.vw;
  const W = rotate ? i.vh : i.vw, H = rotate ? i.vw : i.vh;
  const L = rotate ? i.inset.bottom : i.inset.left, R = rotate ? i.inset.top : i.inset.right;
  const T = rotate ? i.inset.left : i.inset.top, B = rotate ? i.inset.right : i.inset.bottom;
  const aw = Math.max(1, W - L - R), ah = Math.max(1, H - T - B);
  const zoom = Math.max(1, Math.floor(Math.min((aw * dpr) / i.safeWidth, (ah * dpr) / i.height)));
  const lw = Math.min(i.worldWidth, Math.max(i.safeWidth, Math.floor((aw * dpr) / zoom)));
  const scrollX = Math.floor((i.worldWidth - lw) / 2);
  const snap = (v: number) => Math.round(v * dpr) / dpr;
  const cssW = (lw * zoom) / dpr, cssH = (i.height * zoom) / dpr;
  const fontDev = Math.max(i.fontGridPx, Math.round((i.uiFontPx * zoom) / i.fontGridPx) * i.fontGridPx);
  return {
    rotate, W, H, zoom, lw, scrollX, cssW, cssH,
    left: L + snap((aw - cssW) / 2), top: T + snap((ah - cssH) / 2),
    fontPx: fontDev / dpr, dpr,
  };
}

/** 화면 좌표(clientX/Y) → 보이는 영역 기준 논리 좌표 */
export function clientToLogical(f: Fit, cx: number, cy: number): { x: number; y: number } {
  const ex = f.rotate ? f.W - cy : cx, ey = f.rotate ? cx : cy;
  return { x: ((ex - f.left) * f.dpr) / f.zoom, y: ((ey - f.top) * f.dpr) / f.zoom };
}
