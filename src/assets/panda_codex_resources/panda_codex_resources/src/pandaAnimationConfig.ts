export type PandaState =
  | 'idle'
  | 'walk'
  | 'wave'
  | 'sit'
  | 'sleep'
  | 'play'
  | 'eat_bamboo';

export const pandaAnimationConfig = {
  idle: { type: 'single', durationMs: 2200, loop: true, breathe: true },
  walk: { type: 'frames', durationMs: 1000, loop: true, fps: 8 },
  wave: { type: 'single', durationMs: 1200, loop: false },
  sit: { type: 'single', durationMs: 1600, loop: false },
  sleep: { type: 'single', durationMs: 3000, loop: true, breathe: true },
  play: { type: 'single', durationMs: 1000, loop: false },
  eat_bamboo: { type: 'single', durationMs: 1400, loop: false },
} as const;