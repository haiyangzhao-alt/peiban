# Lottie 占位规范

## 目的
先固定工程接口，后续可替换成正式 AE/Bodymovin 导出的 json 或 .lottie。

## 建议动作
- idle
- blink
- sleep
- interact_wave
- interact_hug

## 工程约束
- Lottie 只做 UI 级轻动效和近景陪伴动效
- 房间内长距离走路不建议直接用 Lottie，优先用 sprite / 骨骼动画
- 建议 dotLottie 作为打包层，便于多动作收口
