// src/utils/draw.js
import { RHINO_COLOR } from '../constants.js';

/** Phaser Graphics에 코뿔소 뒷모습을 그린다. 원점(0,0) 기준. */
export function drawRhino(g, outfitColor) {
  g.clear();
  g.fillStyle(RHINO_COLOR.BODY, 1);
  g.fillEllipse(0, 0, 64, 50);           // 몸통
  g.fillStyle(outfitColor, 1);
  g.fillEllipse(0, 6, 54, 38);           // 옷
  g.fillStyle(RHINO_COLOR.BODY, 1);
  g.fillEllipse(0, -30, 44, 36);         // 머리
  g.fillEllipse(-18, -42, 18, 22);       // 왼쪽 귀
  g.fillEllipse(18, -42, 18, 22);        // 오른쪽 귀
  g.fillStyle(RHINO_COLOR.HORN, 1);
  g.fillEllipse(0, -55, 11, 20);         // 뿔
  g.fillStyle(RHINO_COLOR.LEGS, 1);
  g.fillRect(-22, 18, 14, 26);           // 왼쪽 다리
  g.fillRect(8,   18, 14, 26);           // 오른쪽 다리
}

/** 단순 원형 동물. 스테이지 3~4에서 사용. */
export function drawAnimal(g, color = 0xf39c12) {
  g.clear();
  g.fillStyle(color, 1);
  g.fillCircle(0, 0, 18);
  g.fillStyle(0xffffff, 1);
  g.fillCircle(-7, -5, 5);
  g.fillCircle(7,  -5, 5);
  g.fillStyle(0x000000, 1);
  g.fillCircle(-7, -5, 2.5);
  g.fillCircle(7,  -5, 2.5);
}

/** 돌 장애물 */
export function drawRock(g) {
  g.clear();
  g.fillStyle(0x696969, 1);
  g.fillEllipse(0, 0, 44, 28);
  g.fillStyle(0x888888, 1);
  g.fillEllipse(-8, -6, 20, 14);
}

/** 구덩이 장애물 */
export function drawHole(g) {
  g.clear();
  g.fillStyle(0x1a0a00, 1);
  g.fillEllipse(0, 0, 50, 30);
  g.lineStyle(3, 0x3d2000, 1);
  g.strokeEllipse(0, 0, 50, 30);
}
