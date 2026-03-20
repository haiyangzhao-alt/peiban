# Sprite 规格

## 标准尺寸
- 单帧：256 x 256
- 基准脚底线：y = 224
- 角色视觉中心：x = 128

## 动画建议
- idle: 6 帧 / 8 fps
- walk: 8 帧 / 12 fps
- sleep: 6 帧 / 6 fps
- interact: 6 帧 / 10 fps

## 接入建议
房间系统里，walk / long movement 一律优先用 sprite atlas。
