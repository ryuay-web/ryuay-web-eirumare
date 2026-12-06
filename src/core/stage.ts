import type Phaser from 'phaser';
import { BAL } from '../data';
import { clientToLogical, computeFit, type Fit } from './fit';

let current: Fit | null = null;
const listeners = new Set<(f: Fit) => void>();

function readInsets() {
  const probe = document.getElementById('safe')!;
  const cs = getComputedStyle(probe);
  return { top: parseFloat(cs.paddingTop) || 0, right: parseFloat(cs.paddingRight) || 0, bottom: parseFloat(cs.paddingBottom) || 0, left: parseFloat(cs.paddingLeft) || 0 };
}

export function measure(): Fit {
  return computeFit({
    vw: window.innerWidth, vh: window.innerHeight, dpr: window.devicePixelRatio || 1,
    coarse: window.matchMedia('(pointer: coarse)').matches, inset: readInsets(), ...BAL.logicalSize,
  });
}

/** 무대(회전 포함)·캔버스·UI 레이어를 계산 결과대로 배치한다. */
export function fitStage(game: Phaser.Game): void {
  const stage = document.getElementById('stage')!, gameEl = document.getElementById('game')!, ui = document.getElementById('ui')!;
  const apply = () => {
    const f = measure();
    current = f;
    Object.assign(stage.style, {
      width: `${f.W}px`, height: `${f.H}px`,
      transform: f.rotate ? `translateY(${f.W}px) rotate(-90deg)` : 'none',
    });
    const box = { left: `${f.left}px`, top: `${f.top}px`, width: `${f.cssW}px`, height: `${f.cssH}px` };
    Object.assign(gameEl.style, box);
    Object.assign(ui.style, box, { fontSize: `${f.fontPx}px` });
    if (game.scale.width !== f.lw || game.scale.height !== BAL.logicalSize.height) game.scale.resize(f.lw, BAL.logicalSize.height);
    game.scale.setZoom(f.zoom / f.dpr);
    listeners.forEach((cb) => cb(f));
  };
  window.addEventListener('resize', apply);
  window.addEventListener('orientationchange', apply);
  window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener?.('change', apply);
  apply();
}

export function fit(): Fit { return current ?? measure(); }

/** 맞춤이 바뀔 때마다(처음 한 번 포함) 호출. 해제 함수를 돌려준다. */
export function onFit(cb: (f: Fit) => void): () => void {
  listeners.add(cb);
  cb(fit());
  return () => listeners.delete(cb);
}

/** 무대 탭을 월드 좌표로 전달. UI 요소 위의 탭은 제외. */
export function onStageTap(cb: (x: number, y: number) => void): () => void {
  const stage = document.getElementById('stage')!;
  const h = (e: PointerEvent) => {
    const t = e.target as HTMLElement;
    if (t.closest('#ui > *')) return;
    const f = fit(), p = clientToLogical(f, e.clientX, e.clientY);
    cb(p.x + f.scrollX, p.y);
  };
  stage.addEventListener('pointerdown', h);
  return () => stage.removeEventListener('pointerdown', h);
}
