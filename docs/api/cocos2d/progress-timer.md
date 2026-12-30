# Progress Timer

Source: `src/cocos2d/progress-timer/` · classes 3 · functions 5 · constants / vars 6

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.ProgressFromTo](#ccprogressfromto) | `cc.ActionInterval` | Progress from a percentage to another percentage |
| [cc.ProgressTimer](#ccprogresstimer) | `cc.Node` | cc.Progresstimer is a subclass of cc.Node. |
| [cc.ProgressTo](#ccprogressto) | `cc.ActionInterval` | Progress to percentage |

## `cc.ProgressFromTo`

Progress from a percentage to another percentage

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/progress-timer/CCActionProgressTimer.js`

**Constructor**:new cc.ProgressFromTo(duration: `number`, fromPercentage: `number`, toPercentage: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | return a new cc.ProgressTo, all the configuration is the same as the original |
| ctor(duration?: `any`, fromPercentage?: `any`, toPercentage?: `any`) → `any` | Creates and initializes the action with a duration, a "from" percentage and a "to" percentage |
| initWithDuration(duration?: `any`, fromPercentage?: `any`, toPercentage?: `any`) → `any` | Initializes the action with a duration, a "from" percentage and a "to" percentage |
| reverse() → `any` | — |
| startWithTarget(target: `cc.Node`) → `any` | start with a target |
| update(time: `number`) → `any` | — |

## `cc.ProgressTimer`

cc.Progresstimer is a subclass of cc.Node.

> Inherits from `cc.Node` · Defined in `src/cocos2d/progress-timer/CCProgressTimer.js`

**Constructor**:new cc.ProgressTimer()

**Properties**

| Signature | Description |
| --- | --- |
| barChangeRate: `cc.Point` | This allows the bar type to move the component at a specific rate. |
| midPoint: `cc.Point` | - Midpoint is used to modify the progress start position. If you're using radials type then the midpoint changes the center point If you're using bar type the the midpoint changes the bar growth it expands from the center but clamps to the sprites edge so:… |
| percentage: `number` | Percentage to change progress, from 0 to 100. |
| reverseDir: `boolean` | Indicate whether the direction is reversed. |
| sprite: `cc.Sprite` | The sprite to show the progress percentage. |
| type: `enum` | Type of the progress timer: cc.ProgressTimer.TYPE_RADIAL\|cc.ProgressTimer.TYPE_BAR. |

**Methods**

| Signature | Description |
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

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/progress-timer/CCActionProgressTimer.js`

**Constructor**:new cc.ProgressTo(duration: `number`, percent: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | return a new cc.ProgressTo, all the configuration is the same as the original |
| ctor(duration?: `any`, percent?: `any`) → `any` | Creates a ProgressTo action with a duration and a percent |
| initWithDuration(duration?: `any`, percent?: `any`) → `any` | Initializes with a duration and a percent |
| reverse() → `any` | reverse hasn't been supported |
| startWithTarget(target: `cc.Node`) → `any` | start with a target |
| update(time: `number`) → `any` | custom update |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.progressFromTo(duration: `number`, fromPercentage: `number`, toPercentage: `number`) → `cc.ProgressFromTo` | Creates and initializes the action with a duration, a "from" percentage and a "to" percentage |
| cc.ProgressTimer.CanvasRenderCmd() → `any` | — |
| cc.ProgressTimer.create(sprite: `cc.Sprite`) → `cc.ProgressTimer` | create a progress timer object with image file name that renders the inner sprite according to the percentage **Deprecated**:since v3.0,please use new cc.ProgressTimer(sprite) instead. |
| cc.ProgressTimer.WebGLRenderCmd() → `any` | — |
| cc.progressTo(duration: `number`, percent: `number`) → `cc.ProgressTo` | Creates and initializes with a duration and a percent |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.ProgressFromTo.create` | `any` | Creates and initializes the action with a duration, a "from" percentage and a "to" percentage **Deprecated**:since v3.0,please use cc.ProgressFromTo(duration, fromPercentage, toPercentage) instead. |
| `cc.ProgressTimer.TEXTURE_COORDS` | `number` | — |
| `cc.ProgressTimer.TEXTURE_COORDS_COUNT` | `number` | — |
| `cc.ProgressTimer.TYPE_BAR` | `number` | Bar |
| `cc.ProgressTimer.TYPE_RADIAL` | `number` | Radial Counter-Clockwise |
| `cc.ProgressTo.create` | `any` | Please use cc.progressTo instead **Deprecated**:since v3.0,please use cc.progressTo instead. |
