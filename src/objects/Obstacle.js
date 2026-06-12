// src/objects/Obstacle.js
import Phaser from 'phaser';
import { LANE_X } from '../constants.js';
import { drawRock, drawHole } from '../utils/draw.js';

export default class Obstacle extends Phaser.GameObjects.Graphics {
  constructor(scene, laneIndex, type = 'rock') {
    super(scene);
    this.type = type;
    this.x = LANE_X[laneIndex];
    this.y = -40;
    if (type === 'rock') drawRock(this);
    else drawHole(this);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setSize(44, 28);
    this.body.setOffset(-22, -14);
    this.body.allowGravity = false;
  }

  tick(speed, delta) {
    this.y += speed * (delta / 1000);
    this.body.reset(this.x, this.y);
  }

  isOffScreen() { return this.y > 700; }
}
