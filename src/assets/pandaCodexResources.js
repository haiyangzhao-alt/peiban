export const pandaCodexResources = {
  icons: {
    svg: new URL('./panda_codex_resources/panda_codex_resources/reference/icons/icon_svg.png', import.meta.url).href,
    png: new URL('./panda_codex_resources/panda_codex_resources/reference/icons/icon_png.png', import.meta.url).href,
    lottie: new URL('./panda_codex_resources/panda_codex_resources/reference/icons/icon_lottie.png', import.meta.url).href,
    json: new URL('./panda_codex_resources/panda_codex_resources/reference/icons/icon_json.png', import.meta.url).href,
  },
  expressions: {
    happy: new URL('./panda_codex_resources/panda_codex_resources/reference/expressions/happy.png', import.meta.url).href,
    sad: new URL('./panda_codex_resources/panda_codex_resources/reference/expressions/sad.png', import.meta.url).href,
    thinking: new URL('./panda_codex_resources/panda_codex_resources/reference/expressions/thinking.png', import.meta.url).href,
    sleepy: new URL('./panda_codex_resources/panda_codex_resources/reference/expressions/sleepy.png', import.meta.url).href,
    surprised: new URL('./panda_codex_resources/panda_codex_resources/reference/expressions/surprised.png', import.meta.url).href,
    blush: new URL('./panda_codex_resources/panda_codex_resources/reference/expressions/blush.png', import.meta.url).href,
  },
  actions: {
    idle: new URL('./panda_codex_resources/panda_codex_resources/reference/actions/idle.png', import.meta.url).href,
    wave: new URL('./panda_codex_resources/panda_codex_resources/reference/actions/wave.png', import.meta.url).href,
    sit: new URL('./panda_codex_resources/panda_codex_resources/reference/actions/sit.png', import.meta.url).href,
    sleep: new URL('./panda_codex_resources/panda_codex_resources/reference/actions/sleep.png', import.meta.url).href,
    play: new URL('./panda_codex_resources/panda_codex_resources/reference/actions/play.png', import.meta.url).href,
    eat_bamboo: new URL('./panda_codex_resources/panda_codex_resources/reference/actions/eat_bamboo.png', import.meta.url).href,
  },
  walkFrames: [
    new URL('./panda_codex_resources/panda_codex_resources/reference/crops/walk_frames/walk_frame_01.png', import.meta.url).href,
    new URL('./panda_codex_resources/panda_codex_resources/reference/crops/walk_frames/walk_frame_02.png', import.meta.url).href,
    new URL('./panda_codex_resources/panda_codex_resources/reference/crops/walk_frames/walk_frame_03.png', import.meta.url).href,
    new URL('./panda_codex_resources/panda_codex_resources/reference/crops/walk_frames/walk_frame_04.png', import.meta.url).href,
    new URL('./panda_codex_resources/panda_codex_resources/reference/crops/walk_frames/walk_frame_05.png', import.meta.url).href,
    new URL('./panda_codex_resources/panda_codex_resources/reference/crops/walk_frames/walk_frame_06.png', import.meta.url).href,
    new URL('./panda_codex_resources/panda_codex_resources/reference/crops/walk_frames/walk_frame_07.png', import.meta.url).href,
    new URL('./panda_codex_resources/panda_codex_resources/reference/crops/walk_frames/walk_frame_08.png', import.meta.url).href,
  ],
  lottiePreviews: {
    idle: new URL('./panda_codex_resources/panda_codex_resources/reference/lottie_previews/idle_preview.png', import.meta.url).href,
    walk: new URL('./panda_codex_resources/panda_codex_resources/reference/lottie_previews/walk_preview.png', import.meta.url).href,
    sleep: new URL('./panda_codex_resources/panda_codex_resources/reference/lottie_previews/sleep_preview.png', import.meta.url).href,
  },
  room: {
    homeCard: new URL('./panda_codex_resources/panda_codex_resources/reference/room/home_room_card.png', import.meta.url).href,
    roomAssetsStrip: new URL('./panda_codex_resources/panda_codex_resources/reference/room/room_assets_strip.png', import.meta.url).href,
  },
  labels: {
    expressions: [
      { id: 'happy', label: 'Happy', pose: 'happy' },
      { id: 'sad', label: 'Sad', pose: 'sad' },
      { id: 'thinking', label: 'Thinking', pose: 'thinking' },
      { id: 'sleepy', label: 'Sleepy', pose: 'sleep' },
      { id: 'surprised', label: 'Surprised', pose: 'surprised' },
      { id: 'blush', label: 'Blush', pose: 'blush' },
    ],
    actions: [
      { id: 'idle', label: 'Idle' },
      { id: 'wave', label: 'Wave' },
      { id: 'sit', label: 'Sit' },
      { id: 'sleep', label: 'Sleep' },
      { id: 'play', label: 'Play' },
      { id: 'eat_bamboo', label: 'Eat Bamboo' },
    ],
  },
  scene: {
    spawn: { x: '68%', y: '62%' },
  },
}
