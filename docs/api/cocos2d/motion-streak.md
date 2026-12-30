# 运动拖尾 Motion Streak

源码目录：`src/cocos2d/motion-streak/` · 类 1 个 · 函数 2 个 · 常量/变量 0 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.MotionStreak](#ccmotionstreak) | `cc.Node` | cc.MotionStreak manages a Ribbon based on it's motion in absolute space. |

## `cc.MotionStreak`

cc.MotionStreak manages a Ribbon based on it's motion in absolute space.

> 继承自 `cc.Node` · 定义于 `src/cocos2d/motion-streak/CCMotionStreak.js`

**构造函数**：new cc.MotionStreak()

**属性**

| 签名 | 说明 |
| --- | --- |
| fastMode: `boolean` | Indicate whether use fast mode. |
| startingPositionInitialized: `boolean` | Indicate whether starting position initialized. |
| texture: `cc.Texture2D` | Texture used for the motion streak. |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(fade?: `any`, minSeg?: `any`, stroke?: `any`, color?: `any`, texture?: `any`) → `any` | creates and initializes a motion streak with fade in seconds, minimum segments, stroke's width, color, texture filename or texture |
| getBlendFunc() → `cc.BlendFunc` | Gets the blend func. |
| getOpacity() → `number` | Gets opacity. |
| getPositionX() → `number` | Gets the position.x |
| getPositionY() → `number` | Gets the position.y |
| getStroke() → `number` | Get stroke. |
| getTexture() → `cc.Texture2D` | Gets the texture. |
| initWithFade(fade: `number`, minSeg: `number`, stroke: `number`, color: `number`, texture: `string \| cc.Texture2D`) → `boolean` | initializes a motion streak with fade in seconds, minimum segments, stroke's width, color and texture filename or texture |
| isFastMode() → `boolean` | Checking fast mode. |
| isOpacityModifyRGB() → `any` | Checking OpacityModifyRGB. |
| isStartingPositionInitialized() → `boolean` | Checking starting position initialized. |
| reset() → `any` | Remove all living segments of the ribbon |
| setBlendFunc(src: `number`, dst: `number`) → `any` | Set the blend func. |
| setFastMode(fastMode: `boolean`) → `any` | set fast mode |
| setOpacity(opacity?: `any`) → `any` | Set opacity. |
| setOpacityModifyRGB(value?: `any`) → `any` | set opacity modify RGB. |
| setPosition(position: `cc.Point \| number`, yValue?: `number`) → `any` | Set the position. |
| setPositionX(x: `number`) → `any` | Set the position.x |
| setPositionY(y: `number`) → `any` | Set the position.y |
| setStartingPositionInitialized(startingPositionInitialized: `boolean`) → `any` | Set Starting Position Initialized. |
| setStroke(stroke: `number`) → `any` | Set stroke. |
| setTexture(texture: `cc.Texture2D`) → `any` | Set the texture. |
| tintWithColor(color: `cc.Color`) → `any` | color used for the tint |
| update(delta: `number`) → `any` | schedules the "update" method. |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.MotionStreak.WebGLRenderCmd() → `any`` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.MotionStreak.create(fade: `number`, minSeg: `number`, stroke: `number`, color: `number`, texture: `string \| cc.Texture2D`) → `cc.MotionStreak`` | Please use new cc.MotionStreak instead. **已弃用**：since v3.0 please use new cc.MotionStreak instead. |
