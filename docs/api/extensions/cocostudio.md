# CocosStudio

Source: `src/extensions/cocostudio/` · classes 79 · functions 98 · constants / vars 152

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.Component](#cccomponent) | `cc.Class` | The base class of component in CocoStudio |
| [cc.ComponentContainer](#cccomponentcontainer) | `cc.Class` | The component container for Cocostudio, it has some components. |
| [ccs._parser](#ccs_parser) | `cc.Class` | — |
| [ccs.ActionFadeFrame](#ccsactionfadeframe) | `ccs.ActionFrame` | The Cocostudio's fade action frame. |
| [ccs.ActionFrame](#ccsactionframe) | `ccs.Class` | The action frame of Cocostudio. It's the base class of ccs.ActionMoveFrame, ccs.ActionScaleFrame etc. |
| [ccs.actionManager](#ccsactionmanager) | `—` | Base singleton object for ccs.ActionManager. |
| [ccs.ActionMoveFrame](#ccsactionmoveframe) | `ccs.ActionFrame` | The Cocostudio's move action frame. |
| [ccs.ActionNode](#ccsactionnode) | `ccs.Class` | The Cocostudio's action node, it contains action target, action frame list and current frame index. it can be play action by calling playAciton. |
| [ccs.ActionObject](#ccsactionobject) | `ccs.Class` | The Cocostudio's action object. |
| [ccs.ActionRotationFrame](#ccsactionrotationframe) | `ccs.ActionFrame` | The Cocostudio's rotation action frame. |
| [ccs.ActionScaleFrame](#ccsactionscaleframe) | `ccs.ActionFrame` | The Cocostudio's scale action frame |
| [ccs.ActionTimeline](#ccsactiontimeline) | `cc.Action` | ActionTimeline |
| [ccs.ActionTimelineData](#ccsactiontimelinedata) | `ccs.Class` | ActionTimelineData |
| [ccs.ActionTintFrame](#ccsactiontintframe) | `ccs.ActionFrame` | The Cocostudio's tint action frame. |
| [ccs.AlphaFrame](#ccsalphaframe) | `ccs.Frame` | Alpha frame |
| [ccs.AnchorPointFrame](#ccsanchorpointframe) | `ccs.Frame` | AnchorPoint frame |
| [ccs.AnimationData](#ccsanimationdata) | `ccs.Class` | — |
| [ccs.AnimationEvent](#ccsanimationevent) | `ccs.Class` | The animation event class, it has the callback, target and arguments. |
| [ccs.Armature](#ccsarmature) | `ccs.Node` | The main class of Armature, it plays armature animation, manages and updates bones' state. |
| [ccs.ArmatureAnimation](#ccsarmatureanimation) | `ccs.ProcessBase` | The Animation class for Armature, it plays armature animation, and controls speed scale and manages animation frame. |
| [ccs.ArmatureData](#ccsarmaturedata) | `ccs.Class` | — |
| [ccs.armatureDataManager](#ccsarmaturedatamanager) | `—` | ccs.armatureDataManager is a singleton object which format and manage armature configuration and armature animation |
| [ccs.ArmatureDisplayData](#ccsarmaturedisplaydata) | `ccs.DisplayData` | The armature display data class |
| [ccs.ArmatureMovementDispatcher](#ccsarmaturemovementdispatcher) | `ccs.Class` | The armature movement dispatcher for trigger manager. |
| [ccs.BaseData](#ccsbasedata) | `ccs.Class` | — |
| [ccs.BaseTriggerAction](#ccsbasetriggeraction) | `ccs.Class` | The base class of trigger action |
| [ccs.BaseTriggerCondition](#ccsbasetriggercondition) | `ccs.Class` | The base class of trigger condition. |
| [ccs.BatchNode](#ccsbatchnode) | `cc.Node` | A batchNode to Armature |
| [ccs.BlendFuncFrame](#ccsblendfuncframe) | `ccs.Frame` | — |
| [ccs.Bone](#ccsbone) | `ccs.Node` | The Bone of Armature, it has bone data, display manager and transform data for armature. |
| [ccs.BoneData](#ccsbonedata) | `ccs.BaseData` | — |
| [ccs.BoneNode](#ccsbonenode) | `—` | BoneNode |
| [ccs.ColliderBody](#ccscolliderbody) | `ccs.Class` | Base class for ccs.ColliderBody |
| [ccs.ColliderDetector](#ccscolliderdetector) | `ccs.Class` | Base class for ccs.ColliderDetector |
| [ccs.ColliderFilter](#ccscolliderfilter) | `ccs.Class` | Base class for ccs.ColliderFilter |
| [ccs.ColorFrame](#ccscolorframe) | `ccs.Frame` | Color frame |
| [ccs.ComAttribute](#ccscomattribute) | `ccs.Component` | The attribute component for Cocostudio. |
| [ccs.ComAudio](#ccscomaudio) | `ccs.Component` | The audio component for Cocostudio. |
| [ccs.ComController](#ccscomcontroller) | `ccs.Component` | The controller component for Cocostudio. |
| [ccs.ComExtensionData](#ccscomextensiondata) | `ccs.Component` | — |
| [ccs.ComRender](#ccscomrender) | `ccs.Component` | The render component for Cocostudio. |
| [ccs.ContourData](#ccscontourdata) | `—` | The Contour data information of Cocos Armature. |
| [ccs.ContourVertex2](#ccscontourvertex2) | `—` | contour vertex |
| [ccs.dataReaderHelper](#ccsdatareaderhelper) | `—` | ccs.dataReaderHelper is a singleton object for reading CocoStudio data |
| [ccs.DecorativeDisplay](#ccsdecorativedisplay) | `ccs.Class` | Decorative a display node for Cocos Armature |
| [ccs.DisplayData](#ccsdisplaydata) | `ccs.Class` | The class use for save display data. |
| [ccs.DisplayManager](#ccsdisplaymanager) | `cc.Class` | The display manager for CocoStudio Armature bone. |
| [ccs.EventFrame](#ccseventframe) | `ccs.Frame` | Event frame |
| [ccs.Frame](#ccsframe) | `—` | Timeline Frame. |
| [ccs.FrameData](#ccsframedata) | `ccs.BaseData` | FrameData saved the frame data needed for armature animation in this Armature. |
| [ccs.FrameEvent](#ccsframeevent) | `—` | The frame event class for Armature. |
| [ccs.InnerActionFrame](#ccsinneractionframe) | `ccs.Frame` | Inner action frame |
| [ccs.MovementBoneData](#ccsmovementbonedata) | `ccs.Class` | MovementBoneData saved the name, delay, frame list of Bone's movement. |
| [ccs.MovementData](#ccsmovementdata) | `—` | The movement data information of Cocos Armature. |
| [ccs.MovementEvent](#ccsmovementevent) | `—` | The movement event class for Armature. |
| [ccs.objectFactory](#ccsobjectfactory) | `—` | The singleton object that creating object factory, it creates object with class name, and manager the type mapping. |
| [ccs.ParticleDisplayData](#ccsparticledisplaydata) | `ccs.DisplayData` | The particle display data class. |
| [ccs.PositionFrame](#ccspositionframe) | `ccs.Frame` | Position frame |
| [ccs.ProcessBase](#ccsprocessbase) | `ccs.Class` | The Base Process class for Cocostudio. |
| [ccs.RelativeData](#ccsrelativedata) | `—` | RelativeData uses to save plist files, armature files, animations and textures for armature data manager. |
| [ccs.RotationFrame](#ccsrotationframe) | `ccs.Frame` | Rotation Frame |
| [ccs.RotationSkewFrame](#ccsrotationskewframe) | `ccs.SkewFrame` | Rotation skew frame |
| [ccs.ScaleFrame](#ccsscaleframe) | `—` | Scale frame |
| [ccs.SkeletonNode](#ccsskeletonnode) | `—` | SkeletonNode |
| [ccs.SkewFrame](#ccsskewframe) | `ccs.Frame` | Skew frame |
| [ccs.Skin](#ccsskin) | `ccs.Sprite` | ccs.Bone uses ccs.Skin to displays on screen. |
| [ccs.SpriteDisplayData](#ccsspritedisplaydata) | `ccs.DisplayData` | The sprite display data class. |
| [ccs.spriteFrameCacheHelper](#ccsspriteframecachehelper) | `—` | ccs.spriteFrameCacheHelper is a singleton object, it's a sprite frame cache helper |
| [ccs.TextureData](#ccstexturedata) | `—` | The texture data information of Cocos Armature |
| [ccs.TextureFrame](#ccstextureframe) | `ccs.Frame` | Texture frame |
| [ccs.Timeline](#ccstimeline) | `ccs.Class` | timeline object |
| [ccs.TInfo](#ccstinfo) | `ccs.Class` | — |
| [ccs.TransformHelp](#ccstransformhelp) | `ccs.Class` | — |
| [ccs.triggerManager](#ccstriggermanager) | `—` | The trigger manager of Cocostudio |
| [ccs.TriggerObj](#ccstriggerobj) | `ccs.Class` | The trigger object of Cocostudio. |
| [ccs.Tween](#ccstween) | `ccs.ProcessBase` | The tween class for Armature. |
| [ccs.TweenFunction](#ccstweenfunction) | `ccs.Class` | — |
| [ccs.VisibleFrame](#ccsvisibleframe) | `ccs.Frame` | Visible frame |
| [ccs.ZOrderFrame](#ccszorderframe) | `ccs.Frame` | zOrder frame |

## `cc.Component`

The base class of component in CocoStudio

> Inherits from `cc.Class` · Defined in `src/extensions/cocostudio/components/CCComponent.js`

**Constructor**:new cc.Component()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of cc.Component |
| getName() → `string` | Returns the name of cc.Component. |
| getOwner() → `*` | Returns the owner of cc.Component. |
| init() → `boolean` | Initializes a cc.Component. |
| isEnabled() → `boolean` | Returns component whether is enabled. |
| onEnter() → `any` | The callback when a component enter stage. |
| onExit() → `any` | The callback when a component exit stage. |
| serialize(reader: `any`) → `any` | Serialize a component object. |
| setEnabled(enable: `any`) → `any` | Sets component whether is enabled. |
| setName(name: `string`) → `any` | Sets the name to cc.Component. |
| setOwner(owner: `any`) → `any` | Sets the owner to cc.Component. |
| update(delta: `any`) → `any` | The callback per every frame if it schedules update. |

## `cc.ComponentContainer`

The component container for Cocostudio, it has some components.

> Inherits from `cc.Class` · Defined in `src/extensions/cocostudio/components/CCComponentContainer.js`

**Constructor**:new cc.ComponentContainer()

**Methods**

| Signature | Description |
| --- | --- |
| add(component: `cc.Component`) → `boolean` | Adds a component to container |
| ctor(node: `any`) → `any` | Construction of cc.ComponentContainer |
| getComponent(name: `any`) → `*` | Gets component by name. |
| isEmpty() → `boolean` | Returns the container whether is empty. |
| remove(name: `string \| cc.Component`) → `boolean` | Removes component from container by name or component object. |
| removeAll() → `any` | Removes all components of container. |
| visit(delta: `number`) → `any` | Visit callback by director. it calls every frame. |

## `ccs._parser`

> Inherits from `cc.Class` · Defined in `src/extensions/cocostudio/loader/load.js`

**Constructor**:new ccs._parser()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| deferred(json: `any`, resourcePath: `any`, node: `any`, file: `any`) → `any` | — |
| getClass(json: `any`) → `any` | — |
| getNodeJson(json: `any`) → `any` | — |
| parse(file: `any`, json: `any`, resourcePath: `any`) → `any` | — |
| parseNode(json: `any`, resourcePath: `any`) → `any` | — |
| pretreatment(json: `any`, resourcePath: `any`, file: `any`) → `any` | — |
| registerParser(widget: `any`, parse: `any`) → `any` | — |

## `ccs.ActionFadeFrame`

The Cocostudio's fade action frame.

> Inherits from `ccs.ActionFrame` · Defined in `src/extensions/cocostudio/action/CCActionFrame.js`

**Constructor**:new ccs.ActionFadeFrame()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ActionFadeFrame |
| getAction(duration?: `any`) → `any` | Returns a fade action with easing. |
| getOpacity() → `number` | Returns the fade action opacity. |
| setOpacity(opacity: `number`) → `any` | Changes the fade action opacity. |

## `ccs.ActionFrame`

The action frame of Cocostudio. It's the base class of ccs.ActionMoveFrame, ccs.ActionScaleFrame etc.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/action/CCActionFrame.js`

**Constructor**:new ccs.ActionFrame()

**Properties**

| Signature | Description |
| --- | --- |
| easingType: `number` | easing type of ccs.ActionFrame |
| frameIndex: `number` | frame index of ccs.ActionFrame |
| frameType: `number` | frame type of ccs.ActionFrame |
| time: `number` | time of ccs.ActionFrame |

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The constructor of cc.ActionFrame. |
| getAction(duration: `number`, srcFrame: `ccs.ActionFrame`) → `null` | Returns the action of ActionFrame. its subClass need override it. |
| setEasingParameter(parameter: `any[]`) → `any` | Sets the easing parameter to action frame. |
| setEasingType(easingType: `number`) → `any` | Sets the easing type to ccs.ActionFrame |

## `ccs.actionManager`

Base singleton object for ccs.ActionManager.

> Defined in `src/extensions/cocostudio/action/CCActionManager.js`

**Methods**

| Signature | Description |
| --- | --- |
| clear() → `any` | Clear data: Release all actions. |
| getActionByName(jsonName: `string`, actionName: `string`) → `ccs.ActionObject` | Gets an actionObject with a name. |
| initWithDictionary(jsonName: `string`, dic: `any`, root: `any`) → `any` | Init properties with json dictionary |
| playActionByName(jsonName: `string`, actionName: `string`, fun: `cc.CallFunc`) → `any` | Play an Action with a name. |
| releaseActions() → `any` | Release all actions. |
| stopActionByName(jsonName: `string`, actionName: `string`) → `any` | Stop an Action with a name. |

## `ccs.ActionMoveFrame`

The Cocostudio's move action frame.

> Inherits from `ccs.ActionFrame` · Defined in `src/extensions/cocostudio/action/CCActionFrame.js`

**Constructor**:new ccs.ActionMoveFrame()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ActionMoveFrame |
| getAction(duration?: `any`) → `any` | Returns the CCAction of ActionFrame. |
| getPosition() → `cc.Point` | Returns the move action position. |
| setPosition(pos: `cc.Point \| number`, y: `number`) → `any` | Changes the move action position. |

## `ccs.ActionNode`

The Cocostudio's action node, it contains action target, action frame list and current frame index. it can be play action by calling playAciton.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/action/CCActionNode.js`

**Constructor**:new ccs.ActionNode()

**Methods**

| Signature | Description |
| --- | --- |
| addFrame(frame: `ccs.ActionFrame`) → `any` | Pushes back an ActionFrame to ccs.ActionNode. |
| clearAllFrame() → `any` | Removes all ActionFrames from ccs.ActionNode. |
| ctor() → `any` | Construction of ccs.ActionNode |
| deleteFrame(frame: `ccs.ActionFrame`) → `any` | Removes an ActionFrame from ccs.ActionNode. |
| getActionNode() → `cc.Node` | Returns the target node of ccs.ActionNode |
| getActionTag() → `number` | Returns the tag of ccs.ActionNode |
| getFirstFrameIndex() → `number` | Returns index of first ActionFrame. |
| getLastFrameIndex() → `number` | Returns the index of last ccs.ActionFrame. |
| getObject() → `*` | Returns node which will run a action. |
| getUnitTime() → `number` | Returns the time interval of frame. |
| initWithDictionary(dic: `any`, root: `any`) → `any` | Init properties with a json dictionary |
| insertFrame(index: `number`, frame: `ccs.ActionFrame`) → `any` | Inserts an ActionFrame to ccs.ActionNode. |
| isActionDoneOnce() → `boolean` | Returns if the action is done once time. |
| playAction(fun: `cc.CallFunc`) → `any` | Plays ccs.ActionNode's action. |
| setActionTag(tag: `number`) → `any` | Sets tag to ccs.ActionNode |
| setObject(node: `any`) → `any` | Sets node which will run a action. |
| setUnitTime(time: `number`) → `any` | Sets the time interval of frame. |
| stopAction() → `any` | Stops action. |
| updateActionToTimeLine(time: `number`) → `boolean` | Updates action states to some time. |

## `ccs.ActionObject`

The Cocostudio's action object.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/action/CCActionObject.js`

**Constructor**:new ccs.ActionObject()

**Methods**

| Signature | Description |
| --- | --- |
| addActionNode(node: `ccs.ActionNode`) → `any` | Adds a ActionNode to play the action. |
| ctor() → `any` | Construction of ccs.ActionObject. |
| getCurrentTime() → `number` | Returns the current time of frame. |
| getLoop() → `boolean` | Returns if the action will loop play. |
| getName() → `string` | Returns name fo ccs.ActionObject |
| getTotalTime() → `number` | Returns the total time of frame. |
| getUnitTime() → `number` | Returns the time interval of frame. |
| initWithDictionary(dic: `any`, root: `any`) → `any` | Init properties with a json dictionary |
| isPlaying() → `boolean` | Returns if the action is playing. |
| pause() → `any` | Pauses the action. |
| play(fun?: `cc.CallFunc`) → `any` | Plays the action. |
| removeActionNode(node: `ccs.ActionNode`) → `any` | Removes a ActionNode which play the action. |
| setCurrentTime(time: `number`) → `any` | Sets the current time of frame. |
| setLoop(loop: `boolean`) → `any` | Sets if the action will loop play. |
| setName(name: `string`) → `any` | Sets name to ccs.ActionObject |
| setUnitTime(time: `number`) → `any` | Sets the time interval of frame. |
| simulationActionUpdate(dt: `number`) → `any` | scheduler update function |
| stop() → `any` | Stop the action. |
| updateToFrameByTime(time: `any`) → `any` | Updates frame by time. |

## `ccs.ActionRotationFrame`

The Cocostudio's rotation action frame.

> Inherits from `ccs.ActionFrame` · Defined in `src/extensions/cocostudio/action/CCActionFrame.js`

**Constructor**:new ccs.ActionRotationFrame()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ActionRotationFrame |
| getAction(duration?: `any`, srcFrame?: `any`) → `any` | Returns the CCAction of ActionFrame. |
| getRotation() → `number` | Returns the rotate action rotation. |
| setRotation(rotation: `number`) → `any` | Changes rotate action rotation. |

## `ccs.ActionScaleFrame`

The Cocostudio's scale action frame

> Inherits from `ccs.ActionFrame` · Defined in `src/extensions/cocostudio/action/CCActionFrame.js`

**Constructor**:new ccs.ActionScaleFrame()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ActionScaleFrame |
| getAction(duration?: `any`) → `any` | Returns the action of ActionFrame. |
| getScaleX() → `number` | Returns the scale action scaleX. |
| getScaleY() → `number` | Returns the scale action scaleY. |
| setScaleX(scaleX: `number`) → `any` | Changes the scale action scaleX. |
| setScaleY(scaleY: `number`) → `any` | Changes the scale action scaleY. |

## `ccs.ActionTimeline`

ActionTimeline

> Inherits from `cc.Action` · Defined in `src/extensions/cocostudio/timeline/ActionTimeline.js`

**Constructor**:new ccs.ActionTimeline()

**Methods**

| Signature | Description |
| --- | --- |
| addAnimationInfo(info: `any`) → `any` | Add animationInfo |
| addTimeline(timeline: `ccs.Timeline`) → `any` | add Timeline to ActionTimeline |
| clearFrameEventCallFunc() → `any` | remove event |
| clearLastFrameCallFunc() → `any` | — |
| clone() → `any` | Clone this timeline |
| ctor() → `any` | — |
| getAnimationInfo(name: `any`) → `any` | — |
| getCurrentFrame() → `number` | Get current frame. |
| getDuration() → `number` | Get current animation duration. |
| getEndFrame() → `number` | End frame of this action. |
| getStartFrame() → `number` | Start frame index of this action |
| getTimelines() → `array \| null` | Gets the timeline list |
| getTimeSpeed() → `number` | Get current animation speed. |
| gotoFrameAndPause(startIndex: `startIndex`) → `any` | Goto the specified frame index, and pause at this index. |
| gotoFrameAndPlay(startIndex: `startIndex`, endIndex: `[endIndex=]`, currentFrameIndex: `[currentFrameIndex=]`, loop: `[loop=]`) → `any` | Goto the specified frame index, and start playing from this index. |
| init() → `any` | — |
| isAnimationInfoExists(name: `any`) → `any` | — |
| isDone() → `any` | Whether or not complete |
| isPlaying() → `any` | Whether or not Action is playing. |
| pause() → `any` | Pause the animation. |
| play(name: `string`, loop: `boolean`) → `any` | — |
| removeAnimationInfo(name: `string`) → `any` | Remove animationInfo |
| removeTimeline(timeline: `ccs.Timeline`) → `any` | remove Timeline to ActionTimeline |
| resume() → `any` | Resume the animation. |
| reverse() → `null` | Reverse is not defined; |
| setCurrentFrame(frameIndex: `any`) → `any` | Set current frame index, this will cause action plays to this frame. |
| setDuration(duration: `number`) → `any` | duration of the whole action |
| setFrameEventCallFunc(listener: `function`) → `any` | Set the Frame event |
| setLastFrameCallFunc(listener: `any`) → `any` | — |
| setTimeSpeed(speed: `number`) → `any` | Set the animation speed, this will speed up or slow down the speed. |
| startWithTarget(target: `cc.Node`) → `any` | start with node. |
| step(delta?: `any`) → `any` | Stepping of this time line. |

## `ccs.ActionTimelineData`

ActionTimelineData

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/timeline/ActionTimeline.js`

**Constructor**:new ccs.ActionTimelineData()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(actionTag: `any`) → `any` | — |
| getActionTag() → `any` | Gets the action tag. |
| setActionTag(actionTag: `number`) → `any` | Set the action tag. |

## `ccs.ActionTintFrame`

The Cocostudio's tint action frame.

> Inherits from `ccs.ActionFrame` · Defined in `src/extensions/cocostudio/action/CCActionFrame.js`

**Constructor**:new ccs.ActionTintFrame()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ActionTintFrame |
| getAction(duration?: `any`) → `any` | Returns a tint action with easing. |
| getColor() → `cc.Color` | Returns the color of tint action. |
| setColor(color: `cc.Color`) → `any` | Changes the tint action color. |

## `ccs.AlphaFrame`

Alpha frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.AlphaFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | — |
| ctor() → `any` | — |
| getAlpha() → `number` | Gets the alpha |
| onEnter(nextFrame?: `any`) → `any` | — |
| setAlpha(alpha: `number`) → `any` | Set the alpha |

## `ccs.AnchorPointFrame`

AnchorPoint frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.AnchorPointFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| getAnchorPoint() → `cc.p` | Gets the anchor point |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setAnchorPoint(point: `cc.p`) → `any` | Set the anchor point |

## `ccs.AnimationData`

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.AnimationData()

**Properties**

| Signature | Description |
| --- | --- |
| movementDataDic: `any` | — |
| movementNames: `any` | — |
| name: `any` | — |

**Methods**

| Signature | Description |
| --- | --- |
| addMovement(moveData: `ccs.MovementData`) → `any` | adds movement data to the movement data dictionary |
| getMovement(moveName: `string`) → `ccs.MovementData` | gets movement data from movement data dictionary |
| getMovementCount() → `number` | gets the count of movement data dictionary |

## `ccs.AnimationEvent`

The animation event class, it has the callback, target and arguments.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js`

**Constructor**:new ccs.AnimationEvent()

**Methods**

| Signature | Description |
| --- | --- |
| call() → `any` | — |
| ctor(callFunc: `function`, target: `object`, data?: `object`) → `any` | Constructor of ccs.AnimationEvent |
| setArguments(args: `any`) → `any` | — |

## `ccs.Armature`

The main class of Armature, it plays armature animation, manages and updates bones' state.

> Inherits from `ccs.Node` · Defined in `src/extensions/cocostudio/armature/CCArmature.js`

**Constructor**:new ccs.Armature()

**Properties**

| Signature | Description |
| --- | --- |
| animation: `ccs.ArmatureAnimation` | The animation |
| armatureData: `ccs.ArmatureData` | The armature data |
| batchNode: `cc.SpriteBatchNode` | The batch node of the armature |
| body: `any` | The body of the armature |
| colliderFilter: `ccs.ColliderFilter` | The collider filter of the armature |
| name: `string` | The name of the armature |
| parentBone: `ccs.Bone` | The parent bone of the armature node |
| version: `number` | The version |

**Methods**

| Signature | Description |
| --- | --- |
| addBone(bone: `ccs.Bone`, parentName: `string`) → `any` | Add a Bone to this Armature |
| addChild(child: `any`, localZOrder: `any`, tag: `any`) → `any` | — |
| changeBoneParent(bone: `ccs.Bone`, parentName: `string`) → `any` | Change a bone's parent with the specified parent name. |
| createBone(boneName: `string`) → `ccs.Bone` | create a bone with name |
| ctor(name: `string`, parentBone: `ccs.Bone`) → `any` | Create a armature node. |
| drawContour() → `any` | draw contour |
| getAnimation() → `ccs.ArmatureAnimation` | Gets the animation of this Armature. |
| getArmatureData() → `ccs.ArmatureData` | Returns the armatureData of ccs.Armature |
| getArmatureTransformDirty() → `boolean` | armatureTransformDirty getter |
| getBatchNode() → `any` | — |
| getBlendFunc() → `cc.BlendFunc` | Returns the blendFunc of ccs.Armature |
| getBody() → `any` | — |
| getBone(name: `string`) → `ccs.Bone` | Gets a bone with the specified name |
| getBoneAtPoint(x: `number`, y: `number`) → `ccs.Bone` | when bone contain the point ,then return it. |
| getBoneDic() → `any` | Get CCArmature's bone dictionary |
| getBoundingBox() → `cc.Rect` | This boundingBox will calculate all bones' boundingBox every time |
| getOffsetPoints() → `any` | — |
| getParentBone() → `ccs.Bone` | Return parent bone of ccs.Armature. |
| getShapeList() → `any` | — |
| getVersion() → `number` | version getter |
| init(name?: `string`, parentBone?: `ccs.Bone`) → `boolean` | Initializes a CCArmature with the specified name and CCBone |
| onEnter() → `any` | The callback when ccs.Armature enter stage. |
| onExit() → `any` | The callback when ccs.Armature exit stage. |
| removeBone(bone: `ccs.Bone`, recursion: `boolean`) → `any` | Remove a bone with the specified name. If recursion it will also remove child Bone recursively. |
| setAnimation(animation: `ccs.ArmatureAnimation`) → `any` | Sets animation to this Armature |
| setArmatureData(armatureData: `ccs.ArmatureData`) → `any` | Sets armatureData to this Armature |
| setBatchNode(batchNode: `any`) → `any` | — |
| setBlendFunc(blendFunc: `cc.BlendFunc \| number`, dst?: `number`) → `any` | Sets the blendFunc to ccs.Armature |
| setBody(body: `any`) → `any` | — |
| setColliderFilter(filter: `ccs.ColliderFilter`) → `any` | set collider filter |
| setParentBone(parentBone: `ccs.Bone`) → `any` | Sets parent bone of this Armature |
| setVersion(version: `number`) → `any` | version setter |
| update(dt: `number`) → `any` | The update callback of ccs.Armature, it updates animation's state and updates bone's state. |
| updateOffsetPoint() → `any` | Set contentSize and Calculate anchor point. |
| visit(parent: `any`) → `any` | — |

## `ccs.ArmatureAnimation`

The Animation class for Armature, it plays armature animation, and controls speed scale and manages animation frame.

> Inherits from `ccs.ProcessBase` · Defined in `src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js`

**Constructor**:new ccs.ArmatureAnimation(armature?: `ccs.Armature`)

**Properties**

| Signature | Description |
| --- | --- |
| animationData: `ccs.AnimationData` | Animation data |
| animationScale: `number` | Animation play speed scale |
| ignoreFrameEvent: `boolean` | Indicate whether the frame event is ignored |
| speedScale: `number` | Animation play speed scale |
| userObject: `any` | User custom object |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(armature?: `any`) → `any` | — |
| frameEvent(bone: `ccs.Bone`, frameEventName: `string`, originFrameIndex: `number`, currentFrameIndex: `number`) → `any` | Emits a frame event |
| getAnimationData() → `ccs.AnimationData` | Returns animation data of animation. |
| getAnimationScale() → `number` | Returns animation play speed scale. **Deprecated**:since v3.0, please use getSpeedScale instead. |
| getCurrentMovementID() → `string` | Returns the Id of current movement |
| getMovementCount() → `number` | Returns the length of armature's movements |
| getSpeedScale() → `number` | Returns animation play speed scale. |
| getUserObject() → `any` | Returns the user object of animation. |
| gotoAndPause(frameIndex: `number`) → `any` | Goes to specified frame and pauses current movement. |
| gotoAndPlay(frameIndex: `number`) → `any` | — |
| init(armature: `ccs.Armature`) → `boolean` | Initializes with an armature object |
| isIgnoreFrameEvent() → `boolean` | Determines if the frame event is ignored |
| movementEvent(armature: `ccs.Armature`, movementType: `number`, movementID: `string`) → `any` | Emits a movement event |
| pause() → `any` | Pauses armature animation. |
| play(animationName?: `any`, durationTo?: `any`, loop?: `any`) → `any` | play animation by animation name. |
| playByIndex(animationIndex: `number`, durationTo: `number`, durationTween: `number`, loop: `number`, tweenEasing?: `number`) → `any` | Plays animation with index, the other param is the same to play. **Deprecated**:since v3.0, please use playWithIndex instead. |
| playWithIndex(animationIndex: `number \| any[]`, durationTo: `number`, loop: `number`) → `any` | Plays animation with index, the other param is the same to play. |
| playWithIndexes(movementIndexes: `any[]`, durationTo: `number`, loop: `boolean`) → `any` | Plays animation by indexes |
| playWithNames(movementNames: `any[]`, durationTo: `number`, loop: `boolean`) → `any` | Plays animation with names |
| resume() → `any` | Resumes armature animation. |
| setAnimationData(data: `ccs.AnimationData`) → `any` | Sets animation data to animation. |
| setAnimationScale(animationScale: `number`) → `any` | Sets animation play speed scale. **Deprecated**:since v3.0, please use setSpeedScale instead. |
| setFrameEventCallFunc(callFunc: `function`, target: `any`) → `any` | Sets frame event callback to animation. |
| setMovementEventCallFunc(callFunc: `function`, target: `any`) → `any` | Sets movement event callback to animation. |
| setSpeedScale(speedScale: `number`) → `any` | Sets animation play speed scale. |
| setUserObject(userObject: `any`) → `any` | Sets user object to animation. |
| stop() → `any` | Stops armature animation. |
| update(dt: `number`) → `any` | Updates the state of ccs.Tween list, calls frame event's callback and calls movement event's callback. |
| updateHandler() → `any` | Updates will call this handler, you can handle your logic here |
| updateMovementList() → `any` | Updates movement list. |

## `ccs.ArmatureData`

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.ArmatureData()

**Properties**

| Signature | Description |
| --- | --- |
| boneDataDic: `any` | the bone data dictionary |
| dataVersion: `number` | the data version of armature data |
| name: `string` | the name of armature data |

**Methods**

| Signature | Description |
| --- | --- |
| addBoneData(boneData: `ccs.BoneData`) → `any` | Adds bone data to dictionary |
| ctor() → `any` | Construction of ccs.ArmatureData |
| getBoneData(boneName: `string`) → `ccs.BoneData` | Gets bone data by bone name |
| getBoneDataDic() → `any` | Gets bone data dictionary |
| init() → `boolean` | Initializes a ccs.ArmatureData |

## `ccs.armatureDataManager`

ccs.armatureDataManager is a singleton object which format and manage armature configuration and armature animation

> Defined in `src/extensions/cocostudio/armature/utils/CCArmatureDataManager.js`

**Methods**

| Signature | Description |
| --- | --- |
| addAnimationData(id: `string`, animationData: `ccs.AnimationData`, configFilePath: `any`) → `any` | Adds animation data to armature data manager. |
| addArmatureData(id: `string`, armatureData: `ccs.ArmatureData`, configFilePath: `any`) → `any` | Adds armature data |
| addArmatureFileInfo(/*imagePath: `string`, plistPath: `string`, configFilePath*/: `string`) → `any` | Adds ArmatureFileInfo, it is managed by CCArmatureDataManager. |
| addArmatureFileInfoAsync(/*imagePath: `string`, plistPath: `string`, configFilePath: `string`, selector: `Function`, target*/: `any`) → `any` | Adds ArmatureFileInfo, it is managed by CCArmatureDataManager. |
| addRelativeData(configFilePath: `string`) → `any` | Adds RelativeData of Armature data manager. |
| addSpriteFrameFromFile(plistPath: `string`, imagePath: `string`, configFilePath: `string`) → `any` | Add sprite frame to CCSpriteFrameCache, it will save display name and it's relative image name |
| addTextureData(id: `string`, textureData: `ccs.TextureData`, configFilePath: `any`) → `any` | Adds texture data to Armature data manager. |
| clear() → `any` | Clear data |
| getAnimationData(id: `string`) → `ccs.AnimationData` | Gets animationData by id |
| getAnimationDatas() → `any` | Returns animation data of Armature data manager. |
| getArmatureData(id: `string`) → `ccs.ArmatureData` | Gets armatureData by id |
| getArmatureDatas() → `any` | Returns armature Data of Armature data manager. |
| getRelativeData(configFilePath: `string`) → `ccs.RelativeData` | Gets RelativeData of Armature data manager. |
| getTextureData(id: `string`) → `ccs.TextureData` | Gets textureData by id |
| getTextureDatas() → `any` | Returns texture data of Armature data manager. |
| isAutoLoadSpriteFile() → `boolean` | Returns whether or not need auto load sprite file |
| removeAnimationData(id: `string`) → `any` | Removes animation data |
| removeArmatureData(id: `string`) → `any` | Removes armature data from armature data manager. |
| removeArmatureFileInfo(configFilePath: `string`) → `any` | Removes armature cache data by configFilePath |
| removeTextureData(id: `string`) → `any` | Removes texture data by id |

## `ccs.ArmatureDisplayData`

The armature display data class

> Inherits from `ccs.DisplayData` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.ArmatureDisplayData()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ArmatureDisplayData |

## `ccs.ArmatureMovementDispatcher`

The armature movement dispatcher for trigger manager.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/trigger/TriggerMng.js`

**Constructor**:new ccs.ArmatureMovementDispatcher()

**Methods**

| Signature | Description |
| --- | --- |
| addAnimationEventCallBack(callFunc: `function`, target?: `any \| null`) → `any` | Adds animation event callback to event animation list |
| animationEvent(armature: `ccs.Armature`, movementType: `number`, movementID: `string`) → `any` | Calls armature movement events. |
| ctor() → `any` | Constructor of ArmatureMovementDispatcher. |
| removeAnimationEventCallBack(callFunc: `function`, target?: `any \| null`) → `any` | Removes animation event callback from trigger manager. |

## `ccs.BaseData`

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.BaseData()

**Properties**

| Signature | Description |
| --- | --- |
| a: `number` | a of color |
| b: `number` | b of color |
| g: `number` | g of color |
| isUseColorInfo: `number` | is Use Color Info |
| r: `number` | r of color |
| scaleX: `number` | scaleX |
| scaleY: `number` | scaleY |
| skewX: `number` | skewX |
| skewY: `number` | skewY |
| tweenRotate: `number` | tween Rotate |
| x: `number` | x |
| y: `number` | y |
| zOrder: `number` | zOrder |

**Methods**

| Signature | Description |
| --- | --- |
| copy(node: `ccs.BaseData`) → `any` | Copy data from node |
| ctor() → `any` | Construction of ccs.BaseData |
| getColor() → `cc.Color` | Returns the color of ccs.BaseData |
| setColor(color: `cc.Color`) → `any` | Sets color to base data. |
| subtract(from: `ccs.BaseData`, to: `ccs.BaseData`, limit: `boolean`) → `any` | Calculate two baseData's between value(to - from) and set to self |

## `ccs.BaseTriggerAction`

The base class of trigger action

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/trigger/TriggerObj.js`

**Constructor**:new ccs.BaseTriggerAction()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.BaseTriggerAction |
| done() → `any` | Sets the action to done. |
| init() → `boolean` | Initializes a BaseTriggerAction object. |
| removeAll() → `any` | Removes all actions. |
| serialize(jsonVal: `any`) → `any` | Serializes a ccs.BaseTriggerAction object. |

## `ccs.BaseTriggerCondition`

The base class of trigger condition.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/trigger/TriggerObj.js`

**Constructor**:new ccs.BaseTriggerCondition()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.BaseTriggerCondition |
| detect() → `boolean` | Detects trigger condition |
| init() → `boolean` | initializes a BaseTriggerCondition class. |
| removeAll() → `any` | Removes all condition |
| serialize(jsonVal: `any`) → `any` | Serialize a BaseTriggerCondition object. |

## `ccs.BatchNode`

A batchNode to Armature

> Inherits from `cc.Node` · Defined in `src/extensions/cocostudio/armature/display/CCBatchNode.js`

**Constructor**:new ccs.BatchNode()

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child?: `any`, zOrder?: `any`, tag?: `any`) → `any` | — |
| ctor() → `any` | — |
| draw(renderer?: `any`, transform?: `any`, transformUpdated?: `any`) → `any` | — |
| init() → `any` | — |
| removeChild(child?: `any`, cleanup?: `any`) → `any` | — |
| visit(renderer?: `any`, parentTransform?: `any`, parentTransformUpdated?: `any`) → `any` | — |

## `ccs.BlendFuncFrame`

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.BlendFuncFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | — |
| ctor() → `any` | — |
| getBlendFunc() → `any` | — |
| onEnter(nextFrame?: `any`, currentFrameIndex?: `any`) → `any` | — |
| setBlendFunc(blendFunc: `any`) → `any` | — |

## `ccs.Bone`

The Bone of Armature, it has bone data, display manager and transform data for armature.

> Inherits from `ccs.Node` · Defined in `src/extensions/cocostudio/armature/CCBone.js`

**Constructor**:new ccs.Bone(name?: `string`)

**Properties**

| Signature | Description |
| --- | --- |
| armature: `ccs.Armature` | The armature |
| blendDirty: `boolean` | Indicate whether the blend is dirty |
| boneData: `ccs.BoneData` | The bone data |
| childArmature: `ccs.Armature` | The child armature |
| childrenBone: `any[]` | All children bones |
| colliderFilter: `ccs.ColliderFilter` | The collider filter |
| displayManager: `ccs.DisplayManager` | The displayManager |
| ignoreMovementBoneData: `boolean` | Indicate whether force the bone to show When CCArmature play a animation and there isn't a CCMovementBoneData of this bone in this CCMovementData. |
| name: `string` | The name of the bone |
| parentBone: `ccs.Bone` | The parent bone |
| tween: `ccs.Tween` | Tween |
| tweenData: `ccs.FrameData` | The tween data |

**Methods**

| Signature | Description |
| --- | --- |
| addChildBone(child: `ccs.Bone`) → `any` | Adds a child to this bone, and it will let this child call setParent(ccs.Bone) function to set self to it's parent |
| addDisplay(displayData: `ccs.DisplayData`, index: `number`) → `any` | Add display and use _displayData init the display. |
| changeDisplayByIndex(index: `number`, force: `boolean`) → `any` | Changes display by index **Deprecated**:since v3.0, please use changeDisplayWithIndex instead. |
| changeDisplayByName(name: `string`, force: `boolean`) → `any` | Changes display by name **Deprecated**:since v3.0, please use changeDisplayWithName instead. |
| changeDisplayWithIndex(index: `number`, force: `boolean`) → `any` | Changes display with index |
| changeDisplayWithName(name: `string`, force: `boolean`) → `any` | Changes display with name |
| ctor(name: `any`) → `any` | — |
| getArmature() → `ccs.Armature` | Returns the armature reference of ccs.Bone. |
| getBlendFunc() → `cc.BlendFunc` | Returns the blendFunc of ccs.Bone. |
| getBoneData() → `ccs.BoneData` | Returns boneData of ccs.Bone. |
| getChildArmature() → `ccs.Armature` | Returns ccs.Bone's child armature. |
| getChildrenBone() → `any[]` | Returns the children of ccs.Bone **Deprecated**:since v3.0, please use getChildren instead. |
| getColliderBodyList() → `any[] \| null` | Returns the collider body list in this bone. **Deprecated**:since v3.0, please use getColliderDetector to get a delector, and calls its getColliderBodyList instead. |
| getColliderDetector() → `*` | Returns the collide detector of ccs.Bone. |
| getColliderFilter() → `cc.ColliderFilter` | Returns collider filter of ccs.Bone. |
| getDisplayManager() → `ccs.DisplayManager` | displayManager dirty getter |
| getDisplayRenderNode() → `cc.Node` | Returns the display render node. |
| getDisplayRenderNodeType() → `number` | Returns the type of display render node |
| getIgnoreMovementBoneData() → `boolean` | Returns whether is ignore movement bone data. **Deprecated**:since v3.0, please isIgnoreMovementBoneData instead. |
| getNodeToArmatureTransform() → `cc.AffineTransform` | Return the worldTransform of ccs.Bone. |
| getNodeToWorldTransform() → `cc.AffineTransform` | Returns the world transform of ccs.Bone. |
| getParentBone() → `ccs.Bone` | Returns the parent bone of ccs.Bone. |
| getTween() → `ccs.Tween` | Return the tween of ccs.Bone |
| getTweenData() → `ccs.FrameData` | Returns the tweenData of ccs.Bone. |
| getWorldInfo() → `ccs.BaseData` | Returns the world information of ccs.Bone. |
| init(name: `string`) → `boolean` | Initializes a ccs.Bone with the specified name |
| isBlendDirty() → `boolean \| * \| ccs.Bone._blendDirty` | Returns the blend dirty flag whether is dirty. |
| isIgnoreMovementBoneData() → `boolean` | Returns whether is ignore movement bone data. |
| isTransformDirty() → `boolean` | Returns ccs.Bone's transform dirty flag whether is dirty. |
| nodeToArmatureTransform() → `cc.AffineTransform` | Returns the worldTransform of ccs.Bone. **Deprecated**:since v3.0, please use getNodeToArmatureTransform instead. |
| nodeToWorldTransform() → `cc.AffineTransform` | **Deprecated**:Returns the world affine transform matrix. The matrix is in Pixels. |
| removeChildBone(bone: `ccs.Bone`, recursion: `boolean`) → `any` | Removes a child bone |
| removeDisplay(index: `number`) → `any` | Removes display by index. |
| removeFromParent(recursion: `boolean`) → `any` | Removes itself from its parent ccs.Bone. |
| setArmature(armature: `ccs.Armature`) → `any` | Sets the armature reference to ccs.Bone. |
| setBlendDirty(dirty: `boolean`) → `any` | Sets blend dirty flag |
| setBlendFunc(blendFunc: `cc.BlendFunc \| number`, dst?: `number`) → `any` | Sets BlendFunc to ccs.Bone. |
| setBoneData(boneData: `ccs.BoneData`) → `any` | Sets the boneData to ccs.Bone. |
| setChildArmature(armature: `ccs.Armature`) → `any` | Sets ccs.Bone's child armature |
| setColliderFilter(filter: `ccs.ColliderFilter`) → `any` | Sets collider filter to ccs.Bone. |
| setIgnoreMovementBoneData(bool: `boolean`) → `any` | When CCArmature play a animation, if there is not a CCMovementBoneData of this bone in this CCMovementData, this bone will hide. |
| setLocalZOrder(zOrder: `number`) → `any` | Sets the local zOrder to ccs.Bone. |
| setParentBone(parent: `ccs.Bone`) → `any` | Sets parent bone to ccs.Bone. |
| setTransformDirty(dirty: `boolean`) → `any` | Sets ccs.Bone's transform dirty flag. |
| update(delta: `number`) → `any` | Updates worldTransform by tween data and updates display state |
| updateColor() → `any` | Updates display color |
| updateZOrder() → `any` | Updates display zOrder |

## `ccs.BoneData`

> Inherits from `ccs.BaseData` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.BoneData()

**Properties**

| Signature | Description |
| --- | --- |
| boneDataTransform: `cc.AffineTransform` | the bone transform data |
| displayDataList: `any[]` | the display data list |
| name: `string` | the name of Bone |
| parentName: `string` | the parent name of bone |

**Methods**

| Signature | Description |
| --- | --- |
| addDisplayData(displayData: `ccs.DisplayData`) → `any` | Adds display data to list |
| ctor() → `any` | Construction of ccs.BoneData |
| getDisplayData(index: `number`) → `ccs.DisplayData` | Returns display data with index. |
| init() → `boolean` | Initializes a ccs.BoneData |

## `ccs.BoneNode`

BoneNode

> Defined in `src/extensions/cocostudio/timeline/CCBoneNode.js`

**Constructor**:new ccs.BoneNode()

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child: `any`, localZOrder: `any`, tag: `any`) → `any` | — |
| addSkin(skin: `any`, display: `any`, hideOthers/*false*/: `any`) → `any` | — |
| batchBoneDrawToSkeleton(bone: `any`) → `any` | — |
| ctor(length: `any`) → `any` | — |
| displaySkin(skin: `any`, hideOthers: `any`) → `any` | — |
| getAllSubBones() → `any` | — |
| getAllSubSkins() → `any` | — |
| getBlendFunc() → `any` | — |
| getBoundingBox() → `any` | — |
| getChildBones() → `any` | — |
| getDebugDrawColor() → `any` | — |
| getDebugDrawLength() → `any` | — |
| getDebugDrawWidth() → `any` | — |
| getRootSkeletonNode() → `any` | — |
| getSkins() → `any` | — |
| getVisibleSkins() → `any` | — |
| getVisibleSkinsRect() → `any` | — |
| isDebugDrawEnabled() → `any` | — |
| removeChild(child: `any`, cleanup: `any`) → `any` | — |
| setAnchorPoint(anchorPoint: `any`) → `any` | — |
| setBlendFunc(blendFunc: `any`) → `any` | — |
| setContentSize(contentSize: `any`) → `any` | — |
| setDebugDrawColor(color: `any`) → `any` | — |
| setDebugDrawEnabled(isDebugDraw: `any`) → `any` | — |
| setDebugDrawLength(length: `any`) → `any` | — |
| setDebugDrawWidth(width: `any`) → `any` | — |
| setLocalZOrder(localZOrder: `any`) → `any` | — |
| setName(name: `any`) → `any` | — |
| setVisible(visible: `any`) → `any` | — |
| sortAllChildren() → `any` | — |
| visit(parent: `any`) → `any` | — |

## `ccs.ColliderBody`

Base class for ccs.ColliderBody

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/physics/CCColliderDetector.js`

**Constructor**:new ccs.ColliderBody()

**Properties**

| Signature | Description |
| --- | --- |
| colliderFilter: `ccs.ColliderFilter` | The collider filter of collider body |
| contourData: `ccs.ContourData` | The contour data of collider body |
| shape: `ccs.Shape` | The shape of collider body |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(contourData: `any`) → `any` | — |
| getB2Fixture() → `any` | — |
| getCalculatedVertexList() → `any[]` | get calculated vertex list |
| getColliderFilter() → `ccs.ColliderFilter` | colliderFilter getter |
| getContourData() → `ccs.ContourData` | contourData getter |
| getShape() → `ccs.Shape` | shape setter |
| setB2Fixture(fixture: `any`) → `any` | — |
| setColliderFilter(colliderFilter: `ccs.ColliderFilter`) → `any` | colliderFilter setter |
| setContourData(contourData: `ccs.ContourData`) → `any` | contourData setter |
| setShape(shape: `ccs.Shape`) → `any` | shape getter |

## `ccs.ColliderDetector`

Base class for ccs.ColliderDetector

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/physics/CCColliderDetector.js`

**Constructor**:new ccs.ColliderDetector(bone?: `ccs.Bone`)

**Properties**

| Signature | Description |
| --- | --- |
| active: `boolean` | Indicate whether the collider detector is active |
| body: `any` | The collider body |
| colliderFilter: `ccs.ColliderFilter` | The collider filter of the collider detector |

**Methods**

| Signature | Description |
| --- | --- |
| addContourData(contourData: `ccs.ContourData`) → `any` | add contourData |
| addContourDataList(contourDataList: `any[]`) → `any` | add contourData |
| ctor(bone: `any`) → `any` | — |
| getActive() → `any` | — |
| getBody() → `any` | — |
| getColliderBodyList() → `any` | — |
| getColliderFilter() → `ccs.ColliderFilter` | get colliderFilter |
| init(bone: `any`) → `any` | — |
| removeAll() → `any` | remove all body |
| removeContourData(contourData: `any`) → `any` | remove contourData |
| setActive(active: `any`) → `any` | — |
| setBody(body: `any`) → `any` | — |
| setColliderFilter(filter: `ccs.ColliderFilter`) → `any` | set colliderFilter |
| updateTransform(t: `any`) → `any` | — |

## `ccs.ColliderFilter`

Base class for ccs.ColliderFilter

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/physics/CCColliderDetector.js`

**Constructor**:new ccs.ColliderFilter()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(collisionType: `any`, group: `any`) → `any` | — |
| updateShape(shape: `any`) → `any` | — |

## `ccs.ColorFrame`

Color frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.ColorFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| getColor() → `cc.color` | Gets the color |
| onEnter(nextFrame?: `any`) → `any` | the execution of the callback |
| setColor(color: `cc.color`) → `any` | Set the color |

## `ccs.ComAttribute`

The attribute component for Cocostudio.

> Inherits from `ccs.Component` · Defined in `src/extensions/cocostudio/components/CCComAttribute.js`

**Constructor**:new ccs.ComAttribute()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ComAttribute |
| getBool(key: `string`) → `boolean` | Returns boolean value from attribute |
| getDouble(key: `string`) → `number` | Returns double value from attribute |
| getFloat(key: `string`) → `number` | Returns float value from attribute |
| getInt(key: `string`) → `number` | Returns int value from attribute |
| getObject(key: `string`) → `any` | Returns object value from attribute |
| getString(key: `string`) → `string` | Returns string value from attribute |
| init() → `boolean` | Initializes a ccs.ComAttribute |
| parse(filename: `any`) → `any` | Parses json file. |
| setBool(key: `string`, value: `boolean`) → `any` | Sets boolean attribute |
| setDouble(key: `string`, value: `number`) → `any` | Sets double attribute |
| setFloat(key: `string`, value: `number`) → `any` | Sets float attribute |
| setInt(key: `string`, value: `number`) → `any` | Sets int attribute |
| setObject(key: `string`, value: `any`) → `any` | Sets object attribute |
| setString(key: `string`, value: `boolean`) → `any` | Sets string attribute |

## `ccs.ComAudio`

The audio component for Cocostudio.

> Inherits from `ccs.Component` · Defined in `src/extensions/cocostudio/components/CCComAudio.js`

**Constructor**:new ccs.ComAudio()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ComAudio |
| end() → `any` | Stops all audios. |
| getBackgroundMusicVolume() → `number` | The volume of the music max value is 1.0,the min value is 0.0 . |
| getEffectsVolume() → `number` | The volume of the effects max value is 1.0,the min value is 0.0 . |
| getFile() → `string` | Returns the file path of audio component. |
| init() → `boolean` | Initializes a ccs.ComAudio. |
| isBackgroundMusicPlaying() → `boolean` | Whether the music is playing. |
| isLoop() → `boolean` | Returns audio component whether plays loop |
| onExit() → `any` | The callback calls when a audio component enter stage. |
| pauseAllEffects() → `any` | Pause all effects |
| pauseBackgroundMusic() → `any` | Pause background music |
| pauseEffect(soundId: `number`) → `any` | Pause playing sound effect. |
| playBackgroundMusic(pszFilePath?: `string`, loop?: `boolean`) → `any` | Play background music |
| playEffect(pszFilePath?: `string`, loop?: `boolean`) → `boolean` | Play sound effect. |
| preloadBackgroundMusic(pszFilePath: `string`) → `any` | Preload background music resource |
| preloadEffect(pszFilePath: `string`) → `any` | Preload effect |
| resumeAllEffects() → `any` | Resume all effects |
| resumeBackgroundMusic() → `any` | Resume background music |
| resumeEffect(soundId: `number`) → `any` | Resume effect |
| rewindBackgroundMusic() → `any` | Rewind background music |
| setBackgroundMusicVolume(volume: `number`) → `any` | Set the volume of music. |
| setEffectsVolume(volume: `number`) → `any` | Set the volume of sound effects. |
| setFile(pszFilePath: `string`) → `any` | File path setter |
| setLoop(loop: `boolean`) → `any` | Sets audio component whether plays loop |
| stopAllEffects() → `any` | stop all effects |
| stopBackgroundMusic(releaseData: `string`) → `any` | Stop background music |
| stopEffect(soundId: `number`) → `any` | Stop effect |
| unloadEffect(pszFilePath: `string`) → `any` | Unload effect |
| willPlayBackgroundMusic() → `boolean` | Indicates whether any background music can be played or not. |

## `ccs.ComController`

The controller component for Cocostudio.

> Inherits from `ccs.Component` · Defined in `src/extensions/cocostudio/components/CCComController.js`

**Constructor**:new ccs.ComController()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ComController. |
| isEnabled() → `boolean` | Returns controller component whether is enabled |
| onEnter() → `any` | The callback calls when controller component enter stage. |
| setEnabled(bool: `boolean`) → `any` | Sets controller component whether is enabled |

## `ccs.ComExtensionData`

> Inherits from `ccs.Component` · Defined in `src/extensions/cocostudio/timeline/ActionTimeline.js`

**Constructor**:new ccs.ComExtensionData()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| getActionTag() → `any` | — |
| getCustomProperty() → `any` | — |
| setActionTag(actionTag: `any`) → `any` | — |
| setCustomProperty(customProperty: `any`) → `any` | — |

## `ccs.ComRender`

The render component for Cocostudio.

> Inherits from `ccs.Component` · Defined in `src/extensions/cocostudio/components/CCComRender.js`

**Constructor**:new ccs.ComRender()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(node: `cc.Node`, comName: `string`) → `any` | Construction of ccs.ComRender |
| getNode() → `cc.Node` | Returns a render node |
| onEnter() → `any` | The callback calls when a render component enter stage. |
| onExit() → `any` | The callback calls when a render component exit stage. |
| setNode(node: `cc.Node`) → `any` | Sets a render node to component. |

## `ccs.ContourData`

The Contour data information of Cocos Armature.

> Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.ContourData()

**Properties**

| Signature | Description |
| --- | --- |
| vertexList: `any` | — |

**Methods**

| Signature | Description |
| --- | --- |
| addVertex(p: `cc.Point`) → `any` | add a vertex object to vertex list |
| init() → `any` | — |

## `ccs.ContourVertex2`

contour vertex

> Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.ContourVertex2(x: `number`, y: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| x: `any` | — |
| y: `any` | — |

## `ccs.dataReaderHelper`

ccs.dataReaderHelper is a singleton object for reading CocoStudio data

> Defined in `src/extensions/cocostudio/armature/utils/CCDataReaderHelper.js`

**Methods**

| Signature | Description |
| --- | --- |
| addDataFromCache(skeleton: `any`, dataInfo: `ccs.DataInfo`) → `any` | Translate XML export from Dragon Bone flash tool to data, and save them. When you add a new xml, the data already saved will be keeped. |
| addDataFromFile(filePath: `string`) → `any` | Add armature data from file. |
| addDataFromFileAsync(imagePath: `string`, plistPath: `string`, filePath: `string`, selector: `function`, target?: `any`) → `any` | Adds data from file with Async. |
| addDataFromJson(filePath: `string`, dataInfo: `ccs.DataInfo`) → `any` | Adds json armature data to armature data manager. |
| addDataFromJsonCache(dic: `any`, dataInfo: `ccs.DataInfo`) → `any` | Adds json armature data to armature data manager. |
| addDataFromXML(xml: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `any` | Adds xml armature data to armature data manager. |
| clear() → `any` | — |
| decodeAnimation(animationXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.AnimationData` | Decodes xml animation data. |
| decodeAnimationFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.AnimationData` | Decodes animation json data. |
| decodeArmature(armatureXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.ArmatureData` | decode xml armature data. |
| decodeArmatureFromJSON(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.ArmatureData` | decode json armature data. |
| decodeBone(boneXML: `XMLDocument`, parentXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.BoneData` | decode xml bone data. |
| decodeBoneDisplay(displayXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.DisplayData` | decode xml display data of bone |
| decodeBoneDisplayFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.DisplayData` | Decodes json display data of bone. |
| decodeBoneFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.BoneData` | decode json bone data. |
| decodeContour(contourXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.ContourData` | Decodes xml data of contour. |
| decodeContourFromJson(json: `any`) → `ccs.ContourData` | Decodes json data of contour. |
| decodeFrame(frameXML: `XMLDocument`, parentFrameXml: `XMLDocument`, boneData: `ccs.BoneData`, dataInfo: `ccs.DataInfo`) → `ccs.FrameData` | Decodes xml data of frame. |
| decodeFrameFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.FrameData` | Decodes json data of frame. |
| decodeMovement(movementXML: `XMLDocument`, armatureData: `ccs.ArmatureData`, dataInfo: `ccs.DataInfo`) → `ccs.MovementData` | Decodes xml movement data. |
| decodeMovementBone(movBoneXml: `XMLDocument`, parentXml: `XMLDocument`, boneData: `ccs.BoneData`, dataInfo: `ccs.DataInfo`) → `ccs.MovementBoneData` | Decodes xml data of bone's movement. |
| decodeMovementBoneFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.MovementBoneData` | Decodes json data of bone's movement. |
| decodeMovementFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.MovementData` | Decodes json movement data. |
| decodeNodeFromJson(node: `any`, json: `any`, dataInfo: `any`) → `any` | Decodes json data of node. |
| decodeTexture(textureXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.TextureData` | Decodes xml data of texture |
| decodeTextureFromJson(json: `any`) → `ccs.TextureData` | Decodes json data of Texture. |
| getPositionReadScale() → `any` | — |
| removeConfigFile(configFile: `string`) → `any` | Removes config file from config file list. |
| setPositionReadScale(scale: `any`) → `any` | — |

## `ccs.DecorativeDisplay`

Decorative a display node for Cocos Armature

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/display/CCDecorativeDisplay.js`

**Constructor**:new ccs.DecorativeDisplay()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| getColliderDetector() → `ccs.ColliderDetector` | Returns collide detector |
| getDisplay() → `cc.Node` | Returns the display node |
| getDisplayData() → `ccs.DisplayData` | Returns display data |
| init() → `boolean` | Initializes a ccs.DecorativeDisplay |
| release() → `any` | — |
| setColliderDetector(colliderDetector: `ccs.ColliderDetector`) → `any` | Sets collide detector |
| setDisplay(display: `cc.Node`) → `any` | Sets display node to decorative |
| setDisplayData(displayData: `ccs.DisplayData`) → `any` | Sets display data |

## `ccs.DisplayData`

The class use for save display data.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.DisplayData()

**Properties**

| Signature | Description |
| --- | --- |
| displayName: `string` | the display name |
| displayType: `number` | the display type |

**Methods**

| Signature | Description |
| --- | --- |
| changeDisplayToTexture(displayName: `string`) → `string` | Changes display name to texture type |
| copy(displayData: `ccs.DisplayData`) → `any` | copy data |
| ctor() → `any` | Construction of ccs.DisplayData |

## `ccs.DisplayManager`

The display manager for CocoStudio Armature bone.

> Inherits from `cc.Class` · Defined in `src/extensions/cocostudio/armature/display/CCDisplayManager.js`

**Constructor**:new ccs.DisplayManager(bone: `ccs.Bone`)

**Methods**

| Signature | Description |
| --- | --- |
| addDisplay(display: `ccs.DisplayData \| cc.Node`, index: `number`) → `any` | — |
| changeDisplayWithIndex(index: `number`, force: `boolean`) → `any` | — |
| changeDisplayWithName(name: `string`, force: `boolean`) → `any` | Change display by name. @see changeDisplayWithIndex. |
| containPoint(point: `cc.Point \| number`, y?: `number`) → `boolean` | Check if the position is inside the bone. |
| ctor(bone: `any`) → `any` | — |
| getAnchorPoint() → `any` | — |
| getAnchorPointInPoints() → `any` | — |
| getBoundingBox() → `any` | — |
| getContentSize() → `any` | — |
| getCurrentDecorativeDisplay() → `ccs.DecorativeDisplay` | Returns the current decorative display |
| getCurrentDisplayIndex() → `number` | Returns the index of display render node. |
| getDecorativeDisplayByIndex(index: `any`) → `ccs.DecorativeDisplay` | Gets a decorative display by index. |
| getDecorativeDisplayList() → `any[]` | Returns the display node list. |
| getDisplayRenderNode() → `cc.Node` | Returns the current display render node. |
| getDisplayRenderNodeType() → `number` | Returns the type of display render node. |
| getForceChangeDisplay() → `any` | — |
| init(bone: `any`) → `boolean` | Initializes a ccs.DisplayManager. |
| initDisplayList(boneData: `ccs.BoneData`) → `any` | — |
| isVisible() → `boolean` | Determines if the display is visible |
| release() → `any` | — |
| removeDisplay(index: `number`) → `any` | Removes display node from list. |
| setCurrentDecorativeDisplay(decoDisplay: `ccs.DecorativeDisplay`) → `any` | Sets current decorative display. |
| setVisible(visible: `boolean`) → `any` | — |

## `ccs.EventFrame`

Event frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.EventFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| getEvent() → `null` | Gets the event |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setEvent(event: `any`) → `any` | Set the event |

## `ccs.Frame`

Timeline Frame.

> Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.Frame()

**Methods**

| Signature | Description |
| --- | --- |
| apply(percent: `number`) → `any` | Each frame logic |
| clone() → `ccs.Frame` | to copy object with deep copy. |
| ctor() → `any` | — |
| getEasingParams() → `any` | — |
| getFrameIndex() → `null` | Get the frame index |
| getNode() → `node` | gets the Node |
| getTimeline(timeline: `any`) → `ccs.timeline` | Get timeline |
| getTweenType() → `any` | — |
| isEnterWhenPassed() → `any` | — |
| isTween() → `boolean \| null` | Gets the tween |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setEasingParams(easingParams: `any`) → `any` | — |
| setFrameIndex(frameIndex: `number`) → `any` | Set the frame index |
| setNode(node: `cc.Node`) → `any` | Set Node |
| setTimeline(timeline: `any`) → `any` | Set timeline |
| setTween(tween: `any`) → `any` | set tween |
| setTweenType(tweenType: `any`) → `any` | — |
| tweenPercent(percent: `any`) → `any` | — |

## `ccs.FrameData`

FrameData saved the frame data needed for armature animation in this Armature.

> Inherits from `ccs.BaseData` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.FrameData()

**Properties**

| Signature | Description |
| --- | --- |
| blendFunc: `any` | the blendFunc of frame. |
| displayIndex: `number` | the display renderer index. |
| duration: `number` | the duration of frame |
| easingParamNumber: `number` | the count of easing parameters. |
| easingParams: `any` | the dictionary of easing parameters. |
| event: `string` | the event name |
| frameID: `number` | the frame ID of frame |
| isTween: `boolean` | the flag which frame whether is tween. |
| movement: `string` | the movement name. |
| sound: `string` | the sound path. |
| soundEffect: `string` | the sound effect path. |
| tweenEasing: `number` | the easing type of frame |

**Methods**

| Signature | Description |
| --- | --- |
| copy(frameData?: `any`) → `any` | copy data |
| ctor() → `any` | Construction of ccs.FrameData. |

## `ccs.FrameEvent`

The frame event class for Armature.

> Defined in `src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js`

**Constructor**:new ccs.FrameEvent()

**Properties**

| Signature | Description |
| --- | --- |
| bone: `ccs.Bone` | The bone reference of frame event. |
| currentFrameIndex: `number` | The index of current frame. |
| frameEventName: `string` | The name of frame event. |
| originFrameIndex: `number` | The index of origin frame. |

## `ccs.InnerActionFrame`

Inner action frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.InnerActionFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| getEnterWithName() → `any` | — |
| getInnerActionType() → `ccs.InnerActionType` | Gets the inner action type |
| getSingleFrameIndex() → `any` | — |
| getStartFrameIndex() → `number` | Get the start frame index |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setAnimationName(animationName: `any`) → `any` | — |
| setEnterWithName(isEnterWithName: `any`) → `any` | — |
| setInnerActionType(type: `ccs.InnerActionType`) → `any` | Set the inner action type |
| setSingleFrameIndex(frameIndex: `any`) → `any` | — |
| setStartFrameIndex(frameIndex: `number`) → `any` | Set the start frame index |

## `ccs.MovementBoneData`

MovementBoneData saved the name, delay, frame list of Bone's movement.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.MovementBoneData()

**Properties**

| Signature | Description |
| --- | --- |
| delay: `number` | the delay of bone's movement. |
| duration: `number` | the duration of bone's movement. |
| frameList: `any[]` | the frame list of bone's movement. |
| name: `string` | the name of bone's movement. |
| scale: `number` | the scale of bone's movement. |

**Methods**

| Signature | Description |
| --- | --- |
| addFrameData(frameData: `ccs.FrameData`) → `any` | Adds frame data to frame list. |
| ctor() → `any` | Construction of ccs.MovementBoneData. |
| getFrameData(index: `number`) → `ccs.FrameData` | Gets frame data by Index. |
| init() → `boolean` | Initializes a ccs.MovementBoneData. |

## `ccs.MovementData`

The movement data information of Cocos Armature.

> Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.MovementData()

**Properties**

| Signature | Description |
| --- | --- |
| duration: `any` | — |
| durationTo: `any` | Change to this movement will last durationTo frames. Use this effect can avoid too suddenly changing. |
| durationTween: `any` | This is different from duration, durationTween contain tween effect. |
| loop: `any` | — |
| movBoneDataDic: `any` | — |
| name: `any` | — |
| scale: `any` | — |
| tweenEasing: `any` | Which tween easing effect the movement use |

**Methods**

| Signature | Description |
| --- | --- |
| addMovementBoneData(movBoneData: `ccs.MovementBoneData`) → `any` | add a movement bone data to dictionary |
| getMovementBoneData(boneName: `any`) → `ccs.MovementBoneData` | add a movement bone data from dictionary by name |

## `ccs.MovementEvent`

The movement event class for Armature.

> Defined in `src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js`

**Constructor**:new ccs.MovementEvent()

**Properties**

| Signature | Description |
| --- | --- |
| armature: `ccs.Armature` | The armature reference of movement event. |
| movementID: `string` | The ID of movement. |
| movementType: `number` | The type of movement. |

## `ccs.objectFactory`

The singleton object that creating object factory, it creates object with class name, and manager the type mapping.

> Defined in `src/extensions/cocostudio/trigger/ObjectFactory.js`

**Methods**

| Signature | Description |
| --- | --- |
| createGUI(name: `string`) → `ccui.Widget \| null` | Creates ccui widget object. |
| createObject(className: `string`) → `*` | Creates object with class name. if the the class name without register in type map, it returns null. |
| registerType(t: `ccs.TInfo`) → `any` | Registers class type in type map. |
| removeAll() → `any` | — |

## `ccs.ParticleDisplayData`

The particle display data class.

> Inherits from `ccs.DisplayData` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.ParticleDisplayData()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Construction of ccs.ParticleDisplayData |

## `ccs.PositionFrame`

Position frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.PositionFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| getPosition() → `cc.p` | gets the position |
| getX() → `number` | Gets the position x |
| getY() → `number` | Gets the position y |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setPosition(position: `cc.p`) → `any` | Set the position |
| setX(x: `number`) → `any` | Set the position x |
| setY(y: `number`) → `any` | Set the position y |

## `ccs.ProcessBase`

The Base Process class for Cocostudio.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/animation/CCProcessBase.js`

**Constructor**:new ccs.ProcessBase()

**Properties**

| Signature | Description |
| --- | --- |
| animationInterval: `number` | The animation internal |
| completed: `boolean` | Indicate whether the process is done |
| currentFrameIndex: `number` | The current frame's index |
| currentPercent: `number` | The current percentage of the process |
| loop: `number` | The number of loop |
| paused: `boolean` | Indicate whether the process is paused |
| playing: `boolean` | Indicate whether the process is playing |
| processScale: `number` | The process scale |
| rawDuration: `number` | The duration |
| tweenEasing: `number` | The tween easing |

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Constructor of ccs.ProcessBase |
| getAnimationInternal() → `number` | Returns animation interval of ccs.ProcessBase |
| getCurrentFrameIndex() → `number` | Returns the index of current frame. |
| getCurrentPercent() → `number` | Returns current percent of ccs.ProcessBase |
| getLoop() → `number` | Returns loop type of ccs.ProcessBase |
| getProcessScale() → `number` | Returns process scale |
| getRawDuration() → `number` | Returns the raw duration of ccs.ProcessBase |
| getTweenEasing() → `number` | Returns tween easing of ccs.ProcessBase |
| gotoFrame(frameIndex: `number`) → `any` | Goes to specified frame by frameIndex. |
| isComplete() → `boolean` | Returns whether the animation is complete |
| isPause() → `boolean` | Returns whether the animation is pause |
| isPlaying() → `boolean` | Returns whether the animation is playing |
| pause() → `any` | Pauses the Process |
| play(durationTo: `number`, durationTween: `number`, loop: `number`, tweenEasing: `number`) → `any` | Plays animation by animation name. |
| resume() → `any` | Resumes the Process |
| setAnimationInternal(animationInternal: `any`) → `any` | Sets animation interval to ccs.ProcessBase. |
| setProcessScale(processScale: `any`) → `any` | Sets process scale |
| stop() → `any` | Stops the Process |
| update(dt: `number`) → `any` | Update process' state. |
| updateHandler() → `any` | Updates will call this handler, you can handle your logic here |

## `ccs.RelativeData`

RelativeData uses to save plist files, armature files, animations and textures for armature data manager.

> Defined in `src/extensions/cocostudio/armature/utils/CCArmatureDataManager.js`

**Constructor**:new ccs.RelativeData()

**Properties**

| Signature | Description |
| --- | --- |
| animations: `any` | — |
| armatures: `any` | — |
| plistFiles: `any` | — |
| textures: `any` | — |

## `ccs.RotationFrame`

Rotation Frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.RotationFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| getRotation() → `number` | Gets the rotation |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setRotation(rotation: `number`) → `any` | Set the rotation |

## `ccs.RotationSkewFrame`

Rotation skew frame

> Inherits from `ccs.SkewFrame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.RotationSkewFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |

## `ccs.ScaleFrame`

Scale frame

> Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.ScaleFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `ccs.ScaleFrame` | to copy object with deep copy. |
| ctor() → `any` | — |
| getScaleX() → `number` | Gets the scale x |
| getScaleY() → `number` | Gets the scale y |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setScale(scale: `number`) → `any` | Set the scale |
| setScaleX(scaleX: `number`) → `any` | Set the scale x |
| setScaleY(scaleY: `number`) → `any` | Set the scale y |

## `ccs.SkeletonNode`

SkeletonNode

> Defined in `src/extensions/cocostudio/timeline/CCSkeletonNode.js`

**Constructor**:new ccs.SkeletonNode()

**Methods**

| Signature | Description |
| --- | --- |
| addSkinGroup(groupName: `any`, boneSkinNameMap: `any`) → `any` | — |
| changeSkins(boneSkinNameMap: `any`) → `any` | — |
| ctor() → `any` | — |
| getAllSubBonesMap() → `any` | — |
| getBoneNode(boneName: `any`) → `any` | — |
| getBoundingBox() → `any` | — |

## `ccs.SkewFrame`

Skew frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.SkewFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| getSkewX() → `number` | Gets the skew x |
| getSkewY() → `number` | Gets the skew y |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setSkewX(skewx: `number`) → `any` | Set the skew x |
| setSkewY(skewy: `number`) → `any` | Set the skew y |

## `ccs.Skin`

ccs.Bone uses ccs.Skin to displays on screen.

> Inherits from `ccs.Sprite` · Defined in `src/extensions/cocostudio/armature/display/CCSkin.js`

**Constructor**:new ccs.Skin(fileName?: `string`, rect?: `cc.Rect`)

**Properties**

| Signature | Description |
| --- | --- |
| bone: `ccs.Bone` | The bone of the skin |
| displayName: `string` | The displayed name of skin |
| skinData: `any` | The data of the skin |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(fileName: `any`, rect: `any`) → `any` | — |
| getBone() → `null` | Returns the bone reference of ccs.Skin. |
| getDisplayName() → `string` | display name getter |
| getNodeToWorldTransform() → `cc.AffineTransform` | Returns skin's world transform. |
| getNodeToWorldTransformAR() → `any` | — |
| getSkinData() → `ccs.BaseData` | Returns skin date of ccs.Skin. |
| initWithFile(fileName: `string`, rect: `cc.Rect`) → `boolean` | Initializes with texture file name. |
| initWithSpriteFrameName(spriteFrameName: `string`) → `boolean` | Initializes with sprite frame name |
| setBone(bone: `any`) → `any` | Sets the bone reference to ccs.Skin. |
| setSkinData(skinData: `ccs.BaseData`) → `any` | Sets skin data to ccs.Skin. |
| updateArmatureTransform() → `any` | Updates armature skin's transform with skin transform and bone's transform. |

## `ccs.SpriteDisplayData`

The sprite display data class.

> Inherits from `ccs.DisplayData` · Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.SpriteDisplayData()

**Properties**

| Signature | Description |
| --- | --- |
| skinData: `ccs.BaseData` | the skin data |

**Methods**

| Signature | Description |
| --- | --- |
| copy(displayData?: `any`) → `any` | copy data |
| ctor() → `any` | Construction of ccs.SpriteDisplayData |

## `ccs.spriteFrameCacheHelper`

ccs.spriteFrameCacheHelper is a singleton object, it's a sprite frame cache helper

> Defined in `src/extensions/cocostudio/armature/utils/CCSpriteFrameCacheHelper.js`

**Methods**

| Signature | Description |
| --- | --- |
| addSpriteFrameFromFile(plistPath: `any`, imagePath: `any`) → `any` | Adds sprite frame from file |
| clear() → `any` | Clear the sprite frame cache's data. |
| getTextureAtlasWithTexture(texture: `any`) → `*` | Returns texture atlas with texture. |

## `ccs.TextureData`

The texture data information of Cocos Armature

> Defined in `src/extensions/cocostudio/armature/datas/CCDatas.js`

**Constructor**:new ccs.TextureData()

**Properties**

| Signature | Description |
| --- | --- |
| contourDataList: `any` | — |
| height: `any` | — |
| name: `any` | — |
| pivotX: `any` | — |
| pivotY: `any` | — |
| width: `any` | — |

**Methods**

| Signature | Description |
| --- | --- |
| addContourData(contourData: `ccs.ContourData`) → `any` | Adds a contourData to contourDataList |
| getContourData(index: `number`) → `ccs.ContourData` | gets a contourData from contourDataList by index |
| init() → `any` | — |

## `ccs.TextureFrame`

Texture frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.TextureFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| getTextureName() → `null` | Gets the Texture name |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setNode(node: `cc.Node`) → `any` | Set the node element to draw texture |
| setTextureName(textureName: `string`) → `any` | Set the texture name |

## `ccs.Timeline`

timeline object

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/timeline/Timeline.js`

**Constructor**:new ccs.Timeline()

**Methods**

| Signature | Description |
| --- | --- |
| addFrame(frame: `ccs.Frame`) → `any` | push frame to frame list |
| clone() → `ccs.Timeline` | to copy object with deep copy. |
| ctor() → `any` | — |
| getActionTag() → `any` | Gets the action tag |
| getActionTimeline() → `any` | get the action timeline |
| getFrames() → `ccs.Frame` | Get the frame list |
| getNode() → `any` | Gets the node |
| insertFrame(frame: `ccs.Frame`, index: `number`) → `any` | insert the frame to frame list |
| removeFrame(frame: `ccs.Frame`) → `any` | remove frame |
| setActionTag(tag: `number`) → `any` | Set the action tag |
| setActionTimeline(action: `ccs.ActionTimeline`) → `any` | Set the action timeline |
| setNode(node: `cc.Node`) → `any` | Set the node |

## `ccs.TInfo`

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/trigger/ObjectFactory.js`

**Constructor**:new ccs.TInfo()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(c: `any`, f: `any`) → `any` | — |

## `ccs.TransformHelp`

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/utils/CCTransformHelp.js`

**Constructor**:new ccs.TransformHelp()

## `ccs.triggerManager`

The trigger manager of Cocostudio

> Defined in `src/extensions/cocostudio/trigger/TriggerMng.js`

**Methods**

| Signature | Description |
| --- | --- |
| add(event: `any`, triggerObj: `any`) → `any` | Adds event and trigger object to trigger manager. |
| addArmatureMovementCallBack(armature: `ccs.Armature`, callFunc: `function`, target: `any`) → `any` | Adds an armature movement callback to manager. |
| get(event: `number`) → `any[]` | Returns the event triggers by event id. |
| getTriggerObj(id: `number`) → `ccs.TriggerObj` | Returns the trigger object by id |
| isEmpty() → `boolean` | Returns the event triggers whether is empty. |
| parse(triggers: `any[]`) → `any` | Parses the triggers. |
| remove(event: `*`, Obj: `*`) → `boolean` | Removes event object from trigger manager. |
| removeAll() → `any` | Removes all event triggers from manager. |
| removeAllArmatureMovementCallBack() → `any` | Removes all armature movement callbacks from ccs.triggerManager. |
| removeArmatureAllMovementCallBack(armature: `ccs.Armature`) → `any` | Removes an armature's all movement callbacks. |
| removeArmatureMovementCallBack(armature: `ccs.Armature`, target: `any`, callFunc: `function`) → `any` | Removes armature movement callback from manager. |
| removeTriggerObj(id: `number`) → `boolean` | Removes trigger object from manager |
| version() → `string` | Returns the version of ccs.triggerManager |

## `ccs.TriggerObj`

The trigger object of Cocostudio.

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/trigger/TriggerObj.js`

**Constructor**:new ccs.TriggerObj()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| detect() → `boolean` | Detects trigger's conditions. |
| done() → `any` | Sets trigger's actions to done. |
| getEvents() → `null \| any[]` | Returns the events of ccs.TriggerObj. |
| getId() → `number` | Returns the id of ccs.TriggerObj. |
| init() → `boolean` | Initializes a ccs.TriggerObj |
| removeAll() → `any` | Removes all condition and actions from ccs.TriggerObj. |
| serialize(jsonVal: `any`) → `any` | Serializes ccs.TriggerObj |
| setEnable(enable: `boolean`) → `any` | Sets enable value. |

## `ccs.Tween`

The tween class for Armature.

> Inherits from `ccs.ProcessBase` · Defined in `src/extensions/cocostudio/armature/animation/CCTween.js`

**Constructor**:new ccs.Tween(The: `ccs.Bone`)

**Properties**

| Signature | Description |
| --- | --- |
| animation: `ccs.ArmatureAnimation` | The animation |

**Methods**

| Signature | Description |
| --- | --- |
| arriveKeyFrame(keyFrameData: `ccs.FrameData`) → `any` | Update display index and process the key frame event when arrived a key frame |
| ctor(bone?: `any`) → `any` | — |
| getAnimation() → `ccs.ArmatureAnimation` | Returns Armature animation of ccs.Tween. |
| gotoAndPause(frameIndex: `number`) → `any` | Goes to specified frame and pauses frame. |
| gotoAndPlay(frameIndex: `number`) → `any` | Goes to specified frame and plays frame. |
| init(bone: `ccs.Bone`) → `boolean` | initializes a ccs.Tween with a CCBone |
| play(movementBoneData?: `any`, durationTo?: `any`, durationTween?: `any`, loop?: `any`, tweenEasing?: `any`) → `any` | Plays the tween. |
| setAnimation(animation: `ccs.ArmatureAnimation`) → `any` | Sets Armature animation to ccs.Tween. |
| setBetween(from: `ccs.FrameData`, to: `ccs.FrameData`, limit?: `boolean`) → `any` | Calculate the between value of _from and _to, and give it to between frame data |
| setMovementBoneData(data: `any`) → `any` | Sets movement bone data to ccs.Tween. |
| tweenColorTo(percent: `number`, node: `ccs.FrameData`) → `any` | According to the percent to calculate current color with tween effect |
| tweenNodeTo(percent: `number`, node?: `ccs.FrameData`) → `ccs.FrameData` | According to the percent to calculate current CCFrameData with tween effect |
| updateFrameData(currentPercent: `number`) → `number` | Calculate which frame arrived, and if current frame have event, then call the event listener |
| updateHandler() → `any` | update will call this handler, you can handle your logic here |

## `ccs.TweenFunction`

> Inherits from `ccs.Class` · Defined in `src/extensions/cocostudio/armature/utils/CCTweenFunction.js`

**Constructor**:new ccs.TweenFunction()

## `ccs.VisibleFrame`

Visible frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.VisibleFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor() → `any` | — |
| isVisible() → `boolean` | Get the display state |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setVisible(visible: `boolean`) → `any` | Set display state |

## `ccs.ZOrderFrame`

zOrder frame

> Inherits from `ccs.Frame` · Defined in `src/extensions/cocostudio/timeline/Frame.js`

**Constructor**:new ccs.ZOrderFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| getZOrder() → `number` | Gets the zOrder |
| onEnter(nextFrame: `ccs.Frame`) → `any` | the execution of the callback |
| setZOrder(zorder: `number`) → `any` | Set the zOrder |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.Component.create() → `cc.Component` | Allocates and initializes a component. **Deprecated**:since v3.0, please use new construction instead. |
| ccs.ActionTimeline.create() → `ccs.ActionTimeline` | create new ActionTimeline **Deprecated**:v3.0, please use new ccs.ActionTimeline() instead. |
| ccs.ActionTimelineData.create() → `ccs.ActionTimelineData` | Create new ActionTimelineData. **Deprecated**:v3.0, please use new ccs.ActionTimelineData() instead. |
| ccs.AnchorPointFrame.create() → `ccs.AnchorPointFrame` | Create the AnchorPoint frame **Deprecated**:v3.0, please use new ccs.AnchorPointFrame() instead. |
| ccs.AnimationInfo() → `any` | — |
| ccs.Armature.CanvasRenderCmd() → `any` | — |
| ccs.Armature.create(name?: `string`, parentBone?: `ccs.Bone`) → `ccs.Armature` | Allocates an armature, and use the ArmatureData named name in ArmatureDataManager to initializes the armature. **Deprecated**:since v3.1, please use new construction instead |
| ccs.Armature.WebGLRenderCmd() → `any` | — |
| ccs.ArmatureAnimation.create() → `ccs.ArmatureAnimation` | Allocates and initializes a ArmatureAnimation. **Deprecated**:since v3.1, please use new construction instead |
| ccs.armatureVersion() → `string` | Returns the version of Armature. |
| ccs.BatchNode.create() → `ccs.BatchNode` | **Deprecated**:since v3.1, please use new construction instead |
| ccs.BlendFuncFrame.create() → `any` | — |
| ccs.Bone.CanvasRenderCmd() → `any` | — |
| ccs.Bone.create() → `ccs.Bone` | Allocates and initializes a bone. **Deprecated**:since v3.1, please use new construction instead |
| ccs.Bone.WebGLRenderCmd() → `any` | — |
| ccs.bounceTime() → `any` | — |
| ccs.ColliderDetector.create() → `any` | — |
| ccs.ColorFrame.create() → `ccs.ColorFrame` | Create the Color frame **Deprecated**:v3.0, please use new ccs.ColorFrame() instead. |
| ccs.ComAttribute.create() → `ccs.ComAttribute` | allocates and initializes a ComAttribute. **Deprecated**:since v3.0, please use new construction instead. |
| ccs.ComAudio.create() → `ccs.ComAudio` | allocates and initializes a ComAudio. **Deprecated**:since v3.0, please use new construction instead. |
| ccs.ComController.create() → `ccs.ComController` | Allocates and initializes a ComController. **Deprecated**:since v3.0, please use new construction instead. |
| ccs.ComExtensionData.create() → `any` | — |
| ccs.ComRender.create() → `ccs.ComRender` | allocates and initializes a ComRender. **Deprecated**:since v3.0, please use new construction instead. |
| ccs.DataInfo() → `any` | — |
| ccs.DecorativeDisplay.create() → `ccs.DecorativeDisplay` | Allocates and initializes a decorative display. **Deprecated**:since v3.1, please use new construction instead |
| ccs.DisplayManager.create(bone: `ccs.Bone`) → `ccs.DisplayManager` | Allocates and initializes a display manager with ccs.Bone. **Deprecated**:since v3.1, please use new construction instead |
| ccs.EventFrame.create() → `ccs.EventFrame` | Create the Event frame **Deprecated**:v3.0, please use new ccs.EventFrame() instead. |
| ccs.extBezierTo() → `any` | — |
| ccs.extCircleTo() → `any` | — |
| ccs.fmodf() → `any` | — |
| ccs.InnerActionFrame.create() → `ccs.InnerActionFrame` | Create the InnerAction frame **Deprecated**:v3.0, please use new ccs.InnerActionFrame() instead. |
| ccs.isSpriteContainPoint() → `any` | — |
| ccs.load(file: `string`, path?: `string`) → `{node: cc.Node, action: cc.Action}` | Analysis of studio JSON file |
| ccs.loadWithVisibleSize(file: `string`, path?: `string`) → `{node: cc.Node, action: cc.Action}` | Analysis of studio JSON file and layout ui widgets by visible size. |
| ccs.PositionFrame.create() → `ccs.PositionFrame` | Create the Position frame **Deprecated**:v3.0, please use new ccs.PositionFrame() instead. |
| ccs.registerTriggerClass(className: `string`, func: `function`) → `any` | Registers a trigger class to objectFactory type map. |
| ccs.RotationFrame.create() → `ccs.RotationFrame` | Create the Rotation frame **Deprecated**:v3.0, please use new ccs.RotationFrame() instead. |
| ccs.RotationSkewFrame.create() → `ccs.RotationSkewFrame` | Create the RotationSkew frame **Deprecated**:v3.0, please use new ccs.RotationSkewFrame() instead. |
| ccs.ScaleFrame.create() → `ccs.ScaleFrame` | Create the Scale frame **Deprecated**:v3.0, please use new ccs.ScaleFrame() instead. |
| ccs.sendEvent(event: `number`) → `any` | Sends event by trigger manager. |
| ccs.SkewFrame.create() → `ccs.SkewFrame` | Create the Skew frame **Deprecated**:v3.0, please use new ccs.SkewFrame() instead. |
| ccs.Skin.CanvasRenderCmd() → `any` | — |
| ccs.Skin.create(fileName?: `string`, rect?: `cc.Rect`) → `ccs.Skin` | allocates and initializes a skin. **Deprecated**:since v3.1, please use new construction instead |
| ccs.Skin.createWithSpriteFrameName(spriteFrameName: `string`) → `ccs.Skin` | allocates and initializes a skin. **Deprecated**:since v3.1, please use new construction instead |
| ccs.Skin.WebGLRenderCmd() → `any` | — |
| ccs.TextureFrame.create() → `ccs.TextureFrame` | Create the Texture frame **Deprecated**:v3.0, please use new ccs.TextureFrame() instead. |
| ccs.Timeline.create() → `ccs.Timeline` | Create the Timeline **Deprecated**:v3.0, please use new ccs.Timeline() instead. |
| ccs.TransformHelp.matrixToNode(matrix: `cc.AffineTransform`, node: `ccs.BaseData`) → `any` | — |
| ccs.TransformHelp.nodeConcat(target: `ccs.BaseData`, source: `ccs.BaseData`) → `any` | — |
| ccs.TransformHelp.nodeSub(target: `ccs.BaseData`, source: `ccs.BaseData`) → `any` | — |
| ccs.TransformHelp.nodeToMatrix(node: `ccs.BaseData`, matrix: `cc.AffineTransform`) → `any` | — |
| ccs.TransformHelp.transformFromParent(bone: `ccs.BaseData`) → `any` | Calculate a BaseData's transform matrix from parent node. |
| ccs.TransformHelp.transformFromParentWithoutScale() → `any` | — |
| ccs.TransformHelp.transformToParent() → `any` | — |
| ccs.TransformHelp.transformToParentWithoutScale() → `any` | — |
| ccs.TriggerObj.create() → `any` | — |
| ccs.Tween.create(bone: `ccs.Bone`) → `ccs.Tween` | Allocates and initializes a ArmatureAnimation. **Deprecated**:since v3.1, please use new construction instead |
| ccs.TweenFunction.backEaseIn() → `any` | — |
| ccs.TweenFunction.backEaseInOut() → `any` | — |
| ccs.TweenFunction.backEaseOut() → `any` | — |
| ccs.TweenFunction.bezieratFunction() → `any` | — |
| ccs.TweenFunction.bounceEaseIn() → `any` | — |
| ccs.TweenFunction.bounceEaseInOut() → `any` | — |
| ccs.TweenFunction.bounceEaseOut() → `any` | — |
| ccs.TweenFunction.circEaseIn() → `any` | — |
| ccs.TweenFunction.circEaseInOut() → `any` | — |
| ccs.TweenFunction.circEaseOut() → `any` | — |
| ccs.TweenFunction.cubicEaseIn() → `any` | — |
| ccs.TweenFunction.cubicEaseInOut() → `any` | — |
| ccs.TweenFunction.cubicEaseOut() → `any` | — |
| ccs.TweenFunction.customEase() → `any` | — |
| ccs.TweenFunction.easeIn() → `any` | — |
| ccs.TweenFunction.easeInOut() → `any` | — |
| ccs.TweenFunction.easeOut() → `any` | — |
| ccs.TweenFunction.elasticEaseIn() → `any` | — |
| ccs.TweenFunction.elasticEaseInOut() → `any` | — |
| ccs.TweenFunction.elasticEaseOut() → `any` | — |
| ccs.TweenFunction.expoEaseIn() → `any` | — |
| ccs.TweenFunction.expoEaseInOut() → `any` | — |
| ccs.TweenFunction.expoEaseOut() → `any` | — |
| ccs.TweenFunction.linear() → `any` | — |
| ccs.TweenFunction.quadEaseIn() → `any` | — |
| ccs.TweenFunction.quadEaseInOut() → `any` | — |
| ccs.TweenFunction.quadEaseOut() → `any` | — |
| ccs.TweenFunction.quadraticIn() → `any` | — |
| ccs.TweenFunction.quadraticOut() → `any` | — |
| ccs.TweenFunction.quartEaseIn() → `any` | — |
| ccs.TweenFunction.quartEaseInOut() → `any` | — |
| ccs.TweenFunction.quartEaseOut() → `any` | — |
| ccs.TweenFunction.quintEaseIn() → `any` | — |
| ccs.TweenFunction.quintEaseInOut() → `any` | — |
| ccs.TweenFunction.quintEaseOut() → `any` | — |
| ccs.TweenFunction.sineEaseIn() → `any` | — |
| ccs.TweenFunction.sineEaseInOut() → `any` | — |
| ccs.TweenFunction.sineEaseOut() → `any` | — |
| ccs.TweenFunction.tweenTo() → `any` | — |
| ccs.VisibleFrame.create() → `ccs.VisibleFrame` | Create the visible frame **Deprecated**:v3.0, please use new ccs.VisibleFrame() instead. |
| ccs.ZOrderFrame.create() → `ccs.ZOrderFrame` | Create the ZOrder frame **Deprecated**:v3.0, please use new ccs.ZOrderFrame() instead. |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `ccs` | `any` | The main namespace of Cocostudio, all classes, functions, properties and constants of Spine are defined in this namespace |
| `ccs._load` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `ccs.actionTimelineCache` | `any` | — |
| `ccs.ANIMATION_TYPE_LOOP_BACK` | `number` | The animation loop from back |
| `ccs.ANIMATION_TYPE_LOOP_FRONT` | `number` | The animation loop from front |
| `ccs.ANIMATION_TYPE_MAX` | `number` | The animation max |
| `ccs.ANIMATION_TYPE_NO_LOOP` | `number` | The animation isn't loop |
| `ccs.ANIMATION_TYPE_SINGLE_FRAME` | `number` | The animation just have one frame |
| `ccs.ANIMATION_TYPE_TO_LOOP_BACK` | `number` | The animation to loop from back |
| `ccs.ANIMATION_TYPE_TO_LOOP_FRONT` | `number` | The animation to loop from front |
| `ccs.ARMATURE_MAX_CHILD` | `number` | — |
| `ccs.ARMATURE_MAX_ZORDER` | `number` | — |
| `ccs.Armature.RenderCmd` | `any` | — |
| `ccs.AUTO_ADD_SPRITE_FRAME_NAME_PREFIX` | `boolean` | — |
| `ccs.BLEND_TYPE_ADD` | `number` | The value of the blend type of add |
| `ccs.BLEND_TYPE_ALPHA` | `number` | The value of the blend type of alpha |
| `ccs.BLEND_TYPE_DARKEN` | `number` | The value of the blend type of darken |
| `ccs.BLEND_TYPE_DIFFERENCE` | `number` | The value of the blend type of difference |
| `ccs.BLEND_TYPE_ERASE` | `number` | The value of the blend type of erase |
| `ccs.BLEND_TYPE_HIGHLIGHT` | `number` | The value of the blend type of highlight |
| `ccs.BLEND_TYPE_INVERT` | `number` | The value of the blend type of invert |
| `ccs.BLEND_TYPE_LAYER` | `number` | The value of the blend type of layer |
| `ccs.BLEND_TYPE_LIGHTEN` | `number` | The value of the blend type of lighten |
| `ccs.BLEND_TYPE_MULTIPLY` | `number` | The value of the blend type of multiply |
| `ccs.BLEND_TYPE_NORMAL` | `number` | The value of the blend type of normal |
| `ccs.BLEND_TYPE_OVERLAY` | `number` | The value of the blend type of overlay |
| `ccs.BLEND_TYPE_SCREEN` | `number` | The value of the blend type of screen |
| `ccs.BLEND_TYPE_SUBTRACT` | `number` | The value of the blend type of subtract |
| `ccs.Bone.RenderCmd` | `any` | — |
| `ccs.buttonReader` | `any` | — |
| `ccs.checkBoxReader` | `any` | — |
| `ccs.cocostudioVersion` | `string` | CocoStudio version |
| `ccs.CONST_A_ALPHA` | `string` | — |
| `ccs.CONST_A_ALPHA_OFFSET` | `string` | — |
| `ccs.CONST_A_BLEND_DST` | `string` | — |
| `ccs.CONST_A_BLEND_SRC` | `string` | — |
| `ccs.CONST_A_BLEND_TYPE` | `string` | — |
| `ccs.CONST_A_BLUE` | `string` | — |
| `ccs.CONST_A_BLUE_OFFSET` | `string` | — |
| `ccs.CONST_A_COCOS2D_PIVOT_X` | `string` | — |
| `ccs.CONST_A_COCOS2D_PIVOT_Y` | `string` | — |
| `ccs.CONST_A_COCOS2DX_X` | `string` | — |
| `ccs.CONST_A_COCOS2DX_Y` | `string` | — |
| `ccs.CONST_A_COLOR_TRANSFORM` | `string` | — |
| `ccs.CONST_A_DISPLAY_INDEX` | `string` | — |
| `ccs.CONST_A_DISPLAY_TYPE` | `string` | — |
| `ccs.CONST_A_DURATION` | `string` | — |
| `ccs.CONST_A_DURATION_TO` | `string` | — |
| `ccs.CONST_A_DURATION_TWEEN` | `string` | — |
| `ccs.CONST_A_EASING_PARAM` | `string` | — |
| `ccs.CONST_A_EVENT` | `string` | — |
| `ccs.CONST_A_FRAME_INDEX` | `string` | — |
| `ccs.CONST_A_GREEN` | `string` | — |
| `ccs.CONST_A_GREEN_OFFSET` | `string` | — |
| `ccs.CONST_A_HEIGHT` | `string` | — |
| `ccs.CONST_A_IS_ARMATURE` | `string` | — |
| `ccs.CONST_A_LOOP` | `string` | — |
| `ccs.CONST_A_MOVEMENT` | `string` | — |
| `ccs.CONST_A_MOVEMENT_DELAY` | `string` | — |
| `ccs.CONST_A_MOVEMENT_SCALE` | `string` | — |
| `ccs.CONST_A_NAME` | `string` | — |
| `ccs.CONST_A_PARENT` | `string` | — |
| `ccs.CONST_A_PIVOT_X` | `string` | — |
| `ccs.CONST_A_PIVOT_Y` | `string` | — |
| `ccs.CONST_A_PLIST` | `string` | — |
| `ccs.CONST_A_RED` | `string` | — |
| `ccs.CONST_A_RED_OFFSET` | `string` | — |
| `ccs.CONST_A_SCALE_X` | `string` | — |
| `ccs.CONST_A_SCALE_Y` | `string` | — |
| `ccs.CONST_A_SKEW_X` | `string` | — |
| `ccs.CONST_A_SKEW_Y` | `string` | — |
| `ccs.CONST_A_SOUND` | `string` | — |
| `ccs.CONST_A_SOUND_EFFECT` | `string` | — |
| `ccs.CONST_A_TWEEN_EASING` | `string` | — |
| `ccs.CONST_A_TWEEN_FRAME` | `string` | — |
| `ccs.CONST_A_TWEEN_ROTATE` | `string` | — |
| `ccs.CONST_A_WIDTH` | `string` | — |
| `ccs.CONST_A_X` | `string` | — |
| `ccs.CONST_A_Y` | `string` | — |
| `ccs.CONST_A_Z` | `string` | — |
| `ccs.CONST_ANIMATION` | `string` | — |
| `ccs.CONST_ANIMATION_DATA` | `string` | — |
| `ccs.CONST_ANIMATIONS` | `string` | — |
| `ccs.CONST_ARMATURE` | `string` | — |
| `ccs.CONST_ARMATURE_DATA` | `string` | — |
| `ccs.CONST_ARMATURES` | `string` | — |
| `ccs.CONST_BONE` | `string` | — |
| `ccs.CONST_BONE_DATA` | `string` | — |
| `ccs.CONST_COLOR_INFO` | `string` | — |
| `ccs.CONST_CONFIG_FILE_PATH` | `string` | — |
| `ccs.CONST_CONTENT_SCALE` | `string` | — |
| `ccs.CONST_CONTOUR` | `string` | — |
| `ccs.CONST_CONTOUR_DATA` | `string` | — |
| `ccs.CONST_CONTOUR_VERTEX` | `string` | — |
| `ccs.CONST_DISPLAY` | `string` | — |
| `ccs.CONST_DISPLAY_DATA` | `string` | — |
| `ccs.CONST_FL_NAN` | `string` | — |
| `ccs.CONST_FRAME` | `string` | — |
| `ccs.CONST_FRAME_DATA` | `string` | — |
| `ccs.CONST_MOVEMENT` | `string` | — |
| `ccs.CONST_MOVEMENT_BONE_DATA` | `string` | — |
| `ccs.CONST_MOVEMENT_DATA` | `string` | — |
| `ccs.CONST_SKELETON` | `string` | — |
| `ccs.CONST_SKIN_DATA` | `string` | — |
| `ccs.CONST_SUB_TEXTURE` | `string` | — |
| `ccs.CONST_TEXTURE_ATLAS` | `string` | — |
| `ccs.CONST_TEXTURE_DATA` | `string` | — |
| `ccs.CONST_VERSION` | `string` | — |
| `ccs.CONST_VERSION_2_0` | `number` | — |
| `ccs.CONST_VERSION_COMBINED` | `number` | — |
| `ccs.CONST_VERTEX_POINT` | `string` | — |
| `ccs.csLoader` | `any` | — |
| `ccs.DISPLAY_TYPE_ARMATURE` | `number` | The Armature flag of display render type. |
| `ccs.DISPLAY_TYPE_MAX` | `number` | — |
| `ccs.DISPLAY_TYPE_PARTICLE` | `number` | The Particle flag of display render type. |
| `ccs.DISPLAY_TYPE_SPRITE` | `number` | The Sprite flag of display render type. |
| `ccs.displayFactory` | `any` | — |
| `ccs.ENABLE_PHYSICS_CHIPMUNK_DETECT` | `boolean` | — |
| `ccs.ENABLE_PHYSICS_SAVE_CALCULATED_VERTEX` | `boolean` | — |
| `ccs.FRAME_TYPE_FADE` | `number` | The flag fade action type of Cocostudio frame. |
| `ccs.FRAME_TYPE_MAX` | `number` | The max flag of Cocostudio frame. |
| `ccs.FRAME_TYPE_MOVE` | `number` | The flag move action type of Cocostudio frame. |
| `ccs.FRAME_TYPE_ROTATE` | `number` | The flag rotate action type of Cocostudio frame. |
| `ccs.FRAME_TYPE_SCALE` | `number` | The flag scale action type of Cocostudio frame. |
| `ccs.FRAME_TYPE_TINT` | `number` | The flag tint action type of Cocostudio frame. |
| `ccs.Frame.tweenToMap` | `any` | — |
| `ccs.FrameEaseType` | `any` | The ease type of Cocostudio frame. |
| `ccs.imageViewReader` | `any` | — |
| `ccs.InnerActionType` | `any` | — |
| `ccs.labelAtlasReader` | `any` | — |
| `ccs.labelBMFontReader` | `any` | — |
| `ccs.labelReader` | `any` | — |
| `ccs.layoutReader` | `any` | — |
| `ccs.listViewReader` | `any` | — |
| `ccs.load.preload` | `boolean` | — |
| `ccs.load.validate` | `any` | — |
| `ccs.loadingBarReader` | `any` | — |
| `ccs.MAX_VERTEXZ_VALUE` | `number` | — |
| `ccs.MovementEventType` | `any` | movement event type enum |
| `ccs.pageViewReader` | `any` | — |
| `ccs.PT_RATIO` | `number` | — |
| `ccs.sceneReader` | `any` | — |
| `ccs.scrollViewReader` | `any` | — |
| `ccs.Skin.RenderCmd` | `any` | — |
| `ccs.sliderReader` | `any` | — |
| `ccs.textFieldReader` | `any` | — |
| `ccs.TransformHelp.helpParentNode` | `any` | — |
| `ccs.TweenType` | `any` | TweenType |
| `ccs.uiReader` | `any` | — |
| `ccs.VERSION_CHANGE_ROTATION_RANGE` | `number` | — |
| `ccs.VERSION_COLOR_READING` | `number` | — |
| `ccs.VERSION_COMBINED` | `number` | — |
