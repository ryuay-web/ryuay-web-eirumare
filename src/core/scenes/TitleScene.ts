import Phaser from 'phaser';
import { BAL } from '../../data';
import { onFit, onStageTap } from '../stage';

// 0단계 임시 타이틀: 코드로 그린 임시 배경(_tmp). 마스터 에셋 승인 후 교체한다.
const BANDS = ['#060a1c', '#0a1230', '#0e1a42', '#122454', '#163066', '#1a3c78', '#1f4a8a', '#25589a'];

export class TitleScene extends Phaser.Scene {
  private motes: { x: number; y: number; v: number; p: number }[] = [];
  private dots!: Phaser.GameObjects.Graphics;
  private beam!: Phaser.GameObjects.Graphics;

  constructor() { super('Title'); }

  create(): void {
    const { worldWidth: W, height: H } = BAL.logicalSize;
    const g = this.add.graphics();
    const bh = Math.ceil(H / BANDS.length);
    BANDS.forEach((c, i) => {
      g.fillStyle(Phaser.Display.Color.HexStringToColor(c).color, 1).fillRect(0, i * bh, W, bh);
      if (i === 0) return;
      g.fillStyle(Phaser.Display.Color.HexStringToColor(BANDS[i - 1]).color, 1);
      for (let x = (i % 2); x < W; x += 2) g.fillRect(x, i * bh, 1, 1); // 경계 디더링 1줄
    });
    this.beam = this.add.graphics();
    this.dots = this.add.graphics();
    for (let i = 0; i < 90; i++) this.motes.push({ x: Math.random() * W, y: Math.random() * H, v: 4 + Math.random() * 10, p: Math.random() * 6 });

    const ui = document.getElementById('ui')!;
    ui.innerHTML = `
      <div class="title"><h1>EIRUMARE</h1><p>잊힌 바다의 마지막 관리자</p></div>
      <div class="tap">화면을 눌러 시작</div>
      <div class="ver">개발 1단계 · 낚시</div>`;
    let gone = false;
    const tap = () => { if (gone) return; gone = true; ui.innerHTML = ''; this.scene.start('Fishing'); };
    ui.querySelector('.tap')?.addEventListener('pointerdown', tap);
    ui.querySelector('.title')?.addEventListener('pointerdown', tap);
    const offTap = onStageTap(tap);
    const offFit = onFit((f) => this.cameras.main.setScroll(f.scrollX, 0));
    this.events.once('shutdown', () => { offTap(); offFit(); });
  }

  update(time: number, delta: number): void {
    const { worldWidth: W, height: H } = BAL.logicalSize;
    const t = time / 1000;
    this.beam.clear();
    const cx = W / 2;
    for (let y = 0; y < H * 0.62; y += 2) {
      const w = Math.round(6 + y * 0.05 + Math.sin(y * 0.11 - t * 3) * 2);
      this.beam.fillStyle(0x9fd8ff, 0.05 + 0.03 * Math.sin(y * 0.07 + t * 2)).fillRect(Math.round(cx - w), y, w * 2, 2);
    }
    this.dots.clear();
    for (const m of this.motes) {
      m.y -= (m.v * delta) / 1000;
      if (m.y < -2) { m.y = H + 2; m.x = Math.random() * W; }
      const a = 0.45 + 0.4 * Math.sin(t * 2 + m.p);
      this.dots.fillStyle(0xbfeaff, a).fillRect(Math.round(m.x + Math.sin(t * 0.6 + m.p) * 2), Math.round(m.y), 1, 1);
    }
  }
}
