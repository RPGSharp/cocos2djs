# 运动拖尾 Motion Streak

源码目录：`src/cocos2d/motion-streak/` · 类 1 · 函数 2 · 常量/变量 0

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.MotionStreak](#ccmotionstreak) | `cc.Node` | cc.MotionStreak 根据功能区在绝对空间中的运动来管理功能区。 |

## `cc.MotionStreak`

cc.MotionStreak 根据功能区在绝对空间中的运动来管理功能区。

> 继承自 `cc.Node` · 定义于 `src/cocos2d/motion-streak/CCMotionStreak.js`

**构造函数**：new cc.MotionStreak()

**属性**

| 签名 | 说明 |
| --- | --- |
| fastMode: `boolean` | 指示是否使用快速模式。 |
| startingPositionInitialized: `boolean` | 指示起始位置是否初始化。 |
| texture: `cc.Texture2D` | 用于运动条纹的纹理。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(fade?: `any`, minSeg?: `any`, stroke?: `any`, color?: `any`, texture?: `any`) → `any` | 创建并初始化运动条纹，以秒为单位淡入淡出、最小分段、描边宽度、颜色、纹理文件名或纹理 |
| getBlendFunc() → `cc.BlendFunc` | 获取混合函数。 |
| getOpacity() → `number` | 获得不透明度。 |
| getPositionX() → `number` | 获取位置.x |
| getPositionY() → `number` | 获取位置.y |
| getStroke() → `number` | 中风。 |
| getTexture() → `cc.Texture2D` | 获取纹理。 |
| initWithFade(fade: `number`, minSeg: `number`, stroke: `number`, color: `number`, texture: `string \| cc.Texture2D`) → `boolean` | 初始化运动条纹，以秒为单位进行淡入淡出、最小分段、描边宽度、颜色和纹理文件名或纹理 |
| isFastMode() → `boolean` | 检查快速模式。 |
| isOpacityModifyRGB() → `any` | 检查 OpacityModifyRGB。 |
| isStartingPositionInitialized() → `boolean` | 检查起始位置已初始化。 |
| reset() → `any` | 移除丝带的所有活动部分 |
| setBlendFunc(src: `number`, dst: `number`) → `any` | 设置混合功能。 |
| setFastMode(fastMode: `boolean`) → `any` | 设置快速模式 |
| setOpacity(opacity?: `any`) → `any` | 设置不透明度。 |
| setOpacityModifyRGB(value?: `any`) → `any` | 设置不透明度修改RGB。 |
| setPosition(position: `cc.Point \| number`, yValue?: `number`) → `any` | 设置位置。 |
| setPositionX(x: `number`) → `any` | 设置位置.x |
| setPositionY(y: `number`) → `any` | 设置位置.y |
| setStartingPositionInitialized(startingPositionInitialized: `boolean`) → `any` | 设置起始位置已初始化。 |
| setStroke(stroke: `number`) → `any` | 设定行程。 |
| setTexture(texture: `cc.Texture2D`) → `any` | 设置纹理。 |
| tintWithColor(color: `cc.Color`) → `any` | 用于色调的颜色 |
| update(delta: `number`) → `any` | 安排“更新”方法。 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.MotionStreak.create(fade: `number`, minSeg: `number`, stroke: `number`, color: `number`, texture: `string \| cc.Texture2D`) → `cc.MotionStreak` | 请改用新的 cc.MotionStreak。 **已弃用**：从 v3.0 开始，请使用新的 cc.MotionStreak 代替。 |
| cc.MotionStreak.WebGLRenderCmd() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
