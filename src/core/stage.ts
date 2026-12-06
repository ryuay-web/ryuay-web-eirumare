import Phaser from 'phaser';
import { BAL } from '../data';

/** 논리 해상도 360×640을 정수 배율로만 확대하고, HTML UI 레이어를 캔버스 위에 정확히 겹친다. */
export function fitStage(game: Phaser.Game): void {
  const { width, height } = BAL.logicalSize;
  const ui = document.getElementById('ui')!;
  const apply = () => {
    const stage = document.getElementById('stage')!;
    const cs = getComputedStyle(stage);
    const w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const h = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const zoom = Math.max(1, Math.floor(Math.min(w / width, h / height)));
    game.scale.setZoom(zoom);
    Object.assign(ui.style, { width: `${width * zoom}px`, height: `${height * zoom}px`, fontSize: `${13 * zoom}px` });
  };
  window.addEventListener('resize', apply);
  game.events.once(Phaser.Core.Events.READY, apply);
  apply();
}
