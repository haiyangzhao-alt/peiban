export const pandaAssetMap = {
  originals: {
    darkSheet: require('../originals/panda_asset_sheet_dark.png'),
    lightSheet: require('../originals/panda_asset_sheet_light.png'),
  },
  mascot: require('../reference/crops/panda_main_mascot.png'),
  expressions: {
    happy: require('../reference/expressions/happy.png'),
    sad: require('../reference/expressions/sad.png'),
    thinking: require('../reference/expressions/thinking.png'),
    sleepy: require('../reference/expressions/sleepy.png'),
    surprised: require('../reference/expressions/surprised.png'),
    blush: require('../reference/expressions/blush.png'),
  },
  actions: {
    idle: require('../reference/actions/idle.png'),
    wave: require('../reference/actions/wave.png'),
    sit: require('../reference/actions/sit.png'),
    sleep: require('../reference/actions/sleep.png'),
    play: require('../reference/actions/play.png'),
    eatBamboo: require('../reference/actions/eat_bamboo.png'),
  },
  walkFrames: [
    require('../reference/crops/walk_frames/walk_frame_01.png'),
    require('../reference/crops/walk_frames/walk_frame_02.png'),
    require('../reference/crops/walk_frames/walk_frame_03.png'),
    require('../reference/crops/walk_frames/walk_frame_04.png'),
    require('../reference/crops/walk_frames/walk_frame_05.png'),
    require('../reference/crops/walk_frames/walk_frame_06.png'),
    require('../reference/crops/walk_frames/walk_frame_07.png'),
    require('../reference/crops/walk_frames/walk_frame_08.png'),
  ],
  room: {
    homeCard: require('../reference/room/home_room_card.png'),
    roomAssetsStrip: require('../reference/room/room_assets_strip.png'),
  }
} as const;