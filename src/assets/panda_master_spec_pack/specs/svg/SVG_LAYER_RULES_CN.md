# SVG 分层规范

## 画布
- 尺寸：1024 x 1024
- 背景：透明
- 默认朝向：正面
- 原点：左上角
- 角色基准脚底线：y = 860

## 必须拆层
shadow / body / leg_left / leg_right / arm_left / arm_right / tail / head / ear_left / ear_right / brow_left / brow_right / eye_left / eye_right / eyelid_left / eyelid_right / mouth

## 导出要求
- 每个部位是独立 group
- 不要把眼睛和眼皮合并
- 不要把头和耳朵焊死
- 允许使用纯色或简单渐变，但避免复杂滤镜
- 所有命名必须与 JSON 规范一致

## 推荐 Pivot
详见 `panda-svg-layer-spec.json`
