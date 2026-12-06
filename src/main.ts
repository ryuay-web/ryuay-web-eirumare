import Phaser from 'phaser';
import './ui/style.css';
import { BAL } from './data';
import { BootScene } from './core/scenes/BootScene';
import { TitleScene } from './core/scenes/TitleScene';
import { FishingScene } from './core/scenes/FishingScene';
import { fitStage } from './core/stage';

const { width, height } = BAL.logicalSize;

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width,
  height,
  backgroundColor: '#0a1024',
  pixelArt: true,
  roundPixels: true,
  scale: { mode: Phaser.Scale.NONE },
  scene: [BootScene, TitleScene, FishingScene],
});

fitStage(game);
