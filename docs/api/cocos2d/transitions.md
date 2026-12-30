# Transitions

Source: `src/cocos2d/transitions/` · classes 30 · functions 30 · constants / vars 7

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.TransitionCrossFade](#cctransitioncrossfade) | `cc.TransitionScene` | Cross fades two scenes using the cc.RenderTexture object. |
| [cc.TransitionFade](#cctransitionfade) | `cc.TransitionScene` | Fade out the outgoing scene and then fade in the incoming scene. |
| [cc.TransitionFadeBL](#cctransitionfadebl) | `cc.TransitionFadeTR` | Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner. |
| [cc.TransitionFadeDown](#cctransitionfadedown) | `cc.TransitionFadeTR` | Fade the tiles of the outgoing scene from the top to the bottom. |
| [cc.TransitionFadeTR](#cctransitionfadetr) | `cc.TransitionScene` | Fade the tiles of the outgoing scene from the left-bottom corner the to top-right corner. |
| [cc.TransitionFadeUp](#cctransitionfadeup) | `cc.TransitionFadeTR` | Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner. |
| [cc.TransitionJumpZoom](#cctransitionjumpzoom) | `cc.TransitionScene` | Zoom out and jump the outgoing scene, and then jump and zoom in the incoming |
| [cc.TransitionMoveInB](#cctransitionmoveinb) | `cc.TransitionMoveInL` | Move in from to the bottom the incoming scene. |
| [cc.TransitionMoveInL](#cctransitionmoveinl) | `cc.TransitionScene` | Move in from to the left the incoming scene. |
| [cc.TransitionMoveInR](#cctransitionmoveinr) | `cc.TransitionMoveInL` | Move in from to the right the incoming scene. |
| [cc.TransitionMoveInT](#cctransitionmoveint) | `cc.TransitionMoveInL` | Move in from to the top the incoming scene. |
| [cc.TransitionPageTurn](#cctransitionpageturn) | `cc.TransitionScene` | A transition which peels back the bottom right hand corner of a scene |
| [cc.TransitionProgress](#cctransitionprogress) | `cc.TransitionScene` | cc.TransitionProgress transition. |
| [cc.TransitionProgressHorizontal](#cctransitionprogresshorizontal) | `cc.TransitionProgress` | cc.TransitionProgressHorizontal transition. |
| [cc.TransitionProgressInOut](#cctransitionprogressinout) | `cc.TransitionProgress` | cc.TransitionProgressInOut transition. |
| [cc.TransitionProgressOutIn](#cctransitionprogressoutin) | `cc.TransitionProgress` | cc.TransitionProgressOutIn transition. |
| [cc.TransitionProgressRadialCCW](#cctransitionprogressradialccw) | `cc.TransitionProgress` | cc.TransitionRadialCCW transition. |
| [cc.TransitionProgressRadialCW](#cctransitionprogressradialcw) | `cc.TransitionProgress` | cc.TransitionRadialCW transition. |
| [cc.TransitionProgressVertical](#cctransitionprogressvertical) | `cc.TransitionProgress` | cc.TransitionProgressVertical transition. |
| [cc.TransitionRotoZoom](#cctransitionrotozoom) | `cc.TransitionScene` | Rotate and zoom out the outgoing scene, and then rotate and zoom in the incoming |
| [cc.TransitionScene](#cctransitionscene) | `cc.Scene` | — |
| [cc.TransitionSceneOriented](#cctransitionsceneoriented) | `cc.TransitionScene` | A cc.Transition that supports orientation like. |
| [cc.TransitionShrinkGrow](#cctransitionshrinkgrow) | `cc.TransitionScene` | Shrink the outgoing scene while grow the incoming scene |
| [cc.TransitionSlideInB](#cctransitionslideinb) | `cc.TransitionSlideInL` | Slide in the incoming scene from the bottom border. |
| [cc.TransitionSlideInL](#cctransitionslideinl) | `cc.TransitionScene` | a transition that a new scene is slided from left |
| [cc.TransitionSlideInR](#cctransitionslideinr) | `cc.TransitionSlideInL` | Slide in the incoming scene from the right border. |
| [cc.TransitionSlideInT](#cctransitionslideint) | `—` | Slide in the incoming scene from the top border. |
| [cc.TransitionSplitCols](#cctransitionsplitcols) | `cc.TransitionScene` | The odd columns goes upwards while the even columns goes downwards. |
| [cc.TransitionSplitRows](#cctransitionsplitrows) | `cc.TransitionSplitCols` | The odd rows goes to the left while the even rows goes to the right. |
| [cc.TransitionTurnOffTiles](#cctransitionturnofftiles) | `cc.TransitionScene` | Turn off the tiles of the outgoing scene in random order |

## `cc.TransitionCrossFade`

Cross fades two scenes using the cc.RenderTexture object.

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionCrossFade(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionCrossFade |
| onEnter() → `any` | custom on enter |
| onExit() → `any` | custom on exit |

## `cc.TransitionFade`

Fade out the outgoing scene and then fade in the incoming scene.

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionFade(t: `number`, scene: `cc.Scene`, o: `cc.TRANSITION_ORIENTATION_LEFT_OVER \| cc.TRANSITION_ORIENTATION_RIGHT_OVER \| cc.TRANSITION_ORIENTATION_UP_OVER \| cc.TRANSITION_ORIENTATION_DOWN_OVER`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`, color?: `any`) → `any` | Constructor of TransitionFade |
| initWithDuration(t?: `any`, scene?: `any`, color?: `any`) → `any` | initializes the transition with a duration and with an RGB color |
| onEnter() → `any` | custom on enter |
| onExit() → `any` | custom on exit |

## `cc.TransitionFadeBL`

Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner.

> Inherits from `cc.TransitionFadeTR` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionFadeBL(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| actionWithSize(size: `cc.Size`) → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionFadeBL |

## `cc.TransitionFadeDown`

Fade the tiles of the outgoing scene from the top to the bottom.

> Inherits from `cc.TransitionFadeTR` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionFadeDown(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| actionWithSize(size: `cc.Size`) → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionFadeDown |

## `cc.TransitionFadeTR`

Fade the tiles of the outgoing scene from the left-bottom corner the to top-right corner.

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionFadeTR(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| actionWithSize(size: `cc.Size`) → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionFadeTR |
| easeActionWithAction(action: `cc.ActionInterval`) → `cc.ActionInterval` | — |
| onEnter() → `any` | Custom on enter |
| visit() → `any` | — |

## `cc.TransitionFadeUp`

Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner.

> Inherits from `cc.TransitionFadeTR` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionFadeUp(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| actionWithSize(size?: `any`) → `any` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionFadeUp |

## `cc.TransitionJumpZoom`

Zoom out and jump the outgoing scene, and then jump and zoom in the incoming

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionJumpZoom(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionJumpZoom |
| onEnter() → `any` | Custom on enter |

## `cc.TransitionMoveInB`

Move in from to the bottom the incoming scene.

> Inherits from `cc.TransitionMoveInL` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionMoveInB(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionMoveInB |
| initScenes() → `any` | init function |

## `cc.TransitionMoveInL`

Move in from to the left the incoming scene.

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionMoveInL(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| action() → `any` | returns the action that will be performed |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionMoveInL |
| easeActionWithAction(action: `cc.ActionInterval`) → `cc.EaseOut` | creates an ease action from action |
| initScenes() → `any` | initializes the scenes |
| onEnter() → `any` | Custom on enter |

## `cc.TransitionMoveInR`

Move in from to the right the incoming scene.

> Inherits from `cc.TransitionMoveInL` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionMoveInR(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionMoveInR |
| initScenes() → `any` | Init function |

## `cc.TransitionMoveInT`

Move in from to the top the incoming scene.

> Inherits from `cc.TransitionMoveInL` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionMoveInT(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionMoveInT |
| initScenes() → `any` | init function |

## `cc.TransitionPageTurn`

A transition which peels back the bottom right hand corner of a scene

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransitionPageTurn.js`

**Constructor**:new cc.TransitionPageTurn(t: `number`, scene: `cc.Scene`, backwards: `boolean`)

**Methods**

| Signature | Description |
| --- | --- |
| actionWithSize(vector: `cc.Size`) → `cc.ReverseTime \| cc.TransitionScene` | — |
| ctor(t?: `any`, scene?: `any`, backwards?: `any`) → `any` | — |
| initWithDuration(t?: `any`, scene?: `any`, backwards?: `any`) → `any` | Creates a base transition with duration and incoming scene. |
| onEnter() → `any` | custom on enter |
| visit() → `any` | — |

## `cc.TransitionProgress`

cc.TransitionProgress transition.

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransitionProgress.js`

**Constructor**:new cc.TransitionProgress(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |
| onEnter() → `any` | Custom on enter. |
| onExit() → `any` | custom on exit |

## `cc.TransitionProgressHorizontal`

cc.TransitionProgressHorizontal transition.

> Inherits from `cc.TransitionProgress` · Defined in `src/cocos2d/transitions/CCTransitionProgress.js`

**Constructor**:new cc.TransitionProgressHorizontal(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |

## `cc.TransitionProgressInOut`

cc.TransitionProgressInOut transition.

> Inherits from `cc.TransitionProgress` · Defined in `src/cocos2d/transitions/CCTransitionProgress.js`

**Constructor**:new cc.TransitionProgressInOut()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | The constructor of cc.TransitionProgressInOut. override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |

## `cc.TransitionProgressOutIn`

cc.TransitionProgressOutIn transition.

> Inherits from `cc.TransitionProgress` · Defined in `src/cocos2d/transitions/CCTransitionProgress.js`

**Constructor**:new cc.TransitionProgressOutIn()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | The constructor of cc.TransitionProgressOutIn. override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |

## `cc.TransitionProgressRadialCCW`

cc.TransitionRadialCCW transition.

> Inherits from `cc.TransitionProgress` · Defined in `src/cocos2d/transitions/CCTransitionProgress.js`

**Constructor**:new cc.TransitionProgressRadialCCW(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |

## `cc.TransitionProgressRadialCW`

cc.TransitionRadialCW transition.

> Inherits from `cc.TransitionProgress` · Defined in `src/cocos2d/transitions/CCTransitionProgress.js`

**Constructor**:new cc.TransitionProgressRadialCW(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |

## `cc.TransitionProgressVertical`

cc.TransitionProgressVertical transition.

> Inherits from `cc.TransitionProgress` · Defined in `src/cocos2d/transitions/CCTransitionProgress.js`

**Constructor**:new cc.TransitionProgressVertical(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | — |

## `cc.TransitionRotoZoom`

Rotate and zoom out the outgoing scene, and then rotate and zoom in the incoming

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionRotoZoom(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionRotoZoom |
| onEnter() → `any` | Custom On Enter callback |

## `cc.TransitionScene`

> Inherits from `cc.Scene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionScene(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| cleanup() → `any` | custom cleanup |
| ctor(t?: `any`, scene?: `any`) → `any` | creates a base transition with duration and incoming scene |
| finish() → `any` | called after the transition finishes |
| hideOutShowIn() → `any` | set hide the out scene and show in scene |
| initWithDuration(t: `number`, scene: `cc.Scene`) → `boolean` | initializes a transition with duration and incoming scene |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| visit() → `any` | stuff gets drawn here |

## `cc.TransitionSceneOriented`

A cc.Transition that supports orientation like.

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionSceneOriented(t: `number`, scene: `cc.Scene`, orientation: `cc.TRANSITION_ORIENTATION_LEFT_OVER \| cc.TRANSITION_ORIENTATION_RIGHT_OVER \| cc.TRANSITION_ORIENTATION_UP_OVER \| cc.TRANSITION_ORIENTATION_DOWN_OVER`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`, orientation?: `any`) → `any` | Constructor of TransitionSceneOriented |
| initWithDuration(t?: `any`, scene?: `any`, orientation?: `any`) → `any` | initialize the transition |

## `cc.TransitionShrinkGrow`

Shrink the outgoing scene while grow the incoming scene

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionShrinkGrow(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionShrinkGrow |
| easeActionWithAction(action: `any`) → `cc.EaseOut` | — |
| onEnter() → `any` | Custom on enter |

## `cc.TransitionSlideInB`

Slide in the incoming scene from the bottom border.

> Inherits from `cc.TransitionSlideInL` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionSlideInB(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| action() → `cc.MoveBy` | returns the action that will be performed by the incoming and outgoing scene |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionSlideInB |
| initScenes() → `any` | initializes the scenes |

## `cc.TransitionSlideInL`

a transition that a new scene is slided from left

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionSlideInL(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| action() → `cc.MoveBy` | returns the action that will be performed by the incoming and outgoing scene |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionSlideInL |
| easeActionWithAction(action: `cc.ActionInterval`) → `*` | — |
| initScenes() → `any` | initializes the scenes |
| onEnter() → `any` | custom on enter |

## `cc.TransitionSlideInR`

Slide in the incoming scene from the right border.

> Inherits from `cc.TransitionSlideInL` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionSlideInR(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| action() → `cc.MoveBy` | returns the action that will be performed by the incoming and outgoing scene |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionSlideInR |
| initScenes() → `any` | initializes the scenes |

## `cc.TransitionSlideInT`

Slide in the incoming scene from the top border.

> Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionSlideInT()

**Methods**

| Signature | Description |
| --- | --- |
| action() → `cc.MoveBy` | returns the action that will be performed by the incoming and outgoing scene |
| ctor(t: `number`, scene: `cc.Scene`) → `any` | Constructor of TransitionSlideInT |
| initScenes() → `any` | initializes the scenes |

## `cc.TransitionSplitCols`

The odd columns goes upwards while the even columns goes downwards.

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionSplitCols(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| action() → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionSplitCols |
| easeActionWithAction(action: `cc.ActionInterval`) → `cc.EaseInOut` | — |
| onEnter() → `any` | custom on enter |
| onExit() → `any` | — |
| visit() → `any` | — |

## `cc.TransitionSplitRows`

The odd rows goes to the left while the even rows goes to the right.

> Inherits from `cc.TransitionSplitCols` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionSplitRows(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| action() → `*` | — |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionSplitRows |

## `cc.TransitionTurnOffTiles`

Turn off the tiles of the outgoing scene in random order

> Inherits from `cc.TransitionScene` · Defined in `src/cocos2d/transitions/CCTransition.js`

**Constructor**:new cc.TransitionTurnOffTiles(t: `number`, scene: `cc.Scene`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(t?: `any`, scene?: `any`) → `any` | Constructor of TransitionCrossFade |
| easeActionWithAction(action: `cc.ActionInterval`) → `cc.ActionInterval` | — |
| onEnter() → `any` | custom on enter |
| visit() → `any` | — |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.TransitionCrossFade.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionCrossFade` | Cross fades two scenes using the cc.RenderTexture object. **Deprecated**:since v3.0,please use new cc.TransitionCrossFade(t, scene) instead. |
| cc.TransitionFade.create(t: `number`, scene: `cc.Scene`, color: `cc.Color`) → `cc.TransitionFade` | Fade out the outgoing scene and then fade in the incoming scene. **Deprecated**:since v3.0,please use new cc.TransitionFade(time,scene,color) instead. |
| cc.TransitionFadeBL.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionFadeBL` | Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner. **Deprecated**:since v3.0,please use new cc.TransitionFadeBL(t, scene); |
| cc.TransitionFadeDown.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionFadeDown` | Fade the tiles of the outgoing scene from the top to the bottom. **Deprecated**:since v3.0,please use new cc.TransitionFadeDown(t, scene) instead. |
| cc.TransitionFadeTR.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionFadeTR` | Fade the tiles of the outgoing scene from the left-bottom corner the to top-right corner. **Deprecated**:since v3.0 please use new cc.TransitionFadeTR(t, scene) instead. |
| cc.TransitionFadeUp.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionFadeUp` | Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner. **Deprecated**:since v3.0,please use new cc.TransitionFadeUp(t, scene) instead. |
| cc.TransitionJumpZoom.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionJumpZoom` | creates a scene transition that zooms then jump across the screen, the same for the incoming scene **Deprecated**:since v3.0,please use new cc.TransitionJumpZoom(t, scene); |
| cc.TransitionMoveInB.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionMoveInB` | create a scene transition that Move in from to the bottom the incoming scene. **Deprecated**:since v3.0,please use new cc.TransitionMoveInB(t, scene) instead |
| cc.TransitionMoveInL.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionMoveInL` | creates an action that Move in from to the left the incoming scene. **Deprecated**:since v3.0,please use new cc.TransitionMoveInL(t, scene) instead |
| cc.TransitionMoveInR.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionMoveInR` | create a scene transition that Move in from to the right the incoming scene. **Deprecated**:since v3.0,please use new cc.TransitionMoveInR(t, scene) instead |
| cc.TransitionMoveInT.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionMoveInT` | Move in from to the top the incoming scene. **Deprecated**:since v3.0,please use new cc.TransitionMoveInT(t, scene) instead |
| cc.TransitionPageTurn.create(t: `number`, scene: `cc.Scene`, backwards: `boolean`) → `cc.TransitionPageTurn` | Creates a base transition with duration and incoming scene. **Deprecated**:since v3.0,please use new cc.TransitionPageTurn(t, scene, backwards) instead. |
| cc.TransitionProgress.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgress` | create a cc.TransitionProgress object **Deprecated**:since v3.0,please use new cc.TransitionProgress(t, scene) instead. |
| cc.TransitionProgressHorizontal.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressHorizontal` | create a cc.TransitionProgressHorizontal object **Deprecated**:since v3.0,please use new cc.TransitionProgressHorizontal(t, scene) instead. |
| cc.TransitionProgressInOut.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressInOut` | create a cc.TransitionProgressInOut object |
| cc.TransitionProgressOutIn.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressOutIn` | create a cc.TransitionProgressOutIn object |
| cc.TransitionProgressRadialCCW.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressRadialCCW` | create a cc.TransitionProgressRadialCCW object **Deprecated**:since v3.0,please use new cc.TransitionProgressRadialCCW(t, scene) instead. |
| cc.TransitionProgressRadialCW.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressRadialCW` | create a cc.TransitionProgressRadialCW object **Deprecated**:since v3.0,please use cc.TransitionProgressRadialCW(t, scene) instead. |
| cc.TransitionProgressVertical.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionProgressVertical` | create a cc.TransitionProgressVertical object **Deprecated**:since v3.0,please use new cc.TransitionProgressVertical(t, scene) instead. |
| cc.TransitionRotoZoom.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionRotoZoom` | Creates a Transition rotation and zoom **Deprecated**:since v3.0,please use new cc.TransitionRotoZoom(t, scene) instead |
| cc.TransitionScene.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionScene \| Null` | creates a base transition with duration and incoming scene **Deprecated**:since v3.0, please use new cc.TransitionScene(t,scene) instead |
| cc.TransitionSceneOriented.create(t: `number`, scene: `cc.Scene`, orientation: `cc.TRANSITION_ORIENTATION_LEFT_OVER \| cc.TRANSITION_ORIENTATION_RIGHT_OVER \| cc.TRANSITION_ORIENTATION_UP_OVER \| cc.TRANSITION_ORIENTATION_DOWN_OVER`) → `cc.TransitionSceneOriented` | creates a base transition with duration and incoming scene **Deprecated**:since v3.0 ,please use new cc.TransitionSceneOriented(t, scene, orientation) instead. |
| cc.TransitionShrinkGrow.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionShrinkGrow` | Shrink the outgoing scene while grow the incoming scene **Deprecated**:since v3.0,please use new cc.TransitionShrinkGrow(t, scene) instead. |
| cc.TransitionSlideInB.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSlideInB` | create a Slide in the incoming scene from the bottom border. **Deprecated**:since v3.0,please use new cc.TransitionSlideInB(t, scene) instead. |
| cc.TransitionSlideInL.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSlideInL` | create a transition that a new scene is slided from left **Deprecated**:since v3.0,please use new cc.TransitionSlideInL(t, scene) instead |
| cc.TransitionSlideInR.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSlideInR` | create Slide in the incoming scene from the right border. **Deprecated**:since v3.0,please use new cc.TransitionSlideInR(t, scene) instead |
| cc.TransitionSlideInT.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSlideInT` | create a Slide in the incoming scene from the top border. **Deprecated**:since v3.0,please use new cc.TransitionSlideInT(t, scene) instead. |
| cc.TransitionSplitCols.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSplitCols` | The odd columns goes upwards while the even columns goes downwards. **Deprecated**:since v3.0,please use new cc.TransitionSplitCols(t, scene) instead. |
| cc.TransitionSplitRows.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionSplitRows` | The odd rows goes to the left while the even rows goes to the right. **Deprecated**:since v3.0,please use new cc.TransitionSplitRows(t, scene) instead. |
| cc.TransitionTurnOffTiles.create(t: `number`, scene: `cc.Scene`) → `cc.TransitionTurnOffTiles` | Turn off the tiles of the outgoing scene in random order **Deprecated**:since v3.0,please use new cc.TransitionTurnOffTiles(t, scene) instead. |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.ADJUST_FACTOR` | `number` | The adjust factor is needed to prevent issue #442 |
| `cc.SCENE_FADE` | `number` | A tag constant for identifying fade scenes |
| `cc.SCENE_RADIAL` | `number` | tag for scene redial |
| `cc.TRANSITION_ORIENTATION_DOWN_OVER` | `number` | vertical orientation type where the Bottom is nearer |
| `cc.TRANSITION_ORIENTATION_LEFT_OVER` | `number` | horizontal orientation Type where the Left is nearer |
| `cc.TRANSITION_ORIENTATION_RIGHT_OVER` | `number` | horizontal orientation type where the Right is nearer |
| `cc.TRANSITION_ORIENTATION_UP_OVER` | `number` | vertical orientation type where the Up is nearer |
