import { describe, it, expect } from 'vitest';
import { laneX, clampLane, moveLane } from '../src/utils/lanes.js';

describe('laneX', () => {
  it('레인 0 → x=90',  () => expect(laneX(0)).toBe(90));
  it('레인 1 → x=180', () => expect(laneX(1)).toBe(180));
  it('레인 2 → x=270', () => expect(laneX(2)).toBe(270));
});

describe('clampLane', () => {
  it('0 미만 → 0', () => expect(clampLane(-1)).toBe(0));
  it('2 초과 → 2', () => expect(clampLane(3)).toBe(2));
  it('유효 범위 유지', () => expect(clampLane(1)).toBe(1));
});

describe('moveLane', () => {
  it('왼쪽: 1→0', () => expect(moveLane(1, 'left')).toBe(0));
  it('오른쪽: 1→2', () => expect(moveLane(1, 'right')).toBe(2));
  it('최좌측에서 왼쪽 → 0 유지', () => expect(moveLane(0, 'left')).toBe(0));
  it('최우측에서 오른쪽 → 2 유지', () => expect(moveLane(2, 'right')).toBe(2));
});
