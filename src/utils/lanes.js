import { LANE_X } from '../constants.js';

export const laneX = (index) => LANE_X[index];

export const clampLane = (index) => Math.max(0, Math.min(2, index));

export const moveLane = (current, direction) =>
  clampLane(current + (direction === 'left' ? -1 : 1));
