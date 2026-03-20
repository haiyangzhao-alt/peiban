# 熊猫正式母版资源规范（Panda Master Spec Pack）

这是一套给 Codex / 前端 / 动画 / 美术协作使用的**正式母版规范包**，用于把当前熊猫资源升级到生产级标准。

## 目标
- 统一 SVG 分层规范
- 统一 Lottie 占位规范
- 统一 Sprite 规格
- 统一房间坐标标准
- 让 Codex 可以先按标准接入，后续再替换最终美术母版

## 当前状态
本包里的 `assets/*_placeholders` 是**占位资源 / 规范资源**，不是最终精修母版。
它们的作用是：
1. 让工程先按固定命名、固定尺寸、固定锚点接入；
2. 让后续美术替换时不改代码结构；
3. 让 Lottie / Sprite / Room 的数据接口先定型。

## 目录
- `specs/svg`：SVG 分层、命名、pivot、导出规则
- `specs/lottie`：Lottie 动画占位规范、状态机映射、性能限制
- `specs/sprite`：Sprite 序列、atlas、fps、命名、锚点规则
- `specs/room`：房间坐标、碰撞、热点、排序层、站位标准
- `assets/*_placeholders`：可直接交给 Codex 的占位文件
- `src`：TypeScript 类型和配置示例

## 推荐接入顺序
1. 先用 `src/pandaMasterAssetMap.ts` 接资源
2. 用 `src/pandaMasterAnimationSpec.ts` 接状态机
3. 用 `specs/room/panda-room-coordinate-standard.json` 接房间布局
4. 后续用真正 SVG / Lottie / Sprite 替换占位资源
