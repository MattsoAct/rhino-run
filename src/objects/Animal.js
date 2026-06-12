// src/objects/Animal.js
import Phaser from 'phaser';
import { LANE_X } from '../constants.js';
import { drawAnimal } from '../utils/draw.js';

const COLORS = [0xf39c12, 0xe74c3c, 0x9b59b6, 0x27ae60, 0x3498db];

export default class Animal extends Phaser.GameObjects.Graphics {
  constructor(scene, laneIndex, startY) {
    super(scene);
    this.x     = LANE_X[laneIndex];
    this.y     = startY;
    this.isHit = false;
    const color = COLORS[Phaser.Math.Between(0, COLORS.length - 1)];
    drawAnimal(this, color);
    scene.add.existing(this);
  }

  /** 코뿔소와 충돌 시 호출 */
  onHit(scene) {
    if (this.isHit) return;
    this.isHit = true;
    const dir = Phaser.Math.Between(0, 1) === 0 ? -1 : 1;
    scene.tweens.add({
      targets: this,
      x: this.x + dir * 160,
      y: this.y - 200,
      angle: dir * 360,
      alpha: 0,
      duration: 700,
      ease: 'Power2',
      onComplete: () => this.destroy(),
    });
    const words = ['배신자!', '사기꾼!'];
    const t = scene.add.text(this.x, this.y - 20, words[Phaser.Math.Between(0, 1)], {
      fontSize: '18px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#ffffff',
      stroke: '#e74c3c',
      strokeThickness: 3,
    }).setOrigin(0.5, 1);
    scene.tweens.add({
      targets: t, y: t.y - 60, alpha: 0, duration: 800,
      onComplete: () => t.destroy(),
    });
  }

  /** x, y 범위로 간단한 충돌 판정 */
  overlapsPoint(px, py, tolerance = 38) {
    return Math.abs(this.x - px) < tolerance && Math.abs(this.y - py) < tolerance;
  }
}
