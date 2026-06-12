// src/objects/Projectile.js
import Phaser from 'phaser';

const WORDS   = ['배신자', '사기꾼'];
const SPEED_X = 320;

export default class Projectile {
  constructor(scene, fromLeft, y) {
    const word    = WORDS[Phaser.Math.Between(0, 1)];
    const startX  = fromLeft ? -60 : 420;
    this.velX     = fromLeft ? SPEED_X : -SPEED_X;
    this.text = scene.add.text(startX, y, word, {
      fontSize: '20px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#ffffff',
      stroke: '#e74c3c',
      strokeThickness: 4,
      fontStyle: 'bold',
    }).setOrigin(0.5);
  }

  tick(delta) {
    this.text.x += this.velX * (delta / 1000);
  }

  getBounds()    { return this.text.getBounds(); }
  isOffScreen()  { return this.text.x < -80 || this.text.x > 440; }
  destroy()      { this.text.destroy(); }
}
