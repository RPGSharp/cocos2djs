# Actions

Source: `src/cocos2d/actions/` · classes 84 · functions 126 · constants / vars 74

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.Action](#ccaction) | `cc.Class` | Base class for cc.Action objects. |
| [cc.ActionEase](#ccactionease) | `cc.ActionInterval` | Base class for Easing actions |
| [cc.ActionInstant](#ccactioninstant) | `cc.FiniteTimeAction` | Instant actions are immediate actions. They don't have a duration like. |
| [cc.ActionInterval](#ccactioninterval) | `cc.FiniteTimeAction` | An interval action is an action that takes place within a certain period of time. |
| [cc.ActionTween](#ccactiontween) | `cc.ActionInterval` | cc.ActionTween |
| [cc.ActionTweenDelegate](#ccactiontweendelegate) | `cc.Class` | — |
| [cc.Animate](#ccanimate) | `cc.ActionInterval` | Animates a sprite given the name of an Animation |
| [cc.BezierBy](#ccbezierby) | `cc.ActionInterval` | An action that moves the target with a cubic Bezier curve by a certain distance. |
| [cc.BezierTo](#ccbezierto) | `cc.BezierBy` | An action that moves the target with a cubic Bezier curve to a destination point. |
| [cc.Blink](#ccblink) | `cc.ActionInterval` | Blinks a cc.Node object by modifying it's visible attribute |
| [cc.CallFunc](#cccallfunc) | `cc.ActionInstant` | Calls a 'callback'. |
| [cc.CardinalSplineBy](#cccardinalsplineby) | `cc.CardinalSplineTo` | Cardinal Spline path. http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline |
| [cc.CardinalSplineTo](#cccardinalsplineto) | `cc.ActionInterval` | Cardinal Spline path. http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline |
| [cc.CatmullRomBy](#cccatmullromby) | `cc.CardinalSplineBy` | An action that moves the target with a CatmullRom curve by a certain distance. |
| [cc.CatmullRomTo](#cccatmullromto) | `cc.CardinalSplineTo` | An action that moves the target with a CatmullRom curve to a destination point. |
| [cc.DelayTime](#ccdelaytime) | `cc.ActionInterval` | Delays the action a certain amount of seconds |
| [cc.EaseBackIn](#cceasebackin) | `cc.ActionEase` | cc.EaseBackIn action. |
| [cc.EaseBackInOut](#cceasebackinout) | `cc.ActionEase` | cc.EaseBackInOut action. |
| [cc.EaseBackOut](#cceasebackout) | `cc.ActionEase` | cc.EaseBackOut action. |
| [cc.EaseBezierAction](#cceasebezieraction) | `cc.ActionEase` | cc.EaseBezierAction action. |
| [cc.EaseBounce](#cceasebounce) | `cc.ActionEase` | cc.EaseBounce abstract class. |
| [cc.EaseBounceIn](#cceasebouncein) | `cc.EaseBounce` | cc.EaseBounceIn action. |
| [cc.EaseBounceInOut](#cceasebounceinout) | `cc.EaseBounce` | cc.EaseBounceInOut action. |
| [cc.EaseBounceOut](#cceasebounceout) | `cc.EaseBounce` | cc.EaseBounceOut action. |
| [cc.EaseCircleActionIn](#cceasecircleactionin) | `cc.ActionEase` | cc.EaseCircleActionIn action. |
| [cc.EaseCircleActionInOut](#cceasecircleactioninout) | `cc.ActionEase` | cc.EaseCircleActionInOut action. |
| [cc.EaseCircleActionOut](#cceasecircleactionout) | `cc.ActionEase` | cc.EaseCircleActionOut action. |
| [cc.EaseCubicActionIn](#cceasecubicactionin) | `cc.ActionEase` | cc.EaseCubicActionIn action. |
| [cc.EaseCubicActionInOut](#cceasecubicactioninout) | `cc.ActionEase` | cc.EaseCubicActionInOut action. |
| [cc.EaseCubicActionOut](#cceasecubicactionout) | `cc.ActionEase` | cc.EaseCubicActionOut action. |
| [cc.EaseElastic](#cceaseelastic) | `cc.ActionEase` | Ease Elastic abstract class. |
| [cc.EaseElasticIn](#cceaseelasticin) | `cc.EaseElastic` | Ease Elastic In action. |
| [cc.EaseElasticInOut](#cceaseelasticinout) | `cc.EaseElastic` | Ease Elastic InOut action. |
| [cc.EaseElasticOut](#cceaseelasticout) | `cc.EaseElastic` | Ease Elastic Out action. |
| [cc.EaseExponentialIn](#cceaseexponentialin) | `cc.ActionEase` | cc.Ease Exponential In. Slow to Fast. |
| [cc.EaseExponentialInOut](#cceaseexponentialinout) | `cc.ActionEase` | Ease Exponential InOut. |
| [cc.EaseExponentialOut](#cceaseexponentialout) | `cc.ActionEase` | Ease Exponential Out. |
| [cc.EaseIn](#cceasein) | `cc.EaseRateAction` | cc.EaseIn action with a rate. From slow to fast. |
| [cc.EaseInOut](#cceaseinout) | `cc.EaseRateAction` | cc.EaseInOut action with a rate. |
| [cc.EaseOut](#cceaseout) | `cc.EaseRateAction` | cc.EaseOut action with a rate. From fast to slow. |
| [cc.EaseQuadraticActionIn](#cceasequadraticactionin) | `cc.ActionEase` | cc.EaseQuadraticActionIn action. |
| [cc.EaseQuadraticActionInOut](#cceasequadraticactioninout) | `cc.ActionEase` | cc.EaseQuadraticActionInOut action. |
| [cc.EaseQuadraticActionOut](#cceasequadraticactionout) | `cc.ActionEase` | cc.EaseQuadraticActionIn action. |
| [cc.EaseQuarticActionIn](#cceasequarticactionin) | `cc.ActionEase` | cc.EaseQuarticActionIn action. |
| [cc.EaseQuarticActionInOut](#cceasequarticactioninout) | `cc.ActionEase` | cc.EaseQuarticActionInOut action. |
| [cc.EaseQuarticActionOut](#cceasequarticactionout) | `cc.ActionEase` | cc.EaseQuarticActionOut action. |
| [cc.EaseQuinticActionIn](#cceasequinticactionin) | `cc.ActionEase` | cc.EaseQuinticActionIn action. |
| [cc.EaseQuinticActionInOut](#cceasequinticactioninout) | `cc.ActionEase` | cc.EaseQuinticActionInOut action. |
| [cc.EaseQuinticActionOut](#cceasequinticactionout) | `cc.ActionEase` | cc.EaseQuinticActionOut action. |
| [cc.EaseRateAction](#cceaserateaction) | `cc.ActionEase` | Base class for Easing actions with rate parameters |
| [cc.EaseSineIn](#cceasesinein) | `cc.ActionEase` | Ease Sine In. |
| [cc.EaseSineInOut](#cceasesineinout) | `cc.ActionEase` | Ease Sine InOut. |
| [cc.EaseSineOut](#cceasesineout) | `cc.ActionEase` | Ease Sine Out. |
| [cc.FadeIn](#ccfadein) | `cc.FadeTo` | Fades In an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 0 to 255. |
| [cc.FadeOut](#ccfadeout) | `cc.FadeTo` | Fades Out an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 255 to 0. |
| [cc.FadeTo](#ccfadeto) | `cc.ActionInterval` | Fades an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from the current value to a custom one. |
| [cc.FiniteTimeAction](#ccfinitetimeaction) | `cc.Action` | Base class actions that do have a finite time duration. |
| [cc.FlipX](#ccflipx) | `cc.ActionInstant` | Flips the sprite horizontally. |
| [cc.FlipY](#ccflipy) | `cc.ActionInstant` | Flips the sprite vertically |
| [cc.Follow](#ccfollow) | `cc.Action` | cc.Follow is an action that "follows" a node. |
| [cc.Hide](#cchide) | `cc.ActionInstant` | Hide the node. |
| [cc.JumpBy](#ccjumpby) | `cc.ActionInterval` | Moves a cc.Node object simulating a parabolic jump movement by modifying it's position attribute. |
| [cc.JumpTo](#ccjumpto) | `cc.JumpBy` | Moves a cc.Node object to a parabolic position simulating a jump movement by modifying it's position attribute. |
| [cc.MoveBy](#ccmoveby) | `cc.ActionInterval` | — |
| [cc.MoveTo](#ccmoveto) | `cc.MoveBy` | Moves a CCNode object to the position x,y. x and y are absolute coordinates by modifying it's position attribute. |
| [cc.Place](#ccplace) | `cc.ActionInstant` | Places the node in a certain position |
| [cc.RemoveSelf](#ccremoveself) | `cc.ActionInstant` | Delete self in the next frame. |
| [cc.Repeat](#ccrepeat) | `cc.ActionInterval` | Repeats an action a number of times. |
| [cc.RepeatForever](#ccrepeatforever) | `cc.ActionInterval` | Repeats an action for ever. |
| [cc.ReverseTime](#ccreversetime) | `cc.ActionInterval` | — |
| [cc.RotateBy](#ccrotateby) | `cc.ActionInterval` | Rotates a cc.Node object clockwise a number of degrees by modifying it's rotation attribute. |
| [cc.RotateTo](#ccrotateto) | `cc.ActionInterval` | Rotates a cc.Node object to a certain angle by modifying it's. |
| [cc.ScaleBy](#ccscaleby) | `cc.ScaleTo` | Scales a cc.Node object a zoom factor by modifying it's scale attribute. |
| [cc.ScaleTo](#ccscaleto) | `cc.ActionInterval` | Scales a cc.Node object to a zoom factor by modifying it's scale attribute. |
| [cc.Sequence](#ccsequence) | `cc.ActionInterval` | Runs actions sequentially, one after another. |
| [cc.Show](#ccshow) | `cc.ActionInstant` | Show the node. |
| [cc.SkewBy](#ccskewby) | `cc.SkewTo` | Skews a cc.Node object by skewX and skewY degrees. |
| [cc.SkewTo](#ccskewto) | `cc.ActionInterval` | Skews a cc.Node object to given angles by modifying it's skewX and skewY attributes |
| [cc.Spawn](#ccspawn) | `cc.ActionInterval` | Spawn a new action immediately |
| [cc.Speed](#ccspeed) | `cc.Action` | Changes the speed of an action, making it take longer (speed > 1) |
| [cc.TargetedAction](#cctargetedaction) | `cc.ActionInterval` | — |
| [cc.TintBy](#cctintby) | `cc.ActionInterval` | Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one. |
| [cc.TintTo](#cctintto) | `cc.ActionInterval` | Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one. |
| [cc.ToggleVisibility](#cctogglevisibility) | `cc.ActionInstant` | Toggles the visibility of a node. |

## `cc.Action`

Base class for cc.Action objects.

> Inherits from `cc.Class` · Defined in `src/cocos2d/actions/CCAction.js`

**Constructor**:new cc.Action()

**Properties**

| Signature | Description |
| --- | --- |
| originalTarget: `cc.Node` | The original target of the action. |
| tag: `number` | The tag of the action, can be used to find the action. |
| target: `cc.Node` | The target will be set with the 'startWithTarget' method. When the 'stop' method is called, target will be set to nil. |

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `cc.Action` | to copy object with deep copy. |
| copy() → `cc.Action` | to copy object with deep copy. **Deprecated**:since v3.0 please use .clone |
| ctor() → `any` | \*\*\*\*\*\*\*\*variables\*\*\*\*\*\*\*\*\*\*\*\*\* |
| getOriginalTarget() → `cc.Node` | get the original target. |
| getTag() → `number` | get tag number. |
| getTarget() → `cc.Node` | get the target. |
| isDone() → `boolean` | return true if the action has finished. |
| setOriginalTarget(originalTarget: `cc.Node`) → `any` | Set the original target, since target can be nil. |
| setTag(tag: `number`) → `any` | set tag number. |
| setTarget(target: `cc.Node`) → `any` | The action will modify the target properties. |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |
| step(dt: `number`) → `any` | called every frame with it's delta time. |
| stop() → `any` | called after the action has finished. It will set the 'target' to nil. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ActionEase`

Base class for Easing actions

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.ActionEase(action: `cc.ActionInterval`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(action?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getInnerAction() → `cc.ActionInterval` | Get inner Action. |
| initWithAction(action: `cc.ActionInterval`) → `boolean` | initializes the action |
| reverse() → `any` | Create new action to original operation effect opposite. |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |
| stop() → `any` | Stop the action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ActionInstant`

Instant actions are immediate actions. They don't have a duration like.

> Inherits from `cc.FiniteTimeAction` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.ActionInstant()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| isDone() → `boolean` | return true if the action has finished. |
| reverse() → `cc.Action` | returns a reversed action. |
| step(dt: `number`) → `any` | called every frame with it's delta time. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ActionInterval`

An interval action is an action that takes place within a certain period of time.

> Inherits from `cc.FiniteTimeAction` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.ActionInterval(d: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | Returns a new clone of the action. |
| ctor(d?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| easing(easeObj: `any`) → `cc.ActionInterval` | Implementation of ease motion. |
| getAmplitudeRate() → `number` | Get amplitude rate. |
| getElapsed() → `number` | How many seconds had elapsed since the actions started to run. |
| getSpeed() → `number` | Get this action speed. |
| initWithDuration(d: `number`) → `boolean` | Initializes the action. |
| isDone() → `boolean` | Returns true if the action has finished. |
| repeat(times: `any`) → `cc.ActionInterval` | Repeats an action a number of times. |
| repeatForever() → `cc.ActionInterval` | Repeats an action for ever. |
| reverse() → `?cc.Action` | returns a reversed action. |
| setAmplitudeRate(amp: `number`) → `any` | Set amplitude rate. |
| setSpeed(speed: `number`) → `cc.ActionInterval` | Set this action speed. |
| speed(speed: `any`) → `cc.Action` | Changes the speed of an action, making it take longer (speed>1) |
| startWithTarget(target: `cc.Node`) → `any` | Start this action with target. |
| step(dt: `number`) → `any` | called every frame with it's delta time. |

## `cc.ActionTween`

cc.ActionTween

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionTween.js`

**Constructor**:new cc.ActionTween(duration: `number`, key: `string`, from: `number`, to: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(duration?: `any`, key?: `any`, from?: `any`, to?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, key?: `any`, from?: `any`, to?: `any`) → `any` | initializes the action with the property name (key), and the from and to parameters. |
| reverse() → `any` | returns a reversed action. |
| startWithTarget(target?: `any`) → `any` | Start this tween with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ActionTweenDelegate`

> Inherits from `cc.Class` · Defined in `src/cocos2d/actions/CCActionTween.js`

**Constructor**:new cc.ActionTweenDelegate()

**Methods**

| Signature | Description |
| --- | --- |
| updateTweenAction(value: `any`, key: `any`) → `any` | Update Tween Action. |

## `cc.Animate`

Animates a sprite given the name of an Animation

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.Animate(animation: `cc.Animation`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(animation?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAnimation() → `cc.Animation` | — |
| getCurrentFrameIndex() → `number` | Gets the index of sprite frame currently displayed. |
| initWithAnimation(animation: `cc.Animation`) → `boolean` | — |
| reverse() → `any` | Returns a reversed action. |
| setAnimation(animation: `cc.Animation`) → `any` | — |
| startWithTarget(target?: `any`) → `any` | Start the action with target. |
| stop() → `any` | stop the action |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.BezierBy`

An action that moves the target with a cubic Bezier curve by a certain distance.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.BezierBy(t: `number`, c: `any[]`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(t?: `any`, c?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(t?: `any`, c?: `any`) → `any` | Initializes the action. |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.BezierTo`

An action that moves the target with a cubic Bezier curve to a destination point.

> Inherits from `cc.BezierBy` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.BezierTo(t: `number`, c: `any[]`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(t?: `any`, c?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(t?: `any`, c?: `any`) → `any` | Initializes the action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |

## `cc.Blink`

Blinks a cc.Node object by modifying it's visible attribute

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.Blink(duration: `number`, blinks: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, blinks?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, blinks?: `any`) → `any` | Initializes the action. |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| stop() → `any` | stop the action |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.CallFunc`

Calls a 'callback'.

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.CallFunc(selector: `function`, selectorTarget?: `object \| null`, data?: `* \| null`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(selector?: `any`, selectorTarget?: `any`, data?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| execute() → `any` | execute the function. |
| getTargetCallback() → `object` | Get selectorTarget. |
| initWithFunction(selector: `function`, selectorTarget: `object \| Null`, data?: `* \| Null`) → `boolean` | Initializes the action with a function or function and its target |
| setTargetCallback(sel: `object`) → `any` | Set selectorTarget. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.CardinalSplineBy`

Cardinal Spline path. http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline

> Inherits from `cc.CardinalSplineTo` · Defined in `src/cocos2d/actions/CCActionCatmullRom.js`

**Constructor**:new cc.CardinalSplineBy(duration: `number`, points: `any[]`, tension: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, points?: `any`, tension?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| reverse() → `any` | reverse a new cc.CardinalSplineBy |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |
| updatePosition(newPos: `cc.Point`) → `any` | update position of target |

## `cc.CardinalSplineTo`

Cardinal Spline path. http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionCatmullRom.js`

**Constructor**:new cc.CardinalSplineTo(duration: `number`, points: `any[]`, tension: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, points?: `any`, tension?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getPoints() → `any[]` | Points getter |
| initWithDuration(duration?: `any`, points?: `any`, tension?: `any`) → `any` | initializes the action with a duration and an array of points |
| reverse() → `any` | reverse a new cc.CardinalSplineTo. |
| setPoints(points: `any[]`) → `any` | Points setter |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |
| updatePosition(newPos: `cc.Point`) → `any` | update position of target |

## `cc.CatmullRomBy`

An action that moves the target with a CatmullRom curve by a certain distance.

> Inherits from `cc.CardinalSplineBy` · Defined in `src/cocos2d/actions/CCActionCatmullRom.js`

**Constructor**:new cc.CatmullRomBy(dt: `number`, points: `any[]`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(dt?: `any`, points?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(dt?: `any`, points?: `any`) → `any` | initializes the action with a duration and an array of points |

## `cc.CatmullRomTo`

An action that moves the target with a CatmullRom curve to a destination point.

> Inherits from `cc.CardinalSplineTo` · Defined in `src/cocos2d/actions/CCActionCatmullRom.js`

**Constructor**:new cc.CatmullRomTo(dt: `number`, points: `any[]`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(dt?: `any`, points?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(dt?: `any`, points?: `any`) → `any` | Initializes the action with a duration and an array of points |

## `cc.DelayTime`

Delays the action a certain amount of seconds

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.DelayTime()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| reverse() → `any` | Returns a reversed action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseBackIn`

cc.EaseBackIn action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseBackIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseBackInOut`

cc.EaseBackInOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseBackInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseBackOut`

cc.EaseBackOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseBackOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseBezierAction`

cc.EaseBezierAction action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseBezierAction(action: `cc.Action`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(action?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| setBezierParamer(p0: `any`, p1: `any`, p2: `any`, p3: `any`) → `any` | Set of 4 reference point |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseBounce`

cc.EaseBounce abstract class.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseBounce()

**Methods**

| Signature | Description |
| --- | --- |
| bounceTime(time1: `number`) → `number` | — |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |

## `cc.EaseBounceIn`

cc.EaseBounceIn action.

> Inherits from `cc.EaseBounce` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseBounceIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseBounceInOut`

cc.EaseBounceInOut action.

> Inherits from `cc.EaseBounce` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseBounceInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseBounceOut`

cc.EaseBounceOut action.

> Inherits from `cc.EaseBounce` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseBounceOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseCircleActionIn`

cc.EaseCircleActionIn action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseCircleActionIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseCircleActionInOut`

cc.EaseCircleActionInOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseCircleActionInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseCircleActionOut`

cc.EaseCircleActionOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseCircleActionOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseCubicActionIn`

cc.EaseCubicActionIn action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseCubicActionIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseCubicActionInOut`

cc.EaseCubicActionInOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseCubicActionInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseCubicActionOut`

cc.EaseCubicActionOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseCubicActionOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseElastic`

Ease Elastic abstract class.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseElastic(action: `cc.ActionInterval`, period?: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(action?: `any`, period?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getPeriod() → `number` | get period of the wave in radians. default is 0.3 |
| initWithAction(action?: `any`, period?: `any`) → `any` | Initializes the action with the inner action and the period in radians (default is 0.3) |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| setPeriod(period: `number`) → `any` | set period of the wave in radians. |

## `cc.EaseElasticIn`

Ease Elastic In action.

> Inherits from `cc.EaseElastic` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseElasticIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseElasticInOut`

Ease Elastic InOut action.

> Inherits from `cc.EaseElastic` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseElasticInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseElasticOut`

Ease Elastic Out action.

> Inherits from `cc.EaseElastic` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseElasticOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseExponentialIn`

cc.Ease Exponential In. Slow to Fast.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseExponentialIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.EaseExponentialOut action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseExponentialInOut`

Ease Exponential InOut.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseExponentialInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.EaseExponentialInOut action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseExponentialOut`

Ease Exponential Out.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseExponentialOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.EaseExponentialIn action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseIn`

cc.EaseIn action with a rate. From slow to fast.

> Inherits from `cc.EaseRateAction` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.easeIn action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseInOut`

cc.EaseInOut action with a rate.

> Inherits from `cc.EaseRateAction` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.EaseInOut action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseOut`

cc.EaseOut action with a rate. From fast to slow.

> Inherits from `cc.EaseRateAction` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.easeIn action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuadraticActionIn`

cc.EaseQuadraticActionIn action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuadraticActionIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuadraticActionInOut`

cc.EaseQuadraticActionInOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuadraticActionInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuadraticActionOut`

cc.EaseQuadraticActionIn action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuadraticActionOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuarticActionIn`

cc.EaseQuarticActionIn action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuarticActionIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuarticActionInOut`

cc.EaseQuarticActionInOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuarticActionInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuarticActionOut`

cc.EaseQuarticActionOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuarticActionOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuinticActionIn`

cc.EaseQuinticActionIn action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuinticActionIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuinticActionInOut`

cc.EaseQuinticActionInOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuinticActionInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseQuinticActionOut`

cc.EaseQuinticActionOut action.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseQuinticActionOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseRateAction`

Base class for Easing actions with rate parameters

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseRateAction(action: `cc.ActionInterval`, rate: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(action?: `any`, rate?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getRate() → `number` | get rate value for the actions |
| initWithAction(action?: `any`, rate?: `any`) → `any` | Initializes the action with the inner action and the rate parameter |
| reverse() → `any` | Create new action to original operation effect opposite. |
| setRate(rate: `number`) → `any` | set rate value for the actions |

## `cc.EaseSineIn`

Ease Sine In.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseSineIn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.EaseSineOut action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseSineInOut`

Ease Sine InOut.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseSineInOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.EaseSineInOut action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.EaseSineOut`

Ease Sine Out.

> Inherits from `cc.ActionEase` · Defined in `src/cocos2d/actions/CCActionEase.js`

**Constructor**:new cc.EaseSineOut()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | Create a cc.EaseSineIn action. Opposite with the original motion trajectory. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.FadeIn`

Fades In an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 0 to 255.

> Inherits from `cc.FadeTo` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.FadeIn(duration: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |

## `cc.FadeOut`

Fades Out an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 255 to 0.

> Inherits from `cc.FadeTo` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.FadeOut(duration: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| reverse() → `any` | Returns a reversed action. |

## `cc.FadeTo`

Fades an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from the current value to a custom one.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.FadeTo(duration: `number`, opacity: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, opacity?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, opacity?: `any`) → `any` | Initializes the action. |
| startWithTarget(target: `cc.Node`) → `any` | Start this action with target. |
| update(time: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.FiniteTimeAction`

Base class actions that do have a finite time duration.

> Inherits from `cc.Action` · Defined in `src/cocos2d/actions/CCAction.js`

**Constructor**:new cc.FiniteTimeAction()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getDuration() → `number` | get duration of the action. (seconds) |
| reverse() → `?cc.Action` | Returns a reversed action. |
| setDuration(duration: `number`) → `any` | set duration of the action. (seconds) |

## `cc.FlipX`

Flips the sprite horizontally.

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.FlipX(flip: `boolean`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(flip?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithFlipX(flip: `boolean`) → `boolean` | initializes the action with a set flipX. |
| reverse() → `any` | returns a reversed action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.FlipY`

Flips the sprite vertically

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.FlipY(flip: `boolean`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(flip?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithFlipY(flip: `boolean`) → `boolean` | initializes the action with a set flipY. |
| reverse() → `any` | returns a reversed action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Follow`

cc.Follow is an action that "follows" a node.

> Inherits from `cc.Action` · Defined in `src/cocos2d/actions/CCAction.js`

**Constructor**:new cc.Follow(followedNode: `cc.Node`, rect: `cc.Rect`)

**Properties**

| Signature | Description |
| --- | --- |
| bottomBoundary: `number` | world bottomBoundary. |
| leftBoundary: `number` | world leftBoundary. |
| rightBoundary: `number` | world rightBoundary. |
| topBoundary: `number` | world topBoundary. |

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(followedNode?: `any`, rect?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithTarget(followedNode: `cc.Node`, rect?: `cc.Rect`) → `boolean` | initializes the action with a set boundary. |
| isBoundarySet() → `boolean` | Get whether camera should be limited to certain area. |
| isDone() → `boolean` | Return true if the action has finished. |
| setBoudarySet(value: `boolean`) → `any` | alter behavior - turn on/off boundary. |
| step(dt: `number`) → `any` | called every frame with it's delta time. |
| stop() → `any` | Stop the action. |

## `cc.Hide`

Hide the node.

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.Hide()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | returns a reversed action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.JumpBy`

Moves a cc.Node object simulating a parabolic jump movement by modifying it's position attribute.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.JumpBy(duration: `number`, position: `cc.Point \| number`, y?: `number`, height: `number`, jumps: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, position?: `any`, y?: `any`, height?: `any`, jumps?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, position?: `any`, y?: `any`, height?: `any`, jumps?: `any`) → `any` | Initializes the action. |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.JumpTo`

Moves a cc.Node object to a parabolic position simulating a jump movement by modifying it's position attribute.

> Inherits from `cc.JumpBy` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.JumpTo(duration: `number`, position: `cc.Point \| number`, y?: `number`, height: `number`, jumps: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, position?: `any`, y?: `any`, height?: `any`, jumps?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, position?: `any`, y?: `any`, height?: `any`, jumps?: `any`) → `any` | Initializes the action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |

## `cc.MoveBy`

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.MoveBy(duration: `number`, deltaPos: `cc.Point \| number`, deltaY?: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, deltaPos?: `any`, deltaY?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, position?: `any`, y?: `any`) → `any` | Initializes the action. |
| reverse() → `any` | MoveTo reverse is not implemented |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.MoveTo`

Moves a CCNode object to the position x,y. x and y are absolute coordinates by modifying it's position attribute.

> Inherits from `cc.MoveBy` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.MoveTo(duration: `number`, position: `cc.Point \| number`, y: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, position?: `any`, y?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, position?: `any`, y?: `any`) → `any` | Initializes the action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |

## `cc.Place`

Places the node in a certain position

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.Place(pos: `cc.Point \| number`, y?: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(pos?: `any`, y?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithPosition(x: `number`, y: `number`) → `boolean` | Initializes a Place action with a position |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.RemoveSelf`

Delete self in the next frame.

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.RemoveSelf(isNeedCleanUp?: `boolean`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(isNeedCleanUp?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| init(isNeedCleanUp: `any`) → `boolean` | Initialization of the node, please do not call this function by yourself, you should pass the parameters to constructor to initialize it . |
| reverse() → `any` | returns a reversed action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Repeat`

Repeats an action a number of times.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.Repeat(action: `cc.FiniteTimeAction`, times: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(action?: `any`, times?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getInnerAction() → `cc.FiniteTimeAction` | Get inner Action. |
| initWithAction(action: `cc.FiniteTimeAction`, times: `number`) → `boolean` | — |
| isDone() → `boolean` | Return true if the action has finished. |
| reverse() → `any` | returns a reversed action. |
| setInnerAction(action: `cc.FiniteTimeAction`) → `any` | Set inner Action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| stop() → `any` | stop the action |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.RepeatForever`

Repeats an action for ever.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.RepeatForever(action: `cc.FiniteTimeAction`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(action?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getInnerAction() → `cc.ActionInterval` | Get inner action. |
| initWithAction(action: `cc.ActionInterval`) → `boolean` | — |
| isDone() → `boolean` | Return true if the action has finished. |
| reverse() → `any` | Returns a reversed action. |
| setInnerAction(action: `cc.ActionInterval`) → `any` | Set inner action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| step(dt?: `any`) → `any` | called every frame with it's delta time. |

## `cc.ReverseTime`

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.ReverseTime(action: `cc.FiniteTimeAction`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(action?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithAction(action: `cc.FiniteTimeAction`) → `boolean` | — |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| stop() → `any` | Stop the action |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.RotateBy`

Rotates a cc.Node object clockwise a number of degrees by modifying it's rotation attribute.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.RotateBy(duration: `number`, deltaAngleX: `number`, deltaAngleY?: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, deltaAngleX?: `any`, deltaAngleY?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, deltaAngleX?: `any`, deltaAngleY?: `any`) → `any` | Initializes the action. |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.RotateTo`

Rotates a cc.Node object to a certain angle by modifying it's.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.RotateTo(duration: `number`, deltaAngleX: `number`, deltaAngleY?: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, deltaAngleX?: `any`, deltaAngleY?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, deltaAngleX?: `any`, deltaAngleY?: `any`) → `any` | Initializes the action. |
| reverse() → `cc.Action` | RotateTo reverse not implemented. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ScaleBy`

Scales a cc.Node object a zoom factor by modifying it's scale attribute.

> Inherits from `cc.ScaleTo` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.ScaleBy()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |

## `cc.ScaleTo`

Scales a cc.Node object to a zoom factor by modifying it's scale attribute.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.ScaleTo(duration: `number`, sx: `number`, sy?: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, sx?: `any`, sy?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, sx?: `any`, sy?: `any`) → `any` | Initializes the action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Sequence`

Runs actions sequentially, one after another.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.Sequence(tempArray: `any[] \| cc.FiniteTimeAction`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(tempArray?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithTwoActions(actionOne: `cc.FiniteTimeAction`, actionTwo: `cc.FiniteTimeAction`) → `boolean` | Initializes the action |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| stop() → `any` | stop the action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Show`

Show the node.

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.Show()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | returns a reversed action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.SkewBy`

Skews a cc.Node object by skewX and skewY degrees.

> Inherits from `cc.SkewTo` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.SkewBy(t: `number`, sx: `number`, sy: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(t?: `any`, sx?: `any`, sy?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(t?: `any`, deltaSkewX?: `any`, deltaSkewY?: `any`) → `any` | Initializes the action. |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action width target. |

## `cc.SkewTo`

Skews a cc.Node object to given angles by modifying it's skewX and skewY attributes

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.SkewTo(t: `number`, sx: `number`, sy: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(t?: `any`, sx?: `any`, sy?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(t?: `any`, sx?: `any`, sy?: `any`) → `any` | Initializes the action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Spawn`

Spawn a new action immediately

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.Spawn()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(tempArray?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithTwoActions(action1: `cc.FiniteTimeAction`, action2: `cc.FiniteTimeAction`) → `boolean` | initializes the Spawn action with the 2 actions to spawn |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| stop() → `any` | Stop the action |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Speed`

Changes the speed of an action, making it take longer (speed > 1)

> Inherits from `cc.Action` · Defined in `src/cocos2d/actions/CCAction.js`

**Constructor**:new cc.Speed(action: `cc.ActionInterval`, speed: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(action?: `any`, speed?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getInnerAction() → `cc.ActionInterval` | Get inner Action. |
| getSpeed() → `number` | Gets the current running speed. |
| initWithAction(action: `cc.ActionInterval`, speed: `number`) → `boolean` | initializes the action. |
| isDone() → `boolean` | return true if the action has finished. |
| reverse() → `cc.Speed` | returns a reversed action. |
| setInnerAction(action: `cc.ActionInterval`) → `any` | Set inner Action. |
| setSpeed(speed: `number`) → `any` | alter the speed of the inner function in runtime. |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |
| step(dt: `number`) → `any` | called every frame with it's delta time. |
| stop() → `any` | Stop the action. |

## `cc.TargetedAction`

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.TargetedAction(target: `cc.Node`, action: `cc.FiniteTimeAction`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(target?: `any`, action?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getForcedTarget() → `cc.Node` | return the target that the action will be forced to run with |
| initWithTarget(target: `cc.Node`, action: `cc.FiniteTimeAction`) → `boolean` | Init an action with the specified action and forced target |
| setForcedTarget(forcedTarget: `cc.Node`) → `any` | set the target that the action will be forced to run with |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| stop() → `any` | stop the action |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.TintBy`

Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.TintBy(duration: `number`, deltaRed: `number`, deltaGreen: `number`, deltaBlue: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, deltaRed?: `any`, deltaGreen?: `any`, deltaBlue?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, deltaRed?: `any`, deltaGreen?: `any`, deltaBlue?: `any`) → `any` | Initializes the action. |
| reverse() → `any` | Returns a reversed action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.TintTo`

Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one.

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions/CCActionInterval.js`

**Constructor**:new cc.TintTo(duration: `number`, red: `number`, green: `number`, blue: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | returns a new clone of the action |
| ctor(duration?: `any`, red?: `any`, green?: `any`, blue?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, red?: `any`, green?: `any`, blue?: `any`) → `any` | Initializes the action. |
| startWithTarget(target: `cc.Node`) → `any` | Start the action with target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ToggleVisibility`

Toggles the visibility of a node.

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions/CCActionInstant.js`

**Constructor**:new cc.ToggleVisibility()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| reverse() → `any` | returns a reversed action. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## Global Functions

| Signature | Description |
| --- | --- |
| cc._bounceTime() → `any` | — |
| cc.action() → `cc.Action` | Allocates and initializes the action. |
| cc.actionEase(action: `cc.ActionInterval`) → `cc.ActionEase` | creates the action of ActionEase |
| cc.actionInterval(d: `number`) → `cc.ActionInterval` | An interval action is an action that takes place within a certain period of time. |
| cc.actionTween(duration: `number`, key: `string`, from: `number`, to: `number`) → `cc.ActionTween` | Creates an initializes the action with the property name (key), and the from and to parameters. |
| cc.animate(animation: `cc.Animation`) → `cc.Animate` | create the animate with animation |
| cc.bezierAt(a: `number`, b: `number`, c: `number`, d: `number`, t: `number`) → `number` | — |
| cc.bezierBy(t: `number`, c: `any[]`) → `cc.BezierBy` | An action that moves the target with a cubic Bezier curve by a certain distance. |
| cc.bezierTo(t: `number`, c: `any[]`) → `cc.BezierTo` | An action that moves the target with a cubic Bezier curve to a destination point. |
| cc.blink(duration: `number`, blinks: `blinks`) → `cc.Blink` | Blinks a cc.Node object by modifying it's visible attribute. |
| cc.callFunc(selector: `function`, selectorTarget?: `object \| null`, data?: `* \| null`) → `cc.CallFunc` | Creates the action with the callback |
| cc.cardinalSplineAt(p0: `cc.Point`, p1: `cc.Point`, p2: `cc.Point`, p3: `cc.Point`, tension: `number`, t: `number`, out?: `cc.Point`) → `cc.Point` | Returns the Cardinal Spline position for a given set of control points, tension and time. |
| cc.cardinalSplineBy(duration: `number`, points: `any[]`, tension: `number`) → `cc.CardinalSplineBy` | creates an action with a Cardinal Spline array of points and tension. |
| cc.CardinalSplineBy.create(duration: `number`, points: `any[]`, tension: `number`) → `cc.CardinalSplineBy` | Please use cc.cardinalSplineBy instead. **Deprecated**:since v3.0 please use cc.cardinalSplineBy(duration, points, tension); |
| cc.cardinalSplineTo(duration: `number`, points: `any[]`, tension: `number`) → `cc.CardinalSplineTo` | creates an action with a Cardinal Spline array of points and tension. |
| cc.CardinalSplineTo.create(duration: `number`, points: `any[]`, tension: `number`) → `cc.CardinalSplineTo` | Please use cc.cardinalSplineTo instead. **Deprecated**:since v3.0 please use cc.cardinalSplineTo(duration, points, tension) instead. |
| cc.catmullRomBy(dt: `number`, points: `any[]`) → `cc.CatmullRomBy` | Creates an action with a Cardinal Spline array of points and tension |
| cc.catmullRomTo(dt: `number`, points: `any[]`) → `cc.CatmullRomTo` | creates an action with a Cardinal Spline array of points and tension. |
| cc.cloneControlPoints() → `any[]` | returns a new clone of the controlPoints |
| cc.delayTime(d: `number`) → `cc.DelayTime` | Delays the action a certain amount of seconds |
| cc.easeBackIn() → `any` | Creates the action easing object. |
| cc.EaseBackIn.create(action: `cc.ActionInterval`) → `cc.EaseBackIn` | Creates the cc.EaseBackIn. **Deprecated**:since v3.0 Please use action.easing(cc.easeBackIn()) |
| cc.easeBackInOut() → `any` | Creates the action easing object. |
| cc.EaseBackInOut.create(action: `cc.ActionInterval`) → `cc.EaseBackInOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeBackInOut()) |
| cc.easeBackOut() → `any` | Creates the action easing object. |
| cc.EaseBackOut.create(action: `cc.ActionInterval`) → `cc.EaseBackOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeBackOut()); |
| cc.easeBezierAction(p0: `number`, p1: `number`, p2: `number`, p3: `number`) → `any` | Creates the action easing object. |
| cc.EaseBezierAction.create() → `cc.EaseBezierAction` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeBezierAction()) |
| cc.EaseBounce.create(action: `cc.ActionInterval`) → `cc.EaseBounce` | Creates an ease bounce action. **Deprecated**:since v3.0 Does not recommend the use of the base object. |
| cc.easeBounceIn() → `any` | Creates the action easing object. |
| cc.EaseBounceIn.create(action: `cc.ActionInterval`) → `cc.EaseBounceIn` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeBounceIn()) |
| cc.easeBounceInOut() → `any` | Creates the action easing object. |
| cc.EaseBounceInOut.create(action: `cc.ActionInterval`) → `cc.EaseBounceInOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeBounceInOut()) |
| cc.easeBounceOut() → `any` | Creates the action easing object. |
| cc.EaseBounceOut.create(action: `cc.ActionInterval`) → `cc.EaseBounceOut` | Creates the action. **Deprecated**:since v3.0 please use action.easing(cc.easeBounceOut()) |
| cc.easeCircleActionIn() → `any` | Creates the action easing object. |
| cc.EaseCircleActionIn.create() → `cc.EaseCircleActionIn` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeCircleActionIn()); |
| cc.easeCircleActionInOut() → `any` | Creates the action easing object. |
| cc.EaseCircleActionInOut.create() → `cc.EaseCircleActionInOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeCircleActionInOut()); |
| cc.easeCircleActionOut() → `any` | Creates the action easing object. |
| cc.EaseCircleActionOut.create() → `cc.EaseCircleActionOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeCircleActionOut()); |
| cc.easeCubicActionIn() → `any` | Creates the action easing object. |
| cc.EaseCubicActionIn.create() → `cc.EaseCubicActionIn` | Creates the action. **Deprecated**:since v3.0 action.easing(cc.easeCubicActionIn()); |
| cc.easeCubicActionInOut() → `any` | Creates the action easing object. |
| cc.EaseCubicActionInOut.create() → `cc.EaseCubicActionInOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeCubicActionInOut()); |
| cc.easeCubicActionOut() → `any` | Creates the action easing object. |
| cc.EaseCubicActionOut.create() → `cc.EaseCubicActionOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeCubicActionOut()); |
| cc.EaseElastic.create(action: `cc.ActionInterval`, period?: `number`) → `cc.EaseElastic` | Creates the action with the inner action and the period in radians (default is 0.3). **Deprecated**:since v3.0 Does not recommend the use of the base object. |
| cc.easeElasticIn(period?: `number`) → `any` | Creates the action easing obejct with the period in radians (default is 0.3). |
| cc.EaseElasticIn.create(action: `cc.ActionInterval`, period?: `number`) → `cc.EaseElasticIn` | Creates the action with the inner action and the period in radians (default is 0.3). **Deprecated**:since v3.0 Please use action.easing(cc.easeElasticIn(period)) |
| cc.easeElasticInOut(period?: `number`) → `any` | Creates the action easing object with the period in radians (default is 0.3). |
| cc.EaseElasticInOut.create(action: `cc.ActionInterval`, period?: `number`) → `cc.EaseElasticInOut` | Creates the action with the inner action and the period in radians (default is 0.3). **Deprecated**:since v3.0 Please use action.easing(cc.easeElasticInOut(period)) |
| cc.easeElasticOut(period?: `number`) → `any` | Creates the action easing object with the period in radians (default is 0.3). |
| cc.EaseElasticOut.create(action: `cc.ActionInterval`, period?: `number`) → `cc.EaseElasticOut` | Creates the action with the inner action and the period in radians (default is 0.3). **Deprecated**:since v3.0 Please use action.easing(cc.easeElasticOut(period)) |
| cc.easeExponentialIn() → `any` | Creates the action easing object with the rate parameter. |
| cc.EaseExponentialIn.create(action: `cc.ActionInterval`) → `cc.EaseExponentialIn` | Creates the action easing object with the rate parameter. **Deprecated**:since v3.0 Please use action.easing(cc.easeExponentialIn()) |
| cc.easeExponentialInOut() → `any` | creates an EaseExponentialInOut action easing object. |
| cc.EaseExponentialInOut.create(action: `cc.ActionInterval`) → `cc.EaseExponentialInOut` | creates an EaseExponentialInOut action. **Deprecated**:since v3.0 Please use action.easing(cc.easeExponentialInOut) |
| cc.easeExponentialOut() → `any` | creates the action easing object. |
| cc.EaseExponentialOut.create(action: `cc.ActionInterval`) → `any` | Creates the action easing object with the rate parameter. **Deprecated**:since v3.0 Please use action.easing(cc.easeExponentialOut()) |
| cc.easeIn(rate: `number`) → `any` | Creates the action easing object with the rate parameter. |
| cc.EaseIn.create(action: `cc.ActionInterval`, rate: `number`) → `cc.EaseIn` | Creates the action with the inner action and the rate parameter. **Deprecated**:since v3.0 Please use action.easing(cc.easeIn(3)) |
| cc.easeInOut(rate: `number`) → `any` | Creates the action easing object with the rate parameter. |
| cc.EaseInOut.create(action: `cc.ActionInterval`, rate: `number`) → `cc.EaseInOut` | Creates the action with the inner action and the rate parameter. **Deprecated**:since v3.0 Please use action.easing(cc.easeInOut(3.0)) |
| cc.easeOut(rate: `number`) → `any` | Creates the action easing object with the rate parameter. |
| cc.EaseOut.create(action: `cc.ActionInterval`, rate: `number`) → `cc.EaseOut` | Creates the action with the inner action and the rate parameter. **Deprecated**:since v3.0 Please use cc.easeOut instead. |
| cc.easeQuadraticActionIn() → `any` | Creates the action easing object. |
| cc.EaseQuadraticActionIn.create() → `cc.EaseQuadraticActionIn` | Creates the cc.EaseQuadRaticActionIn. **Deprecated**:since v3.0 Please use action.easing(cc.easeQuadraticAction()) |
| cc.easeQuadraticActionInOut() → `any` | Creates the action easing object. |
| cc.EaseQuadraticActionInOut.create() → `cc.EaseQuadraticActionInOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeQuadraticActionInOut()) |
| cc.easeQuadraticActionOut() → `any` | Creates the action easing object. |
| cc.EaseQuadraticActionOut.create() → `cc.EaseQuadraticActionOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeQuadraticActionOut()) |
| cc.easeQuarticActionIn() → `any` | Creates the action easing object. |
| cc.EaseQuarticActionIn.create() → `cc.EaseQuarticActionIn` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeQuarticActionIn()); |
| cc.easeQuarticActionInOut() → `any` | Creates the action easing object. |
| cc.EaseQuarticActionInOut.create() → `cc.EaseQuarticActionInOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeQuarticActionInOut()); |
| cc.easeQuarticActionOut() → `any` | Creates the action easing object. |
| cc.EaseQuarticActionOut.create() → `cc.EaseQuarticActionOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.QuarticActionOut()); |
| cc.easeQuinticActionIn() → `any` | Creates the action easing object. |
| cc.EaseQuinticActionIn.create() → `cc.EaseQuinticActionIn` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeQuinticActionIn()); |
| cc.easeQuinticActionInOut() → `any` | Creates the action easing object. |
| cc.EaseQuinticActionInOut.create() → `cc.EaseQuinticActionInOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeQuinticActionInOut()); |
| cc.easeQuinticActionOut() → `any` | Creates the action easing object. |
| cc.EaseQuinticActionOut.create() → `cc.EaseQuinticActionOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeQuadraticActionOut()); |
| cc.easeRateAction(action: `cc.ActionInterval`, rate: `number`) → `cc.EaseRateAction` | Creates the action with the inner action and the rate parameter. |
| cc.easeSineIn() → `any` | creates an EaseSineIn action. |
| cc.EaseSineIn.create(action: `cc.ActionInterval`) → `cc.EaseSineIn` | creates an EaseSineIn action. **Deprecated**:since v3.0 Please use action.easing(cc.easeSineIn()) |
| cc.easeSineInOut() → `any` | creates the action easing object. |
| cc.EaseSineInOut.create(action: `cc.ActionInterval`) → `cc.EaseSineInOut` | Creates the action. **Deprecated**:since v3.0 Please use action.easing(cc.easeSineInOut()) |
| cc.easeSineOut() → `any` | Creates an EaseSineOut action easing object. |
| cc.EaseSineOut.create(action: `cc.ActionInterval`) → `cc.EaseSineOut` | Creates an EaseSineOut action. **Deprecated**:since v3.0 Please use action.easing(cc.easeSineOut()) |
| cc.fadeIn(duration: `number`) → `cc.FadeIn` | Fades In an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 0 to 255. |
| cc.fadeOut(d: `number`) → `cc.FadeOut` | Fades Out an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 255 to 0. |
| cc.fadeTo(duration: `number`, opacity: `number`) → `cc.FadeTo` | Fades an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from the current value to a custom one. |
| cc.flipX(flip: `boolean`) → `cc.FlipX` | Create a FlipX action to flip or unflip the target. |
| cc.flipY(flip: `boolean`) → `cc.FlipY` | Create a FlipY action to flip or unflip the target. |
| cc.follow(followedNode: `cc.Node`, rect: `cc.Rect`) → `cc.Follow \| Null` | creates the action with a set boundary. |
| cc.getControlPointAt(controlPoints: `any[]`, pos: `number`) → `any[]` | returns a point from the array |
| cc.hide() → `cc.Hide` | Hide the node. |
| cc.jumpBy(duration: `number`, position: `cc.Point \| number`, y?: `number`, height: `number`, jumps: `number`) → `cc.JumpBy` | Moves a cc.Node object simulating a parabolic jump movement by modifying it's position attribute. |
| cc.jumpTo(duration: `number`, position: `cc.Point \| number`, y?: `number`, height: `number`, jumps: `number`) → `cc.JumpTo` | Moves a cc.Node object to a parabolic position simulating a jump movement by modifying it's position attribute. |
| cc.moveBy(duration: `number`, deltaPos: `cc.Point \| number`, deltaY: `number`) → `cc.MoveBy` | Create the action. |
| cc.moveTo(duration: `number`, position: `cc.Point \| number`, y: `number`) → `cc.MoveTo` | Create new action. |
| cc.place(pos: `cc.Point \| number`, y?: `number`) → `cc.Place` | Creates a Place action with a position. |
| cc.removeSelf(isNeedCleanUp?: `boolean`) → `cc.RemoveSelf` | Create a RemoveSelf object with a flag indicate whether the target should be cleaned up while removing. |
| cc.repeat(action: `cc.FiniteTimeAction`, times: `number`) → `cc.Repeat` | Creates a Repeat action. Times is an unsigned integer between 1 and pow(2,30) |
| cc.repeatForever(action: `cc.FiniteTimeAction`) → `cc.RepeatForever` | Create a acton which repeat forever |
| cc.reverseControlPoints() → `any[]` | returns a new copy of the array reversed. |
| cc.reverseControlPointsInline() → `any` | reverse the current control point array inline, without generating a new one |
| cc.reverseTime(action: `cc.FiniteTimeAction`) → `cc.ReverseTime` | Executes an action in reverse order, from time=duration to time=0. |
| cc.rotateBy(duration: `number`, deltaAngleX: `number`, deltaAngleY?: `number`) → `cc.RotateBy` | Rotates a cc.Node object clockwise a number of degrees by modifying it's rotation attribute. |
| cc.rotateTo(duration: `number`, deltaAngleX: `number`, deltaAngleY?: `number`) → `cc.RotateTo` | Creates a RotateTo action with separate rotation angles. |
| cc.scaleBy(duration: `number`, sx: `number`, sy?: `number \| Null`) → `cc.ScaleBy` | Scales a cc.Node object a zoom factor by modifying it's scale attribute. |
| cc.scaleTo(duration: `number`, sx: `number`, sy?: `number`) → `cc.ScaleTo` | Scales a cc.Node object to a zoom factor by modifying it's scale attribute. |
| cc.sequence(tempArray: `any[] \| cc.FiniteTimeAction`) → `cc.Sequence` | helper constructor to create an array of sequenceable actions |
| cc.Sequence._actionOneTwo() → `any` | — |
| cc.show() → `cc.Show` | Show the Node. |
| cc.skewBy(t: `number`, sx: `number`, sy: `number`) → `cc.SkewBy` | Skews a cc.Node object by skewX and skewY degrees. |
| cc.skewTo(t: `number`, sx: `number`, sy: `number`) → `cc.SkewTo` | Create new action. |
| cc.spawn(tempArray: `any[] \| cc.FiniteTimeAction`) → `cc.Spawn` | Create a spawn action which runs several actions in parallel. |
| cc.Spawn._actionOneTwo() → `any` | — |
| cc.speed(action: `cc.ActionInterval`, speed: `number`) → `cc.Speed` | creates the speed action. |
| cc.targetedAction(target: `cc.Node`, action: `cc.FiniteTimeAction`) → `cc.TargetedAction` | Create an action with the specified action and forced target |
| cc.tintBy(duration: `number`, deltaRed: `number`, deltaGreen: `number`, deltaBlue: `number`) → `cc.TintBy` | Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one. |
| cc.tintTo(duration: `number`, red: `number`, green: `number`, blue: `number`) → `cc.TintTo` | Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one. |
| cc.toggleVisibility() → `cc.ToggleVisibility` | Toggles the visibility of a node. |

## Constants & Variables

| Name | Type | Description |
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
| `cc.ACTION_TAG_INVALID` | `number` | Default Action tag |
| `cc.Action.create` | `any` | Please use cc.action instead. **Deprecated**:since v3.0 please use cc.action() instead. |
| `cc.ActionEase.create` | `any` | Please use cc.actionEase instead **Deprecated**:since v3.0 please use cc.actionEase(action) instead. |
| `cc.ActionInterval.create` | `any` | Please use cc.actionInterval instead. **Deprecated**:since v3.0 Please use cc.actionInterval instead. |
| `cc.ActionTween.create` | `any` | Please use cc.actionTween instead. **Deprecated**:since v3.0 Please use cc.actionTween instead. |
| `cc.Animate.create` | `any` | Please use cc.animate instead **Deprecated**:since v3.0 please use cc.animate instead. |
| `cc.BezierBy.create` | `any` | Please use cc.bezierBy instead. **Deprecated**:since v3.0 please use cc.bezierBy instead. |
| `cc.BezierTo.create` | `any` | Please use cc.bezierTo instead **Deprecated**:since v3.0 please use cc.bezierTo instead. |
| `cc.Blink.create` | `any` | Please use cc.blink instead. **Deprecated**:since v3.0 please use cc.blink instead. |
| `cc.CallFunc.create` | `any` | Please use cc.callFunc instead. **Deprecated**:since v3.0 Please use cc.callFunc instead. |
| `cc.CatmullRomBy.create` | `any` | Please use cc.catmullRomBy instead **Deprecated**:since v3.0 please cc.catmullRomBy(dt, points) instead. |
| `cc.CatmullRomTo.create` | `any` | Please use cc.catmullRomTo instead. **Deprecated**:since v3.0 please use cc.catmullRomTo(dt, points) instead. |
| `cc.copyControlPoints` | `any` | returns a new clone of the controlPoints **Deprecated**:since v3.0 please use cc.cloneControlPoints() instead. |
| `cc.DelayTime.create` | `any` | Please use cc.delayTime instead. **Deprecated**:since v3.0 please use cc.delaTime instead. |
| `cc.EaseRateAction.create` | `any` | Please use cc.easeRateAction instead. **Deprecated**:since v3.0 please use cc.easeRateAction(action, rate) |
| `cc.FadeIn.create` | `any` | Please use cc.fadeIn instead. **Deprecated**:since v3.0 please use cc.fadeIn() instead. |
| `cc.FadeOut.create` | `any` | Please use cc.fadeOut instead. **Deprecated**:since v3.0 please use cc.fadeOut instead. |
| `cc.FadeTo.create` | `any` | Please use cc.fadeTo instead. **Deprecated**:since v3.0 please use cc.fadeTo instead. |
| `cc.FlipX.create` | `any` | Plese use cc.flipX instead. **Deprecated**:since v3.0 Plese use cc.flipX instead. |
| `cc.FlipY.create` | `any` | Please use cc.flipY instead **Deprecated**:since v3.0 Please use cc.flipY instead. |
| `cc.Follow.create` | `any` | Please use cc.follow instead. **Deprecated**:since v3.0 please cc.follow() instead. |
| `cc.Hide.create` | `any` | Hide the node. Please use cc.hide instead. **Deprecated**:since v3.0 Please use cc.hide instead. |
| `cc.JumpBy.create` | `any` | Please use cc.jumpBy instead. **Deprecated**:since v3.0 please use cc.jumpBy instead. |
| `cc.JumpTo.create` | `any` | Please use cc.jumpTo instead. **Deprecated**:since v3.0 please use cc.jumpTo instead. |
| `cc.MoveBy.create` | `any` | Please use cc.moveBy instead. **Deprecated**:since v3.0 please use cc.moveBy instead. |
| `cc.MoveTo.create` | `any` | Please use cc.moveTo instead. **Deprecated**:since v3.0 Please use cc.moveTo instead. |
| `cc.Place.create` | `any` | Please use cc.place instead. **Deprecated**:since v3.0 Please use cc.place instead. |
| `cc.RemoveSelf.create` | `any` | Please use cc.removeSelf instead. **Deprecated**:since v3.0 Please use cc.removeSelf instead. |
| `cc.Repeat.create` | `any` | Please use cc.repeat instead **Deprecated**:since v3.0 Please use cc.repeat instead. |
| `cc.RepeatForever.create` | `any` | Please use cc.repeatForever instead **Deprecated**:since v3.0 Please use cc.repeatForever instead. |
| `cc.ReverseTime.create` | `any` | Please use cc.reverseTime instead. **Deprecated**:since v3.0 please use cc.reverseTime instead. |
| `cc.RotateBy.create` | `any` | Please use cc.rotateBy instead. **Deprecated**:since v3.0 Please use cc.rotateBy instead. |
| `cc.RotateTo.create` | `any` | Please use cc.rotateTo instead **Deprecated**:since v3.0 Please use cc.rotateTo instead. |
| `cc.ScaleBy.create` | `any` | Please use cc.scaleBy instead. **Deprecated**:since v3.0 please use cc.scaleBy() instead. |
| `cc.ScaleTo.create` | `any` | Please use cc.scaleTo instead. **Deprecated**:since v3.0 please use cc.scaleTo instead. |
| `cc.Sequence.create` | `any` | Please use cc.sequence instead. **Deprecated**:since v3.0 Please use cc.sequence instead. |
| `cc.Show.create` | `any` | Show the Node. Please use cc.show instead. **Deprecated**:since v3.0 Please use cc.show instead. |
| `cc.SkewBy.create` | `any` | Please use cc.skewBy instead. **Deprecated**:since v3.0 please use cc.skewBy instead. |
| `cc.SkewTo.create` | `any` | Please use cc.skewTo instead. **Deprecated**:since v3.0 Please use cc.skewTo instead. |
| `cc.Spawn.create` | `any` | Please use cc.spawn instead. **Deprecated**:since v3.0 Please use cc.spawn instead. |
| `cc.Speed.create` | `any` | Please use cc.speed instead. **Deprecated**:since v3.0 please use cc.speed() instead. |
| `cc.TargetedAction.create` | `any` | Please use cc.targetedAction instead **Deprecated**:since v3.0 please use cc.targetedAction instead. |
| `cc.TintBy.create` | `any` | Please use cc.tintBy instead. **Deprecated**:since v3.0 please use cc.tintBy instead. |
| `cc.TintTo.create` | `any` | Please use cc.tintTo instead. **Deprecated**:since v3.0 please use cc.tintTo instead. |
| `cc.ToggleVisibility.create` | `any` | Toggles the visibility of a node. Please use cc.toggleVisibility instead. **Deprecated**:since v3.0 Please use cc.toggleVisibility instead. |
