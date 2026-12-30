# Motion Streak

Source: `src/cocos2d/motion-streak/` · classes 1 · functions 2 · constants / vars 0

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.MotionStreak](#ccmotionstreak) | `cc.Node` | cc.MotionStreak manages a Ribbon based on it's motion in absolute space. |

## `cc.MotionStreak`

cc.MotionStreak manages a Ribbon based on it's motion in absolute space.

> Inherits from `cc.Node` · Defined in `src/cocos2d/motion-streak/CCMotionStreak.js`

**Constructor**:new cc.MotionStreak()

**Properties**

| Signature | Description |
| --- | --- |
| fastMode: `boolean` | Indicate whether use fast mode. |
| startingPositionInitialized: `boolean` | Indicate whether starting position initialized. |
| texture: `cc.Texture2D` | Texture used for the motion streak. |

**Methods**

| Signature | Description |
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

## Global Functions

| Signature | Description |
| --- | --- |
| cc.MotionStreak.create(fade: `number`, minSeg: `number`, stroke: `number`, color: `number`, texture: `string \| cc.Texture2D`) → `cc.MotionStreak` | Please use new cc.MotionStreak instead. **Deprecated**:since v3.0 please use new cc.MotionStreak instead. |
| cc.MotionStreak.WebGLRenderCmd() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
