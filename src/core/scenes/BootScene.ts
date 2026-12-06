import Phaser from 'phaser';
import { BAL, GLOSSARY, LOCATIONS, SPECIES } from '../../data';
import { validateBalance, validateGlossary, validateLocations } from '../../data/validate';
import { initServices } from '../services';

export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  create(): void {
    const errs = [...validateBalance(BAL), ...validateGlossary(GLOSSARY), ...validateLocations(LOCATIONS, SPECIES)];
    if (errs.length) console.error('데이터 오류', errs);
    // 픽셀 글꼴을 먼저 불러온 뒤 시작한다.
    const ready = document.fonts ? document.fonts.load('13px Galmuri11') : Promise.resolve();
    Promise.all([ready.catch(() => undefined), initServices()]).then(() => this.scene.start('Title'));
  }
}
