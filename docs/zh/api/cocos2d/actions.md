# 动作 Actions

源码目录：`src/cocos2d/actions/` · 类 84 · 函数 126 · 常量/变量 74

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.Action](#ccaction) | `cc.Class` | cc.Action 对象的基类。 |
| [cc.ActionEase](#ccactionease) | `cc.ActionInterval` | 缓动动作的基类 |
| [cc.ActionInstant](#ccactioninstant) | `cc.FiniteTimeAction` | 即时动作是立即动作。它们没有像这样的持续时间。 |
| [cc.ActionInterval](#ccactioninterval) | `cc.FiniteTimeAction` | 间隔动作是指在一定时间内发生的动作。 |
| [cc.ActionTween](#ccactiontween) | `cc.ActionInterval` | cc.ActionTween |
| [cc.ActionTweenDelegate](#ccactiontweendelegate) | `cc.Class` | — |
| [cc.Animate](#ccanimate) | `cc.ActionInterval` | 给定动画名称的精灵动画 |
| [cc.BezierBy](#ccbezierby) | `cc.ActionInterval` | 使用三次贝塞尔曲线将目标移动一定距离的动作。 |
| [cc.BezierTo](#ccbezierto) | `cc.BezierBy` | 使用三次贝塞尔曲线将目标移动到目标点的动作。 |
| [cc.Blink](#ccblink) | `cc.ActionInterval` | 通过修改 cc.Node 对象的可见属性来使其闪烁 |
| [cc.CallFunc](#cccallfunc) | `cc.ActionInstant` | 调用“回调”。 |
| [cc.CardinalSplineBy](#cccardinalsplineby) | `cc.CardinalSplineTo` | 基数样条路径。 http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline |
| [cc.CardinalSplineTo](#cccardinalsplineto) | `cc.ActionInterval` | 基数样条路径。 http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline |
| [cc.CatmullRomBy](#cccatmullromby) | `cc.CardinalSplineBy` | 使用 CatmullRom 曲线将目标移动一定距离的动作。 |
| [cc.CatmullRomTo](#cccatmullromto) | `cc.CardinalSplineTo` | 使用 CatmullRom 曲线将目标移动到目标点的动作。 |
| [cc.DelayTime](#ccdelaytime) | `cc.ActionInterval` | 将动作延迟一定的秒数 |
| [cc.EaseBackIn](#cceasebackin) | `cc.ActionEase` | cc.EaseBackIn 动作。 |
| [cc.EaseBackInOut](#cceasebackinout) | `cc.ActionEase` | cc.EaseBackInOut 动作。 |
| [cc.EaseBackOut](#cceasebackout) | `cc.ActionEase` | cc.EaseBackOut 动作。 |
| [cc.EaseBezierAction](#cceasebezieraction) | `cc.ActionEase` | cc.EaseBezierAction 动作。 |
| [cc.EaseBounce](#cceasebounce) | `cc.ActionEase` | cc.EaseBounce 抽象类。 |
| [cc.EaseBounceIn](#cceasebouncein) | `cc.EaseBounce` | cc.EaseBounceIn 动作。 |
| [cc.EaseBounceInOut](#cceasebounceinout) | `cc.EaseBounce` | cc.EaseBounceInOut 动作。 |
| [cc.EaseBounceOut](#cceasebounceout) | `cc.EaseBounce` | cc.EaseBounceOut 动作。 |
| [cc.EaseCircleActionIn](#cceasecircleactionin) | `cc.ActionEase` | cc.EaseCircleActionIn 动作。 |
| [cc.EaseCircleActionInOut](#cceasecircleactioninout) | `cc.ActionEase` | cc.EaseCircleActionInOut 动作。 |
| [cc.EaseCircleActionOut](#cceasecircleactionout) | `cc.ActionEase` | cc.EaseCircleActionOut 动作。 |
| [cc.EaseCubicActionIn](#cceasecubicactionin) | `cc.ActionEase` | cc.EaseCubicActionIn 动作。 |
| [cc.EaseCubicActionInOut](#cceasecubicactioninout) | `cc.ActionEase` | cc.EaseCubicActionInOut 动作。 |
| [cc.EaseCubicActionOut](#cceasecubicactionout) | `cc.ActionEase` | cc.EaseCubicActionOut 动作。 |
| [cc.EaseElastic](#cceaseelastic) | `cc.ActionEase` | Ease Elastic 抽象类。 |
| [cc.EaseElasticIn](#cceaseelasticin) | `cc.EaseElastic` | 弹性缓入动作。 |
| [cc.EaseElasticInOut](#cceaseelasticinout) | `cc.EaseElastic` | 简化弹性 InOut 动作。 |
| [cc.EaseElasticOut](#cceaseelasticout) | `cc.EaseElastic` | 缓和松紧带的动作。 |
| [cc.EaseExponentialIn](#cceaseexponentialin) | `cc.ActionEase` | cc.缓和指数输入。慢到快。 |
| [cc.EaseExponentialInOut](#cceaseexponentialinout) | `cc.ActionEase` | 缓和指数输入输出。 |
| [cc.EaseExponentialOut](#cceaseexponentialout) | `cc.ActionEase` | 缓和指数输出。 |
| [cc.EaseIn](#cceasein) | `cc.EaseRateAction` | cc.EaseIn 具有速率的动作。从慢到快。 |
| [cc.EaseInOut](#cceaseinout) | `cc.EaseRateAction` | cc.EaseInOut 具有速率的动作。 |
| [cc.EaseOut](#cceaseout) | `cc.EaseRateAction` | cc.EaseOut 具有速率的动作。从快到慢。 |
| [cc.EaseQuadraticActionIn](#cceasequadraticactionin) | `cc.ActionEase` | cc.EaseQuadraticActionIn 动作。 |
| [cc.EaseQuadraticActionInOut](#cceasequadraticactioninout) | `cc.ActionEase` | cc.EaseQuadraticActionInOut 动作。 |
| [cc.EaseQuadraticActionOut](#cceasequadraticactionout) | `cc.ActionEase` | cc.EaseQuadraticActionIn 动作。 |
| [cc.EaseQuarticActionIn](#cceasequarticactionin) | `cc.ActionEase` | cc.EaseQuarticActionIn 动作。 |
| [cc.EaseQuarticActionInOut](#cceasequarticactioninout) | `cc.ActionEase` | cc.EaseQuarticActionInOut 动作。 |
| [cc.EaseQuarticActionOut](#cceasequarticactionout) | `cc.ActionEase` | cc.EaseQuarticActionOut 动作。 |
| [cc.EaseQuinticActionIn](#cceasequinticactionin) | `cc.ActionEase` | cc.EaseQuinticActionIn 动作。 |
| [cc.EaseQuinticActionInOut](#cceasequinticactioninout) | `cc.ActionEase` | cc.EaseQuinticActionInOut 动作。 |
| [cc.EaseQuinticActionOut](#cceasequinticactionout) | `cc.ActionEase` | cc.EaseQuinticActionOut 动作。 |
| [cc.EaseRateAction](#cceaserateaction) | `cc.ActionEase` | 具有速率参数的缓动动作的基类 |
| [cc.EaseSineIn](#cceasesinein) | `cc.ActionEase` | 缓和正弦输入。 |
| [cc.EaseSineInOut](#cceasesineinout) | `cc.ActionEase` | 缓和正弦输入输出。 |
| [cc.EaseSineOut](#cceasesineout) | `cc.ActionEase` | 缓和正弦输出。 |
| [cc.FadeIn](#ccfadein) | `cc.FadeTo` | 淡入淡出 在实现 cc.RGBAProtocol 协议的对象中。它将不透明度从 0 修改为 255。 |
| [cc.FadeOut](#ccfadeout) | `cc.FadeTo` | 淡出实现 cc.RGBAProtocol 协议的对象。它将不透明度从 255 修改为 0。 |
| [cc.FadeTo](#ccfadeto) | `cc.ActionInterval` | 淡入淡出实现 cc.RGBAProtocol 协议的对象。它将不透明度从当前值修改为自定义值。 |
| [cc.FiniteTimeAction](#ccfinitetimeaction) | `cc.Action` | 具有有限持续时间的基类动作。 |
| [cc.FlipX](#ccflipx) | `cc.ActionInstant` | 水平翻转精灵。 |
| [cc.FlipY](#ccflipy) | `cc.ActionInstant` | 垂直翻转精灵 |
| [cc.Follow](#ccfollow) | `cc.Action` | cc.Follow 是“关注”节点的动作。 |
| [cc.Hide](#cchide) | `cc.ActionInstant` | 隐藏节点。 |
| [cc.JumpBy](#ccjumpby) | `cc.ActionInterval` | 通过修改 cc.Node 对象的位置属性来移动模拟抛物线跳跃运动的 cc.Node 对象。 |
| [cc.JumpTo](#ccjumpto) | `cc.JumpBy` | 通过修改 cc.Node 对象的位置属性，将其移动到模拟跳跃运动的抛物线位置。 |
| [cc.MoveBy](#ccmoveby) | `cc.ActionInterval` | — |
| [cc.MoveTo](#ccmoveto) | `cc.MoveBy` | 将 CCNode 对象移动到位置 x,y。 x和y是通过修改它的position属性得到的绝对坐标。 |
| [cc.Place](#ccplace) | `cc.ActionInstant` | 将节点放置在特定位置 |
| [cc.RemoveSelf](#ccremoveself) | `cc.ActionInstant` | 在下一帧中删除 self。 |
| [cc.Repeat](#ccrepeat) | `cc.ActionInterval` | 多次重复某个动作。 |
| [cc.RepeatForever](#ccrepeatforever) | `cc.ActionInterval` | 永远重复一个动作。 |
| [cc.ReverseTime](#ccreversetime) | `cc.ActionInterval` | — |
| [cc.RotateBy](#ccrotateby) | `cc.ActionInterval` | 通过修改 cc.Node 对象的旋转属性，将其顺时针旋转一定角度。 |
| [cc.RotateTo](#ccrotateto) | `cc.ActionInterval` | 通过修改 cc.Node 对象将其旋转到特定角度。 |
| [cc.ScaleBy](#ccscaleby) | `cc.ScaleTo` | 通过修改 cc.Node 对象的缩放属性来缩放它的缩放系数。 |
| [cc.ScaleTo](#ccscaleto) | `cc.ActionInterval` | 通过修改 cc.Node 对象的缩放属性，将其缩放至缩放系数。 |
| [cc.Sequence](#ccsequence) | `cc.ActionInterval` | 按顺序、一个接一个地运动作作。 |
| [cc.Show](#ccshow) | `cc.ActionInstant` | 显示节点。 |
| [cc.SkewBy](#ccskewby) | `cc.SkewTo` | 将 cc.Node 对象倾斜 skewX 和 skewY 度。 |
| [cc.SkewTo](#ccskewto) | `cc.ActionInterval` | 通过修改 cc.Node 对象的 skewX 和 skewY 属性将其倾斜到给定角度 |
| [cc.Spawn](#ccspawn) | `cc.ActionInterval` | 立即产生新动作 |
| [cc.Speed](#ccspeed) | `cc.Action` | 改变动作的速度，使其花费更长的时间（速度> 1） |
| [cc.TargetedAction](#cctargetedaction) | `cc.ActionInterval` | — |
| [cc.TintBy](#cctintby) | `cc.ActionInterval` | 将实现 cc.NodeRGB 协议的 cc.Node 从当前色调设置为自定义色调。 |
| [cc.TintTo](#cctintto) | `cc.ActionInterval` | 将实现 cc.NodeRGB 协议的 cc.Node 从当前色调设置为自定义色调。 |
| [cc.ToggleVisibility](#cctogglevisibility) | `cc.ActionInstant` | 切换节点的可见性。 |

## `cc.Action`

cc.Action 对象的基类。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/actions/CCAction.js`

**构造函数**：new cc.Action()

**属性**

| 签名 | 说明 |
| --- | --- |
| originalTarget: `cc.Node` | 动作的原始目标。 |
| tag: `number` | 动作的标签，可用于查找动作。 |
| target: `cc.Node` | 将使用“startWithTarget”方法设置目标。当调用“stop”方法时，target 将被设置为 nil。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `cc.Action` | 使用深复制来复制对象。 |
| copy() → `cc.Action` | 使用深复制来复制对象。 **已弃用**：从 v3.0 开始请使用 .clone |
| ctor() → `any` | \*\*\*\*\*\*\*\*变量\*\*\*\*\*\*\*\*\*\*\*\*\* |
| getOriginalTarget() → `cc.Node` | 得到原来的目标。 |
| getTag() → `number` | 获取标签号。 |
| getTarget() → `cc.Node` | 得到目标。 |
| isDone() → `boolean` | 如果动作完成则返回 true。 |
| setOriginalTarget(originalTarget: `cc.Node`) → `any` | 设置原始目标，因为目标可以为零。 |
| setTag(tag: `number`) → `any` | 设置标签号。 |
| setTarget(target: `cc.Node`) → `any` | 该动作将修改目标属性。 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |
| step(dt: `number`) → `any` | 用它的增量时间调用每一帧。 |
| stop() → `any` | 动作完成后调用。它将把“目标”设置为零。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ActionEase`

缓动动作的基类

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.ActionEase(action: `cc.ActionInterval`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(action?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getInnerAction() → `cc.ActionInterval` | 获得内在的动作。 |
| initWithAction(action: `cc.ActionInterval`) → `boolean` | 初始化动作 |
| reverse() → `any` | 创建新的动作与原来的动作效果相反。 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |
| stop() → `any` | 停止动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ActionInstant`

即时动作是立即动作。它们没有像这样的持续时间。

> 继承自 `cc.FiniteTimeAction` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.ActionInstant()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| isDone() → `boolean` | 如果动作完成则返回 true。 |
| reverse() → `cc.Action` | 返回相反的动作。 |
| step(dt: `number`) → `any` | 用它的增量时间调用每一帧。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ActionInterval`

间隔动作是指在一定时间内发生的动作。

> 继承自 `cc.FiniteTimeAction` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.ActionInterval(d: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆。 |
| ctor(d?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| easing(easeObj: `any`) → `cc.ActionInterval` | 实施缓动运动。 |
| getAmplitudeRate() → `number` | 获取振幅率。 |
| getElapsed() → `number` | 自动作开始运行以来已经过去了多少秒。 |
| getSpeed() → `number` | 得到这个动作速度。 |
| initWithDuration(d: `number`) → `boolean` | 初始化动作。 |
| isDone() → `boolean` | 如果动作已完成，则返回 true。 |
| repeat(times: `any`) → `cc.ActionInterval` | 多次重复某个动作。 |
| repeatForever() → `cc.ActionInterval` | 永远重复一个动作。 |
| reverse() → `?cc.Action` | 返回相反的动作。 |
| setAmplitudeRate(amp: `number`) → `any` | 设置振幅率。 |
| setSpeed(speed: `number`) → `cc.ActionInterval` | 设置该动作速度。 |
| speed(speed: `any`) → `cc.Action` | 改变动作的速度，使其花费更长的时间（速度>1） |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始这个动作。 |
| step(dt: `number`) → `any` | 用它的增量时间调用每一帧。 |

## `cc.ActionTween`

cc.ActionTween

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionTween.js`

**构造函数**：new cc.ActionTween(duration: `number`, key: `string`, from: `number`, to: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(duration?: `any`, key?: `any`, from?: `any`, to?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, key?: `any`, from?: `any`, to?: `any`) → `any` | 使用属性名称（键）以及 from 和 to 参数初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target?: `any`) → `any` | 以目标开始此补间。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ActionTweenDelegate`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/actions/CCActionTween.js`

**构造函数**：new cc.ActionTweenDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| updateTweenAction(value: `any`, key: `any`) → `any` | 更新补间动作。 |

## `cc.Animate`

给定动画名称的精灵动画

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.Animate(animation: `cc.Animation`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(animation?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAnimation() → `cc.Animation` | — |
| getCurrentFrameIndex() → `number` | 获取当前显示的精灵帧的索引。 |
| initWithAnimation(animation: `cc.Animation`) → `boolean` | — |
| reverse() → `any` | 返回相反的动作。 |
| setAnimation(animation: `cc.Animation`) → `any` | — |
| startWithTarget(target?: `any`) → `any` | 带着目标开始动作。 |
| stop() → `any` | 停止动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.BezierBy`

使用三次贝塞尔曲线将目标移动一定距离的动作。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.BezierBy(t: `number`, c: `any[]`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(t?: `any`, c?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(t?: `any`, c?: `any`) → `any` | 初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.BezierTo`

使用三次贝塞尔曲线将目标移动到目标点的动作。

> 继承自 `cc.BezierBy` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.BezierTo(t: `number`, c: `any[]`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(t?: `any`, c?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(t?: `any`, c?: `any`) → `any` | 初始化动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |

## `cc.Blink`

通过修改 cc.Node 对象的可见属性来使其闪烁

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.Blink(duration: `number`, blinks: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, blinks?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, blinks?: `any`) → `any` | 初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| stop() → `any` | 停止动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.CallFunc`

调用“回调”。

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.CallFunc(selector: `function`, selectorTarget?: `object \| null`, data?: `* \| null`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(selector?: `any`, selectorTarget?: `any`, data?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| execute() → `any` | 执行该函数。 |
| getTargetCallback() → `object` | 获取选择器目标。 |
| initWithFunction(selector: `function`, selectorTarget: `object \| Null`, data?: `* \| Null`) → `boolean` | 使用函数或函数及其目标初始化动作 |
| setTargetCallback(sel: `object`) → `any` | 设置选择器目标。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.CardinalSplineBy`

基数样条路径。 http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline

> 继承自 `cc.CardinalSplineTo` · 定义于 `src/cocos2d/actions/CCActionCatmullRom.js`

**构造函数**：new cc.CardinalSplineBy(duration: `number`, points: `any[]`, tension: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, points?: `any`, tension?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| reverse() → `any` | 反转一个新的 cc.CardinalSplineBy |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |
| updatePosition(newPos: `cc.Point`) → `any` | 更新目标位置 |

## `cc.CardinalSplineTo`

基数样条路径。 http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionCatmullRom.js`

**构造函数**：new cc.CardinalSplineTo(duration: `number`, points: `any[]`, tension: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, points?: `any`, tension?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getPoints() → `any[]` | 积分获取者 |
| initWithDuration(duration?: `any`, points?: `any`, tension?: `any`) → `any` | 使用持续时间和点数组初始化动作 |
| reverse() → `any` | 反转一个新的 cc.CardinalSplineTo。 |
| setPoints(points: `any[]`) → `any` | 积分设定者 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |
| updatePosition(newPos: `cc.Point`) → `any` | 更新目标位置 |

## `cc.CatmullRomBy`

使用 CatmullRom 曲线将目标移动一定距离的动作。

> 继承自 `cc.CardinalSplineBy` · 定义于 `src/cocos2d/actions/CCActionCatmullRom.js`

**构造函数**：new cc.CatmullRomBy(dt: `number`, points: `any[]`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(dt?: `any`, points?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(dt?: `any`, points?: `any`) → `any` | 使用持续时间和点数组初始化动作 |

## `cc.CatmullRomTo`

使用 CatmullRom 曲线将目标移动到目标点的动作。

> 继承自 `cc.CardinalSplineTo` · 定义于 `src/cocos2d/actions/CCActionCatmullRom.js`

**构造函数**：new cc.CatmullRomTo(dt: `number`, points: `any[]`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(dt?: `any`, points?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(dt?: `any`, points?: `any`) → `any` | 使用持续时间和点数组初始化动作 |

## `cc.DelayTime`

将动作延迟一定的秒数

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.DelayTime()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| reverse() → `any` | 返回相反的动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseBackIn`

cc.EaseBackIn 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseBackIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseBackInOut`

cc.EaseBackInOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseBackInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseBackOut`

cc.EaseBackOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseBackOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseBezierAction`

cc.EaseBezierAction 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseBezierAction(action: `cc.Action`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(action?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| setBezierParamer(p0: `any`, p1: `any`, p2: `any`, p3: `any`) → `any` | 一组 4 个参考点 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseBounce`

cc.EaseBounce 抽象类。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseBounce()

**方法**

| 签名 | 说明 |
| --- | --- |
| bounceTime(time1: `number`) → `number` | — |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |

## `cc.EaseBounceIn`

cc.EaseBounceIn 动作。

> 继承自 `cc.EaseBounce` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseBounceIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseBounceInOut`

cc.EaseBounceInOut 动作。

> 继承自 `cc.EaseBounce` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseBounceInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseBounceOut`

cc.EaseBounceOut 动作。

> 继承自 `cc.EaseBounce` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseBounceOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseCircleActionIn`

cc.EaseCircleActionIn 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseCircleActionIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseCircleActionInOut`

cc.EaseCircleActionInOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseCircleActionInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseCircleActionOut`

cc.EaseCircleActionOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseCircleActionOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseCubicActionIn`

cc.EaseCubicActionIn 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseCubicActionIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseCubicActionInOut`

cc.EaseCubicActionInOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseCubicActionInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseCubicActionOut`

cc.EaseCubicActionOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseCubicActionOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseElastic`

Ease Elastic 抽象类。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseElastic(action: `cc.ActionInterval`, period?: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(action?: `any`, period?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getPeriod() → `number` | 获取以弧度为单位的波周期。默认值为 0.3 |
| initWithAction(action?: `any`, period?: `any`) → `any` | 使用内部动作和弧度周期初始化动作（默认为 0.3） |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| setPeriod(period: `number`) → `any` | 以弧度为单位设置波的周期。 |

## `cc.EaseElasticIn`

弹性缓入动作。

> 继承自 `cc.EaseElastic` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseElasticIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseElasticInOut`

简化弹性 InOut 动作。

> 继承自 `cc.EaseElastic` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseElasticInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseElasticOut`

缓和松紧带的动作。

> 继承自 `cc.EaseElastic` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseElasticOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseExponentialIn`

cc.缓和指数输入。慢到快。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseExponentialIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.EaseExponentialOut 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseExponentialInOut`

缓和指数输入输出。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseExponentialInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.EaseExponentialInOut 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseExponentialOut`

缓和指数输出。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseExponentialOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.EaseExponentialIn 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseIn`

cc.EaseIn 具有速率的动作。从慢到快。

> 继承自 `cc.EaseRateAction` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.easeIn 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseInOut`

cc.EaseInOut 具有速率的动作。

> 继承自 `cc.EaseRateAction` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.EaseInOut 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseOut`

cc.EaseOut 具有速率的动作。从快到慢。

> 继承自 `cc.EaseRateAction` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.easeIn 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuadraticActionIn`

cc.EaseQuadraticActionIn 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuadraticActionIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuadraticActionInOut`

cc.EaseQuadraticActionInOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuadraticActionInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuadraticActionOut`

cc.EaseQuadraticActionIn 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuadraticActionOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuarticActionIn`

cc.EaseQuarticActionIn 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuarticActionIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuarticActionInOut`

cc.EaseQuarticActionInOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuarticActionInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuarticActionOut`

cc.EaseQuarticActionOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuarticActionOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuinticActionIn`

cc.EaseQuinticActionIn 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuinticActionIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuinticActionInOut`

cc.EaseQuinticActionInOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuinticActionInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseQuinticActionOut`

cc.EaseQuinticActionOut 动作。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseQuinticActionOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建一个动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseRateAction`

具有速率参数的缓动动作的基类

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseRateAction(action: `cc.ActionInterval`, rate: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(action?: `any`, rate?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getRate() → `number` | 获取动作的速率值 |
| initWithAction(action?: `any`, rate?: `any`) → `any` | 使用内部动作和速率参数初始化动作 |
| reverse() → `any` | 创建新的动作与原来的动作效果相反。 |
| setRate(rate: `number`) → `any` | 设置动作的速率值 |

## `cc.EaseSineIn`

缓和正弦输入。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseSineIn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.EaseSineOut 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseSineInOut`

缓和正弦输入输出。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseSineInOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.EaseSineInOut 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.EaseSineOut`

缓和正弦输出。

> 继承自 `cc.ActionEase` · 定义于 `src/cocos2d/actions/CCActionEase.js`

**构造函数**：new cc.EaseSineOut()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 创建 cc.EaseSineIn 动作。与原来的运动轨迹相反。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.FadeIn`

淡入淡出 在实现 cc.RGBAProtocol 协议的对象中。它将不透明度从 0 修改为 255。

> 继承自 `cc.FadeTo` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.FadeIn(duration: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |

## `cc.FadeOut`

淡出实现 cc.RGBAProtocol 协议的对象。它将不透明度从 255 修改为 0。

> 继承自 `cc.FadeTo` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.FadeOut(duration: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| reverse() → `any` | 返回相反的动作。 |

## `cc.FadeTo`

淡入淡出实现 cc.RGBAProtocol 协议的对象。它将不透明度从当前值修改为自定义值。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.FadeTo(duration: `number`, opacity: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, opacity?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, opacity?: `any`) → `any` | 初始化动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始这个动作。 |
| update(time: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.FiniteTimeAction`

具有有限持续时间的基类动作。

> 继承自 `cc.Action` · 定义于 `src/cocos2d/actions/CCAction.js`

**构造函数**：new cc.FiniteTimeAction()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getDuration() → `number` | 获取动作的持续时间。 （秒） |
| reverse() → `?cc.Action` | 返回相反的动作。 |
| setDuration(duration: `number`) → `any` | 设置动作的持续时间。 （秒） |

## `cc.FlipX`

水平翻转精灵。

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.FlipX(flip: `boolean`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(flip?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithFlipX(flip: `boolean`) → `boolean` | 使用设置的 FlipX 初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.FlipY`

垂直翻转精灵

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.FlipY(flip: `boolean`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(flip?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithFlipY(flip: `boolean`) → `boolean` | 使用设置的 FlipY 初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Follow`

cc.Follow 是“关注”节点的动作。

> 继承自 `cc.Action` · 定义于 `src/cocos2d/actions/CCAction.js`

**构造函数**：new cc.Follow(followedNode: `cc.Node`, rect: `cc.Rect`)

**属性**

| 签名 | 说明 |
| --- | --- |
| bottomBoundary: `number` | 世界底部边界。 |
| leftBoundary: `number` | 世界左边界。 |
| rightBoundary: `number` | 世界右边界。 |
| topBoundary: `number` | 世界顶级边界。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(followedNode?: `any`, rect?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithTarget(followedNode: `cc.Node`, rect?: `cc.Rect`) → `boolean` | 使用设定的边界初始化动作。 |
| isBoundarySet() → `boolean` | 获取相机是否应限制在特定区域。 |
| isDone() → `boolean` | 如果动作已完成，则返回 true。 |
| setBoudarySet(value: `boolean`) → `any` | 改变行为 - 打开/关闭边界。 |
| step(dt: `number`) → `any` | 用它的增量时间调用每一帧。 |
| stop() → `any` | 停止动作。 |

## `cc.Hide`

隐藏节点。

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.Hide()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 返回相反的动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.JumpBy`

通过修改 cc.Node 对象的位置属性来移动模拟抛物线跳跃运动的 cc.Node 对象。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.JumpBy(duration: `number`, position: `cc.Point \| number`, y?: `number`, height: `number`, jumps: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, position?: `any`, y?: `any`, height?: `any`, jumps?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, position?: `any`, y?: `any`, height?: `any`, jumps?: `any`) → `any` | 初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.JumpTo`

通过修改 cc.Node 对象的位置属性，将其移动到模拟跳跃运动的抛物线位置。

> 继承自 `cc.JumpBy` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.JumpTo(duration: `number`, position: `cc.Point \| number`, y?: `number`, height: `number`, jumps: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, position?: `any`, y?: `any`, height?: `any`, jumps?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, position?: `any`, y?: `any`, height?: `any`, jumps?: `any`) → `any` | 初始化动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |

## `cc.MoveBy`

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.MoveBy(duration: `number`, deltaPos: `cc.Point \| number`, deltaY?: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, deltaPos?: `any`, deltaY?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, position?: `any`, y?: `any`) → `any` | 初始化动作。 |
| reverse() → `any` | MoveTo 反向未实现 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.MoveTo`

将 CCNode 对象移动到位置 x,y。 x和y是通过修改它的position属性得到的绝对坐标。

> 继承自 `cc.MoveBy` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.MoveTo(duration: `number`, position: `cc.Point \| number`, y: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, position?: `any`, y?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, position?: `any`, y?: `any`) → `any` | 初始化动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |

## `cc.Place`

将节点放置在特定位置

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.Place(pos: `cc.Point \| number`, y?: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(pos?: `any`, y?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithPosition(x: `number`, y: `number`) → `boolean` | 使用位置初始化 Place 动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.RemoveSelf`

在下一帧中删除 self。

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.RemoveSelf(isNeedCleanUp?: `boolean`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(isNeedCleanUp?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| init(isNeedCleanUp: `any`) → `boolean` | 节点的初始化，请勿自行调用该函数，应将参数传递给构造函数进行初始化。 |
| reverse() → `any` | 返回相反的动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Repeat`

多次重复某个动作。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.Repeat(action: `cc.FiniteTimeAction`, times: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(action?: `any`, times?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getInnerAction() → `cc.FiniteTimeAction` | 获得内在的动作。 |
| initWithAction(action: `cc.FiniteTimeAction`, times: `number`) → `boolean` | — |
| isDone() → `boolean` | 如果动作已完成，则返回 true。 |
| reverse() → `any` | 返回相反的动作。 |
| setInnerAction(action: `cc.FiniteTimeAction`) → `any` | 设置内部动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| stop() → `any` | 停止动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.RepeatForever`

永远重复一个动作。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.RepeatForever(action: `cc.FiniteTimeAction`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(action?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getInnerAction() → `cc.ActionInterval` | 获得内在的动作。 |
| initWithAction(action: `cc.ActionInterval`) → `boolean` | — |
| isDone() → `boolean` | 如果动作已完成，则返回 true。 |
| reverse() → `any` | 返回相反的动作。 |
| setInnerAction(action: `cc.ActionInterval`) → `any` | 设定内在的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| step(dt?: `any`) → `any` | 用它的增量时间调用每一帧。 |

## `cc.ReverseTime`

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.ReverseTime(action: `cc.FiniteTimeAction`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(action?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithAction(action: `cc.FiniteTimeAction`) → `boolean` | — |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| stop() → `any` | 停止动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.RotateBy`

通过修改 cc.Node 对象的旋转属性，将其顺时针旋转一定角度。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.RotateBy(duration: `number`, deltaAngleX: `number`, deltaAngleY?: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, deltaAngleX?: `any`, deltaAngleY?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, deltaAngleX?: `any`, deltaAngleY?: `any`) → `any` | 初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.RotateTo`

通过修改 cc.Node 对象将其旋转到特定角度。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.RotateTo(duration: `number`, deltaAngleX: `number`, deltaAngleY?: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, deltaAngleX?: `any`, deltaAngleY?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, deltaAngleX?: `any`, deltaAngleY?: `any`) → `any` | 初始化动作。 |
| reverse() → `cc.Action` | RotateTo 反转未实现。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ScaleBy`

通过修改 cc.Node 对象的缩放属性来缩放它的缩放系数。

> 继承自 `cc.ScaleTo` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.ScaleBy()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |

## `cc.ScaleTo`

通过修改 cc.Node 对象的缩放属性，将其缩放至缩放系数。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.ScaleTo(duration: `number`, sx: `number`, sy?: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, sx?: `any`, sy?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, sx?: `any`, sy?: `any`) → `any` | 初始化动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Sequence`

按顺序、一个接一个地运动作作。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.Sequence(tempArray: `any[] \| cc.FiniteTimeAction`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(tempArray?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithTwoActions(actionOne: `cc.FiniteTimeAction`, actionTwo: `cc.FiniteTimeAction`) → `boolean` | 初始化动作 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| stop() → `any` | 停止动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Show`

显示节点。

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.Show()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 返回相反的动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.SkewBy`

将 cc.Node 对象倾斜 skewX 和 skewY 度。

> 继承自 `cc.SkewTo` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.SkewBy(t: `number`, sx: `number`, sy: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(t?: `any`, sx?: `any`, sy?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(t?: `any`, deltaSkewX?: `any`, deltaSkewY?: `any`) → `any` | 初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 启动动作宽度目标。 |

## `cc.SkewTo`

通过修改 cc.Node 对象的 skewX 和 skewY 属性将其倾斜到给定角度

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.SkewTo(t: `number`, sx: `number`, sy: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(t?: `any`, sx?: `any`, sy?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(t?: `any`, sx?: `any`, sy?: `any`) → `any` | 初始化动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Spawn`

立即产生新动作

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.Spawn()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(tempArray?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithTwoActions(action1: `cc.FiniteTimeAction`, action2: `cc.FiniteTimeAction`) → `boolean` | 使用 2 个要生成的动作来初始化 Spawn 动作 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| stop() → `any` | 停止动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Speed`

改变动作的速度，使其花费更长的时间（速度> 1）

> 继承自 `cc.Action` · 定义于 `src/cocos2d/actions/CCAction.js`

**构造函数**：new cc.Speed(action: `cc.ActionInterval`, speed: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(action?: `any`, speed?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getInnerAction() → `cc.ActionInterval` | 获得内在的动作。 |
| getSpeed() → `number` | 获取当前运行速度。 |
| initWithAction(action: `cc.ActionInterval`, speed: `number`) → `boolean` | 初始化动作。 |
| isDone() → `boolean` | 如果动作完成则返回 true。 |
| reverse() → `cc.Speed` | 返回相反的动作。 |
| setInnerAction(action: `cc.ActionInterval`) → `any` | 设置内部动作。 |
| setSpeed(speed: `number`) → `any` | 在运行时改变内部函数的速度。 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |
| step(dt: `number`) → `any` | 用它的增量时间调用每一帧。 |
| stop() → `any` | 停止动作。 |

## `cc.TargetedAction`

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.TargetedAction(target: `cc.Node`, action: `cc.FiniteTimeAction`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(target?: `any`, action?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getForcedTarget() → `cc.Node` | 返回动作将被强制运行的目标 |
| initWithTarget(target: `cc.Node`, action: `cc.FiniteTimeAction`) → `boolean` | 使用指定的动作和强制目标启动一个动作 |
| setForcedTarget(forcedTarget: `cc.Node`) → `any` | 设置强制运动作作的目标 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| stop() → `any` | 停止动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.TintBy`

将实现 cc.NodeRGB 协议的 cc.Node 从当前色调设置为自定义色调。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.TintBy(duration: `number`, deltaRed: `number`, deltaGreen: `number`, deltaBlue: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, deltaRed?: `any`, deltaGreen?: `any`, deltaBlue?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, deltaRed?: `any`, deltaGreen?: `any`, deltaBlue?: `any`) → `any` | 初始化动作。 |
| reverse() → `any` | 返回相反的动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.TintTo`

将实现 cc.NodeRGB 协议的 cc.Node 从当前色调设置为自定义色调。

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions/CCActionInterval.js`

**构造函数**：new cc.TintTo(duration: `number`, red: `number`, green: `number`, blue: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 返回动作的新克隆 |
| ctor(duration?: `any`, red?: `any`, green?: `any`, blue?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, red?: `any`, green?: `any`, blue?: `any`) → `any` | 初始化动作。 |
| startWithTarget(target: `cc.Node`) → `any` | 带着目标开始动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ToggleVisibility`

切换节点的可见性。

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions/CCActionInstant.js`

**构造函数**：new cc.ToggleVisibility()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| reverse() → `any` | 返回相反的动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc._bounceTime() → `any` | — |
| cc.action() → `cc.Action` | 分配并初始化动作。 |
| cc.actionEase(action: `cc.ActionInterval`) → `cc.ActionEase` | 创建 ActionEase 的动作 |
| cc.actionInterval(d: `number`) → `cc.ActionInterval` | 间隔动作是指在一定时间内发生的动作。 |
| cc.actionTween(duration: `number`, key: `string`, from: `number`, to: `number`) → `cc.ActionTween` | 使用属性名称（键）以及 from 和 to 参数创建初始化动作。 |
| cc.animate(animation: `cc.Animation`) → `cc.Animate` | 用动画创建动画 |
| cc.bezierAt(a: `number`, b: `number`, c: `number`, d: `number`, t: `number`) → `number` | — |
| cc.bezierBy(t: `number`, c: `any[]`) → `cc.BezierBy` | 使用三次贝塞尔曲线将目标移动一定距离的动作。 |
| cc.bezierTo(t: `number`, c: `any[]`) → `cc.BezierTo` | 使用三次贝塞尔曲线将目标移动到目标点的动作。 |
| cc.blink(duration: `number`, blinks: `blinks`) → `cc.Blink` | 通过修改 cc.Node 对象的可见属性来使其闪烁。 |
| cc.callFunc(selector: `function`, selectorTarget?: `object \| null`, data?: `* \| null`) → `cc.CallFunc` | 使用回调创建动作 |
| cc.cardinalSplineAt(p0: `cc.Point`, p1: `cc.Point`, p2: `cc.Point`, p3: `cc.Point`, tension: `number`, t: `number`, out?: `cc.Point`) → `cc.Point` | 返回给定控制点集、张力和时间的基数样条线位置。 |
| cc.cardinalSplineBy(duration: `number`, points: `any[]`, tension: `number`) → `cc.CardinalSplineBy` | 使用点和张力的基数样条数组创建一个动作。 |
| cc.CardinalSplineBy.create(duration: `number`, points: `any[]`, tension: `number`) → `cc.CardinalSplineBy` | 请改用 cc.cardinalSplineBy。 **已弃用**：从 v3.0 开始，请使用 cc.cardinalSplineBy(duration,points,tension); |
| cc.cardinalSplineTo(duration: `number`, points: `any[]`, tension: `number`) → `cc.CardinalSplineTo` | 使用点和张力的基数样条数组创建一个动作。 |
| cc.CardinalSplineTo.create(duration: `number`, points: `any[]`, tension: `number`) → `cc.CardinalSplineTo` | 请改用 cc.cardinalSplineTo。 **已弃用**：从 v3.0 开始，请使用 cc.cardinalSplineTo(duration,points,tension) 代替。 |
| cc.catmullRomBy(dt: `number`, points: `any[]`) → `cc.CatmullRomBy` | 使用点和张力的基数样条数组创建一个动作 |
| cc.catmullRomTo(dt: `number`, points: `any[]`) → `cc.CatmullRomTo` | 使用点和张力的基数样条数组创建一个动作。 |
| cc.cloneControlPoints() → `any[]` | 返回控制点的新克隆 |
| cc.delayTime(d: `number`) → `cc.DelayTime` | 将动作延迟一定的秒数 |
| cc.easeBackIn() → `any` | 创建动作缓动对象。 |
| cc.EaseBackIn.create(action: `cc.ActionInterval`) → `cc.EaseBackIn` | 创建 cc.EaseBackIn。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeBackIn()) |
| cc.easeBackInOut() → `any` | 创建动作缓动对象。 |
| cc.EaseBackInOut.create(action: `cc.ActionInterval`) → `cc.EaseBackInOut` | 创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeBackInOut()) |
| cc.easeBackOut() → `any` | 创建动作缓动对象。 |
| cc.EaseBackOut.create(action: `cc.ActionInterval`) → `cc.EaseBackOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeBackOut()); |
| cc.easeBezierAction(p0: `number`, p1: `number`, p2: `number`, p3: `number`) → `any` | 创建动作缓动对象。 |
| cc.EaseBezierAction.create() → `cc.EaseBezierAction` | 创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeBezierAction()) |
| cc.EaseBounce.create(action: `cc.ActionInterval`) → `cc.EaseBounce` | 创建一个缓动弹跳动作。 **已弃用**：自 v3.0 起 不建议使用基础对象。 |
| cc.easeBounceIn() → `any` | 创建动作缓动对象。 |
| cc.EaseBounceIn.create(action: `cc.ActionInterval`) → `cc.EaseBounceIn` | 创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeBounceIn()) |
| cc.easeBounceInOut() → `any` | 创建动作缓动对象。 |
| cc.EaseBounceInOut.create(action: `cc.ActionInterval`) → `cc.EaseBounceInOut` | 创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeBounceInOut()) |
| cc.easeBounceOut() → `any` | 创建动作缓动对象。 |
| cc.EaseBounceOut.create(action: `cc.ActionInterval`) → `cc.EaseBounceOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeBounceOut()) |
| cc.easeCircleActionIn() → `any` | 创建动作缓动对象。 |
| cc.EaseCircleActionIn.create() → `cc.EaseCircleActionIn` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeCircleActionIn()); |
| cc.easeCircleActionInOut() → `any` | 创建动作缓动对象。 |
| cc.EaseCircleActionInOut.create() → `cc.EaseCircleActionInOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeCircleActionInOut()); |
| cc.easeCircleActionOut() → `any` | 创建动作缓动对象。 |
| cc.EaseCircleActionOut.create() → `cc.EaseCircleActionOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeCircleActionOut()); |
| cc.easeCubicActionIn() → `any` | 创建动作缓动对象。 |
| cc.EaseCubicActionIn.create() → `cc.EaseCubicActionIn` | 创建动作。 **已弃用**：自 v3.0 起 action.easing(cc.easeCubicActionIn()); |
| cc.easeCubicActionInOut() → `any` | 创建动作缓动对象。 |
| cc.EaseCubicActionInOut.create() → `cc.EaseCubicActionInOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeCubicActionInOut()); |
| cc.easeCubicActionOut() → `any` | 创建动作缓动对象。 |
| cc.EaseCubicActionOut.create() → `cc.EaseCubicActionOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeCubicActionOut()); |
| cc.EaseElastic.create(action: `cc.ActionInterval`, period?: `number`) → `cc.EaseElastic` | 使用内部动作和弧度周期创建动作（默认值为 0.3）。 **已弃用**：自 v3.0 起 不建议使用基础对象。 |
| cc.easeElasticIn(period?: `number`) → `any` | 创建周期为弧度的动作缓动对象（默认值为 0.3）。 |
| cc.EaseElasticIn.create(action: `cc.ActionInterval`, period?: `number`) → `cc.EaseElasticIn` | 使用内部动作和弧度周期创建动作（默认值为 0.3）。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeElasticIn(period)) |
| cc.easeElasticInOut(period?: `number`) → `any` | 创建周期为弧度的动作缓动对象（默认值为 0.3）。 |
| cc.EaseElasticInOut.create(action: `cc.ActionInterval`, period?: `number`) → `cc.EaseElasticInOut` | 使用内部动作和弧度周期创建动作（默认值为 0.3）。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeElasticInOut(period)) |
| cc.easeElasticOut(period?: `number`) → `any` | 创建周期为弧度的动作缓动对象（默认值为 0.3）。 |
| cc.EaseElasticOut.create(action: `cc.ActionInterval`, period?: `number`) → `cc.EaseElasticOut` | 使用内部动作和弧度周期创建动作（默认值为 0.3）。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeElasticOut(period)) |
| cc.easeExponentialIn() → `any` | 使用速率参数创建动作缓动对象。 |
| cc.EaseExponentialIn.create(action: `cc.ActionInterval`) → `cc.EaseExponentialIn` | 使用速率参数创建动作缓动对象。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeExponentialIn()) |
| cc.easeExponentialInOut() → `any` | 创建一个 EaseExponentialInOut 动作缓动对象。 |
| cc.EaseExponentialInOut.create(action: `cc.ActionInterval`) → `cc.EaseExponentialInOut` | 创建 EaseExponentialInOut 动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeExponentialInOut) |
| cc.easeExponentialOut() → `any` | 创建动作缓动对象。 |
| cc.EaseExponentialOut.create(action: `cc.ActionInterval`) → `any` | 使用速率参数创建动作缓动对象。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeExponentialOut()) |
| cc.easeIn(rate: `number`) → `any` | 使用速率参数创建动作缓动对象。 |
| cc.EaseIn.create(action: `cc.ActionInterval`, rate: `number`) → `cc.EaseIn` | 使用内部动作和速率参数创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeIn(3)) |
| cc.easeInOut(rate: `number`) → `any` | 使用速率参数创建动作缓动对象。 |
| cc.EaseInOut.create(action: `cc.ActionInterval`, rate: `number`) → `cc.EaseInOut` | 使用内部动作和速率参数创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeInOut(3.0)) |
| cc.easeOut(rate: `number`) → `any` | 使用速率参数创建动作缓动对象。 |
| cc.EaseOut.create(action: `cc.ActionInterval`, rate: `number`) → `cc.EaseOut` | 使用内部动作和速率参数创建动作。 **已弃用**：从 v3.0 开始请使用 cc.easeOut 代替。 |
| cc.easeQuadraticActionIn() → `any` | 创建动作缓动对象。 |
| cc.EaseQuadraticActionIn.create() → `cc.EaseQuadraticActionIn` | 创建 cc.EaseQuadRaticActionIn。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeQuadraticAction()) |
| cc.easeQuadraticActionInOut() → `any` | 创建动作缓动对象。 |
| cc.EaseQuadraticActionInOut.create() → `cc.EaseQuadraticActionInOut` | 创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeQuadraticActionInOut()) |
| cc.easeQuadraticActionOut() → `any` | 创建动作缓动对象。 |
| cc.EaseQuadraticActionOut.create() → `cc.EaseQuadraticActionOut` | 创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeQuadraticActionOut()) |
| cc.easeQuarticActionIn() → `any` | 创建动作缓动对象。 |
| cc.EaseQuarticActionIn.create() → `cc.EaseQuarticActionIn` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeQuarticActionIn()); |
| cc.easeQuarticActionInOut() → `any` | 创建动作缓动对象。 |
| cc.EaseQuarticActionInOut.create() → `cc.EaseQuarticActionInOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeQuarticActionInOut()); |
| cc.easeQuarticActionOut() → `any` | 创建动作缓动对象。 |
| cc.EaseQuarticActionOut.create() → `cc.EaseQuarticActionOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.QuarticActionOut()); |
| cc.easeQuinticActionIn() → `any` | 创建动作缓动对象。 |
| cc.EaseQuinticActionIn.create() → `cc.EaseQuinticActionIn` | 创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeQuinticActionIn()); |
| cc.easeQuinticActionInOut() → `any` | 创建动作缓动对象。 |
| cc.EaseQuinticActionInOut.create() → `cc.EaseQuinticActionInOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeQuinticActionInOut()); |
| cc.easeQuinticActionOut() → `any` | 创建动作缓动对象。 |
| cc.EaseQuinticActionOut.create() → `cc.EaseQuinticActionOut` | 创建动作。 **已弃用**：从 v3.0 开始请使用 action.easing(cc.easeQuadraticActionOut()); |
| cc.easeRateAction(action: `cc.ActionInterval`, rate: `number`) → `cc.EaseRateAction` | 使用内部动作和速率参数创建动作。 |
| cc.easeSineIn() → `any` | 创建一个 EaseSineIn 动作。 |
| cc.EaseSineIn.create(action: `cc.ActionInterval`) → `cc.EaseSineIn` | 创建一个 EaseSineIn 动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeSineIn()) |
| cc.easeSineInOut() → `any` | 创建动作缓动对象。 |
| cc.EaseSineInOut.create(action: `cc.ActionInterval`) → `cc.EaseSineInOut` | 创建动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeSineInOut()) |
| cc.easeSineOut() → `any` | 创建 EaseSineOut 动作缓动对象。 |
| cc.EaseSineOut.create(action: `cc.ActionInterval`) → `cc.EaseSineOut` | 创建 EaseSineOut 动作。 **已弃用**：自 v3.0 请使用 action.easing(cc.easeSineOut()) |
| cc.fadeIn(duration: `number`) → `cc.FadeIn` | 淡入淡出 在实现 cc.RGBAProtocol 协议的对象中。它将不透明度从 0 修改为 255。 |
| cc.fadeOut(d: `number`) → `cc.FadeOut` | 淡出实现 cc.RGBAProtocol 协议的对象。它将不透明度从 255 修改为 0。 |
| cc.fadeTo(duration: `number`, opacity: `number`) → `cc.FadeTo` | 淡入淡出实现 cc.RGBAProtocol 协议的对象。它将不透明度从当前值修改为自定义值。 |
| cc.flipX(flip: `boolean`) → `cc.FlipX` | 创建 FlipX 动作来翻转或取消翻转目标。 |
| cc.flipY(flip: `boolean`) → `cc.FlipY` | 创建 FlipY 动作来翻转或展开目标。 |
| cc.follow(followedNode: `cc.Node`, rect: `cc.Rect`) → `cc.Follow \| Null` | 创建具有设定边界的动作。 |
| cc.getControlPointAt(controlPoints: `any[]`, pos: `number`) → `any[]` | 返回数组中的一个点 |
| cc.hide() → `cc.Hide` | 隐藏节点。 |
| cc.jumpBy(duration: `number`, position: `cc.Point \| number`, y?: `number`, height: `number`, jumps: `number`) → `cc.JumpBy` | 通过修改 cc.Node 对象的位置属性来移动模拟抛物线跳跃运动的 cc.Node 对象。 |
| cc.jumpTo(duration: `number`, position: `cc.Point \| number`, y?: `number`, height: `number`, jumps: `number`) → `cc.JumpTo` | 通过修改 cc.Node 对象的位置属性，将其移动到模拟跳跃运动的抛物线位置。 |
| cc.moveBy(duration: `number`, deltaPos: `cc.Point \| number`, deltaY: `number`) → `cc.MoveBy` | 创建动作。 |
| cc.moveTo(duration: `number`, position: `cc.Point \| number`, y: `number`) → `cc.MoveTo` | 创建新动作。 |
| cc.place(pos: `cc.Point \| number`, y?: `number`) → `cc.Place` | 创建具有位置的放置动作。 |
| cc.removeSelf(isNeedCleanUp?: `boolean`) → `cc.RemoveSelf` | 创建一个带有标志的RemoveSelf对象，该标志指示在删除时是否应清理目标。 |
| cc.repeat(action: `cc.FiniteTimeAction`, times: `number`) → `cc.Repeat` | 创建重复动作。 Times 是 1 到 pow(2,30) 之间的无符号整数 |
| cc.repeatForever(action: `cc.FiniteTimeAction`) → `cc.RepeatForever` | 创建一个永远重复的动作 |
| cc.reverseControlPoints() → `any[]` | 返回反转数组的新副本。 |
| cc.reverseControlPointsInline() → `any` | 内联反转当前控制点数组，而不生成新的控制点数组 |
| cc.reverseTime(action: `cc.FiniteTimeAction`) → `cc.ReverseTime` | 以相反的顺序执动作作，从 time=duration 到 time=0。 |
| cc.rotateBy(duration: `number`, deltaAngleX: `number`, deltaAngleY?: `number`) → `cc.RotateBy` | 通过修改 cc.Node 对象的旋转属性，将其顺时针旋转一定角度。 |
| cc.rotateTo(duration: `number`, deltaAngleX: `number`, deltaAngleY?: `number`) → `cc.RotateTo` | 创建具有单独旋转角度的 RotateTo 动作。 |
| cc.scaleBy(duration: `number`, sx: `number`, sy?: `number \| Null`) → `cc.ScaleBy` | 通过修改 cc.Node 对象的缩放属性来缩放它的缩放系数。 |
| cc.scaleTo(duration: `number`, sx: `number`, sy?: `number`) → `cc.ScaleTo` | 通过修改 cc.Node 对象的缩放属性，将其缩放至缩放系数。 |
| cc.sequence(tempArray: `any[] \| cc.FiniteTimeAction`) → `cc.Sequence` | 用于创建可排序动作数组的辅助构造函数 |
| cc.Sequence._actionOneTwo() → `any` | — |
| cc.show() → `cc.Show` | 显示节点。 |
| cc.skewBy(t: `number`, sx: `number`, sy: `number`) → `cc.SkewBy` | 将 cc.Node 对象倾斜 skewX 和 skewY 度。 |
| cc.skewTo(t: `number`, sx: `number`, sy: `number`) → `cc.SkewTo` | 创建新动作。 |
| cc.spawn(tempArray: `any[] \| cc.FiniteTimeAction`) → `cc.Spawn` | 创建一个并行运行多个动作的生成动作。 |
| cc.Spawn._actionOneTwo() → `any` | — |
| cc.speed(action: `cc.ActionInterval`, speed: `number`) → `cc.Speed` | 创建速度动作。 |
| cc.targetedAction(target: `cc.Node`, action: `cc.FiniteTimeAction`) → `cc.TargetedAction` | 创建具有指定动作和强制目标的动作 |
| cc.tintBy(duration: `number`, deltaRed: `number`, deltaGreen: `number`, deltaBlue: `number`) → `cc.TintBy` | 将实现 cc.NodeRGB 协议的 cc.Node 从当前色调设置为自定义色调。 |
| cc.tintTo(duration: `number`, red: `number`, green: `number`, blue: `number`) → `cc.TintTo` | 将实现 cc.NodeRGB 协议的 cc.Node 从当前色调设置为自定义色调。 |
| cc.toggleVisibility() → `cc.ToggleVisibility` | 切换节点的可见性。 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc._easeBackInObj` | `any` | — |
| `cc._easeBackInOutObj` | `any` | — |
| `cc._easeBackOutObj` | `any` | — |
| `cc._easeBounceInObj` | `any` | — |
| `cc._easeBounceInOutObj` | `any` | — |
| `cc._easeBounceOutObj` | `any` | — |
| `cc._easeCircleActionIn` | `any` | — |
| `cc._easeCircleActionInOut` | `any` | — |
| `cc._easeCircleActionOut` | `any` | — |
| `cc._easeCubicActionIn` | `any` | — |
| `cc._easeCubicActionInOut` | `any` | — |
| `cc._easeCubicActionOut` | `any` | — |
| `cc._easeElasticInObj` | `any` | — |
| `cc._easeElasticOutObj` | `any` | — |
| `cc._easeExponentialInObj` | `any` | — |
| `cc._easeExponentialInOutObj` | `any` | — |
| `cc._easeExponentialOutObj` | `any` | — |
| `cc._easeQuadraticActionIn` | `any` | — |
| `cc._easeQuadraticActionInOut` | `any` | — |
| `cc._easeQuadraticActionOut` | `any` | — |
| `cc._easeQuarticActionIn` | `any` | — |
| `cc._easeQuarticActionInOut` | `any` | — |
| `cc._easeQuarticActionOut` | `any` | — |
| `cc._easeQuinticActionIn` | `any` | — |
| `cc._easeQuinticActionInOut` | `any` | — |
| `cc._easeQuinticActionOut` | `any` | — |
| `cc._easeSineInObj` | `any` | — |
| `cc._easeSineInOutObj` | `any` | — |
| `cc._easeSineOutObj` | `any` | — |
| `cc.ACTION_TAG_INVALID` | `number` | 默认动作标签 |
| `cc.Action.create` | `any` | 请改用 cc.action。 **已弃用**：从 v3.0 开始，请使用 cc.action() 代替。 |
| `cc.ActionEase.create` | `any` | 请使用 cc.actionEase 代替 **已弃用**：从 v3.0 开始，请使用 cc.actionEase(action) 代替。 |
| `cc.ActionInterval.create` | `any` | 请改用 cc.actionInterval。 **已弃用**：从 v3.0 开始请使用 cc.actionInterval 代替。 |
| `cc.ActionTween.create` | `any` | 请改用 cc.actionTween。 **已弃用**：从 v3.0 开始请使用 cc.actionTween 代替。 |
| `cc.Animate.create` | `any` | 请使用 cc.animate 代替 **已弃用**：从 v3.0 开始，请改用 cc.animate。 |
| `cc.BezierBy.create` | `any` | 请改用 cc.bezierBy。 **已弃用**：从 v3.0 开始，请使用 cc.bezierBy 代替。 |
| `cc.BezierTo.create` | `any` | 请使用 cc.bezierTo 代替 **已弃用**：从 v3.0 开始，请使用 cc.bezierTo 代替。 |
| `cc.Blink.create` | `any` | 请改用 cc.blink。 **已弃用**：从 v3.0 开始，请改用 cc.blink。 |
| `cc.CallFunc.create` | `any` | 请改用 cc.callFunc。 **已弃用**：从 v3.0 开始请使用 cc.callFunc 代替。 |
| `cc.CatmullRomBy.create` | `any` | 请改用 cc.catmullRomBy **已弃用**：从 v3.0 开始，请改为 cc.catmullRomBy(dt, point)。 |
| `cc.CatmullRomTo.create` | `any` | 请改用 cc.catmullRomTo。 **已弃用**：从 v3.0 开始，请使用 cc.catmullRomTo(dt, point) 代替。 |
| `cc.copyControlPoints` | `any` | 返回控制点的新克隆 **已弃用**：从 v3.0 开始，请使用 cc.cloneControlPoints() 代替。 |
| `cc.DelayTime.create` | `any` | 请改用 cc.delayTime。 **已弃用**：从 v3.0 开始，请使用 cc.delaTime 代替。 |
| `cc.EaseRateAction.create` | `any` | 请改用 cc.easeRateAction。 **已弃用**：从 v3.0 开始请使用 cc.easeRateAction(action, rates) |
| `cc.FadeIn.create` | `any` | 请使用 cc.fadeIn 代替。 **已弃用**：从 v3.0 开始，请使用 cc.fadeIn() 代替。 |
| `cc.FadeOut.create` | `any` | 请改用 cc.fadeOut。 **已弃用**：从 v3.0 开始，请使用 cc.fadeOut 代替。 |
| `cc.FadeTo.create` | `any` | 请使用 cc.fadeTo 代替。 **已弃用**：从 v3.0 开始，请使用 cc.fadeTo 代替。 |
| `cc.FlipX.create` | `any` | 请使用 cc.flipX 代替。 **已弃用**：从 v3.0 开始，请使用 cc.flipX 代替。 |
| `cc.FlipY.create` | `any` | 请使用 cc.flipY 代替 **已弃用**：自 v3.0 请使用 cc.flipY 代替。 |
| `cc.Follow.create` | `any` | 请改用 cc.follow。 **已弃用**：从 v3.0 开始，请改用 cc.follow() 。 |
| `cc.Hide.create` | `any` | 隐藏节点。请改用 cc.hide。 **已弃用**：从 v3.0 开始请使用 cc.hide 代替。 |
| `cc.JumpBy.create` | `any` | 请改用 cc.jumpBy。 **已弃用**：从 v3.0 开始，请使用 cc.jumpBy 代替。 |
| `cc.JumpTo.create` | `any` | 请改用 cc.jumpTo。 **已弃用**：从 v3.0 开始请使用 cc.jumpTo 代替。 |
| `cc.MoveBy.create` | `any` | 请改用 cc.moveBy。 **已弃用**：从 v3.0 开始请使用 cc.moveBy 代替。 |
| `cc.MoveTo.create` | `any` | 请改用 cc.moveTo。 **已弃用**：从 v3.0 开始请使用 cc.moveTo 代替。 |
| `cc.Place.create` | `any` | 请改用 cc.place。 **已弃用**：自 v3.0 起请使用 cc.place 代替。 |
| `cc.RemoveSelf.create` | `any` | 请改用 cc.removeSelf。 **已弃用**：自 v3.0 起请使用 cc.removeSelf 代替。 |
| `cc.Repeat.create` | `any` | 请使用 cc.repeat 代替 **已弃用**：自 v3.0 起请使用 cc.repeat 代替。 |
| `cc.RepeatForever.create` | `any` | 请使用 cc.repeatForever 代替 **已弃用**：自 v3.0 起请使用 cc.repeatForever 代替。 |
| `cc.ReverseTime.create` | `any` | 请改用 cc.reverseTime。 **已弃用**：从 v3.0 开始，请使用 cc.reverseTime 代替。 |
| `cc.RotateBy.create` | `any` | 请改用 cc.rotateBy。 **已弃用**：自 v3.0 起请使用 cc.rotateBy 代替。 |
| `cc.RotateTo.create` | `any` | 请使用 cc.rotateTo 代替 **已弃用**：从 v3.0 开始请使用 cc.rotateTo 代替。 |
| `cc.ScaleBy.create` | `any` | 请改用 cc.scaleBy。 **已弃用**：从 v3.0 开始，请使用 cc.scaleBy() 代替。 |
| `cc.ScaleTo.create` | `any` | 请改用 cc.scaleTo。 **已弃用**：从 v3.0 开始，请使用 cc.scaleTo 代替。 |
| `cc.Sequence.create` | `any` | 请改用 cc.sequence。 **已弃用**：从 v3.0 开始请使用 cc.sequence 代替。 |
| `cc.Show.create` | `any` | 显示节点。请改用 cc.show。 **已弃用**：从 v3.0 开始请使用 cc.show 代替。 |
| `cc.SkewBy.create` | `any` | 请改用 cc.skewBy。 **已弃用**：从 v3.0 开始请使用 cc.skewBy 代替。 |
| `cc.SkewTo.create` | `any` | 请使用 cc.skewTo 代替。 **已弃用**：从 v3.0 开始请使用 cc.skewTo 代替。 |
| `cc.Spawn.create` | `any` | 请使用 cc.spawn 代替。 **已弃用**：自 v3.0 起请使用 cc.spawn 代替。 |
| `cc.Speed.create` | `any` | 请改用 cc.speed。 **已弃用**：从 v3.0 开始，请使用 cc.speed() 代替。 |
| `cc.TargetedAction.create` | `any` | 请改用 cc.targetedAction **已弃用**：从 v3.0 开始，请使用 cc.targetedAction 代替。 |
| `cc.TintBy.create` | `any` | 请改用 cc.tintBy。 **已弃用**：从 v3.0 开始，请使用 cc.tintBy 代替。 |
| `cc.TintTo.create` | `any` | 请改用 cc.tintTo。 **已弃用**：从 v3.0 开始，请使用 cc.tintTo 代替。 |
| `cc.ToggleVisibility.create` | `any` | 切换节点的可见性。请改用 cc.toggleVisibility。 **已弃用**：自 v3.0 起请使用 cc.toggleVisibility 代替。 |
