import Phaser from 'phaser';
import { BAL, GLOSSARY } from '../../data';
import { validateBalance, validateGlossary } from '../../data/validate';

export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  create(): void {
    const errs = [...validateBalance(BAL), ...validateGlossary(GLOSSARY)];
    if (errs.length) console.error('데이터 오류', errs);
    // 픽셀 글꼴을 먼저 불러온 뒤 시작한다.
    const ready = document.fonts ? document.fonts.load('13px Galmuri11') : Promise.resolve();
    ready.catch(() => undefined).finally(() => this.scene.start('Title'));
  }
}
