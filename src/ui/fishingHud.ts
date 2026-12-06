import { BAL, locationById, speciesById, term } from '../data';
import type { CatchResult } from '../systems/fishing/catchFactory';
import type { CommitOutcome } from '../systems/collection/Collection';
import type { FishingState } from '../systems/fishing/FishingMachine';

const RARITY = new Map(BAL.rarity.map((r) => [r.id, r]));
const STATE_TEXT: Partial<Record<FishingState, string>> = {
  CASTING: '던지는 중', WAITING: '기다리는 중', BITE: '입질!', REELING: '끌어올리는 중 · 누르면 건너뛰기', REVEAL: '무엇일까 · 누르면 건너뛰기',
};
const DROP = `<svg class="ico" viewBox="0 0 7 9" shape-rendering="crispEdges"><path fill="#0e2c48" d="M3 0h1v1h1v2h1v1h1v4h-1v1h-5v-1h-1v-4h1v-1h1v-2h1z"/><path fill="#45b8f5" d="M3 1h1v2h1v1h1v4h-5v-4h1v-1h1z"/><path fill="#dff8ff" d="M2 4h1v2h-1z"/></svg>`;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const fmtLen = (cm: number) => (cm >= 100 ? `${(cm / 100).toFixed(2)}m` : `${cm.toFixed(1)}cm`);
const fmtW = (g: number) => (g >= 1e6 ? `${(g / 1e6).toFixed(2)}t` : g >= 1000 ? `${(g / 1000).toFixed(1)}kg` : `${Math.round(g)}g`);

export interface HudHandlers { onFish(): void; onAuto(): void; onCard(): void }

export class FishingHud {
  private root: HTMLElement;
  constructor(private h: HudHandlers) {
    this.root = document.getElementById('ui')!;
    this.root.innerHTML = `
      <div class="hud-top"><span class="chip loc" id="loc"></span><span class="chip cur">${DROP}<b id="cur">0</b></span></div>
      <div class="save-state" id="save"></div>
      <div class="fish-state" id="state"></div>
      <div class="card" id="card" hidden></div>
      <div class="ctl"><button class="big" id="fish">낚시하기</button><button class="sq" id="auto">자동<b id="autoV">OFF</b></button></div>`;
    this.$('fish').addEventListener('click', () => h.onFish());
    this.$('auto').addEventListener('click', () => h.onAuto());
    this.$('card').addEventListener('click', () => h.onCard());
  }
  private $(id: string) { return document.getElementById(id)!; }

  setLocation(id: string) { this.$('loc').textContent = locationById.get(id)?.name ?? id; }
  setCurrency(n: number) { this.$('cur').textContent = n.toLocaleString('ko-KR'); this.$('cur').title = term('drops')?.name ?? ''; }
  setAuto(on: boolean) { this.$('autoV').textContent = on ? 'ON' : 'OFF'; this.$('auto').classList.toggle('on', on); }
  setSave(ok: boolean, msg?: string) {
    const el = this.$('save');
    el.textContent = ok ? '' : msg ?? '저장되지 않음';
    el.classList.toggle('err', !ok);
  }
  setState(s: FishingState, auto: boolean) {
    this.$('state').textContent = STATE_TEXT[s] ?? '';
    const b = this.$('fish');
    b.textContent = s === 'IDLE' ? '낚시하기' : s === 'COMPLETE' ? (auto ? '자동 낚시 중' : '한 번 더') : '낚시 중';
    b.classList.toggle('busy', s !== 'IDLE' && s !== 'COMPLETE');
  }
  showResult(r: CatchResult, o: CommitOutcome | undefined, auto: boolean) {
    const sp = speciesById.get(r.instance.speciesId)!;
    const ra = RARITY.get(r.rarity)!;
    const card = this.$('card');
    card.style.setProperty('--rc', ra.color);
    card.innerHTML = `
      <div class="rt">${ra.name}${sp.isFantasy ? ' · 환상' : ''}</div>
      <div class="nm">${esc(sp.name)}${o?.isNew ? '<span class="new">NEW</span>' : ''}</div>
      <div class="meta">${fmtLen(r.instance.length)} · ${fmtW(r.instance.weight)}</div>
      ${o?.maxUp ? '<div class="meta hl">최대 크기 기록</div>' : ''}
      <div class="rw">${DROP} +${o?.reward ?? 0}${o?.isNew ? ' (첫 발견 포함)' : ''}</div>
      ${auto ? '' : '<div class="tap">누르면 닫혀요</div>'}`;
    card.hidden = false;
  }
  hideResult() { this.$('card').hidden = true; }
}
