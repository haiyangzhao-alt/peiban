# 房间坐标标准

## 坐标系
- 左上角为 (0,0)
- 向右 x 增大，向下 y 增大
- 熊猫站位统一以**脚底锚点**作为角色逻辑坐标

## 排序规则
- 以脚底 y 值决定 depth
- 角色脚底 y 越大，层级越靠前

## 互动热点
- sofa: sit
- plant: look
- toy_area: interact
- window: look
- sleep_mat: sleep
