# ItemConsumeEffect 交付报告

## 资源与表现

| 资源 | 用途 |
| --- | --- |
| [ItemConsumeEffect.prefab](assets/prefab/effect/ItemConsumeEffect.prefab) | 通用 UI 单次特效。`Fragments` 喷射块状碎片，`Sparks` 补充短促火星。实例默认在 0.55 秒后销毁。 |
| [ItemConsumeShard.png](assets/texture/effect/ItemConsumeShard.png) | 原创透明 8×8 像素碎片。使用最近邻过滤并关闭图集打包，保留清晰的切角和明暗层次。 |
| [ItemConsumeEffect.ts](assets/script/common/ItemConsumeEffect.ts) | 通用播放入口。每次播放创建独立实例，发射结束后让碎片继续运动和淡出。 |

碎片采用金橙配色，随机向四周弹射和旋转，再受向下重力影响回落并淡出。工程现有的 `NodePool` 用于战斗提示，本特效使用定时销毁管理短生命周期实例。

## FEED 接入

[FeedRoom.ts](assets/script/room/FeedRoom.ts) 在本地 `data.feed(item)` 成功后、联网 `feed-submit` 确认成功后触发。两种路径都按本次提交的道具 ID 查找可见格，使用图标 `UITransform` 的几何中心。切换选中项时依然跟踪被消耗的道具。横向滚动让同一道具移到另一个格子时，播放位置跟随它的新格子。道具滚出可见列表时省略图标碎片，避免在另一件道具上显示消耗反馈。

运行时实例加入 FEED 面板 `expand` 的末尾，与道具列表容器同处一层父节点下。碎片可以越过格子边缘，房间仍按主滚动视口裁剪。角色绿色吸收和图标碎片可以同屏播放。

## 通用播放方式

将 Prefab 绑定到调用方提供的 `Prefab` 属性。为 `overlay` 传入同一 UI 相机下、绘制在目标上方且允许碎片外扩的 `UITransform`。

```ts
ItemConsumeEffect.playOn(prefab, overlay, icon.getComponent(UITransform), {
    scale: 0.8,
    range: 1.2,
    color: new Color(255, 178, 68),
});
```

已有坐标时可用 `ItemConsumeEffect.playAt(prefab, overlay, localPosition, options)`，其中 `localPosition` 使用 `overlay` 的局部坐标系。选项可省略。`scale` 调整整体尺寸，`range` 调整碎片的速度、重力和发射偏移，`color` 调整色相并保留粒子的亮度和透明度变化。每次调用可独立播放，同一位置连续触发或多个位置同时触发都使用各自的实例。播放结束或承载面板关闭时销毁实例。

在 Inspector 中可以调整根组件的 `Lifetime` 和 `Emitters`，以及两个 `ParticleSystem2D` 的颜色、粒子上限、发射率、尺寸及随机范围、速度、方向、重力、旋转和生命周期。`Duration` 控制发射窗口，`Life` 控制单颗粒子的运动与淡出时间。

## MCP 使用与验证

- 用 `asset_manage` 导入 PNG 并提交采样设置，用 `execute_editor_script` 创建发射器、配置参数和引用，再用 `prefab_create` 保存独立 Prefab。FEED 的 Prefab 引用写入序列化资产，通过 MCP 刷新并重新加载验证了两个发射器和贴图引用。
- 在 Cocos Creator 3.8.8 的浏览器预览中实际点击 Battle Room 的 FEED，观察金橙碎片从图标中心越过格子边缘，角色吸收同步出现。碎片实例实测约 0.56～0.62 秒销毁，面板内的实例数回到零。
- 联网验证使用本机 Go 接口和临时内存存档。提交后切换道具，收到成功回包时碎片仍在原道具图标处播放。`INSUFFICIENT_ITEM` 和本地库存为零均未触发碎片或角色吸收。
- 在本地预览中延迟喂养准备并滚动道具栏，确认 Dragon Eye 从第二格移到第一格后，碎片出现在第一格。让 Demon Horn 滚出可见列表时，喂养和角色吸收正常完成，复用格子没有误播碎片。
- 在同一界面调用通用入口，验证了不同位置同时播放、自定义蓝色、缩放、范围以及关闭面板时的清理。客户端类型检查通过，共 103 个文件。覆盖的预览操作没有新增运行时异常。

本地验收截图保存在 [temp/screenshots/item-consume-feed.png](temp/screenshots/item-consume-feed.png)。
