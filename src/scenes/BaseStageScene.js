// src/scenes/BaseStageScene.js
import Phaser from 'phaser';
import { GAME_WIDTH, HUD_HEIGHT, MAX_LIVES, LANE_X } from '../constants.js';
import Rhino from '../objects/Rhino.js';

export default class BaseStageScene extends Phaser.Scene {
  constructor(key) { super(key); }

  // 서브클래스에서 구현
  getScrollSpeed() { return 280; }
  getOutfitColor()  { return 0xffffff; }
  getStageLabel()   { return 'STAGE'; }
  onStageCreate()   {}
  onStageUpdate(delta) {}

  create() {
    this.lives    = MAX_LIVES;
    this.distance = 0;
    this._createBackground();
    this.rhino = new Rhino(this, 1, this.getOutfitColor());
    this._createHUD();
    this._setupInput();
    this.onStageCreate();
  }

  update(time, delta) {
    this.distance += this.getScrollSpeed() * (delta / 1000);
    this._updateDistanceHUD();
    this.onStageUpdate(delta);
  }

  _createBackground() {
    const g = this.add.graphics();
    g.fillStyle(0x2d5a27, 1);
    g.fillRect(0, 0, 360, 640);
    g.fillStyle(0x4a7a3d, 1);
    g.fillRect(50, 0, 260, 640);
    // 레인 구분선
    g.lineStyle(2, 0xffffff, 0.12);
    [LANE_X[0] - 45, LANE_X[1] - 45, LANE_X[2] + 45].forEach(x => {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 640); g.strokePath();
    });
  }

  _createHUD() {
    this.add.rectangle(180, HUD_HEIGHT / 2, 360, HUD_HEIGHT, 0x000000, 0.6).setDepth(10);
    this.lifeTexts = [];
    for (let i = 0; i < MAX_LIVES; i++) {
      this.lifeTexts.push(
        this.add.text(16 + i * 24, 14, '♥', { fontSize: '20px', color: '#e74c3c' }).setDepth(11)
      );
    }
    this.add.text(180, 14, this.getStageLabel(), {
      fontSize: '14px', fontFamily: 'Arial, sans-serif', color: '#f0f0f0', fontStyle: 'bold',
    }).setOrigin(0.5, 0).setDepth(11);
    this.distanceText = this.add.text(348, 14, '0m', {
      fontSize: '13px', fontFamily: 'Arial, sans-serif', color: '#f0f0f0',
    }).setOrigin(1, 0).setDepth(11);
  }

  _updateDistanceHUD() {
    this.distanceText.setText(Math.floor(this.distance / 10) + 'm');
  }

  _setupInput() {
    this.cursors   = this.input.keyboard.createCursorKeys();
    this._lftDown  = false;
    this._rgtDown  = false;
    this.input.on('pointerdown', (ptr) => {
      if (ptr.x < 180) this.rhino.moveLeft();
      else             this.rhino.moveRight();
    });
  }

  _handleInput() {
    const l = this.cursors.left.isDown, r = this.cursors.right.isDown;
    if (l && !this._lftDown) { this.rhino.moveLeft();  this._lftDown = true; }
    if (!l) this._lftDown = false;
    if (r && !this._rgtDown) { this.rhino.moveRight(); this._rgtDown = true; }
    if (!r) this._rgtDown = false;
  }

  loseLife() {
    if (this.rhino.isInvincible) return;
    this.lives--;
    this.lifeTexts[this.lives].setColor('#333333');
    this.rhino.triggerInvincible();
    if (this.lives <= 0) {
      this.scene.start('GameOver', {
        stage: this.getStageLabel(),
        distance: Math.floor(this.distance / 10),
      });
    }
  }
}
