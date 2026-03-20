# Panda Codex Resource Pack

这个资源包是把你上面生成的两张熊猫素材总览图，拆成可以直接交给 Codex/工程师使用的**参考资源包**。

## 里面有什么
- 原始总览图
- 拆出的表情 PNG
- 拆出的动作 PNG
- 8 帧 walk 参考帧
- 房间场景参考图
- 资源清单 manifest
- 动画清单 manifest
- Home 场景配置 JSON
- React Native / Expo 示例代码
- 资源命名与接入说明

## 重要限制
这些源图本质上是**展示板/总览图**，不是严格的生产资源导出文件，因此：
1. 这里没有真正可用的 SVG 分层文件。
2. 这里没有真正可用的 Lottie JSON 动画。
3. walk 资源是从总览图裁切出来的参考帧，不是高精度逐帧生产素材。
4. 适合先交给 Codex 做界面、状态机、资源占位和逻辑接入；后续你再替换成最终精修资源。

## 推荐给 Codex 的使用方式
1. 先用 `src/pandaAssetMap.ts` 建立资源映射。
2. 用 `src/pandaAnimationConfig.ts` 驱动动作状态机。
3. 用 `src/PandaCompanionExample.tsx` 跑一个 MVP 房间宠物组件。
4. 后续再把同名文件替换成真正的 PNG/SVG/Lottie 输出。

## 推荐文件替换策略
保持文件名不变，只替换资源内容。这样 Codex 写好的逻辑不用改。
