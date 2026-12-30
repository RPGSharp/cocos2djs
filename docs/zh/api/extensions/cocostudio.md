# CocosStudio

源码目录：`src/extensions/cocostudio/` · 类 79 · 函数 98 · 常量/变量 152

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.Component](#cccomponent) | `cc.Class` | CocoStudio中组件的基类 |
| [cc.ComponentContainer](#cccomponentcontainer) | `cc.Class` | Cocostudio的组件容器，它有一些组件。 |
| [ccs._parser](#ccs_parser) | `cc.Class` | — |
| [ccs.ActionFadeFrame](#ccsactionfadeframe) | `ccs.ActionFrame` | Cocostudio 的淡入淡出动作框架。 |
| [ccs.ActionFrame](#ccsactionframe) | `ccs.Class` | Cocostudio 的动作框架。它是 ccs.ActionMoveFrame、ccs.ActionScaleFrame 等的基类。 |
| [ccs.actionManager](#ccsactionmanager) | `—` | ccs.ActionManager 的基础单例对象。 |
| [ccs.ActionMoveFrame](#ccsactionmoveframe) | `ccs.ActionFrame` | Cocostudio 的移动动作框架。 |
| [ccs.ActionNode](#ccsactionnode) | `ccs.Class` | Cocostudio的动作节点，包含动作目标、动作帧列表和当前帧索引。可以通过调用playAciton来播放动作。 |
| [ccs.ActionObject](#ccsactionobject) | `ccs.Class` | Cocostudio 的动作对象。 |
| [ccs.ActionRotationFrame](#ccsactionrotationframe) | `ccs.ActionFrame` | Cocostudio 的旋转动作框架。 |
| [ccs.ActionScaleFrame](#ccsactionscaleframe) | `ccs.ActionFrame` | Cocostudio 的比例动作框架 |
| [ccs.ActionTimeline](#ccsactiontimeline) | `cc.Action` | 动作时间表 |
| [ccs.ActionTimelineData](#ccsactiontimelinedata) | `ccs.Class` | 动作时间线数据 |
| [ccs.ActionTintFrame](#ccsactiontintframe) | `ccs.ActionFrame` | Cocostudio 的色调动作框架。 |
| [ccs.AlphaFrame](#ccsalphaframe) | `ccs.Frame` | 阿尔法帧 |
| [ccs.AnchorPointFrame](#ccsanchorpointframe) | `ccs.Frame` | 锚点框架 |
| [ccs.AnimationData](#ccsanimationdata) | `ccs.Class` | — |
| [ccs.AnimationEvent](#ccsanimationevent) | `ccs.Class` | 动画事件类，它有回调、目标和参数。 |
| [ccs.Armature](#ccsarmature) | `ccs.Node` | Armature的主要类，它播放骨架动画，管理和更新骨骼的状态。 |
| [ccs.ArmatureAnimation](#ccsarmatureanimation) | `ccs.ProcessBase` | Armature的Animation类，它播放骨架动画，并控制速度比例和管理动画帧。 |
| [ccs.ArmatureData](#ccsarmaturedata) | `ccs.Class` | — |
| [ccs.armatureDataManager](#ccsarmaturedatamanager) | `—` | ccs.armatureDataManager 是一个单例对象，用于格式化和管理骨架配置和骨架动画 |
| [ccs.ArmatureDisplayData](#ccsarmaturedisplaydata) | `ccs.DisplayData` | 电枢显示数据类 |
| [ccs.ArmatureMovementDispatcher](#ccsarmaturemovementdispatcher) | `ccs.Class` | 触发器管理器的电枢运动调度程序。 |
| [ccs.BaseData](#ccsbasedata) | `ccs.Class` | — |
| [ccs.BaseTriggerAction](#ccsbasetriggeraction) | `ccs.Class` | 触发动作的基类 |
| [ccs.BaseTriggerCondition](#ccsbasetriggercondition) | `ccs.Class` | 触发条件的基类。 |
| [ccs.BatchNode](#ccsbatchnode) | `cc.Node` | 批处理节点到 Armature |
| [ccs.BlendFuncFrame](#ccsblendfuncframe) | `ccs.Frame` | — |
| [ccs.Bone](#ccsbone) | `ccs.Node` | 骨架的骨骼，它具有骨骼数据、显示管理器和骨架的变换数据。 |
| [ccs.BoneData](#ccsbonedata) | `ccs.BaseData` | — |
| [ccs.BoneNode](#ccsbonenode) | `—` | 骨节点 |
| [ccs.ColliderBody](#ccscolliderbody) | `ccs.Class` | ccs.ColliderBody 的基类 |
| [ccs.ColliderDetector](#ccscolliderdetector) | `ccs.Class` | ccs.ColliderDetector 的基类 |
| [ccs.ColliderFilter](#ccscolliderfilter) | `ccs.Class` | ccs.ColliderFilter 的基类 |
| [ccs.ColorFrame](#ccscolorframe) | `ccs.Frame` | 彩框 |
| [ccs.ComAttribute](#ccscomattribute) | `ccs.Component` | Cocostudio 的属性组件。 |
| [ccs.ComAudio](#ccscomaudio) | `ccs.Component` | Cocostudio 的音频组件。 |
| [ccs.ComController](#ccscomcontroller) | `ccs.Component` | Cocostudio 的控制器组件。 |
| [ccs.ComExtensionData](#ccscomextensiondata) | `ccs.Component` | — |
| [ccs.ComRender](#ccscomrender) | `ccs.Component` | Cocostudio 的渲染组件。 |
| [ccs.ContourData](#ccscontourdata) | `—` | Cocos Armature 的 Contour 数据信息。 |
| [ccs.ContourVertex2](#ccscontourvertex2) | `—` | 轮廓顶点 |
| [ccs.dataReaderHelper](#ccsdatareaderhelper) | `—` | ccs.dataReaderHelper 是一个用于读取 CocoStudio 数据的单例对象 |
| [ccs.DecorativeDisplay](#ccsdecorativedisplay) | `ccs.Class` | 为 Cocos Armature 装饰一个显示节点 |
| [ccs.DisplayData](#ccsdisplaydata) | `ccs.Class` | 该类用于保存显示数据。 |
| [ccs.DisplayManager](#ccsdisplaymanager) | `cc.Class` | CocoStudio Armature 骨骼的显示管理器。 |
| [ccs.EventFrame](#ccseventframe) | `ccs.Frame` | 事件框架 |
| [ccs.Frame](#ccsframe) | `—` | 时间线框架。 |
| [ccs.FrameData](#ccsframedata) | `ccs.BaseData` | FrameData在此Armature中保存了骨架动画所需的帧数据。 |
| [ccs.FrameEvent](#ccsframeevent) | `—` | Armature 的框架事件类。 |
| [ccs.InnerActionFrame](#ccsinneractionframe) | `ccs.Frame` | 内部动作框架 |
| [ccs.MovementBoneData](#ccsmovementbonedata) | `ccs.Class` | MovementBoneData保存了Bone运动的名称、延迟、帧列表。 |
| [ccs.MovementData](#ccsmovementdata) | `—` | Cocos Armature 的运动数据信息。 |
| [ccs.MovementEvent](#ccsmovementevent) | `—` | Armature 的运动事件类。 |
| [ccs.objectFactory](#ccsobjectfactory) | `—` | 创建对象工厂的单例对象，它创建带有类名的对象，并管理类型映射。 |
| [ccs.ParticleDisplayData](#ccsparticledisplaydata) | `ccs.DisplayData` | 粒子显示数据类。 |
| [ccs.PositionFrame](#ccspositionframe) | `ccs.Frame` | 位置框架 |
| [ccs.ProcessBase](#ccsprocessbase) | `ccs.Class` | Cocostudio 的基本进程类。 |
| [ccs.RelativeData](#ccsrelativedata) | `—` | relativedata 用于为骨架数据管理器保存 plist 文件、骨架文件、动画和纹理。 |
| [ccs.RotationFrame](#ccsrotationframe) | `ccs.Frame` | 旋转框架 |
| [ccs.RotationSkewFrame](#ccsrotationskewframe) | `ccs.SkewFrame` | 旋转倾斜框架 |
| [ccs.ScaleFrame](#ccsscaleframe) | `—` | 秤架 |
| [ccs.SkeletonNode](#ccsskeletonnode) | `—` | 骨架节点 |
| [ccs.SkewFrame](#ccsskewframe) | `ccs.Frame` | 斜架 |
| [ccs.Skin](#ccsskin) | `ccs.Sprite` | ccs.Bone 使用 ccs.Skin 在屏幕上显示。 |
| [ccs.SpriteDisplayData](#ccsspritedisplaydata) | `ccs.DisplayData` | 精灵显示数据类。 |
| [ccs.spriteFrameCacheHelper](#ccsspriteframecachehelper) | `—` | ccs.spriteFrameCacheHelper 是一个单例对象，它是一个精灵帧缓存助手 |
| [ccs.TextureData](#ccstexturedata) | `—` | Cocos Armature 的纹理数据信息 |
| [ccs.TextureFrame](#ccstextureframe) | `ccs.Frame` | 纹理框架 |
| [ccs.Timeline](#ccstimeline) | `ccs.Class` | 时间轴对象 |
| [ccs.TInfo](#ccstinfo) | `ccs.Class` | — |
| [ccs.TransformHelp](#ccstransformhelp) | `ccs.Class` | — |
| [ccs.triggerManager](#ccstriggermanager) | `—` | Cocostudio 的触发器管理器 |
| [ccs.TriggerObj](#ccstriggerobj) | `ccs.Class` | Cocostudio的触发对象。 |
| [ccs.Tween](#ccstween) | `ccs.ProcessBase` | Armature 的补间类。 |
| [ccs.TweenFunction](#ccstweenfunction) | `ccs.Class` | — |
| [ccs.VisibleFrame](#ccsvisibleframe) | `ccs.Frame` | 可见框架 |
| [ccs.ZOrderFrame](#ccszorderframe) | `ccs.Frame` | z订单框架 |

## `cc.Component`

CocoStudio中组件的基类

> 继承自 `cc.Class` · 定义于 `src/extensions/cocostudio/components/CCComponent.js`

**构造函数**：new cc.Component()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.Component 的构建 |
| getName() → `string` | 返回 cc.Component 的名称。 |
| getOwner() → `*` | 返回 cc.Component 的所有者。 |
| init() → `boolean` | 初始化 cc.Component。 |
| isEnabled() → `boolean` | 返回组件是否启用。 |
| onEnter() → `any` | 组件进入阶段时的回调。 |
| onExit() → `any` | 组件退出阶段时的回调。 |
| serialize(reader: `any`) → `any` | 序列化组件对象。 |
| setEnabled(enable: `any`) → `any` | 设置组件是否启用。 |
| setName(name: `string`) → `any` | 将名称设置为 cc.Component。 |
| setOwner(owner: `any`) → `any` | 将所有者设置为 cc.Component。 |
| update(delta: `any`) → `any` | 如果计划更新，则每帧回调。 |

## `cc.ComponentContainer`

Cocostudio的组件容器，它有一些组件。

> 继承自 `cc.Class` · 定义于 `src/extensions/cocostudio/components/CCComponentContainer.js`

**构造函数**：new cc.ComponentContainer()

**方法**

| 签名 | 说明 |
| --- | --- |
| add(component: `cc.Component`) → `boolean` | 将组件添加到容器中 |
| ctor(node: `any`) → `any` | cc.ComponentContainer的构建 |
| getComponent(name: `any`) → `*` | 按名称获取组件。 |
| isEmpty() → `boolean` | 返回容器是否为空。 |
| remove(name: `string \| cc.Component`) → `boolean` | 按名称或组件对象从容器中删除组件。 |
| removeAll() → `any` | 删除容器的所有组件。 |
| visit(delta: `number`) → `any` | 拜访导演回电。它调用每一帧。 |

## `ccs._parser`

> 继承自 `cc.Class` · 定义于 `src/extensions/cocostudio/loader/load.js`

**构造函数**：new ccs._parser()

**方法**

| 签名 | 说明 |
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

Cocostudio 的淡入淡出动作框架。

> 继承自 `ccs.ActionFrame` · 定义于 `src/extensions/cocostudio/action/CCActionFrame.js`

**构造函数**：new ccs.ActionFadeFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ActionFadeFrame 的构建 |
| getAction(duration?: `any`) → `any` | 返回带有缓动的淡入淡出动作。 |
| getOpacity() → `number` | 返回淡入淡出动作的不透明度。 |
| setOpacity(opacity: `number`) → `any` | 更改淡入淡出动作的不透明度。 |

## `ccs.ActionFrame`

Cocostudio 的动作框架。它是 ccs.ActionMoveFrame、ccs.ActionScaleFrame 等的基类。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/action/CCActionFrame.js`

**构造函数**：new ccs.ActionFrame()

**属性**

| 签名 | 说明 |
| --- | --- |
| easingType: `number` | ccs.ActionFrame 的缓动类型 |
| frameIndex: `number` | ccs.ActionFrame 的帧索引 |
| frameType: `number` | ccs.ActionFrame 的帧类型 |
| time: `number` | ccs.ActionFrame 的时间 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.ActionFrame 的构造函数。 |
| getAction(duration: `number`, srcFrame: `ccs.ActionFrame`) → `null` | 返回 ActionFrame 的动作。它的子类需要重写它。 |
| setEasingParameter(parameter: `any[]`) → `any` | 将缓动参数设置为动作框架。 |
| setEasingType(easingType: `number`) → `any` | 将缓动类型设置为 ccs.ActionFrame |

## `ccs.actionManager`

ccs.ActionManager 的基础单例对象。

> 定义于 `src/extensions/cocostudio/action/CCActionManager.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| clear() → `any` | 清除数据：释放所有动作。 |
| getActionByName(jsonName: `string`, actionName: `string`) → `ccs.ActionObject` | 获取具有名称的 actionObject。 |
| initWithDictionary(jsonName: `string`, dic: `any`, root: `any`) → `any` | 使用 json 字典初始化属性 |
| playActionByName(jsonName: `string`, actionName: `string`, fun: `cc.CallFunc`) → `any` | 执行带有名称的动作。 |
| releaseActions() → `any` | 释放所有动作。 |
| stopActionByName(jsonName: `string`, actionName: `string`) → `any` | 停止具有名称的动作。 |

## `ccs.ActionMoveFrame`

Cocostudio 的移动动作框架。

> 继承自 `ccs.ActionFrame` · 定义于 `src/extensions/cocostudio/action/CCActionFrame.js`

**构造函数**：new ccs.ActionMoveFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ActionMoveFrame 的构建 |
| getAction(duration?: `any`) → `any` | 返回 ActionFrame 的 CCAction。 |
| getPosition() → `cc.Point` | 返回移动动作位置。 |
| setPosition(pos: `cc.Point \| number`, y: `number`) → `any` | 更改移动动作位置。 |

## `ccs.ActionNode`

Cocostudio的动作节点，包含动作目标、动作帧列表和当前帧索引。可以通过调用playAciton来播放动作。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/action/CCActionNode.js`

**构造函数**：new ccs.ActionNode()

**方法**

| 签名 | 说明 |
| --- | --- |
| addFrame(frame: `ccs.ActionFrame`) → `any` | 将 ActionFrame 推回到 ccs.ActionNode。 |
| clearAllFrame() → `any` | 从 ccs.ActionNode 中删除所有 ActionFrame。 |
| ctor() → `any` | ccs.ActionNode的构建 |
| deleteFrame(frame: `ccs.ActionFrame`) → `any` | 从 ccs.ActionNode 中删除 ActionFrame。 |
| getActionNode() → `cc.Node` | 返回 ccs.ActionNode 的目标节点 |
| getActionTag() → `number` | 返回 ccs.ActionNode 的标签 |
| getFirstFrameIndex() → `number` | 返回第一个 ActionFrame 的索引。 |
| getLastFrameIndex() → `number` | 返回最后一个 ccs.ActionFrame 的索引。 |
| getObject() → `*` | 返回将运动作作的节点。 |
| getUnitTime() → `number` | 返回帧的时间间隔。 |
| initWithDictionary(dic: `any`, root: `any`) → `any` | 使用 json 字典初始化属性 |
| insertFrame(index: `number`, frame: `ccs.ActionFrame`) → `any` | 将 ActionFrame 插入 ccs.ActionNode。 |
| isActionDoneOnce() → `boolean` | 如果动作完成一次则返回。 |
| playAction(fun: `cc.CallFunc`) → `any` | 播放 ccs.ActionNode 的动作。 |
| setActionTag(tag: `number`) → `any` | 将标签设置为 ccs.ActionNode |
| setObject(node: `any`) → `any` | 设置将运动作作的节点。 |
| setUnitTime(time: `number`) → `any` | 设置帧的时间间隔。 |
| stopAction() → `any` | 停止动作。 |
| updateActionToTimeLine(time: `number`) → `boolean` | 将动作状态更新到某个时间。 |

## `ccs.ActionObject`

Cocostudio 的动作对象。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/action/CCActionObject.js`

**构造函数**：new ccs.ActionObject()

**方法**

| 签名 | 说明 |
| --- | --- |
| addActionNode(node: `ccs.ActionNode`) → `any` | 添加一个 ActionNode 来播放动作。 |
| ctor() → `any` | ccs.ActionObject 的构造。 |
| getCurrentTime() → `number` | 返回帧的当前时间。 |
| getLoop() → `boolean` | 返回该动作是否将循环播放。 |
| getName() → `string` | 返回 ccs.ActionObject 的名称 |
| getTotalTime() → `number` | 返回帧的总时间。 |
| getUnitTime() → `number` | 返回帧的时间间隔。 |
| initWithDictionary(dic: `any`, root: `any`) → `any` | 使用 json 字典初始化属性 |
| isPlaying() → `boolean` | 如果动作正在播放则返回。 |
| pause() → `any` | 暂停动作。 |
| play(fun?: `cc.CallFunc`) → `any` | 播放动作。 |
| removeActionNode(node: `ccs.ActionNode`) → `any` | 删除播放动作的 ActionNode。 |
| setCurrentTime(time: `number`) → `any` | 设置帧的当前时间。 |
| setLoop(loop: `boolean`) → `any` | 设置动作是否循环播放。 |
| setName(name: `string`) → `any` | 将名称设置为 ccs.ActionObject |
| setUnitTime(time: `number`) → `any` | 设置帧的时间间隔。 |
| simulationActionUpdate(dt: `number`) → `any` | 调度程序更新功能 |
| stop() → `any` | 停止动作。 |
| updateToFrameByTime(time: `any`) → `any` | 按时间更新帧。 |

## `ccs.ActionRotationFrame`

Cocostudio 的旋转动作框架。

> 继承自 `ccs.ActionFrame` · 定义于 `src/extensions/cocostudio/action/CCActionFrame.js`

**构造函数**：new ccs.ActionRotationFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ActionRotationFrame 的构建 |
| getAction(duration?: `any`, srcFrame?: `any`) → `any` | 返回 ActionFrame 的 CCAction。 |
| getRotation() → `number` | 返回旋转动作旋转。 |
| setRotation(rotation: `number`) → `any` | 更改旋转动作旋转。 |

## `ccs.ActionScaleFrame`

Cocostudio 的比例动作框架

> 继承自 `ccs.ActionFrame` · 定义于 `src/extensions/cocostudio/action/CCActionFrame.js`

**构造函数**：new ccs.ActionScaleFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ActionScaleFrame 的构建 |
| getAction(duration?: `any`) → `any` | 返回 ActionFrame 的动作。 |
| getScaleX() → `number` | 返回缩放动作scaleX。 |
| getScaleY() → `number` | 返回缩放动作scaleY。 |
| setScaleX(scaleX: `number`) → `any` | 更改缩放动作scaleX。 |
| setScaleY(scaleY: `number`) → `any` | 更改缩放动作scaleY。 |

## `ccs.ActionTimeline`

动作时间表

> 继承自 `cc.Action` · 定义于 `src/extensions/cocostudio/timeline/ActionTimeline.js`

**构造函数**：new ccs.ActionTimeline()

**方法**

| 签名 | 说明 |
| --- | --- |
| addAnimationInfo(info: `any`) → `any` | 添加动画信息 |
| addTimeline(timeline: `ccs.Timeline`) → `any` | 将时间轴添加到 ActionTimeline |
| clearFrameEventCallFunc() → `any` | 删除事件 |
| clearLastFrameCallFunc() → `any` | — |
| clone() → `any` | 克隆这个时间线 |
| ctor() → `any` | — |
| getAnimationInfo(name: `any`) → `any` | — |
| getCurrentFrame() → `number` | 获取当前帧。 |
| getDuration() → `number` | 获取当前动画持续时间。 |
| getEndFrame() → `number` | 该动作的结束帧。 |
| getStartFrame() → `number` | 该动作的起始帧索引 |
| getTimelines() → `array \| null` | 获取时间线列表 |
| getTimeSpeed() → `number` | 获取当前动画速度。 |
| gotoFrameAndPause(startIndex: `startIndex`) → `any` | 转到指定的帧索引，并在此索引处暂停。 |
| gotoFrameAndPlay(startIndex: `startIndex`, endIndex: `[endIndex=]`, currentFrameIndex: `[currentFrameIndex=]`, loop: `[loop=]`) → `any` | 转到指定的帧索引，并从该索引开始播放。 |
| init() → `any` | — |
| isAnimationInfoExists(name: `any`) → `any` | — |
| isDone() → `any` | 是否完整 |
| isPlaying() → `any` | 是否正在播放 Action。 |
| pause() → `any` | 暂停动画。 |
| play(name: `string`, loop: `boolean`) → `any` | — |
| removeAnimationInfo(name: `string`) → `any` | 删除动画信息 |
| removeTimeline(timeline: `ccs.Timeline`) → `any` | 将时间线删除到动作时间线 |
| resume() → `any` | 恢复动画。 |
| reverse() → `null` | 未定义反向； |
| setCurrentFrame(frameIndex: `any`) → `any` | 设置当前帧索引，这将导致动作播放到该帧。 |
| setDuration(duration: `number`) → `any` | 整个动作的持续时间 |
| setFrameEventCallFunc(listener: `function`) → `any` | 设置框架事件 |
| setLastFrameCallFunc(listener: `any`) → `any` | — |
| setTimeSpeed(speed: `number`) → `any` | 设置动画速度，这将加快或减慢速度。 |
| startWithTarget(target: `cc.Node`) → `any` | 从节点开始。 |
| step(delta?: `any`) → `any` | 踏着这条时间线。 |

## `ccs.ActionTimelineData`

动作时间线数据

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/timeline/ActionTimeline.js`

**构造函数**：new ccs.ActionTimelineData()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(actionTag: `any`) → `any` | — |
| getActionTag() → `any` | 获取动作标签。 |
| setActionTag(actionTag: `number`) → `any` | 设置动作标签。 |

## `ccs.ActionTintFrame`

Cocostudio 的色调动作框架。

> 继承自 `ccs.ActionFrame` · 定义于 `src/extensions/cocostudio/action/CCActionFrame.js`

**构造函数**：new ccs.ActionTintFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ActionTintFrame 的构建 |
| getAction(duration?: `any`) → `any` | 返回带有缓动的色调动作。 |
| getColor() → `cc.Color` | 返回色调动作的颜色。 |
| setColor(color: `cc.Color`) → `any` | 更改色调动作颜色。 |

## `ccs.AlphaFrame`

阿尔法帧

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.AlphaFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | — |
| ctor() → `any` | — |
| getAlpha() → `number` | 获取阿尔法 |
| onEnter(nextFrame?: `any`) → `any` | — |
| setAlpha(alpha: `number`) → `any` | 设置阿尔法 |

## `ccs.AnchorPointFrame`

锚点框架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.AnchorPointFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getAnchorPoint() → `cc.p` | 获取锚点 |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setAnchorPoint(point: `cc.p`) → `any` | 设置锚点 |

## `ccs.AnimationData`

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.AnimationData()

**属性**

| 签名 | 说明 |
| --- | --- |
| movementDataDic: `any` | — |
| movementNames: `any` | — |
| name: `any` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| addMovement(moveData: `ccs.MovementData`) → `any` | 将运动数据添加到运动数据字典中 |
| getMovement(moveName: `string`) → `ccs.MovementData` | 从运动数据字典中获取运动数据 |
| getMovementCount() → `number` | 获取运动数据字典的计数 |

## `ccs.AnimationEvent`

动画事件类，它有回调、目标和参数。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js`

**构造函数**：new ccs.AnimationEvent()

**方法**

| 签名 | 说明 |
| --- | --- |
| call() → `any` | — |
| ctor(callFunc: `function`, target: `object`, data?: `object`) → `any` | ccs.AnimationEvent 的构造函数 |
| setArguments(args: `any`) → `any` | — |

## `ccs.Armature`

Armature的主要类，它播放骨架动画，管理和更新骨骼的状态。

> 继承自 `ccs.Node` · 定义于 `src/extensions/cocostudio/armature/CCArmature.js`

**构造函数**：new ccs.Armature()

**属性**

| 签名 | 说明 |
| --- | --- |
| animation: `ccs.ArmatureAnimation` | 动画 |
| armatureData: `ccs.ArmatureData` | 电枢数据 |
| batchNode: `cc.SpriteBatchNode` | 电枢的批处理节点 |
| body: `any` | 电枢本体 |
| colliderFilter: `ccs.ColliderFilter` | 电枢碰撞滤波器 |
| name: `string` | 电枢名称 |
| parentBone: `ccs.Bone` | 骨架节点的父骨骼 |
| version: `number` | 版本 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addBone(bone: `ccs.Bone`, parentName: `string`) → `any` | 向该骨架添加骨骼 |
| addChild(child: `any`, localZOrder: `any`, tag: `any`) → `any` | — |
| changeBoneParent(bone: `ccs.Bone`, parentName: `string`) → `any` | 使用指定的父级名称更改骨骼的父级。 |
| createBone(boneName: `string`) → `ccs.Bone` | 创建一个带有名称的骨骼 |
| ctor(name: `string`, parentBone: `ccs.Bone`) → `any` | 创建一个骨架节点。 |
| drawContour() → `any` | 绘制轮廓 |
| getAnimation() → `ccs.ArmatureAnimation` | 获取该骨架的动画。 |
| getArmatureData() → `ccs.ArmatureData` | 返回 ccs.Armature 的armatureData |
| getArmatureTransformDirty() → `boolean` | 电枢变换脏吸气剂 |
| getBatchNode() → `any` | — |
| getBlendFunc() → `cc.BlendFunc` | 返回 ccs.Armature 的 blendFunc |
| getBody() → `any` | — |
| getBone(name: `string`) → `ccs.Bone` | 获取指定名称的骨骼 |
| getBoneAtPoint(x: `number`, y: `number`) → `ccs.Bone` | 当骨骼包含该点时，则返回该点。 |
| getBoneDic() → `any` | 获取 CCArmature 的骨骼字典 |
| getBoundingBox() → `cc.Rect` | 这个boundingBox每次都会计算所有骨骼的boundingBox |
| getOffsetPoints() → `any` | — |
| getParentBone() → `ccs.Bone` | 返回 ccs.Armature 的父骨骼。 |
| getShapeList() → `any` | — |
| getVersion() → `number` | 版本获取器 |
| init(name?: `string`, parentBone?: `ccs.Bone`) → `boolean` | 使用指定名称和 CCBone 初始化 CCArmature |
| onEnter() → `any` | ccs.Armature进入阶段时的回调。 |
| onExit() → `any` | ccs.Armature退出阶段时的回调。 |
| removeBone(bone: `ccs.Bone`, recursion: `boolean`) → `any` | 移除具有指定名称的骨骼。如果递归，它也会递归地删除子骨骼。 |
| setAnimation(animation: `ccs.ArmatureAnimation`) → `any` | 为该骨架设置动画 |
| setArmatureData(armatureData: `ccs.ArmatureData`) → `any` | 将armatureData设置为此Armature |
| setBatchNode(batchNode: `any`) → `any` | — |
| setBlendFunc(blendFunc: `cc.BlendFunc \| number`, dst?: `number`) → `any` | 将 BlendFunc 设置为 ccs.Armature |
| setBody(body: `any`) → `any` | — |
| setColliderFilter(filter: `ccs.ColliderFilter`) → `any` | 设置碰撞过滤器 |
| setParentBone(parentBone: `ccs.Bone`) → `any` | 设置该骨架的父骨骼 |
| setVersion(version: `number`) → `any` | 版本设置器 |
| update(dt: `number`) → `any` | ccs.Armature的更新回调，更新动画状态并更新骨骼状态。 |
| updateOffsetPoint() → `any` | 设置 contentSize 并计算锚点。 |
| visit(parent: `any`) → `any` | — |

## `ccs.ArmatureAnimation`

Armature的Animation类，它播放骨架动画，并控制速度比例和管理动画帧。

> 继承自 `ccs.ProcessBase` · 定义于 `src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js`

**构造函数**：new ccs.ArmatureAnimation(armature?: `ccs.Armature`)

**属性**

| 签名 | 说明 |
| --- | --- |
| animationData: `ccs.AnimationData` | 动画数据 |
| animationScale: `number` | 动画播放速度比例 |
| ignoreFrameEvent: `boolean` | 指示是否忽略帧事件 |
| speedScale: `number` | 动画播放速度比例 |
| userObject: `any` | 用户自定义对象 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(armature?: `any`) → `any` | — |
| frameEvent(bone: `ccs.Bone`, frameEventName: `string`, originFrameIndex: `number`, currentFrameIndex: `number`) → `any` | 发出帧事件 |
| getAnimationData() → `ccs.AnimationData` | 返回动画的动画数据。 |
| getAnimationScale() → `number` | 返回动画播放速度比例。 **已弃用**：自 v3.0 起，请改用 getSpeedScale。 |
| getCurrentMovementID() → `string` | 返回当前运动的Id |
| getMovementCount() → `number` | 返回电枢运动的长度 |
| getSpeedScale() → `number` | 返回动画播放速度比例。 |
| getUserObject() → `any` | 返回动画的用户对象。 |
| gotoAndPause(frameIndex: `number`) → `any` | 转到指定帧并暂停当前运动。 |
| gotoAndPlay(frameIndex: `number`) → `any` | — |
| init(armature: `ccs.Armature`) → `boolean` | 使用骨架对象初始化 |
| isIgnoreFrameEvent() → `boolean` | 确定是否忽略帧事件 |
| movementEvent(armature: `ccs.Armature`, movementType: `number`, movementID: `string`) → `any` | 发出移动事件 |
| pause() → `any` | 暂停骨架动画。 |
| play(animationName?: `any`, durationTo?: `any`, loop?: `any`) → `any` | 按动画名称播放动画。 |
| playByIndex(animationIndex: `number`, durationTo: `number`, durationTween: `number`, loop: `number`, tweenEasing?: `number`) → `any` | 使用索引播放动画，其他参数与播放相同。 **已弃用**：从 v3.0 开始，请使用 playWithIndex 代替。 |
| playWithIndex(animationIndex: `number \| any[]`, durationTo: `number`, loop: `number`) → `any` | 使用索引播放动画，其他参数与播放相同。 |
| playWithIndexes(movementIndexes: `any[]`, durationTo: `number`, loop: `boolean`) → `any` | 按索引播放动画 |
| playWithNames(movementNames: `any[]`, durationTo: `number`, loop: `boolean`) → `any` | 播放带名字的动画 |
| resume() → `any` | 恢复骨架动画。 |
| setAnimationData(data: `ccs.AnimationData`) → `any` | 将动画数据设置为动画。 |
| setAnimationScale(animationScale: `number`) → `any` | 设置动画播放速度比例。 **已弃用**：从 v3.0 开始，请使用 setSpeedScale 代替。 |
| setFrameEventCallFunc(callFunc: `function`, target: `any`) → `any` | 将帧事件回调设置为动画。 |
| setMovementEventCallFunc(callFunc: `function`, target: `any`) → `any` | 将运动事件回调设置为动画。 |
| setSpeedScale(speedScale: `number`) → `any` | 设置动画播放速度比例。 |
| setUserObject(userObject: `any`) → `any` | 将用户对象设置为动画。 |
| stop() → `any` | 停止骨架动画。 |
| update(dt: `number`) → `any` | 更新 ccs.Tween 列表的状态，调用帧事件的回调和调用移动事件的回调。 |
| updateHandler() → `any` | 更新将调用此处理程序，您可以在此处处理您的逻辑 |
| updateMovementList() → `any` | 更新运动列表。 |

## `ccs.ArmatureData`

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.ArmatureData()

**属性**

| 签名 | 说明 |
| --- | --- |
| boneDataDic: `any` | 骨骼数据字典 |
| dataVersion: `number` | 电枢数据的数据版本 |
| name: `string` | 电枢数据的名称 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addBoneData(boneData: `ccs.BoneData`) → `any` | 将骨骼数据添加到字典中 |
| ctor() → `any` | ccs.ArmatureData 的构建 |
| getBoneData(boneName: `string`) → `ccs.BoneData` | 通过骨骼名称获取骨骼数据 |
| getBoneDataDic() → `any` | 获取骨骼数据字典 |
| init() → `boolean` | 初始化 ccs.ArmatureData |

## `ccs.armatureDataManager`

ccs.armatureDataManager 是一个单例对象，用于格式化和管理骨架配置和骨架动画

> 定义于 `src/extensions/cocostudio/armature/utils/CCArmatureDataManager.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| addAnimationData(id: `string`, animationData: `ccs.AnimationData`, configFilePath: `any`) → `any` | 将动画数据添加到骨架数据管理器。 |
| addArmatureData(id: `string`, armatureData: `ccs.ArmatureData`, configFilePath: `any`) → `any` | 添加电枢数据 |
| addArmatureFileInfo(/*imagePath: `string`, plistPath: `string`, configFilePath*/: `string`) → `any` | 添加ArmatureFileInfo，它由CCArmatureDataManager管理。 |
| addArmatureFileInfoAsync(/*imagePath: `string`, plistPath: `string`, configFilePath: `string`, selector: `Function`, target*/: `any`) → `any` | 添加ArmatureFileInfo，它由CCArmatureDataManager管理。 |
| addRelativeData(configFilePath: `string`) → `any` | 添加Armature数据管理器的RelativeData。 |
| addSpriteFrameFromFile(plistPath: `string`, imagePath: `string`, configFilePath: `string`) → `any` | 将精灵帧添加到CCSpriteFrameCache，它将保存显示名称及其相对图像名称 |
| addTextureData(id: `string`, textureData: `ccs.TextureData`, configFilePath: `any`) → `any` | 将纹理数据添加到骨架数据管理器。 |
| clear() → `any` | 清除数据 |
| getAnimationData(id: `string`) → `ccs.AnimationData` | 通过id获取animationData |
| getAnimationDatas() → `any` | 返回 Armature 数据管理器的动画数据。 |
| getArmatureData(id: `string`) → `ccs.ArmatureData` | 通过id获取armatureData |
| getArmatureDatas() → `any` | 返回骨架数据管理器的骨架数据。 |
| getRelativeData(configFilePath: `string`) → `ccs.RelativeData` | 获取Armature数据管理器的RelativeData。 |
| getTextureData(id: `string`) → `ccs.TextureData` | 通过id获取textureData |
| getTextureDatas() → `any` | 返回骨架数据管理器的纹理数据。 |
| isAutoLoadSpriteFile() → `boolean` | 返回是否需要自动加载精灵文件 |
| removeAnimationData(id: `string`) → `any` | 删除动画数据 |
| removeArmatureData(id: `string`) → `any` | 从骨架数据管理器中删除骨架数据。 |
| removeArmatureFileInfo(configFilePath: `string`) → `any` | 通过 configFilePath 删除骨架缓存数据 |
| removeTextureData(id: `string`) → `any` | 按 id 删除纹理数据 |

## `ccs.ArmatureDisplayData`

电枢显示数据类

> 继承自 `ccs.DisplayData` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.ArmatureDisplayData()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ArmatureDisplayData 的构建 |

## `ccs.ArmatureMovementDispatcher`

触发器管理器的电枢运动调度程序。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/trigger/TriggerMng.js`

**构造函数**：new ccs.ArmatureMovementDispatcher()

**方法**

| 签名 | 说明 |
| --- | --- |
| addAnimationEventCallBack(callFunc: `function`, target?: `any \| null`) → `any` | 将动画事件回调添加到事件动画列表 |
| animationEvent(armature: `ccs.Armature`, movementType: `number`, movementID: `string`) → `any` | 调用电枢运动事件。 |
| ctor() → `any` | ArmatureMovementDispatcher 的构造函数。 |
| removeAnimationEventCallBack(callFunc: `function`, target?: `any \| null`) → `any` | 从触发器管理器中删除动画事件回调。 |

## `ccs.BaseData`

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.BaseData()

**属性**

| 签名 | 说明 |
| --- | --- |
| a: `number` | 一个颜色的 |
| b: `number` | 颜色b |
| g: `number` | 颜色克数 |
| isUseColorInfo: `number` | 是使用颜色信息 |
| r: `number` | 颜色r |
| scaleX: `number` | 规模X |
| scaleY: `number` | 尺度Y |
| skewX: `number` | 偏斜X |
| skewY: `number` | 偏斜 |
| tweenRotate: `number` | 补间旋转 |
| x: `number` | x |
| y: `number` | y |
| zOrder: `number` | z订单 |

**方法**

| 签名 | 说明 |
| --- | --- |
| copy(node: `ccs.BaseData`) → `any` | 从节点复制数据 |
| ctor() → `any` | ccs.BaseData的构建 |
| getColor() → `cc.Color` | 返回 ccs.BaseData 的颜色 |
| setColor(color: `cc.Color`) → `any` | 将颜色设置为基础数据。 |
| subtract(from: `ccs.BaseData`, to: `ccs.BaseData`, limit: `boolean`) → `any` | 计算两个baseData之间的值（to - from）并设置为self |

## `ccs.BaseTriggerAction`

触发动作的基类

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/trigger/TriggerObj.js`

**构造函数**：new ccs.BaseTriggerAction()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.BaseTriggerAction 的构建 |
| done() → `any` | 设置要完成的动作。 |
| init() → `boolean` | 初始化 BaseTriggerAction 对象。 |
| removeAll() → `any` | 删除所有动作。 |
| serialize(jsonVal: `any`) → `any` | 序列化 ccs.BaseTriggerAction 对象。 |

## `ccs.BaseTriggerCondition`

触发条件的基类。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/trigger/TriggerObj.js`

**构造函数**：new ccs.BaseTriggerCondition()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.BaseTriggerCondition的构建 |
| detect() → `boolean` | 检测触发条件 |
| init() → `boolean` | 初始化 BaseTriggerCondition 类。 |
| removeAll() → `any` | 删除所有条件 |
| serialize(jsonVal: `any`) → `any` | 序列化 BaseTriggerCondition 对象。 |

## `ccs.BatchNode`

批处理节点到 Armature

> 继承自 `cc.Node` · 定义于 `src/extensions/cocostudio/armature/display/CCBatchNode.js`

**构造函数**：new ccs.BatchNode()

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child?: `any`, zOrder?: `any`, tag?: `any`) → `any` | — |
| ctor() → `any` | — |
| draw(renderer?: `any`, transform?: `any`, transformUpdated?: `any`) → `any` | — |
| init() → `any` | — |
| removeChild(child?: `any`, cleanup?: `any`) → `any` | — |
| visit(renderer?: `any`, parentTransform?: `any`, parentTransformUpdated?: `any`) → `any` | — |

## `ccs.BlendFuncFrame`

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.BlendFuncFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | — |
| ctor() → `any` | — |
| getBlendFunc() → `any` | — |
| onEnter(nextFrame?: `any`, currentFrameIndex?: `any`) → `any` | — |
| setBlendFunc(blendFunc: `any`) → `any` | — |

## `ccs.Bone`

骨架的骨骼，它具有骨骼数据、显示管理器和骨架的变换数据。

> 继承自 `ccs.Node` · 定义于 `src/extensions/cocostudio/armature/CCBone.js`

**构造函数**：new ccs.Bone(name?: `string`)

**属性**

| 签名 | 说明 |
| --- | --- |
| armature: `ccs.Armature` | 电枢 |
| blendDirty: `boolean` | 指示混合物是否脏 |
| boneData: `ccs.BoneData` | 骨骼数据 |
| childArmature: `ccs.Armature` | 儿童电枢 |
| childrenBone: `any[]` | 所有儿童骨骼 |
| colliderFilter: `ccs.ColliderFilter` | 碰撞过滤器 |
| displayManager: `ccs.DisplayManager` | 显示管理器 |
| ignoreMovementBoneData: `boolean` | 指示是否强制显示该骨骼。当CCArmature播放动画且该CCMovementData中没有该骨骼的CCMovementBoneData时。 |
| name: `string` | 骨头的名称 |
| parentBone: `ccs.Bone` | 父骨骼 |
| tween: `ccs.Tween` | 吐温 |
| tweenData: `ccs.FrameData` | 补间数据 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChildBone(child: `ccs.Bone`) → `any` | 添加一个子骨骼到这个骨骼，它会让这个子骨骼调用 setParent(ccs.Bone) 函数将 self 设置为它的父骨骼 |
| addDisplay(displayData: `ccs.DisplayData`, index: `number`) → `any` | 添加显示并使用 _displayData 初始化显示。 |
| changeDisplayByIndex(index: `number`, force: `boolean`) → `any` | 按索引更改显示 **已弃用**：从 v3.0 开始，请改用changeDisplayWithIndex。 |
| changeDisplayByName(name: `string`, force: `boolean`) → `any` | 按名称更改显示 **已弃用**：自 v3.0 起，请改用changeDisplayWithName。 |
| changeDisplayWithIndex(index: `number`, force: `boolean`) → `any` | 使用索引更改显示 |
| changeDisplayWithName(name: `string`, force: `boolean`) → `any` | 更改显示名称 |
| ctor(name: `any`) → `any` | — |
| getArmature() → `ccs.Armature` | 返回 ccs.Bone 的骨架参考。 |
| getBlendFunc() → `cc.BlendFunc` | 返回 ccs.Bone 的 BlendFunc。 |
| getBoneData() → `ccs.BoneData` | 返回ccs.Bone 的boneData。 |
| getChildArmature() → `ccs.Armature` | 返回 ccs.Bone 的子骨架。 |
| getChildrenBone() → `any[]` | 返回 ccs.Bone 的子级 **已弃用**：从 v3.0 开始，请改用 getChildren。 |
| getColliderBodyList() → `any[] \| null` | 返回该骨骼中的碰撞体列表。 **已弃用**：从v3.0开始，请使用getColliderDetector获取探测器，并调用其getColliderBodyList。 |
| getColliderDetector() → `*` | 返回 ccs.Bone 的碰撞检测器。 |
| getColliderFilter() → `cc.ColliderFilter` | 返回 ccs.Bone 的碰撞过滤器。 |
| getDisplayManager() → `ccs.DisplayManager` | displayManager脏吸气剂 |
| getDisplayRenderNode() → `cc.Node` | 返回显示渲染节点。 |
| getDisplayRenderNodeType() → `number` | 返回显示渲染节点的类型 |
| getIgnoreMovementBoneData() → `boolean` | 返回是否忽略运动骨骼数据。 **已弃用**：从 v3.0 开始，请改为 isIgnoreMovementBoneData。 |
| getNodeToArmatureTransform() → `cc.AffineTransform` | 返回 ccs.Bone 的 worldTransform。 |
| getNodeToWorldTransform() → `cc.AffineTransform` | 返回 ccs.Bone 的世界变换。 |
| getParentBone() → `ccs.Bone` | 返回 ccs.Bone 的父骨骼。 |
| getTween() → `ccs.Tween` | 返回 ccs.Bone 的补间 |
| getTweenData() → `ccs.FrameData` | 返回 ccs.Bone 的 tweenData。 |
| getWorldInfo() → `ccs.BaseData` | 返回 ccs.Bone 的世界信息。 |
| init(name: `string`) → `boolean` | 使用指定名称初始化 ccs.Bone |
| isBlendDirty() → `boolean \| * \| ccs.Bone._blendDirty` | 返回混合脏标志是否脏。 |
| isIgnoreMovementBoneData() → `boolean` | 返回是否忽略运动骨骼数据。 |
| isTransformDirty() → `boolean` | 返回 ccs.Bone 的变换脏标志是否脏。 |
| nodeToArmatureTransform() → `cc.AffineTransform` | 返回 ccs.Bone 的 worldTransform。 **已弃用**：从 v3.0 开始，请改用 getNodeToArmatureTransform。 |
| nodeToWorldTransform() → `cc.AffineTransform` | **已弃用**：返回世界仿射变换矩阵。矩阵以像素为单位。 |
| removeChildBone(bone: `ccs.Bone`, recursion: `boolean`) → `any` | 移除子骨骼 |
| removeDisplay(index: `number`) → `any` | 删除按索引显示。 |
| removeFromParent(recursion: `boolean`) → `any` | 将自身从其父级 ccs.Bone 中删除。 |
| setArmature(armature: `ccs.Armature`) → `any` | 将骨架参考设置为 ccs.Bone。 |
| setBlendDirty(dirty: `boolean`) → `any` | 设置混合脏标志 |
| setBlendFunc(blendFunc: `cc.BlendFunc \| number`, dst?: `number`) → `any` | 将 BlendFunc 设置为 ccs.Bone。 |
| setBoneData(boneData: `ccs.BoneData`) → `any` | 将boneData 设置为ccs.Bone。 |
| setChildArmature(armature: `ccs.Armature`) → `any` | 设置 ccs.Bone 的子骨架 |
| setColliderFilter(filter: `ccs.ColliderFilter`) → `any` | 将碰撞过滤器设置为 ccs.Bone。 |
| setIgnoreMovementBoneData(bool: `boolean`) → `any` | 当CCArmature播放动画时，如果这个CCMovementData中没有该骨骼的CCMovementBoneData，则该骨骼将隐藏。 |
| setLocalZOrder(zOrder: `number`) → `any` | 将本地 zOrder 设置为 ccs.Bone。 |
| setParentBone(parent: `ccs.Bone`) → `any` | 将父骨骼设置为 ccs.Bone。 |
| setTransformDirty(dirty: `boolean`) → `any` | 设置 ccs.Bone 的变换脏标志。 |
| update(delta: `number`) → `any` | 通过补间数据更新 worldTransform 并更新显示状态 |
| updateColor() → `any` | 更新显示颜色 |
| updateZOrder() → `any` | 更新显示 zOrder |

## `ccs.BoneData`

> 继承自 `ccs.BaseData` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.BoneData()

**属性**

| 签名 | 说明 |
| --- | --- |
| boneDataTransform: `cc.AffineTransform` | 骨骼变换数据 |
| displayDataList: `any[]` | 显示数据列表 |
| name: `string` | 骨头的名字 |
| parentName: `string` | 骨骼的父级名称 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addDisplayData(displayData: `ccs.DisplayData`) → `any` | 将显示数据添加到列表 |
| ctor() → `any` | ccs.BoneData的构建 |
| getDisplayData(index: `number`) → `ccs.DisplayData` | 返回带有索引的显示数据。 |
| init() → `boolean` | 初始化 ccs.BoneData |

## `ccs.BoneNode`

骨节点

> 定义于 `src/extensions/cocostudio/timeline/CCBoneNode.js`

**构造函数**：new ccs.BoneNode()

**方法**

| 签名 | 说明 |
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

ccs.ColliderBody 的基类

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/physics/CCColliderDetector.js`

**构造函数**：new ccs.ColliderBody()

**属性**

| 签名 | 说明 |
| --- | --- |
| colliderFilter: `ccs.ColliderFilter` | 对撞体过滤器 |
| contourData: `ccs.ContourData` | 对撞机本体轮廓数据 |
| shape: `ccs.Shape` | 对撞机本体形状 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(contourData: `any`) → `any` | — |
| getB2Fixture() → `any` | — |
| getCalculatedVertexList() → `any[]` | 获取计算的顶点列表 |
| getColliderFilter() → `ccs.ColliderFilter` | 对撞机过滤器吸气剂 |
| getContourData() → `ccs.ContourData` | 轮廓数据获取器 |
| getShape() → `ccs.Shape` | 形状设定器 |
| setB2Fixture(fixture: `any`) → `any` | — |
| setColliderFilter(colliderFilter: `ccs.ColliderFilter`) → `any` | 对撞机过滤器设置器 |
| setContourData(contourData: `ccs.ContourData`) → `any` | 轮廓数据设定器 |
| setShape(shape: `ccs.Shape`) → `any` | 形状吸气剂 |

## `ccs.ColliderDetector`

ccs.ColliderDetector 的基类

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/physics/CCColliderDetector.js`

**构造函数**：new ccs.ColliderDetector(bone?: `ccs.Bone`)

**属性**

| 签名 | 说明 |
| --- | --- |
| active: `boolean` | 指示碰撞检测器是否处于活动状态 |
| body: `any` | 对撞机本体 |
| colliderFilter: `ccs.ColliderFilter` | 碰撞检测器的碰撞过滤器 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addContourData(contourData: `ccs.ContourData`) → `any` | 添加轮廓数据 |
| addContourDataList(contourDataList: `any[]`) → `any` | 添加轮廓数据 |
| ctor(bone: `any`) → `any` | — |
| getActive() → `any` | — |
| getBody() → `any` | — |
| getColliderBodyList() → `any` | — |
| getColliderFilter() → `ccs.ColliderFilter` | 获取碰撞过滤器 |
| init(bone: `any`) → `any` | — |
| removeAll() → `any` | 移除所有身体 |
| removeContourData(contourData: `any`) → `any` | 删除轮廓数据 |
| setActive(active: `any`) → `any` | — |
| setBody(body: `any`) → `any` | — |
| setColliderFilter(filter: `ccs.ColliderFilter`) → `any` | 设置碰撞过滤器 |
| updateTransform(t: `any`) → `any` | — |

## `ccs.ColliderFilter`

ccs.ColliderFilter 的基类

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/physics/CCColliderDetector.js`

**构造函数**：new ccs.ColliderFilter()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(collisionType: `any`, group: `any`) → `any` | — |
| updateShape(shape: `any`) → `any` | — |

## `ccs.ColorFrame`

彩框

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.ColorFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getColor() → `cc.color` | 获取颜色 |
| onEnter(nextFrame?: `any`) → `any` | 回调的执行 |
| setColor(color: `cc.color`) → `any` | 设置颜色 |

## `ccs.ComAttribute`

Cocostudio 的属性组件。

> 继承自 `ccs.Component` · 定义于 `src/extensions/cocostudio/components/CCComAttribute.js`

**构造函数**：new ccs.ComAttribute()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ComAttribute 的构建 |
| getBool(key: `string`) → `boolean` | 从属性返回布尔值 |
| getDouble(key: `string`) → `number` | 从属性返回双精度值 |
| getFloat(key: `string`) → `number` | 从属性返回浮点值 |
| getInt(key: `string`) → `number` | 从属性返回 int 值 |
| getObject(key: `string`) → `any` | 从属性返回对象值 |
| getString(key: `string`) → `string` | 从属性返回字符串值 |
| init() → `boolean` | 初始化 ccs.ComAttribute |
| parse(filename: `any`) → `any` | 解析 json 文件。 |
| setBool(key: `string`, value: `boolean`) → `any` | 设置布尔属性 |
| setDouble(key: `string`, value: `number`) → `any` | 设置双属性 |
| setFloat(key: `string`, value: `number`) → `any` | 设置浮动属性 |
| setInt(key: `string`, value: `number`) → `any` | 设置 int 属性 |
| setObject(key: `string`, value: `any`) → `any` | 设置对象属性 |
| setString(key: `string`, value: `boolean`) → `any` | 设置字符串属性 |

## `ccs.ComAudio`

Cocostudio 的音频组件。

> 继承自 `ccs.Component` · 定义于 `src/extensions/cocostudio/components/CCComAudio.js`

**构造函数**：new ccs.ComAudio()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ComAudio 的构建 |
| end() → `any` | 停止所有音频。 |
| getBackgroundMusicVolume() → `number` | 音乐音量最大值为1.0，最小值为0.0。 |
| getEffectsVolume() → `number` | 效果音量最大值为 1.0，最小值为 0.0。 |
| getFile() → `string` | 返回音频组件的文件路径。 |
| init() → `boolean` | 初始化 ccs.ComAudio。 |
| isBackgroundMusicPlaying() → `boolean` | 是否正在播放音乐。 |
| isLoop() → `boolean` | 返回音频组件是否循环播放 |
| onExit() → `any` | 当音频组件进入舞台时调用回调。 |
| pauseAllEffects() → `any` | 暂停所有效果 |
| pauseBackgroundMusic() → `any` | 暂停背景音乐 |
| pauseEffect(soundId: `number`) → `any` | 暂停播放音效。 |
| playBackgroundMusic(pszFilePath?: `string`, loop?: `boolean`) → `any` | 播放背景音乐 |
| playEffect(pszFilePath?: `string`, loop?: `boolean`) → `boolean` | 播放音效。 |
| preloadBackgroundMusic(pszFilePath: `string`) → `any` | 预加载背景音乐资源 |
| preloadEffect(pszFilePath: `string`) → `any` | 预载效果 |
| resumeAllEffects() → `any` | 恢复所有效果 |
| resumeBackgroundMusic() → `any` | 恢复背景音乐 |
| resumeEffect(soundId: `number`) → `any` | 恢复效果 |
| rewindBackgroundMusic() → `any` | 倒回背景音乐 |
| setBackgroundMusicVolume(volume: `number`) → `any` | 设置音乐音量。 |
| setEffectsVolume(volume: `number`) → `any` | 设置音效的音量。 |
| setFile(pszFilePath: `string`) → `any` | 文件路径设置器 |
| setLoop(loop: `boolean`) → `any` | 设置音频组件是否循环播放 |
| stopAllEffects() → `any` | 停止所有效果 |
| stopBackgroundMusic(releaseData: `string`) → `any` | 停止背景音乐 |
| stopEffect(soundId: `number`) → `any` | 停止效果 |
| unloadEffect(pszFilePath: `string`) → `any` | 卸载效果 |
| willPlayBackgroundMusic() → `boolean` | 指示是否可以播放任何背景音乐。 |

## `ccs.ComController`

Cocostudio 的控制器组件。

> 继承自 `ccs.Component` · 定义于 `src/extensions/cocostudio/components/CCComController.js`

**构造函数**：new ccs.ComController()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ComController 的构建。 |
| isEnabled() → `boolean` | 返回控制器组件是否启用 |
| onEnter() → `any` | 当控制器组件进入阶段时调用回调。 |
| setEnabled(bool: `boolean`) → `any` | 设置控制器组件是否启用 |

## `ccs.ComExtensionData`

> 继承自 `ccs.Component` · 定义于 `src/extensions/cocostudio/timeline/ActionTimeline.js`

**构造函数**：new ccs.ComExtensionData()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getActionTag() → `any` | — |
| getCustomProperty() → `any` | — |
| setActionTag(actionTag: `any`) → `any` | — |
| setCustomProperty(customProperty: `any`) → `any` | — |

## `ccs.ComRender`

Cocostudio 的渲染组件。

> 继承自 `ccs.Component` · 定义于 `src/extensions/cocostudio/components/CCComRender.js`

**构造函数**：new ccs.ComRender()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(node: `cc.Node`, comName: `string`) → `any` | ccs.ComRender的构建 |
| getNode() → `cc.Node` | 返回渲染节点 |
| onEnter() → `any` | 当渲染组件进入阶段时调用回调。 |
| onExit() → `any` | 当渲染组件退出阶段时调用回调。 |
| setNode(node: `cc.Node`) → `any` | 将渲染节点设置为组件。 |

## `ccs.ContourData`

Cocos Armature 的 Contour 数据信息。

> 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.ContourData()

**属性**

| 签名 | 说明 |
| --- | --- |
| vertexList: `any` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| addVertex(p: `cc.Point`) → `any` | 将顶点对象添加到顶点列表 |
| init() → `any` | — |

## `ccs.ContourVertex2`

轮廓顶点

> 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.ContourVertex2(x: `number`, y: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| x: `any` | — |
| y: `any` | — |

## `ccs.dataReaderHelper`

ccs.dataReaderHelper 是一个用于读取 CocoStudio 数据的单例对象

> 定义于 `src/extensions/cocostudio/armature/utils/CCDataReaderHelper.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| addDataFromCache(skeleton: `any`, dataInfo: `ccs.DataInfo`) → `any` | 将 Dragon Bone flash 工具导出的 XML 转换为数据并保存。当您添加新的 xml 时，已保存的数据将被保留。 |
| addDataFromFile(filePath: `string`) → `any` | 从文件添加骨架数据。 |
| addDataFromFileAsync(imagePath: `string`, plistPath: `string`, filePath: `string`, selector: `function`, target?: `any`) → `any` | 使用异步从文件添加数据。 |
| addDataFromJson(filePath: `string`, dataInfo: `ccs.DataInfo`) → `any` | 将 json 骨架数据添加到骨架数据管理器。 |
| addDataFromJsonCache(dic: `any`, dataInfo: `ccs.DataInfo`) → `any` | 将 json 骨架数据添加到骨架数据管理器。 |
| addDataFromXML(xml: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `any` | 将 xml 骨架数据添加到骨架数据管理器。 |
| clear() → `any` | — |
| decodeAnimation(animationXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.AnimationData` | 解码 xml 动画数据。 |
| decodeAnimationFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.AnimationData` | 解码动画 json 数据。 |
| decodeArmature(armatureXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.ArmatureData` | 解码 xml 骨架数据。 |
| decodeArmatureFromJSON(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.ArmatureData` | 解码 json 电枢数据。 |
| decodeBone(boneXML: `XMLDocument`, parentXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.BoneData` | 解码 xml 骨骼数据。 |
| decodeBoneDisplay(displayXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.DisplayData` | 解码骨骼的xml显示数据 |
| decodeBoneDisplayFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.DisplayData` | 解码骨骼的json显示数据。 |
| decodeBoneFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.BoneData` | 解码 json 骨骼数据。 |
| decodeContour(contourXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.ContourData` | 解码轮廓的 xml 数据。 |
| decodeContourFromJson(json: `any`) → `ccs.ContourData` | 解码轮廓的 json 数据。 |
| decodeFrame(frameXML: `XMLDocument`, parentFrameXml: `XMLDocument`, boneData: `ccs.BoneData`, dataInfo: `ccs.DataInfo`) → `ccs.FrameData` | 解码框架的 xml 数据。 |
| decodeFrameFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.FrameData` | 解码frame的json数据。 |
| decodeMovement(movementXML: `XMLDocument`, armatureData: `ccs.ArmatureData`, dataInfo: `ccs.DataInfo`) → `ccs.MovementData` | 解码 xml 移动数据。 |
| decodeMovementBone(movBoneXml: `XMLDocument`, parentXml: `XMLDocument`, boneData: `ccs.BoneData`, dataInfo: `ccs.DataInfo`) → `ccs.MovementBoneData` | 解码骨骼运动的 xml 数据。 |
| decodeMovementBoneFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.MovementBoneData` | 解码骨骼运动的json数据。 |
| decodeMovementFromJson(json: `any`, dataInfo: `ccs.DataInfo`) → `ccs.MovementData` | 解码 json 运动数据。 |
| decodeNodeFromJson(node: `any`, json: `any`, dataInfo: `any`) → `any` | 解码节点的json数据。 |
| decodeTexture(textureXML: `XMLDocument`, dataInfo: `ccs.DataInfo`) → `ccs.TextureData` | 解码纹理的xml数据 |
| decodeTextureFromJson(json: `any`) → `ccs.TextureData` | 解码Texture的json数据。 |
| getPositionReadScale() → `any` | — |
| removeConfigFile(configFile: `string`) → `any` | 从配置文件列表中删除配置文件。 |
| setPositionReadScale(scale: `any`) → `any` | — |

## `ccs.DecorativeDisplay`

为 Cocos Armature 装饰一个显示节点

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/display/CCDecorativeDisplay.js`

**构造函数**：new ccs.DecorativeDisplay()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getColliderDetector() → `ccs.ColliderDetector` | 返回碰撞检测器 |
| getDisplay() → `cc.Node` | 返回显示节点 |
| getDisplayData() → `ccs.DisplayData` | 返回显示数据 |
| init() → `boolean` | 初始化 ccs.DecorativeDisplay |
| release() → `any` | — |
| setColliderDetector(colliderDetector: `ccs.ColliderDetector`) → `any` | 设置碰撞检测器 |
| setDisplay(display: `cc.Node`) → `any` | 将显示节点设置为装饰性 |
| setDisplayData(displayData: `ccs.DisplayData`) → `any` | 设置显示数据 |

## `ccs.DisplayData`

该类用于保存显示数据。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.DisplayData()

**属性**

| 签名 | 说明 |
| --- | --- |
| displayName: `string` | 显示名称 |
| displayType: `number` | 显示类型 |

**方法**

| 签名 | 说明 |
| --- | --- |
| changeDisplayToTexture(displayName: `string`) → `string` | 将显示名称更改为纹理类型 |
| copy(displayData: `ccs.DisplayData`) → `any` | 复制数据 |
| ctor() → `any` | ccs.DisplayData 的构建 |

## `ccs.DisplayManager`

CocoStudio Armature 骨骼的显示管理器。

> 继承自 `cc.Class` · 定义于 `src/extensions/cocostudio/armature/display/CCDisplayManager.js`

**构造函数**：new ccs.DisplayManager(bone: `ccs.Bone`)

**方法**

| 签名 | 说明 |
| --- | --- |
| addDisplay(display: `ccs.DisplayData \| cc.Node`, index: `number`) → `any` | — |
| changeDisplayWithIndex(index: `number`, force: `boolean`) → `any` | — |
| changeDisplayWithName(name: `string`, force: `boolean`) → `any` | 按名称更改显示。 @参见changeDisplayWithIndex。 |
| containPoint(point: `cc.Point \| number`, y?: `number`) → `boolean` | 检查位置是否在骨头内部。 |
| ctor(bone: `any`) → `any` | — |
| getAnchorPoint() → `any` | — |
| getAnchorPointInPoints() → `any` | — |
| getBoundingBox() → `any` | — |
| getContentSize() → `any` | — |
| getCurrentDecorativeDisplay() → `ccs.DecorativeDisplay` | 返回当前的装饰显示 |
| getCurrentDisplayIndex() → `number` | 返回显示渲染节点的索引。 |
| getDecorativeDisplayByIndex(index: `any`) → `ccs.DecorativeDisplay` | 通过索引获取装饰显示。 |
| getDecorativeDisplayList() → `any[]` | 返回显示节点列表。 |
| getDisplayRenderNode() → `cc.Node` | 返回当前显示渲染节点。 |
| getDisplayRenderNodeType() → `number` | 返回显示渲染节点的类型。 |
| getForceChangeDisplay() → `any` | — |
| init(bone: `any`) → `boolean` | 初始化 ccs.DisplayManager。 |
| initDisplayList(boneData: `ccs.BoneData`) → `any` | — |
| isVisible() → `boolean` | 确定显示是否可见 |
| release() → `any` | — |
| removeDisplay(index: `number`) → `any` | 从列表中删除显示节点。 |
| setCurrentDecorativeDisplay(decoDisplay: `ccs.DecorativeDisplay`) → `any` | 设置当前的装饰显示。 |
| setVisible(visible: `boolean`) → `any` | — |

## `ccs.EventFrame`

事件框架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.EventFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getEvent() → `null` | 获取事件 |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setEvent(event: `any`) → `any` | 设置事件 |

## `ccs.Frame`

时间线框架。

> 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.Frame()

**方法**

| 签名 | 说明 |
| --- | --- |
| apply(percent: `number`) → `any` | 各帧逻辑 |
| clone() → `ccs.Frame` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getEasingParams() → `any` | — |
| getFrameIndex() → `null` | 获取帧索引 |
| getNode() → `node` | 获取节点 |
| getTimeline(timeline: `any`) → `ccs.timeline` | 获取时间表 |
| getTweenType() → `any` | — |
| isEnterWhenPassed() → `any` | — |
| isTween() → `boolean \| null` | 获取补间 |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setEasingParams(easingParams: `any`) → `any` | — |
| setFrameIndex(frameIndex: `number`) → `any` | 设置帧索引 |
| setNode(node: `cc.Node`) → `any` | 设置节点 |
| setTimeline(timeline: `any`) → `any` | 设定时间表 |
| setTween(tween: `any`) → `any` | 设置补间 |
| setTweenType(tweenType: `any`) → `any` | — |
| tweenPercent(percent: `any`) → `any` | — |

## `ccs.FrameData`

FrameData在此Armature中保存了骨架动画所需的帧数据。

> 继承自 `ccs.BaseData` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.FrameData()

**属性**

| 签名 | 说明 |
| --- | --- |
| blendFunc: `any` | 框架的blendFunc。 |
| displayIndex: `number` | 显示渲染器索引。 |
| duration: `number` | 帧的持续时间 |
| easingParamNumber: `number` | 缓动参数的计数。 |
| easingParams: `any` | 缓动参数的字典。 |
| event: `string` | 活动名称 |
| frameID: `number` | 帧的帧ID |
| isTween: `boolean` | 哪个帧是否为补间的标志。 |
| movement: `string` | 运动名称。 |
| sound: `string` | 声音路径。 |
| soundEffect: `string` | 音效路径。 |
| tweenEasing: `number` | 框架的缓动类型 |

**方法**

| 签名 | 说明 |
| --- | --- |
| copy(frameData?: `any`) → `any` | 复制数据 |
| ctor() → `any` | ccs.FrameData 的构建。 |

## `ccs.FrameEvent`

Armature 的框架事件类。

> 定义于 `src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js`

**构造函数**：new ccs.FrameEvent()

**属性**

| 签名 | 说明 |
| --- | --- |
| bone: `ccs.Bone` | 帧事件的骨骼参考。 |
| currentFrameIndex: `number` | 当前帧的索引。 |
| frameEventName: `string` | 帧事件的名称。 |
| originFrameIndex: `number` | 原点帧的索引。 |

## `ccs.InnerActionFrame`

内部动作框架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.InnerActionFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getEnterWithName() → `any` | — |
| getInnerActionType() → `ccs.InnerActionType` | 获取内部动作类型 |
| getSingleFrameIndex() → `any` | — |
| getStartFrameIndex() → `number` | 获取起始帧索引 |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setAnimationName(animationName: `any`) → `any` | — |
| setEnterWithName(isEnterWithName: `any`) → `any` | — |
| setInnerActionType(type: `ccs.InnerActionType`) → `any` | 设置内部动作类型 |
| setSingleFrameIndex(frameIndex: `any`) → `any` | — |
| setStartFrameIndex(frameIndex: `number`) → `any` | 设置起始帧索引 |

## `ccs.MovementBoneData`

MovementBoneData保存了Bone运动的名称、延迟、帧列表。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.MovementBoneData()

**属性**

| 签名 | 说明 |
| --- | --- |
| delay: `number` | 骨骼运动的延迟。 |
| duration: `number` | 骨骼运动的持续时间。 |
| frameList: `any[]` | 骨骼运动的帧列表。 |
| name: `string` | 骨骼运动的名称。 |
| scale: `number` | 骨骼运动的规模。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addFrameData(frameData: `ccs.FrameData`) → `any` | 将帧数据添加到帧列表。 |
| ctor() → `any` | ccs.MovementBoneData 的构建。 |
| getFrameData(index: `number`) → `ccs.FrameData` | 通过Index获取帧数据。 |
| init() → `boolean` | 初始化 ccs.MovementBoneData。 |

## `ccs.MovementData`

Cocos Armature 的运动数据信息。

> 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.MovementData()

**属性**

| 签名 | 说明 |
| --- | --- |
| duration: `any` | — |
| durationTo: `any` | 对此运动的更改将持续持续时间为帧。使用此效果可以避免过于突然的变化。 |
| durationTween: `any` | 这与duration不同，durationTween包含补间效果。 |
| loop: `any` | — |
| movBoneDataDic: `any` | — |
| name: `any` | — |
| scale: `any` | — |
| tweenEasing: `any` | 运动使用哪种补间缓动效果 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addMovementBoneData(movBoneData: `ccs.MovementBoneData`) → `any` | 将运动骨骼数据添加到字典中 |
| getMovementBoneData(boneName: `any`) → `ccs.MovementBoneData` | 按名称从字典添加运动骨骼数据 |

## `ccs.MovementEvent`

Armature 的运动事件类。

> 定义于 `src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js`

**构造函数**：new ccs.MovementEvent()

**属性**

| 签名 | 说明 |
| --- | --- |
| armature: `ccs.Armature` | 运动事件的骨架参考。 |
| movementID: `string` | 运动的 ID。 |
| movementType: `number` | 运动类型。 |

## `ccs.objectFactory`

创建对象工厂的单例对象，它创建带有类名的对象，并管理类型映射。

> 定义于 `src/extensions/cocostudio/trigger/ObjectFactory.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| createGUI(name: `string`) → `ccui.Widget \| null` | 创建 ccui 小部件对象。 |
| createObject(className: `string`) → `*` | 创建具有类名的对象。如果类型映射中没有注册类名，则返回 null。 |
| registerType(t: `ccs.TInfo`) → `any` | 在类型映射中注册类类型。 |
| removeAll() → `any` | — |

## `ccs.ParticleDisplayData`

粒子显示数据类。

> 继承自 `ccs.DisplayData` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.ParticleDisplayData()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ParticleDisplayData 的构建 |

## `ccs.PositionFrame`

位置框架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.PositionFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getPosition() → `cc.p` | 获得位置 |
| getX() → `number` | 获取位置x |
| getY() → `number` | 获取位置 y |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setPosition(position: `cc.p`) → `any` | 设置位置 |
| setX(x: `number`) → `any` | 设置位置x |
| setY(y: `number`) → `any` | 设置位置 y |

## `ccs.ProcessBase`

Cocostudio 的基本进程类。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/animation/CCProcessBase.js`

**构造函数**：new ccs.ProcessBase()

**属性**

| 签名 | 说明 |
| --- | --- |
| animationInterval: `number` | 动画内部 |
| completed: `boolean` | 指示进程是否完成 |
| currentFrameIndex: `number` | 当前帧的索引 |
| currentPercent: `number` | 当前进程的百分比 |
| loop: `number` | 循环次数 |
| paused: `boolean` | 指示进程是否暂停 |
| playing: `boolean` | 指示进程是否正在播放 |
| processScale: `number` | 工艺规模 |
| rawDuration: `number` | 持续时间 |
| tweenEasing: `number` | 补间缓动 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccs.ProcessBase 的构造函数 |
| getAnimationInternal() → `number` | 返回 ccs.ProcessBase 的动画间隔 |
| getCurrentFrameIndex() → `number` | 返回当前帧的索引。 |
| getCurrentPercent() → `number` | 返回 ccs.ProcessBase 的当前百分比 |
| getLoop() → `number` | 返回 ccs.ProcessBase 的循环类型 |
| getProcessScale() → `number` | 返回流程规模 |
| getRawDuration() → `number` | 返回 ccs.ProcessBase 的原始持续时间 |
| getTweenEasing() → `number` | 返回 ccs.ProcessBase 的补间缓动 |
| gotoFrame(frameIndex: `number`) → `any` | 通过frameIndex 转到指定的帧。 |
| isComplete() → `boolean` | 返回动画是否完成 |
| isPause() → `boolean` | 返回动画是否暂停 |
| isPlaying() → `boolean` | 返回动画是否正在播放 |
| pause() → `any` | 暂停进程 |
| play(durationTo: `number`, durationTween: `number`, loop: `number`, tweenEasing: `number`) → `any` | 按动画名称播放动画。 |
| resume() → `any` | 恢复进程 |
| setAnimationInternal(animationInternal: `any`) → `any` | 将动画间隔设置为 ccs.ProcessBase。 |
| setProcessScale(processScale: `any`) → `any` | 设置流程规模 |
| stop() → `any` | 停止进程 |
| update(dt: `number`) → `any` | 更新进程的状态。 |
| updateHandler() → `any` | 更新将调用此处理程序，您可以在此处处理您的逻辑 |

## `ccs.RelativeData`

relativedata 用于为骨架数据管理器保存 plist 文件、骨架文件、动画和纹理。

> 定义于 `src/extensions/cocostudio/armature/utils/CCArmatureDataManager.js`

**构造函数**：new ccs.RelativeData()

**属性**

| 签名 | 说明 |
| --- | --- |
| animations: `any` | — |
| armatures: `any` | — |
| plistFiles: `any` | — |
| textures: `any` | — |

## `ccs.RotationFrame`

旋转框架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.RotationFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getRotation() → `number` | 获取旋转 |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setRotation(rotation: `number`) → `any` | 设置旋转 |

## `ccs.RotationSkewFrame`

旋转倾斜框架

> 继承自 `ccs.SkewFrame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.RotationSkewFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |

## `ccs.ScaleFrame`

秤架

> 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.ScaleFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `ccs.ScaleFrame` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getScaleX() → `number` | 获取尺度x |
| getScaleY() → `number` | 获取尺度 y |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setScale(scale: `number`) → `any` | 设置比例 |
| setScaleX(scaleX: `number`) → `any` | 设置比例x |
| setScaleY(scaleY: `number`) → `any` | 设置比例 y |

## `ccs.SkeletonNode`

骨架节点

> 定义于 `src/extensions/cocostudio/timeline/CCSkeletonNode.js`

**构造函数**：new ccs.SkeletonNode()

**方法**

| 签名 | 说明 |
| --- | --- |
| addSkinGroup(groupName: `any`, boneSkinNameMap: `any`) → `any` | — |
| changeSkins(boneSkinNameMap: `any`) → `any` | — |
| ctor() → `any` | — |
| getAllSubBonesMap() → `any` | — |
| getBoneNode(boneName: `any`) → `any` | — |
| getBoundingBox() → `any` | — |

## `ccs.SkewFrame`

斜架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.SkewFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getSkewX() → `number` | 获取偏斜 x |
| getSkewY() → `number` | 获取偏斜 y |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setSkewX(skewx: `number`) → `any` | 设置倾斜 x |
| setSkewY(skewy: `number`) → `any` | 设置偏斜 y |

## `ccs.Skin`

ccs.Bone 使用 ccs.Skin 在屏幕上显示。

> 继承自 `ccs.Sprite` · 定义于 `src/extensions/cocostudio/armature/display/CCSkin.js`

**构造函数**：new ccs.Skin(fileName?: `string`, rect?: `cc.Rect`)

**属性**

| 签名 | 说明 |
| --- | --- |
| bone: `ccs.Bone` | 皮肤的骨头 |
| displayName: `string` | 皮肤显示名称 |
| skinData: `any` | 皮肤的数据 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(fileName: `any`, rect: `any`) → `any` | — |
| getBone() → `null` | 返回 ccs.Skin 的骨骼引用。 |
| getDisplayName() → `string` | 显示名称获取器 |
| getNodeToWorldTransform() → `cc.AffineTransform` | 返回皮肤的世界变换。 |
| getNodeToWorldTransformAR() → `any` | — |
| getSkinData() → `ccs.BaseData` | 返回 ccs.Skin 的皮肤日期。 |
| initWithFile(fileName: `string`, rect: `cc.Rect`) → `boolean` | 使用纹理文件名初始化。 |
| initWithSpriteFrameName(spriteFrameName: `string`) → `boolean` | 使用精灵帧名称初始化 |
| setBone(bone: `any`) → `any` | 将骨骼引用设置为 ccs.Skin。 |
| setSkinData(skinData: `ccs.BaseData`) → `any` | 将皮肤数据设置为 ccs.Skin。 |
| updateArmatureTransform() → `any` | 使用皮肤变换和骨骼变换更新骨架皮肤的变换。 |

## `ccs.SpriteDisplayData`

精灵显示数据类。

> 继承自 `ccs.DisplayData` · 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.SpriteDisplayData()

**属性**

| 签名 | 说明 |
| --- | --- |
| skinData: `ccs.BaseData` | 皮肤数据 |

**方法**

| 签名 | 说明 |
| --- | --- |
| copy(displayData?: `any`) → `any` | 复制数据 |
| ctor() → `any` | ccs.SpriteDisplayData 的构建 |

## `ccs.spriteFrameCacheHelper`

ccs.spriteFrameCacheHelper 是一个单例对象，它是一个精灵帧缓存助手

> 定义于 `src/extensions/cocostudio/armature/utils/CCSpriteFrameCacheHelper.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| addSpriteFrameFromFile(plistPath: `any`, imagePath: `any`) → `any` | 从文件添加精灵帧 |
| clear() → `any` | 清除精灵帧缓存的数据。 |
| getTextureAtlasWithTexture(texture: `any`) → `*` | 返回带有纹理的纹理图集。 |

## `ccs.TextureData`

Cocos Armature 的纹理数据信息

> 定义于 `src/extensions/cocostudio/armature/datas/CCDatas.js`

**构造函数**：new ccs.TextureData()

**属性**

| 签名 | 说明 |
| --- | --- |
| contourDataList: `any` | — |
| height: `any` | — |
| name: `any` | — |
| pivotX: `any` | — |
| pivotY: `any` | — |
| width: `any` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| addContourData(contourData: `ccs.ContourData`) → `any` | 将轮廓数据添加到轮廓数据列表 |
| getContourData(index: `number`) → `ccs.ContourData` | 通过索引从轮廓数据列表获取轮廓数据 |
| init() → `any` | — |

## `ccs.TextureFrame`

纹理框架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.TextureFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getTextureName() → `null` | 获取纹理名称 |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setNode(node: `cc.Node`) → `any` | 设置节点元素绘制纹理 |
| setTextureName(textureName: `string`) → `any` | 设置纹理名称 |

## `ccs.Timeline`

时间轴对象

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/timeline/Timeline.js`

**构造函数**：new ccs.Timeline()

**方法**

| 签名 | 说明 |
| --- | --- |
| addFrame(frame: `ccs.Frame`) → `any` | 将帧推送到帧列表 |
| clone() → `ccs.Timeline` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| getActionTag() → `any` | 获取动作标签 |
| getActionTimeline() → `any` | 获取动作时间表 |
| getFrames() → `ccs.Frame` | 获取帧列表 |
| getNode() → `any` | 获取节点 |
| insertFrame(frame: `ccs.Frame`, index: `number`) → `any` | 将帧插入到帧列表中 |
| removeFrame(frame: `ccs.Frame`) → `any` | 移除框架 |
| setActionTag(tag: `number`) → `any` | 设置动作标签 |
| setActionTimeline(action: `ccs.ActionTimeline`) → `any` | 设定动作时间表 |
| setNode(node: `cc.Node`) → `any` | 设置节点 |

## `ccs.TInfo`

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/trigger/ObjectFactory.js`

**构造函数**：new ccs.TInfo()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(c: `any`, f: `any`) → `any` | — |

## `ccs.TransformHelp`

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/utils/CCTransformHelp.js`

**构造函数**：new ccs.TransformHelp()

## `ccs.triggerManager`

Cocostudio 的触发器管理器

> 定义于 `src/extensions/cocostudio/trigger/TriggerMng.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| add(event: `any`, triggerObj: `any`) → `any` | 将事件和触发器对象添加到触发器管理器。 |
| addArmatureMovementCallBack(armature: `ccs.Armature`, callFunc: `function`, target: `any`) → `any` | 向管理器添加电枢运动回调。 |
| get(event: `number`) → `any[]` | 按事件 ID 返回事件触发器。 |
| getTriggerObj(id: `number`) → `ccs.TriggerObj` | 通过id返回触发对象 |
| isEmpty() → `boolean` | 返回事件触发是否为空。 |
| parse(triggers: `any[]`) → `any` | 解析触发器。 |
| remove(event: `*`, Obj: `*`) → `boolean` | 从触发器管理器中删除事件对象。 |
| removeAll() → `any` | 从管理器中删除所有事件触发器。 |
| removeAllArmatureMovementCallBack() → `any` | 从 ccs.triggerManager 中删除所有电枢运动回调。 |
| removeArmatureAllMovementCallBack(armature: `ccs.Armature`) → `any` | 删除骨架的所有运动回调。 |
| removeArmatureMovementCallBack(armature: `ccs.Armature`, target: `any`, callFunc: `function`) → `any` | 从管理器中删除电枢移动回调。 |
| removeTriggerObj(id: `number`) → `boolean` | 从管理器中删除触发器对象 |
| version() → `string` | 返回 ccs.triggerManager 的版本 |

## `ccs.TriggerObj`

Cocostudio的触发对象。

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/trigger/TriggerObj.js`

**构造函数**：new ccs.TriggerObj()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| detect() → `boolean` | 检测触发器的条件。 |
| done() → `any` | 将触发器的动作设置为完成。 |
| getEvents() → `null \| any[]` | 返回 ccs.TriggerObj 的事件。 |
| getId() → `number` | 返回 ccs.TriggerObj 的 id。 |
| init() → `boolean` | 初始化 ccs.TriggerObj |
| removeAll() → `any` | 从 ccs.TriggerObj 中删除所有条件和动作。 |
| serialize(jsonVal: `any`) → `any` | 序列化 ccs.TriggerObj |
| setEnable(enable: `boolean`) → `any` | 设置启用值。 |

## `ccs.Tween`

Armature 的补间类。

> 继承自 `ccs.ProcessBase` · 定义于 `src/extensions/cocostudio/armature/animation/CCTween.js`

**构造函数**：new ccs.Tween(The: `ccs.Bone`)

**属性**

| 签名 | 说明 |
| --- | --- |
| animation: `ccs.ArmatureAnimation` | 动画 |

**方法**

| 签名 | 说明 |
| --- | --- |
| arriveKeyFrame(keyFrameData: `ccs.FrameData`) → `any` | 当到达关键帧时更新显示索引并处理关键帧事件 |
| ctor(bone?: `any`) → `any` | — |
| getAnimation() → `ccs.ArmatureAnimation` | 返回 ccs.Tween 的骨架动画。 |
| gotoAndPause(frameIndex: `number`) → `any` | 转到指定帧并暂停帧。 |
| gotoAndPlay(frameIndex: `number`) → `any` | 转到指定帧并播放帧。 |
| init(bone: `ccs.Bone`) → `boolean` | 使用 CCBone 初始化 ccs.Tween |
| play(movementBoneData?: `any`, durationTo?: `any`, durationTween?: `any`, loop?: `any`, tweenEasing?: `any`) → `any` | 播放补间。 |
| setAnimation(animation: `ccs.ArmatureAnimation`) → `any` | 将骨架动画设置为 ccs.Tween。 |
| setBetween(from: `ccs.FrameData`, to: `ccs.FrameData`, limit?: `boolean`) → `any` | 计算_from和_to之间的值，并将其赋予到帧数据之间 |
| setMovementBoneData(data: `any`) → `any` | 将运动骨骼数据设置为 ccs.Tween。 |
| tweenColorTo(percent: `number`, node: `ccs.FrameData`) → `any` | 根据百分比计算当前颜色并带有补间效果 |
| tweenNodeTo(percent: `number`, node?: `ccs.FrameData`) → `ccs.FrameData` | 根据百分比计算当前带有补间效果的CCFrameData |
| updateFrameData(currentPercent: `number`) → `number` | 计算哪一帧到达，如果当前帧有事件，则调用事件监听器 |
| updateHandler() → `any` | 更新将调用此处理程序，您可以在这里处理您的逻辑 |

## `ccs.TweenFunction`

> 继承自 `ccs.Class` · 定义于 `src/extensions/cocostudio/armature/utils/CCTweenFunction.js`

**构造函数**：new ccs.TweenFunction()

## `ccs.VisibleFrame`

可见框架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.VisibleFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor() → `any` | — |
| isVisible() → `boolean` | 获取显示状态 |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setVisible(visible: `boolean`) → `any` | 设置显示状态 |

## `ccs.ZOrderFrame`

z订单框架

> 继承自 `ccs.Frame` · 定义于 `src/extensions/cocostudio/timeline/Frame.js`

**构造函数**：new ccs.ZOrderFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| getZOrder() → `number` | 获取 zOrder |
| onEnter(nextFrame: `ccs.Frame`) → `any` | 回调的执行 |
| setZOrder(zorder: `number`) → `any` | 设置 zOrder |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.Component.create() → `cc.Component` | 分配并初始化组件。 **已弃用**：从 v3.0 开始，请使用新的构造。 |
| ccs.ActionTimeline.create() → `ccs.ActionTimeline` | 创建新的动作时间线 **已弃用**：v3.0，请使用 new ccs.ActionTimeline() 代替。 |
| ccs.ActionTimelineData.create() → `ccs.ActionTimelineData` | 创建新的 ActionTimelineData。 **已弃用**：v3.0，请使用 new ccs.ActionTimelineData() 代替。 |
| ccs.AnchorPointFrame.create() → `ccs.AnchorPointFrame` | 创建AnchorPoint框架 **已弃用**：v3.0，请使用 new ccs.AnchorPointFrame() 代替。 |
| ccs.AnimationInfo() → `any` | — |
| ccs.Armature.CanvasRenderCmd() → `any` | — |
| ccs.Armature.create(name?: `string`, parentBone?: `ccs.Bone`) → `ccs.Armature` | 分配一个armature，并使用ArmatureDataManager中的ArmatureData命名为name来初始化armature。 **已弃用**：自 v3.1 起，请使用新结构 |
| ccs.Armature.WebGLRenderCmd() → `any` | — |
| ccs.ArmatureAnimation.create() → `ccs.ArmatureAnimation` | 分配并初始化 ArmatureAnimation。 **已弃用**：自 v3.1 起，请使用新结构 |
| ccs.armatureVersion() → `string` | 返回 Armature 的版本。 |
| ccs.BatchNode.create() → `ccs.BatchNode` | **已弃用**：自 v3.1 起，请使用新结构 |
| ccs.BlendFuncFrame.create() → `any` | — |
| ccs.Bone.CanvasRenderCmd() → `any` | — |
| ccs.Bone.create() → `ccs.Bone` | 分配并初始化骨骼。 **已弃用**：自 v3.1 起，请使用新结构 |
| ccs.Bone.WebGLRenderCmd() → `any` | — |
| ccs.bounceTime() → `any` | — |
| ccs.ColliderDetector.create() → `any` | — |
| ccs.ColorFrame.create() → `ccs.ColorFrame` | 创建颜色框架 **已弃用**：v3.0，请使用 new ccs.ColorFrame() 代替。 |
| ccs.ComAttribute.create() → `ccs.ComAttribute` | 分配并初始化 ComAttribute。 **已弃用**：从 v3.0 开始，请使用新的构造。 |
| ccs.ComAudio.create() → `ccs.ComAudio` | 分配并初始化 ComAudio。 **已弃用**：从 v3.0 开始，请使用新的构造。 |
| ccs.ComController.create() → `ccs.ComController` | 分配并初始化 ComController。 **已弃用**：从 v3.0 开始，请使用新的构造。 |
| ccs.ComExtensionData.create() → `any` | — |
| ccs.ComRender.create() → `ccs.ComRender` | 分配并初始化 ComRender。 **已弃用**：从 v3.0 开始，请使用新的构造。 |
| ccs.DataInfo() → `any` | — |
| ccs.DecorativeDisplay.create() → `ccs.DecorativeDisplay` | 分配并初始化装饰显示。 **已弃用**：自 v3.1 起，请使用新结构 |
| ccs.DisplayManager.create(bone: `ccs.Bone`) → `ccs.DisplayManager` | 使用 ccs.Bone 分配并初始化显示管理器。 **已弃用**：自 v3.1 起，请使用新结构 |
| ccs.EventFrame.create() → `ccs.EventFrame` | 创建事件框架 **已弃用**：v3.0，请使用 new ccs.EventFrame() 代替。 |
| ccs.extBezierTo() → `any` | — |
| ccs.extCircleTo() → `any` | — |
| ccs.fmodf() → `any` | — |
| ccs.InnerActionFrame.create() → `ccs.InnerActionFrame` | 创建 InnerAction 框架 **已弃用**：v3.0，请使用 new ccs.InnerActionFrame() 代替。 |
| ccs.isSpriteContainPoint() → `any` | — |
| ccs.load(file: `string`, path?: `string`) → `{node: cc.Node, action: cc.Action}` | studio JSON文件分析 |
| ccs.loadWithVisibleSize(file: `string`, path?: `string`) → `{node: cc.Node, action: cc.Action}` | 按可见大小分析工作室 JSON 文件和布局 ui 小部件。 |
| ccs.PositionFrame.create() → `ccs.PositionFrame` | 创建位置框架 **已弃用**：v3.0，请使用 new ccs.PositionFrame() 代替。 |
| ccs.registerTriggerClass(className: `string`, func: `function`) → `any` | 将触发器类注册到 objectFactory 类型映射。 |
| ccs.RotationFrame.create() → `ccs.RotationFrame` | 创建旋转框架 **已弃用**：v3.0，请使用 new ccs.RotationFrame() 代替。 |
| ccs.RotationSkewFrame.create() → `ccs.RotationSkewFrame` | 创建 RotationSkew 框架 **已弃用**：v3.0，请使用新的 ccs.RotationSkewFrame() 代替。 |
| ccs.ScaleFrame.create() → `ccs.ScaleFrame` | 创建比例框架 **已弃用**：v3.0，请使用 new ccs.ScaleFrame() 代替。 |
| ccs.sendEvent(event: `number`) → `any` | 通过触发器管理器发送事件。 |
| ccs.SkewFrame.create() → `ccs.SkewFrame` | 创建倾斜框架 **已弃用**：v3.0，请使用新的 ccs.SkewFrame() 代替。 |
| ccs.Skin.CanvasRenderCmd() → `any` | — |
| ccs.Skin.create(fileName?: `string`, rect?: `cc.Rect`) → `ccs.Skin` | 分配并初始化皮肤。 **已弃用**：自 v3.1 起，请使用新结构 |
| ccs.Skin.createWithSpriteFrameName(spriteFrameName: `string`) → `ccs.Skin` | 分配并初始化皮肤。 **已弃用**：自 v3.1 起，请使用新结构 |
| ccs.Skin.WebGLRenderCmd() → `any` | — |
| ccs.TextureFrame.create() → `ccs.TextureFrame` | 创建纹理框架 **已弃用**：v3.0，请使用 new ccs.TextureFrame() 代替。 |
| ccs.Timeline.create() → `ccs.Timeline` | 创建时间线 **已弃用**：v3.0，请使用 new ccs.Timeline() 代替。 |
| ccs.TransformHelp.matrixToNode(matrix: `cc.AffineTransform`, node: `ccs.BaseData`) → `any` | — |
| ccs.TransformHelp.nodeConcat(target: `ccs.BaseData`, source: `ccs.BaseData`) → `any` | — |
| ccs.TransformHelp.nodeSub(target: `ccs.BaseData`, source: `ccs.BaseData`) → `any` | — |
| ccs.TransformHelp.nodeToMatrix(node: `ccs.BaseData`, matrix: `cc.AffineTransform`) → `any` | — |
| ccs.TransformHelp.transformFromParent(bone: `ccs.BaseData`) → `any` | 从父节点计算 BaseData 的变换矩阵。 |
| ccs.TransformHelp.transformFromParentWithoutScale() → `any` | — |
| ccs.TransformHelp.transformToParent() → `any` | — |
| ccs.TransformHelp.transformToParentWithoutScale() → `any` | — |
| ccs.TriggerObj.create() → `any` | — |
| ccs.Tween.create(bone: `ccs.Bone`) → `ccs.Tween` | 分配并初始化 ArmatureAnimation。 **已弃用**：自 v3.1 起，请使用新结构 |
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
| ccs.VisibleFrame.create() → `ccs.VisibleFrame` | 创建可见框架 **已弃用**：v3.0，请使用 new ccs.VisibleFrame() 代替。 |
| ccs.ZOrderFrame.create() → `ccs.ZOrderFrame` | 创建 ZOrder 框架 **已弃用**：v3.0，请使用 new ccs.ZOrderFrame() 代替。 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `ccs` | `any` | Cocostudio的主命名空间，Spine的所有类、函数、属性和常量都定义在这个命名空间中 |
| `ccs._load` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `ccs.actionTimelineCache` | `any` | — |
| `ccs.ANIMATION_TYPE_LOOP_BACK` | `number` | 动画从后面循环播放 |
| `ccs.ANIMATION_TYPE_LOOP_FRONT` | `number` | 动画从前面循环播放 |
| `ccs.ANIMATION_TYPE_MAX` | `number` | 动画最大 |
| `ccs.ANIMATION_TYPE_NO_LOOP` | `number` | 动画不是循环播放的 |
| `ccs.ANIMATION_TYPE_SINGLE_FRAME` | `number` | 动画只有一帧 |
| `ccs.ANIMATION_TYPE_TO_LOOP_BACK` | `number` | 从后面循环播放的动画 |
| `ccs.ANIMATION_TYPE_TO_LOOP_FRONT` | `number` | 从前面循环播放的动画 |
| `ccs.ARMATURE_MAX_CHILD` | `number` | — |
| `ccs.ARMATURE_MAX_ZORDER` | `number` | — |
| `ccs.Armature.RenderCmd` | `any` | — |
| `ccs.AUTO_ADD_SPRITE_FRAME_NAME_PREFIX` | `boolean` | — |
| `ccs.BLEND_TYPE_ADD` | `number` | 添加混合类型的值 |
| `ccs.BLEND_TYPE_ALPHA` | `number` | alpha 混合类型的值 |
| `ccs.BLEND_TYPE_DARKEN` | `number` | 混合类型变暗的值 |
| `ccs.BLEND_TYPE_DIFFERENCE` | `number` | 混合类型差异值 |
| `ccs.BLEND_TYPE_ERASE` | `number` | 擦除混合类型的值 |
| `ccs.BLEND_TYPE_HIGHLIGHT` | `number` | 高光混合类型的值 |
| `ccs.BLEND_TYPE_INVERT` | `number` | invert 混合类型的值 |
| `ccs.BLEND_TYPE_LAYER` | `number` | 图层混合类型的值 |
| `ccs.BLEND_TYPE_LIGHTEN` | `number` | lighten 混合类型的值 |
| `ccs.BLEND_TYPE_MULTIPLY` | `number` | 乘法混合类型的值 |
| `ccs.BLEND_TYPE_NORMAL` | `number` | 正常混合类型的值 |
| `ccs.BLEND_TYPE_OVERLAY` | `number` | 叠加层混合类型的值 |
| `ccs.BLEND_TYPE_SCREEN` | `number` | 屏幕混合类型的值 |
| `ccs.BLEND_TYPE_SUBTRACT` | `number` | 混合类型减法的值 |
| `ccs.Bone.RenderCmd` | `any` | — |
| `ccs.buttonReader` | `any` | — |
| `ccs.checkBoxReader` | `any` | — |
| `ccs.cocostudioVersion` | `string` | CocoStudio版本 |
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
| `ccs.DISPLAY_TYPE_ARMATURE` | `number` | 显示渲染类型的 Armature 标志。 |
| `ccs.DISPLAY_TYPE_MAX` | `number` | — |
| `ccs.DISPLAY_TYPE_PARTICLE` | `number` | 显示渲染类型的粒子标志。 |
| `ccs.DISPLAY_TYPE_SPRITE` | `number` | 显示渲染类型的 Sprite 标志。 |
| `ccs.displayFactory` | `any` | — |
| `ccs.ENABLE_PHYSICS_CHIPMUNK_DETECT` | `boolean` | — |
| `ccs.ENABLE_PHYSICS_SAVE_CALCULATED_VERTEX` | `boolean` | — |
| `ccs.FRAME_TYPE_FADE` | `number` | Cocostudio 框架的标志淡入淡出动作类型。 |
| `ccs.FRAME_TYPE_MAX` | `number` | Cocostudio 框架的最大标志。 |
| `ccs.FRAME_TYPE_MOVE` | `number` | Cocostudio 框架的标志移动动作类型。 |
| `ccs.FRAME_TYPE_ROTATE` | `number` | Cocostudio 框架的标志旋转动作类型。 |
| `ccs.FRAME_TYPE_SCALE` | `number` | Cocostudio 框架的标志比例动作类型。 |
| `ccs.FRAME_TYPE_TINT` | `number` | Cocostudio 框架的标志色调动作类型。 |
| `ccs.Frame.tweenToMap` | `any` | — |
| `ccs.FrameEaseType` | `any` | Cocostudio框架的easy类型。 |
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
| `ccs.MovementEventType` | `any` | 移动事件类型枚举 |
| `ccs.pageViewReader` | `any` | — |
| `ccs.PT_RATIO` | `number` | — |
| `ccs.sceneReader` | `any` | — |
| `ccs.scrollViewReader` | `any` | — |
| `ccs.Skin.RenderCmd` | `any` | — |
| `ccs.sliderReader` | `any` | — |
| `ccs.textFieldReader` | `any` | — |
| `ccs.TransformHelp.helpParentNode` | `any` | — |
| `ccs.TweenType` | `any` | 补间类型 |
| `ccs.uiReader` | `any` | — |
| `ccs.VERSION_CHANGE_ROTATION_RANGE` | `number` | — |
| `ccs.VERSION_COLOR_READING` | `number` | — |
| `ccs.VERSION_COMBINED` | `number` | — |
