// src/objects/Rhino.js
import Phaser from 'phaser';
import { LANE_X, RHINO_Y } from '../constants.js';
import { drawRhino } from '../utils/draw.js';
import { moveLane } from '../utils/lanes.js';

export default class Rhino extends Phaser.GameObjects.Graphics {
  constructor(scene, laneIndex, outfitColor) {
    super(scene);
    this.laneIndex   = laneIndex;
    this.outfitColor = outfitColor;
    this.x = LANE_X[laneIndex];
    this.y = RHINO_Y;
    this.isInvincible = false;
    this.isMoving     = false;
    drawRhino(this, outfitColor);
    scene.add.existing(this);
    // Physics body for overlap detection (Stage 1~2)
    scene.physics.add.existing(this);
    this.body.setSize(50, 80);
    this.body.setOffset(-25, -50);
  }

  moveLeft()  { this._tryMove('left');  }
  moveRight() { this._tryMove('right'); }

  _tryMove(direction) {
    if (this.isMoving) return;
    const next = moveLane(this.laneIndex, direction);
    if (next === this.laneIndex) return;
    this.laneIndex = next;
    this.isMoving  = true;
    this.scene.tweens.add({
      targets: this,
      x: LANE_X[next],
      duration: 110,
      ease: 'Power2',
      onComplete: () => { this.isMoving = false; },
    });
  }

  setOutfit(color) {
    this.outfitColor = color;
    drawRhino(this, color);
  }

  triggerInvincible() {
    if (this.isInvincible) return;
    this.isInvincible = true;
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      duration: 150,
      yoyo: true,
      repeat: 4,
      onComplete: () => { this.alpha = 1; this.isInvincible = false; },
    });
  }
}
