# 进度计时器 Progress Timer

源码目录：`src/cocos2d/progress-timer/` · 类 3 个 · 函数 5 个 · 常量/变量 6 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.ProgressFromTo](#ccprogressfromto) | `cc.ActionInterval` | Progress from a percentage to another percentage |
| [cc.ProgressTimer](#ccprogresstimer) | `cc.Node` | cc.Progresstimer is a subclass of cc.Node. |
| [cc.ProgressTo](#ccprogressto) | `cc.ActionInterval` | Progress to percentage |

## `cc.ProgressFromTo`

Progress from a percentage to another percentage

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/progress-timer/CCActionProgressTimer.js`

**构造函数**：new cc.ProgressFromTo(duration: `number`, fromPercentage: `number`, toPercentage: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | return a new cc.ProgressTo, all the configuration is the same as the original |
| ctor(duration?: `any`, fromPercentage?: `any`, toPercentage?: `any`) → `any` | Creates and initializes the action with a duration, a "from" percentage and a "to" percentage |
| initWithDuration(duration?: `any`, fromPercentage?: `any`, toPercentage?: `any`) → `any` | Initializes the action with a duration, a "from" percentage and a "to" percentage |
| reverse() → `any` | — |
| startWithTarget(target: `cc.Node`) → `any` | start with a target |
| update(time: `number`) → `any` | — |

## `cc.ProgressTimer`

cc.Progresstimer is a subclass of cc.Node.

> 继承自 `cc.Node` · 定义于 `src/cocos2d/progress-timer/CCProgressTimer.js`

**构造函数**：new cc.ProgressTimer()

**属性**

| 签名 | 说明 |
| --- | --- |
| barChangeRate: `cc.Point` | This allows the bar type to move the component at a specific rate. |
| midPoint: `cc.Point` | - Midpoint is used to modify the progress start position. If you're using radials type then the midpoint changes the center point If you're using bar type the the midpoint changes the bar growth it expands from the center but clamps to the sprites edge so: you… |
| percentage: `number` | Percentage to change progress, from 0 to 100. |
| reverseDir: `boolean` | Indicate whether the direction is reversed. |
| sprite: `cc.Sprite` | The sprite to show the progress percentage. |
| type: `enum` | Type of the progress timer: cc.ProgressTimer.TYPE_RADIAL\|cc.ProgressTimer.TYPE_BAR. |

**方法**

| 签名 | 说明 |
| --- | --- |
| cleanup() → `any` | — |
| ctor(sprite?: `any`) → `any` | constructor of cc.cc.ProgressTimer |
| getBarChangeRate() → `any` | This allows the bar type to move the component at a specific rate |
| getColor() → `cc.Color` | return color of sprite |
| getMidpoint() → `any` | Midpoint is used to modify the progress start position. |
| getOpacity() → `any` | return Opacity of sprite |
| getPercentage() → `number` | Percentages are from 0 to 100 |
| getSprite() → `cc.Sprite` | The image to show the progress percentage, retain |
| getType() → `cc.ProgressTimer.TYPE_RADIAL \| cc.ProgressTimer.TYPE_BAR` | Change the percentage to change progress |
| initWithSprite(sprite: `cc.Sprite`) → `boolean` | Initializes a progress timer with the sprite as the shape the timer goes through |
| isReverseDirection() → `boolean` | return if reverse direction |
| onEnter() → `any` | — |
| setBarChangeRate(barChangeRate: `cc.Point`) → `any` | — |
| setColor(color: `cc.Color`) → `any` | set color of sprite |
| setMidpoint(mpoint: `cc.Point`) → `any` | Midpoint setter |
| setOpacity(opacity: `number`) → `any` | set opacity of sprite |
| setPercentage(percentage: `number`) → `any` | from 0-100 |
| setReverseDirection(reverse: `boolean`) → `any` | Reverse Progress setter |
| setReverseProgress(reverse: `boolean`) → `any` | set reverse cc.ProgressTimer |
| setSprite(sprite: `cc.Sprite`) → `any` | set sprite for cc.ProgressTimer |
| setType(type: `cc.ProgressTimer.TYPE_RADIAL \| cc.ProgressTimer.TYPE_BAR`) → `any` | set Progress type of cc.ProgressTimer |

## `cc.ProgressTo`

Progress to percentage

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/progress-timer/CCActionProgressTimer.js`

**构造函数**：new cc.ProgressTo(duration: `number`, percent: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | return a new cc.ProgressTo, all the configuration is the same as the original |
| ctor(duration?: `any`, percent?: `any`) → `any` | Creates a ProgressTo action with a duration and a percent |
| initWithDuration(duration?: `any`, percent?: `any`) → `any` | Initializes with a duration and a percent |
| reverse() → `any` | reverse hasn't been supported |
| startWithTarget(target: `cc.Node`) → `any` | start with a target |
| update(time: `number`) → `any` | custom update |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.ProgressTimer.CanvasRenderCmd() → `any`` | — |
| `cc.ProgressTimer.WebGLRenderCmd() → `any`` | — |
| `cc.ProgressTimer.create(sprite: `cc.Sprite`) → `cc.ProgressTimer`` | create a progress timer object with image file name that renders the inner sprite according to the percentage **已弃用**：since v3.0,please use new cc.ProgressTimer(sprite) instead. |
| `cc.progressFromTo(duration: `number`, fromPercentage: `number`, toPercentage: `number`) → `cc.ProgressFromTo`` | Creates and initializes the action with a duration, a "from" percentage and a "to" percentage |
| `cc.progressTo(duration: `number`, percent: `number`) → `cc.ProgressTo`` | Creates and initializes with a duration and a percent |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.ProgressFromTo.create` | `any` | Creates and initializes the action with a duration, a "from" percentage and a "to" percentage **已弃用**：since v3.0,please use cc.ProgressFromTo(duration, fromPercentage, toPercentage) instead. |
| `cc.ProgressTimer.TEXTURE_COORDS` | `number` | — |
| `cc.ProgressTimer.TEXTURE_COORDS_COUNT` | `number` | — |
| `cc.ProgressTimer.TYPE_BAR` | `number` | Bar |
| `cc.ProgressTimer.TYPE_RADIAL` | `number` | Radial Counter-Clockwise |
| `cc.ProgressTo.create` | `any` | Please use cc.progressTo instead **已弃用**：since v3.0,please use cc.progressTo instead. |
