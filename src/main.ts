import Phaser from 'phaser';
import './ui/style.css';
import { BAL } from './data';
import { BootScene } from './core/scenes/BootScene';
import { TitleScene } from './core/scenes/TitleScene';
import { FishingScene } from './core/scenes/FishingScene';
import { fitStage, measure } from './core/stage';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: measure().lw,
  height: BAL.logicalSize.height,
  backgroundColor: '#0a1024',
  pixelArt: true,
  roundPixels: true,
  // 입력은 회전을 고려해 core/stage.ts에서 직접 처리한다.
  input: { keyboard: false, mouse: false, touch: false, gamepad: false },
  scale: { mode: Phaser.Scale.NONE },
  scene: [BootScene, TitleScene, FishingScene],
});

fitStage(game);
