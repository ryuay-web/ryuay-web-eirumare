import Phaser from 'phaser';
import { BAL, speciesById } from '../../data';
import { services } from '../services';
import { AutoFishing, FishingMachine, type FishingState } from '../../systems/fishing/FishingMachine';
import type { CatchResult } from '../../systems/fishing/catchFactory';
import { isHighlightRarity } from '../../systems/collection/Collection';
import { FishingHud } from '../../ui/fishingHud';
import { drawFishingBg, LAYOUT } from '../../rendering/tmp/fishingBg';
import { makeNeir, type Pose } from '../../rendering/tmp/neir';
import { makeTmpSprite } from '../../rendering/tmp/creatures';
import { onFit, onStageTap } from '../stage';

const RARITY_COLOR = new Map(BAL.rarity.map((r) => [r.id, Phaser.Display.Color.HexStringToColor(r.color).color]));
const POSES: Pose[] = ['idle', 'cast1', 'cast2', 'reel', 'bite'];

interface Particle { x: number; y: number; vx: number; vy: number; life: number; col: number; g: number }

export class FishingScene extends Phaser.Scene {
  private machine!: FishingMachine;
  private auto!: AutoFishing;
  private hud!: FishingHud;
  private fx!: Phaser.GameObjects.Graphics;
  private neir!: Phaser.GameObjects.Image;
  private hands = new Map<Pose, { x: number; y: number }>();
  private catchImg!: Phaser.GameObjects.Image;
  private glow!: Phaser.GameObjects.Graphics;
  private parts: Particle[] = [];
  private ripples: { x: number; y: number; r: number; life: number }[] = [];
  private shimmer: { x: number; y: number; l: number; p: number }[] = [];
  private t = 0;
  private revealSprite: { key: string; w: number; h: number; frames: number } | null = null;

  constructor() { super('Fishing'); }

  create(): void {
    const { worldWidth: W, height: H } = BAL.logicalSize;
    const col = services().collection;
    if (!this.textures.exists('bg_ripple_colony_tmp')) this.textures.addCanvas('bg_ripple_colony_tmp', drawFishingBg(W, H));
    this.add.image(0, 0, 'bg_ripple_colony_tmp').setOrigin(0);
    for (const p of POSES) {
      const f = makeNeir(p);
      if (!this.textures.exists(`neir_${p}_tmp`)) this.textures.addCanvas(`neir_${p}_tmp`, f.canvas);
      this.hands.set(p, { x: f.handX, y: f.handY });
    }
    this.neir = this.add.image(LAYOUT.neirX, LAYOUT.feetY - 47, 'neir_idle_tmp').setOrigin(0);
    this.glow = this.add.graphics();
    this.catchImg = this.add.image(LAYOUT.revealX, LAYOUT.revealY, '__DEFAULT').setVisible(false);
    this.fx = this.add.graphics();
    for (let i = 0; i < 40; i++) this.shimmer.push({ x: Math.random() * W, y: LAYOUT.horizon + 4 + Math.random() * (H - LAYOUT.horizon), l: 1 + Math.floor(Math.random() * 4), p: Math.random() * 6 });

    this.machine = new FishingMachine({
      decide: services().fishing.decide,
      rodLevel: () => col.meta.rodLevel,
      onState: (s, r) => this.onState(s, r),
    });
    this.auto = new AutoFishing(this.machine, (r) => isHighlightRarity(r.rarity) || !!services().fishing.outcomes.get(r.eventId)?.isNew);

    this.hud = new FishingHud({
      onFish: () => this.pressFish(),
      onAuto: () => {
        const on = !this.auto.enabled;
        this.auto.setEnabled(on);
        col.meta.settings.auto = on;
        col.saveMeta();
        this.hud.setAuto(on);
      },
      onCard: () => { if (!this.auto.enabled) this.machine.finish(); },
    });
    this.hud.setLocation(col.meta.currentLocationId);
    this.hud.setCurrency(col.meta.currency);
    this.hud.setAuto(col.meta.settings.auto);
    this.hud.setSave(col.persistent, col.persistent ? undefined : '이 브라우저에서는 기록이 저장되지 않아요');
    this.auto.setEnabled(col.meta.settings.auto);
    col.events.on('saved', () => this.hud.setSave(true));
    col.events.on('saveError', (e) => this.hud.setSave(false, `저장 실패: ${e.message}`));
    col.events.on('commit', () => this.hud.setCurrency(col.meta.currency));

    const offTap = onStageTap((_x, y) => {
      const s = this.machine.state;
      if (s === 'REELING' || s === 'REVEAL') this.machine.skip();
      else if (s === 'COMPLETE' && !this.auto.enabled) this.machine.finish();
      else if (s === 'IDLE' && y > LAYOUT.horizon) this.machine.start();
    });
    const offFit = onFit((f) => this.cameras.main.setScroll(f.scrollX, 0));
    const vis = () => this.auto.setActive(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', vis);
    this.events.once('shutdown', () => { document.removeEventListener('visibilitychange', vis); offTap(); offFit(); });
  }

  private pressFish(): void {
    const s = this.machine.state;
    if (s === 'COMPLETE') { if (this.auto.enabled) return; this.machine.finish(); }
    if (this.machine.state === 'IDLE') this.machine.start();
  }

  private onState(s: FishingState, r: CatchResult | null): void {
    this.hud.setState(s, this.auto.enabled);
    const { bobberX: bx, bobberY: by } = LAYOUT;
    if (s === 'CASTING' && r) this.prepareSprite(r);
    if (s === 'WAITING') { this.ripple(bx, by, 3); this.splash(bx, by, 4, 0xe8f6ff); }
    if (s === 'BITE') { this.ripple(bx, by, 3); this.splash(bx, by, 6, 0xe8f6ff); try { navigator.vibrate?.(40); } catch { /* 진동 미지원 */ } }
    if (s === 'REVEAL') this.splash(bx - 14, by, 14, 0xf0faff);
    if (s === 'COMPLETE' && r) this.hud.showResult(r, services().fishing.outcomes.get(r.eventId), this.auto.enabled);
    if (s === 'IDLE') { this.hud.hideResult(); this.catchImg.setVisible(false); this.glow.clear(); }
  }

  private prepareSprite(r: CatchResult): void {
    const sp = speciesById.get(r.instance.speciesId)!;
    const key = `${sp.spriteKey}_0`;
    if (!this.textures.exists(key)) {
      const s = makeTmpSprite(sp.tmpArt);
      s.frames.forEach((c, i) => this.textures.addCanvas(`${sp.spriteKey}_${i}`, c));
      const sil = document.createElement('canvas'); sil.width = s.w; sil.height = s.h;
      const sx = sil.getContext('2d')!; sx.drawImage(s.frames[0], 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = '#0d0b1a'; sx.fillRect(0, 0, s.w, s.h);
      this.textures.addCanvas(`${sp.spriteKey}_sil`, sil);
    }
    const src = this.textures.get(key).getSourceImage() as HTMLCanvasElement;
    this.revealSprite = { key: sp.spriteKey, w: src.width, h: src.height, frames: 4 };
  }

  private ripple(x: number, y: number, n: number) { for (let i = 0; i < n; i++) this.ripples.push({ x, y, r: 1 + i * 2, life: 1 }); }
  private splash(x: number, y: number, n: number, col: number) {
    for (let i = 0; i < n; i++) this.parts.push({ x, y, vx: (Math.random() - 0.5) * 44, vy: -18 - Math.random() * 30, life: 0.4 + Math.random() * 0.4, col, g: 110 });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.t += dt;
    this.machine.update(dt);
    this.auto.update(dt);
    this.draw(dt);
  }

  private draw(dt: number): void {
    const g = this.fx, t = this.t, m = this.machine, s = m.state, u = m.progress();
    const { bobberX: BX, bobberY: BY, horizon } = LAYOUT;
    g.clear();
    // 물결 반짝임
    for (const p of this.shimmer) {
      const a = Math.sin(t * 1.4 + p.p);
      if (a > 0.3) g.fillStyle(0xf0fff8, a * 0.6).fillRect(Math.round((p.x + t * 3) % BAL.logicalSize.worldWidth), Math.round(p.y), p.l, 1);
    }
    // 동심원 물결
    for (const r of this.ripples) {
      r.r += 12 * dt; r.life -= dt * 0.9;
      if (r.life <= 0) continue;
      for (let a = 0; a < 6.28; a += 0.35) g.fillStyle(0xe8fbff, r.life * 0.8).fillRect(Math.round(r.x + Math.cos(a) * r.r), Math.round(r.y + Math.sin(a) * r.r * 0.35), 1, 1);
    }
    this.ripples = this.ripples.filter((r) => r.life > 0);
    // 네이르 자세와 이르델(유인형)
    let pose: Pose = 'idle', ang = -50, bend = 0;
    if (s === 'CASTING') { if (u < 0.4) { pose = 'cast1'; ang = -50 - 75 * (u / 0.4); } else { pose = 'cast2'; ang = u < 0.6 ? -125 + 95 * ((u - 0.4) / 0.2) : -30; } }
    else if (s === 'WAITING') ang = -38;
    else if (s === 'BITE') { pose = 'bite'; ang = -28 + Math.sin(t * 40) * 3; bend = 6; }
    else if (s === 'REELING') { pose = 'reel'; ang = -78 + Math.sin(t * 18) * 3; bend = 9; }
    else if (s === 'REVEAL' || s === 'COMPLETE') { pose = 'reel'; ang = -80; bend = 1; }
    const bob = s === 'IDLE' ? Math.round(Math.sin(t * 2) * 0.5 + 0.5) : 0;
    this.neir.setTexture(`neir_${pose}_tmp`).setY(LAYOUT.feetY - 47 + bob);
    const hand = this.hands.get(pose)!;
    const hx = LAYOUT.neirX + hand.x, hy = LAYOUT.feetY - 47 + hand.y + bob;
    const ar = (ang * Math.PI) / 180, len = 34;
    const tx = hx + Math.cos(ar) * len, ty = hy + Math.sin(ar) * len, px = -Math.sin(ar), py = Math.cos(ar);
    const qx = (hx + tx) / 2 + px * bend, qy = (hy + ty) / 2 + py * bend, tipx = tx + px * bend * 0.6, tipy = ty + py * bend * 1.4;
    for (let i = 0; i <= 40; i++) {
      const k = i / 40, x = (1 - k) ** 2 * hx + 2 * (1 - k) * k * qx + k * k * tipx, y = (1 - k) ** 2 * hy + 2 * (1 - k) * k * qy + k * k * tipy;
      g.fillStyle(k < 0.3 ? 0x1f3a6a : k < 0.85 ? 0x3a6a9a : 0xa8f0ff, 1).fillRect(Math.round(x), Math.round(y), 1, 1);
    }
    g.fillStyle(0x9ff4ff, 0.5 + 0.3 * Math.sin(t * 4)).fillRect(Math.round(tipx) - 1, Math.round(tipy) - 1, 3, 3);
    // 찌와 낚싯줄
    let bx = BX, by = BY, showB = s !== 'IDLE' && s !== 'REVEAL' && s !== 'COMPLETE';
    if (s === 'CASTING') { if (u < 0.55) showB = false; else { const v = (u - 0.55) / 0.45; bx = tipx + (BX - tipx) * v; by = tipy + (BY - tipy) * v - Math.sin(v * Math.PI) * 28; } }
    if (s === 'WAITING') by += Math.round(Math.sin(t * 2.4));
    if (s === 'BITE') by += 2 + Math.round(Math.sin(t * 30));
    if (s === 'REELING') { bx = BX - 14 * u; by += 1 + Math.round(Math.sin(t * 25)); if (Math.random() < dt * 8) this.splash(bx, by, 2, 0xe8f6ff); }
    let ex = bx, ey = by;
    const showCatch = (s === 'REVEAL' || s === 'COMPLETE') && this.revealSprite && m.result;
    if (showB || showCatch) {
      if (showCatch) { ex = this.catchImg.x; ey = this.catchImg.y - this.catchImg.displayHeight / 2; }
      const sag = s === 'WAITING' ? 6 : 0, mx = (tipx + ex) / 2, my = (tipy + ey) / 2 + sag;
      for (let i = 0; i <= 60; i++) { const k = i / 60; g.fillStyle(0xf4f4ff, 0.75).fillRect(Math.round((1 - k) ** 2 * tipx + 2 * (1 - k) * k * mx + k * k * ex), Math.round((1 - k) ** 2 * tipy + 2 * (1 - k) * k * my + k * k * ey), 1, 1); }
    }
    if (showB) {
      g.fillStyle(0x2a1a24, 1).fillRect(Math.round(bx) - 2, Math.round(by) - 4, 5, 6);
      g.fillStyle(0xff5a4a, 1).fillRect(Math.round(bx) - 1, Math.round(by) - 3, 3, 2);
      g.fillStyle(0xffffff, 1).fillRect(Math.round(bx) - 1, Math.round(by) - 1, 3, 2);
    }
    if (s === 'BITE') {
      const x0 = LAYOUT.neirX + 18, y0 = LAYOUT.feetY - 60 + (Math.floor(t * 8) % 2);
      g.fillStyle(0x2a1a24, 1).fillRect(x0 - 3, y0 - 1, 7, 11); g.fillStyle(0xffffff, 1).fillRect(x0 - 2, y0, 5, 9);
      g.fillStyle(0xe8483e, 1).fillRect(x0, y0 + 1, 1, 4).fillRect(x0, y0 + 7, 1, 1);
    }
    // 공개 연출: 물에서 떠올라 실루엣 → 색
    this.glow.clear();
    if (showCatch && this.revealSprite && m.result) {
      const rs = this.revealSprite;
      const k = s === 'COMPLETE' ? 1 : Math.min(1, u / 0.45);
      const sc = rs.w * 2 > 200 || rs.h * 2 > 110 ? 1 : 2;
      const x = Phaser.Math.Linear(BX - 14, LAYOUT.revealX, k), y = Phaser.Math.Linear(BY, LAYOUT.revealY, k) - Math.sin(k * Math.PI) * 16;
      const lit = s === 'COMPLETE' || u > 0.5;
      const fr = Math.floor(t * 6) % 4;
      this.catchImg.setTexture(lit ? `${rs.key}_${fr}` : `${rs.key}_sil`).setScale(sc).setPosition(Math.round(x), Math.round(y + Math.sin(t * 3) * 1.5)).setVisible(true);
      if (lit) {
        const col = RARITY_COLOR.get(m.result.rarity) ?? 0xffffff, rad = Math.max(rs.w, rs.h) * sc * 0.75;
        for (let i = 3; i >= 1; i--) this.glow.fillStyle(col, 0.09 * i).fillCircle(Math.round(x), Math.round(y), Math.round(rad * (0.5 + i * 0.25)));
        if (Math.random() < 0.3 && m.result.rarity !== 'common') this.parts.push({ x: x + (Math.random() - 0.5) * rs.w * sc, y: y + (Math.random() - 0.5) * rs.h * sc, vx: 0, vy: -10, life: 0.6, col, g: 0 });
      }
    }
    // 물보라·반짝이
    for (const p of this.parts) { p.life -= dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.life > 0) g.fillStyle(p.col, Math.min(1, p.life * 2)).fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    this.parts = this.parts.filter((p) => p.life > 0);
    void horizon;
  }
}
