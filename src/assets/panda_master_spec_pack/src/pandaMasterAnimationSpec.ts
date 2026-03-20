export type PandaAnimState =
  | "idle"
  | "walk"
  | "sleep"
  | "interact_wave"
  | "interact_hug"
  | "blink";

export const pandaMasterAnimationSpec = {
  anchor: { feetX: 128, feetY: 224 },
  sprite: {
    walk: { atlas: "panda_walk_atlas_v1.png", frameWidth: 256, frameHeight: 256, frames: 8, fps: 12, loop: true },
    idle: { atlas: "panda_idle_atlas_v1.png", frameWidth: 256, frameHeight: 256, frames: 6, fps: 8, loop: true },
    sleep: { atlas: "panda_sleep_atlas_v1.png", frameWidth: 256, frameHeight: 256, frames: 6, fps: 6, loop: true },
    interact: { atlas: "panda_interact_atlas_v1.png", frameWidth: 256, frameHeight: 256, frames: 6, fps: 10, loop: false },
  },
  lottie: {
    idle: "panda_idle_placeholder_v1.json",
    blink: "panda_blink_placeholder_v1.json",
    sleep: "panda_sleep_placeholder_v1.json",
    interact_wave: "panda_interact_wave_placeholder_v1.json",
  },
  room: {
    floorLineY: 1760,
    spawnX: 775,
    spawnY: 1510,
    hotspots: ["sofa", "plant", "toy_area", "window", "sleep_mat"],
  },
} as const;
