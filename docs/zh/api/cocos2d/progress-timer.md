# 进度计时器 Progress Timer

源码目录：`src/cocos2d/progress-timer/` · 类 3 · 函数 5 · 常量/变量 6

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.ProgressFromTo](#ccprogressfromto) | `cc.ActionInterval` | 从一个百分比进步到另一个百分比 |
| [cc.ProgressTimer](#ccprogresstimer) | `cc.Node` | cc.Progresstimer 是 cc.Node 的子类。 |
| [cc.ProgressTo](#ccprogressto) | `cc.ActionInterval` | 进度百分比 |

## `cc.ProgressFromTo`

从一个百分比进步到另一个百分比

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/progress-timer/CCActionProgressTimer.js`

**构造函数**：new cc.ProgressFromTo(duration: `number`, fromPercentage: `number`, toPercentage: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回一个新的cc.ProgressTo，所有配置与原来相同 |
| ctor(duration?: `any`, fromPercentage?: `any`, toPercentage?: `any`) → `any` | 创建并初始化具有持续时间、“起始”百分比和“终止”百分比的动作 |
| initWithDuration(duration?: `any`, fromPercentage?: `any`, toPercentage?: `any`) → `any` | 使用持续时间、“起始”百分比和“终止”百分比初始化动作 |
| reverse() → `any` | — |
| startWithTarget(target: `cc.Node`) → `any` | 从一个目标开始 |
| update(time: `number`) → `any` | — |

## `cc.ProgressTimer`

cc.Progresstimer 是 cc.Node 的子类。

> 继承自 `cc.Node` · 定义于 `src/cocos2d/progress-timer/CCProgressTimer.js`

**构造函数**：new cc.ProgressTimer()

**属性**

| 签名 | 说明 |
| --- | --- |
| barChangeRate: `cc.Point` | 这允许条形类型以特定速率移动组件。 |
| midPoint: `cc.Point` | - 中点用于修改进度开始位置。如果您使用径向类型，则中点会更改中心点如果您使用条形类型，中点会更改条形增长，它会从中心扩展，但会夹紧到精灵边缘，因此：... |
| percentage: `number` | 更改进度的百分比，从 0 到 100。 |
| reverseDir: `boolean` | 指示方向是否反转。 |
| sprite: `cc.Sprite` | 显示进度百分比的精灵。 |
| type: `enum` | 进度计时器的类型：cc.ProgressTimer.TYPE_RADIAL\|cc.ProgressTimer.TYPE_BAR。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| cleanup() → `any` | — |
| ctor(sprite?: `any`) → `any` | cc.cc.ProgressTimer 的构造函数 |
| getBarChangeRate() → `any` | 这允许条形类型以特定速率移动组件 |
| getColor() → `cc.Color` | 返回精灵的颜色 |
| getMidpoint() → `any` | 中点用于修改进度起始位置。 |
| getOpacity() → `any` | 返回精灵的不透明度 |
| getPercentage() → `number` | 百分比从 0 到 100 |
| getSprite() → `cc.Sprite` | 显示进度百分比的图像，保留 |
| getType() → `cc.ProgressTimer.TYPE_RADIAL \| cc.ProgressTimer.TYPE_BAR` | 改变百分比来改变进度 |
| initWithSprite(sprite: `cc.Sprite`) → `boolean` | 使用精灵初始化进度计时器作为计时器经过的形状 |
| isReverseDirection() → `boolean` | 如果反向则返回 |
| onEnter() → `any` | — |
| setBarChangeRate(barChangeRate: `cc.Point`) → `any` | — |
| setColor(color: `cc.Color`) → `any` | 设置精灵的颜色 |
| setMidpoint(mpoint: `cc.Point`) → `any` | 中点设定器 |
| setOpacity(opacity: `number`) → `any` | 设置精灵的不透明度 |
| setPercentage(percentage: `number`) → `any` | 从 0-100 |
| setReverseDirection(reverse: `boolean`) → `any` | 反向进度设置器 |
| setReverseProgress(reverse: `boolean`) → `any` | 设置反向 cc.ProgressTimer |
| setSprite(sprite: `cc.Sprite`) → `any` | 为 cc.ProgressTimer 设置精灵 |
| setType(type: `cc.ProgressTimer.TYPE_RADIAL \| cc.ProgressTimer.TYPE_BAR`) → `any` | 设置 cc.ProgressTimer 的进度类型 |

## `cc.ProgressTo`

进度百分比

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/progress-timer/CCActionProgressTimer.js`

**构造函数**：new cc.ProgressTo(duration: `number`, percent: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回一个新的cc.ProgressTo，所有配置与原来相同 |
| ctor(duration?: `any`, percent?: `any`) → `any` | 创建具有持续时间和百分比的 ProgressTo 动作 |
| initWithDuration(duration?: `any`, percent?: `any`) → `any` | 使用持续时间和百分比进行初始化 |
| reverse() → `any` | 不支持反向 |
| startWithTarget(target: `cc.Node`) → `any` | 从一个目标开始 |
| update(time: `number`) → `any` | 自定义更新 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.progressFromTo(duration: `number`, fromPercentage: `number`, toPercentage: `number`) → `cc.ProgressFromTo` | 创建并初始化具有持续时间、“起始”百分比和“终止”百分比的动作 |
| cc.ProgressTimer.CanvasRenderCmd() → `any` | — |
| cc.ProgressTimer.create(sprite: `cc.Sprite`) → `cc.ProgressTimer` | 创建一个带有图像文件名的进度计时器对象，根据百分比渲染内部精灵 **已弃用**：从 v3.0 开始，请使用 new cc.ProgressTimer(sprite) 代替。 |
| cc.ProgressTimer.WebGLRenderCmd() → `any` | — |
| cc.progressTo(duration: `number`, percent: `number`) → `cc.ProgressTo` | 使用持续时间和百分比创建并初始化 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.ProgressFromTo.create` | `any` | 创建并初始化具有持续时间、“起始”百分比和“终止”百分比的动作 **已弃用**：从 v3.0 开始，请使用 cc.ProgressFromTo(duration, fromPercentage, toPercentage) 代替。 |
| `cc.ProgressTimer.TEXTURE_COORDS` | `number` | — |
| `cc.ProgressTimer.TEXTURE_COORDS_COUNT` | `number` | — |
| `cc.ProgressTimer.TYPE_BAR` | `number` | 酒吧 |
| `cc.ProgressTimer.TYPE_RADIAL` | `number` | 径向逆时针 |
| `cc.ProgressTo.create` | `any` | 请使用 cc.progressTo 代替 **已弃用**：从 v3.0 开始，请使用 cc.progressTo 代替。 |
