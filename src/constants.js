// src/constants.js
export const GAME_WIDTH  = 360;
export const GAME_HEIGHT = 640;

export const LANE_X = [90, 180, 270]; // 좌·중·우 레인 X 좌표

export const RHINO_Y = 560; // 코뿔소 고정 Y

export const SCROLL_SPEED = {
  STAGE1: 280,
  STAGE2: 448,  // 280 × 1.6
  STAGE3: 616,  // 280 × 2.2
  STAGE4: 180,
};

// 스테이지 클리어 누적 스크롤 거리 (px)
export const STAGE_LENGTH = {
  STAGE1: 6000,
  STAGE2: 7200,
  STAGE3: 5000,
};

export const OUTFIT_COLOR = {
  BLUE:  0x003B96,
  MINT:  0x00D2C3,
  WHITE: 0xffffff,
};

export const RHINO_COLOR = {
  BODY: 0x8B7355,
  LEGS: 0x7a6448,
  HORN: 0x6b5a42,
};

export const MAX_LIVES = 3;
export const INVINCIBLE_MS = 1500; // 충돌 후 무적 시간(ms)
export const HUD_HEIGHT = 48;
