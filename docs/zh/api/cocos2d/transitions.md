# 场景转场 Transitions

源码目录：`src/cocos2d/transitions/` · 类 30 · 函数 30 · 常量/变量 7

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.TransitionCrossFade](#cctransitioncrossfade) | `cc.TransitionScene` | 使用 cc.RenderTexture 对象交叉淡入淡出两个场景。 |
| [cc.TransitionFade](#cctransitionfade) | `cc.TransitionScene` | 淡出旧场景，然后淡入新场景。 |
| [cc.TransitionFadeBL](#cctransitionfadebl) | `cc.TransitionFadeTR` | 将旧场景的图块从右上角淡入左下角。 |
| [cc.TransitionFadeDown](#cctransitionfadedown) | `cc.TransitionFadeTR` | 从上到下淡化旧场景的图块。 |
| [cc.TransitionFadeTR](#cctransitionfadetr) | `cc.TransitionScene` | 将旧场景的图块从左下角淡入右上角。 |
| [cc.TransitionFadeUp](#cctransitionfadeup) | `cc.TransitionFadeTR` | 将旧场景的图块从右上角淡入左下角。 |
| [cc.TransitionJumpZoom](#cctransitionjumpzoom) | `cc.TransitionScene` | 缩小并跳转传出的场景，然后跳转并放大传入的场景 |
| [cc.TransitionMoveInB](#cctransitionmoveinb) | `cc.TransitionMoveInL` | 从新场景的底部移动到底部。 |
| [cc.TransitionMoveInL](#cctransitionmoveinl) | `cc.TransitionScene` | 从新场景的左侧移入。 |
| [cc.TransitionMoveInR](#cctransitionmoveinr) | `cc.TransitionMoveInL` | 从新场景的右侧移入。 |
| [cc.TransitionMoveInT](#cctransitionmoveint) | `cc.TransitionMoveInL` | 从新场景的顶部移入。 |
| [cc.TransitionPageTurn](#cctransitionpageturn) | `cc.TransitionScene` | 剥离场景右下角的过渡 |
| [cc.TransitionProgress](#cctransitionprogress) | `cc.TransitionScene` | cc.TransitionProgress 过渡。 |
| [cc.TransitionProgressHorizontal](#cctransitionprogresshorizontal) | `cc.TransitionProgress` | cc.TransitionProgress水平过渡。 |
| [cc.TransitionProgressInOut](#cctransitionprogressinout) | `cc.TransitionProgress` | cc.TransitionProgressInOut 过渡。 |
| [cc.TransitionProgressOutIn](#cctransitionprogressoutin) | `cc.TransitionProgress` | cc.TransitionProgressOutIn 过渡。 |
| [cc.TransitionProgressRadialCCW](#cctransitionprogressradialccw) | `cc.TransitionProgress` | cc.TransitionRadialCCW 过渡。 |
| [cc.TransitionProgressRadialCW](#cctransitionprogressradialcw) | `cc.TransitionProgress` | cc.TransitionRadialCW 过渡。 |
| [cc.TransitionProgressVertical](#cctransitionprogressvertical) | `cc.TransitionProgress` | cc.TransitionProgress垂直过渡。 |
| [cc.TransitionRotoZoom](#cctransitionrotozoom) | `cc.TransitionScene` | 旋转并缩小传出的场景，然后旋转并放大传入的场景 |
| [cc.TransitionScene](#cctransitionscene) | `cc.Scene` | — |
| [cc.TransitionSceneOriented](#cctransitionsceneoriented) | `cc.TransitionScene` | 一个支持方向的 cc.Transition，例如。 |
| [cc.TransitionShrinkGrow](#cctransitionshrinkgrow) | `cc.TransitionScene` | 缩小旧场景，同时增大新场景 |
| [cc.TransitionSlideInB](#cctransitionslideinb) | `cc.TransitionSlideInL` | 从底部边框滑入新场景。 |
| [cc.TransitionSlideInL](#cctransitionslideinl) | `cc.TransitionScene` | 新场景从左侧滑动的过渡 |
| [cc.TransitionSlideInR](#cctransitionslideinr) | `cc.TransitionSlideInL` | 从右边框滑入新场景。 |
| [cc.TransitionSlideInT](#cctransitionslideint) | `—` | 从顶部边框滑入新场景。 |
| [cc.TransitionSplitCols](#cctransitionsplitcols) | `cc.TransitionScene` | 奇数列向上，偶数列向下。 |
| [cc.TransitionSplitRows](#cctransitionsplitrows) | `cc.TransitionSplitCols` | 奇数行位于左侧，偶数行位于右侧。 |
| [cc.TransitionTurnOffTiles](#cctransitionturnofftiles) | `cc.TransitionScene` | 按随机顺序关闭旧场景的图块 |

## `cc.TransitionCrossFade`

使用 cc.RenderTexture 对象交叉淡入淡出两个场景。

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionCrossFade(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionCrossFade 的构造函数 |
| onEnter() → `any` | 输入时自定义 |
| onExit() → `any` | 退出时自定义 |

## `cc.TransitionFade`

淡出旧场景，然后淡入新场景。

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionFade(t: `number`, scene: `cc.Scene`, o: `cc.TRANSITION_ORIENTATION_LEFT_OVER \| cc.TRANSITION_ORIENTATION_RIGHT_OVER \| cc.TRANSITION_ORIENTATION_UP_OVER \| cc.TRANSITION_ORIENTATION_DOWN_OVER`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`, color?: `any`) → `any` | TransitionFade 的构造函数 |
| initWithDuration(t?: `any`, scene?: `any`, color?: `any`) → `any` | 使用持续时间和 RGB 颜色初始化过渡 |
| onEnter() → `any` | 输入时自定义 |
| onExit() → `any` | 退出时自定义 |

## `cc.TransitionFadeBL`

将旧场景的图块从右上角淡入左下角。

> 继承自 `cc.TransitionFadeTR` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionFadeBL(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| actionWithSize(size: `cc.Size`) → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionFadeBL 的构造函数 |

## `cc.TransitionFadeDown`

从上到下淡化旧场景的图块。

> 继承自 `cc.TransitionFadeTR` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionFadeDown(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| actionWithSize(size: `cc.Size`) → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionFadeDown 的构造函数 |

## `cc.TransitionFadeTR`

将旧场景的图块从左下角淡入右上角。

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionFadeTR(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| actionWithSize(size: `cc.Size`) → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionFadeTR 的构造函数 |
| easeActionWithAction(action: `cc.ActionInterval`) → `cc.ActionInterval` | — |
| onEnter() → `any` | 输入时自定义 |
| visit() → `any` | — |

## `cc.TransitionFadeUp`

将旧场景的图块从右上角淡入左下角。

> 继承自 `cc.TransitionFadeTR` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionFadeUp(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| actionWithSize(size?: `any`) → `any` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionFadeUp 的构造函数 |

## `cc.TransitionJumpZoom`

缩小并跳转传出的场景，然后跳转并放大传入的场景

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionJumpZoom(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionJumpZoom 的构造函数 |
| onEnter() → `any` | 输入时自定义 |

## `cc.TransitionMoveInB`

从新场景的底部移动到底部。

> 继承自 `cc.TransitionMoveInL` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionMoveInB(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionMoveInB 的构造函数 |
| initScenes() → `any` | 初始化函数 |

## `cc.TransitionMoveInL`

从新场景的左侧移入。

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionMoveInL(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| action() → `any` | 返回将要执行的动作 |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionMoveInL 的构造函数 |
| easeActionWithAction(action: `cc.ActionInterval`) → `cc.EaseOut` | 从动作中创造出缓动动作 |
| initScenes() → `any` | 初始化场景 |
| onEnter() → `any` | 输入时自定义 |

## `cc.TransitionMoveInR`

从新场景的右侧移入。

> 继承自 `cc.TransitionMoveInL` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionMoveInR(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionMoveInR 的构造函数 |
| initScenes() → `any` | 初始化函数 |

## `cc.TransitionMoveInT`

从新场景的顶部移入。

> 继承自 `cc.TransitionMoveInL` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionMoveInT(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionMoveInT 的构造函数 |
| initScenes() → `any` | 初始化函数 |

## `cc.TransitionPageTurn`

剥离场景右下角的过渡

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransitionPageTurn.js`

**构造函数**：new cc.TransitionPageTurn(t: `number`, scene: `cc.Scene`, backwards: `boolean`)

**方法**

| 签名 | 说明 |
| --- | --- |
| actionWithSize(vector: `cc.Size`) → `cc.ReverseTime \| cc.TransitionScene` | — |
| ctor(t?: `any`, scene?: `any`, backwards?: `any`) → `any` | — |
| initWithDuration(t?: `any`, scene?: `any`, backwards?: `any`) → `any` | 创建具有持续时间和新场景的基本过渡。 |
| onEnter() → `any` | 输入时自定义 |
| visit() → `any` | — |

## `cc.TransitionProgress`

cc.TransitionProgress 过渡。

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransitionProgress.js`

**构造函数**：new cc.TransitionProgress(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |
| onEnter() → `any` | 输入时自定义。 |
| onExit() → `any` | 退出时自定义 |

## `cc.TransitionProgressHorizontal`

cc.TransitionProgress水平过渡。

> 继承自 `cc.TransitionProgress` · 定义于 `src/cocos2d/transitions/CCTransitionProgress.js`

**构造函数**：new cc.TransitionProgressHorizontal(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |

## `cc.TransitionProgressInOut`

cc.TransitionProgressInOut 过渡。

> 继承自 `cc.TransitionProgress` · 定义于 `src/cocos2d/transitions/CCTransitionProgress.js`

**构造函数**：new cc.TransitionProgressInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | cc.TransitionProgressInOut 的构造函数。重写它以扩展构造行为，请记住在扩展的“ctor”函数中调用“this._super()”。 |

## `cc.TransitionProgressOutIn`

cc.TransitionProgressOutIn 过渡。

> 继承自 `cc.TransitionProgress` · 定义于 `src/cocos2d/transitions/CCTransitionProgress.js`

**构造函数**：new cc.TransitionProgressOutIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | cc.TransitionProgressOutIn 的构造函数。重写它以扩展构造行为，请记住在扩展的“ctor”函数中调用“this._super()”。 |

## `cc.TransitionProgressRadialCCW`

cc.TransitionRadialCCW 过渡。

> 继承自 `cc.TransitionProgress` · 定义于 `src/cocos2d/transitions/CCTransitionProgress.js`

**构造函数**：new cc.TransitionProgressRadialCCW(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |

## `cc.TransitionProgressRadialCW`

cc.TransitionRadialCW 过渡。

> 继承自 `cc.TransitionProgress` · 定义于 `src/cocos2d/transitions/CCTransitionProgress.js`

**构造函数**：new cc.TransitionProgressRadialCW(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |

## `cc.TransitionProgressVertical`

cc.TransitionProgress垂直过渡。

> 继承自 `cc.TransitionProgress` · 定义于 `src/cocos2d/transitions/CCTransitionProgress.js`

**构造函数**：new cc.TransitionProgressVertical(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |

## `cc.TransitionRotoZoom`

旋转并缩小传出的场景，然后旋转并放大传入的场景

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionRotoZoom(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionRotoZoom 的构造函数 |
| onEnter() → `any` | 自定义输入回调 |

## `cc.TransitionScene`

> 继承自 `cc.Scene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionScene(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| cleanup() → `any` | 自定义清理 |
| ctor(t?: `any`, scene?: `any`) → `any` | 创建具有持续时间和新场景的基本过渡 |
| finish() → `any` | 转换完成后调用 |
| hideOutShowIn() → `any` | 设置隐藏外场景并在场景内显示 |
| initWithDuration(t: `number`, scene: `cc.Scene`) → `boolean` | 使用持续时间和新场景初始化过渡 |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| visit() → `any` | 东西被画在这里 |

## `cc.TransitionSceneOriented`

一个支持方向的 cc.Transition，例如。

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionSceneOriented(t: `number`, scene: `cc.Scene`, orientation: `cc.TRANSITION_ORIENTATION_LEFT_OVER \| cc.TRANSITION_ORIENTATION_RIGHT_OVER \| cc.TRANSITION_ORIENTATION_UP_OVER \| cc.TRANSITION_ORIENTATION_DOWN_OVER`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`, orientation?: `any`) → `any` | TransitionSceneOriented的构造函数 |
| initWithDuration(t?: `any`, scene?: `any`, orientation?: `any`) → `any` | 初始化转换 |

## `cc.TransitionShrinkGrow`

缩小旧场景，同时增大新场景

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionShrinkGrow(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionShrinkGrow 的构造函数 |
| easeActionWithAction(action: `any`) → `cc.EaseOut` | — |
| onEnter() → `any` | 输入时自定义 |

## `cc.TransitionSlideInB`

从底部边框滑入新场景。

> 继承自 `cc.TransitionSlideInL` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionSlideInB(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| action() → `cc.MoveBy` | 返回传入和旧场景将执行的动作 |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionSlideInB 的构造函数 |
| initScenes() → `any` | 初始化场景 |

## `cc.TransitionSlideInL`

新场景从左侧滑动的过渡

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionSlideInL(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| action() → `cc.MoveBy` | 返回传入和旧场景将执行的动作 |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionSlideInL 的构造函数 |
| easeActionWithAction(action: `cc.ActionInterval`) → `*` | — |
| initScenes() → `any` | 初始化场景 |
| onEnter() → `any` | 输入时自定义 |

## `cc.TransitionSlideInR`

从右边框滑入新场景。

> 继承自 `cc.TransitionSlideInL` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionSlideInR(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| action() → `cc.MoveBy` | 返回传入和旧场景将执行的动作 |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionSlideInR 的构造函数 |
| initScenes() → `any` | 初始化场景 |

## `cc.TransitionSlideInT`

从顶部边框滑入新场景。

> 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionSlideInT()

**方法**

| 签名 | 说明 |
| --- | --- |
| action() → `cc.MoveBy` | 返回传入和旧场景将执行的动作 |
| ctor(t: `number`, scene: `cc.Scene`) → `any` | TransitionSlideInT 的构造函数 |
| initScenes() → `any` | 初始化场景 |

## `cc.TransitionSplitCols`

奇数列向上，偶数列向下。

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionSplitCols(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| action() → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionSplitCols 的构造函数 |
| easeActionWithAction(action: `cc.ActionInterval`) → `cc.EaseInOut` | — |
| onEnter() → `any` | 输入时自定义 |
| onExit() → `any` | — |
| visit() → `any` | — |

## `cc.TransitionSplitRows`

奇数行位于左侧，偶数行位于右侧。

> 继承自 `cc.TransitionSplitCols` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionSplitRows(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| action() → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionSplitRows 的构造函数 |

## `cc.TransitionTurnOffTiles`

按随机顺序关闭旧场景的图块

> 继承自 `cc.TransitionScene` · 定义于 `src/cocos2d/transitions/CCTransition.js`

**构造函数**：new cc.TransitionTurnOffTiles(t: `number`, scene: `cc.Scene`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | TransitionCrossFade 的构造函数 |
| easeActionWithAction(action: `cc.ActionInterval`) → `cc.ActionInterval` | — |
| onEnter() → `any` | 输入时自定义 |
| visit() → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.TransitionCrossFade.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionCrossFade` | 使用 cc.RenderTexture 对象交叉淡入淡出两个场景。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionCrossFade(t, scene) 代替。 |
| cc.TransitionFade.create(t: `number`, scene: `cc.Scene`, color: `cc.Color`) → `cc.TransitionFade` | 淡出旧场景，然后淡入新场景。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionFade(time,scene,color) 代替。 |
| cc.TransitionFadeBL.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionFadeBL` | 将旧场景的图块从右上角淡入左下角。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionFadeBL(t, scene); |
| cc.TransitionFadeDown.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionFadeDown` | 从上到下淡化旧场景的图块。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionFadeDown(t, scene) 代替。 |
| cc.TransitionFadeTR.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionFadeTR` | 将旧场景的图块从左下角淡入右上角。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionFadeTR(t, scene) 代替。 |
| cc.TransitionFadeUp.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionFadeUp` | 将旧场景的图块从右上角淡入左下角。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionFadeUp(t, scene) 代替。 |
| cc.TransitionJumpZoom.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionJumpZoom` | 创建一个缩放然后在屏幕上跳跃的场景过渡，对于传入的场景也是如此 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionJumpZoom(t, scene); |
| cc.TransitionMoveInB.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionMoveInB` | 创建一个从新场景底部移动到底部的场景过渡。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionMoveInB(t, scene) 代替 |
| cc.TransitionMoveInL.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionMoveInL` | 创建一个从新场景左侧移入的动作。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionMoveInL(t, scene) 代替 |
| cc.TransitionMoveInR.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionMoveInR` | 创建从新场景右侧移入的场景过渡。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionMoveInR(t, scene) 代替 |
| cc.TransitionMoveInT.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionMoveInT` | 从新场景的顶部移入。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionMoveInT(t, scene) 代替 |
| cc.TransitionPageTurn.create(t: `number`, scene: `cc.Scene`, backwards: `boolean`) → `cc.TransitionPageTurn` | 创建具有持续时间和新场景的基本过渡。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionPageTurn(t, scene, backs) 代替。 |
| cc.TransitionProgress.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgress` | 创建一个 cc.TransitionProgress 对象 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionProgress(t, scene) 代替。 |
| cc.TransitionProgressHorizontal.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressHorizontal` | 创建一个 cc.TransitionProgressHorizontal 对象 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionProgressHorizo​​ntal(t, scene) 代替。 |
| cc.TransitionProgressInOut.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressInOut` | 创建一个 cc.TransitionProgressInOut 对象 |
| cc.TransitionProgressOutIn.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressOutIn` | 创建一个 cc.TransitionProgressOutIn 对象 |
| cc.TransitionProgressRadialCCW.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressRadialCCW` | 创建一个 cc.TransitionProgressRadialCCW 对象 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionProgressRadialCCW(t, scene) 代替。 |
| cc.TransitionProgressRadialCW.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressRadialCW` | 创建一个 cc.TransitionProgressRadialCW 对象 **已弃用**：从 v3.0 开始，请使用 cc.TransitionProgressRadialCW(t, scene) 代替。 |
| cc.TransitionProgressVertical.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressVertical` | 创建一个 cc.TransitionProgressVertical 对象 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionProgressVertical(t, scene) 代替。 |
| cc.TransitionRotoZoom.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionRotoZoom` | 创建过渡旋转和缩放 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionRotoZoom(t, scene) 代替 |
| cc.TransitionScene.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionScene \| Null` | 创建具有持续时间和新场景的基本过渡 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionScene(t,scene) 代替 |
| cc.TransitionSceneOriented.create(t: `number`, scene: `cc.Scene`, orientation: `cc.TRANSITION_ORIENTATION_LEFT_OVER \| cc.TRANSITION_ORIENTATION_RIGHT_OVER \| cc.TRANSITION_ORIENTATION_UP_OVER \| cc.TRANSITION_ORIENTATION_DOWN_OVER`) → `cc.TransitionSceneOriented` | 创建具有持续时间和新场景的基本过渡 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionSceneOriented(t, scene,orientation) 代替。 |
| cc.TransitionShrinkGrow.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionShrinkGrow` | 缩小旧场景，同时增大新场景 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionShrinkGrow(t, scene) 代替。 |
| cc.TransitionSlideInB.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSlideInB` | 从底部边框新场景中创建幻灯片。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionSlideInB(t, scene) 代替。 |
| cc.TransitionSlideInL.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSlideInL` | 创建一个新场景从左侧滑动的过渡 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionSlideInL(t, scene) 代替 |
| cc.TransitionSlideInR.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSlideInR` | 从右边框新场景中创建幻灯片。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionSlideInR(t, scene) 代替 |
| cc.TransitionSlideInT.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSlideInT` | 从顶部边框新场景中创建幻灯片。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionSlideInT(t, scene) 代替。 |
| cc.TransitionSplitCols.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSplitCols` | 奇数列向上，偶数列向下。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionSplitCols(t, scene) 代替。 |
| cc.TransitionSplitRows.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSplitRows` | 奇数行位于左侧，偶数行位于右侧。 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionSplitRows(t, scene) 代替。 |
| cc.TransitionTurnOffTiles.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionTurnOffTiles` | 按随机顺序关闭旧场景的图块 **已弃用**：从 v3.0 开始，请使用 new cc.TransitionTurnOffTiles(t, scene) 代替。 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.ADJUST_FACTOR` | `number` | 需要调整因子来防止问题 #442 |
| `cc.SCENE_FADE` | `number` | 用于识别淡入淡出场景的标签常量 |
| `cc.SCENE_RADIAL` | `number` | 场景重拨标签 |
| `cc.TRANSITION_ORIENTATION_DOWN_OVER` | `number` | 底部较近的垂直方向类型 |
| `cc.TRANSITION_ORIENTATION_LEFT_OVER` | `number` | 水平方向 左侧较近的类型 |
| `cc.TRANSITION_ORIENTATION_RIGHT_OVER` | `number` | 右侧较近的水平方向类型 |
| `cc.TRANSITION_ORIENTATION_UP_OVER` | `number` | 向上较近的垂直方向类型 |
