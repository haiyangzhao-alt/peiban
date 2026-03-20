import pandaIdleLottie from './panda_master_spec_pack/assets/lottie_placeholders/panda_idle_placeholder_v1.json'
import pandaBlinkLottie from './panda_master_spec_pack/assets/lottie_placeholders/panda_blink_placeholder_v1.json'
import pandaSleepLottie from './panda_master_spec_pack/assets/lottie_placeholders/panda_sleep_placeholder_v1.json'
import pandaWaveLottie from './panda_master_spec_pack/assets/lottie_placeholders/panda_interact_wave_placeholder_v1.json'

export const pandaMasterSpecResources = {
  svg: {
    masterFront: new URL('./panda_master_spec_pack/assets/svg_placeholders/panda_master_front_v1.svg', import.meta.url).href,
  },
  lottie: {
    idle: pandaIdleLottie,
    blink: pandaBlinkLottie,
    sleep: pandaSleepLottie,
    interact_wave: pandaWaveLottie,
  },
  sprite: {
    walkAtlas: new URL('./panda_master_spec_pack/assets/sprite_placeholders/panda_walk_atlas_v1.png', import.meta.url).href,
    idleAtlas: new URL('./panda_master_spec_pack/assets/sprite_placeholders/panda_idle_atlas_v1.png', import.meta.url).href,
    sleepAtlas: new URL('./panda_master_spec_pack/assets/sprite_placeholders/panda_sleep_atlas_v1.png', import.meta.url).href,
    interactAtlas: new URL('./panda_master_spec_pack/assets/sprite_placeholders/panda_interact_atlas_v1.png', import.meta.url).href,
  },
  room: {
    placeholder: new URL('./panda_master_spec_pack/assets/room_placeholders/panda_room_placeholder_v1.png', import.meta.url).href,
  },
  spec: {
    frameWidth: 256,
    frameHeight: 256,
    anchor: { feetX: 128, feetY: 224 },
    states: {
      idle: { atlas: 'idleAtlas', frames: 6, fps: 8, durationMs: 2200, loop: true, lottie: 'idle' },
      walk: { atlas: 'walkAtlas', frames: 8, fps: 12, durationMs: 2200, loop: true, lottie: 'blink' },
      sleep: { atlas: 'sleepAtlas', frames: 6, fps: 6, durationMs: 2400, loop: true, lottie: 'sleep' },
      interact_wave: { atlas: 'interactAtlas', frames: 6, fps: 10, durationMs: 1600, loop: false, lottie: 'interact_wave' },
    },
  },
}
