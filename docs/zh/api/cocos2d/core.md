# 核心 Core

源码目录：`src/cocos2d/core/` · 类 79 · 函数 202 · 常量/变量 244

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc._Dictionary](#cc_dictionary) | `cc.Class` | — |
| [cc._EventListenerAcceleration](#cc_eventlisteneracceleration) | `cc.EventListener` | — |
| [cc._EventListenerCustom](#cc_eventlistenercustom) | `cc.EventListener` | — |
| [cc._EventListenerFocus](#cc_eventlistenerfocus) | `cc.EventListener` | — |
| [cc._EventListenerKeyboard](#cc_eventlistenerkeyboard) | `cc.EventListener` | — |
| [cc._EventListenerMouse](#cc_eventlistenermouse) | `cc.EventListener` | — |
| [cc._EventListenerTouchAllAtOnce](#cc_eventlistenertouchallatonce) | `cc.EventListener` | — |
| [cc._EventListenerTouchOneByOne](#cc_eventlistenertouchonebyone) | `cc.EventListener` | — |
| [cc._EventListenerVector](#cc_eventlistenervector) | `cc.Class` | — |
| [cc.$](#cc$) | `—` | — |
| [cc.Acceleration](#ccacceleration) | `—` | 设备加速计以重力为单位报告每个轴的值 |
| [cc.ActionManager](#ccactionmanager) | `cc.Class` | cc.ActionManager是一个可以管理动作的类。 |
| [cc.AffineTransform](#ccaffinetransform) | `—` | cc.AffineTransform 类表示仿射变换矩阵。它基本上由平移、旋转、缩放变换组成。 |
| [cc.Animation](#ccanimation) | `cc.Class` | — |
| [cc.animationCache](#ccanimationcache) | `—` | — |
| [cc.AnimationFrame](#ccanimationframe) | `cc.Class` | — |
| [cc.AtlasNode](#ccatlasnode) | `cc.Node` | cc.AtlasNode是cc.Node的子类，它知道如何渲染TextureAtlas对象。 |
| [cc.BakeSprite](#ccbakesprite) | `cc.Sprite` | cc.BakeSprite 是一种将被缓存的精灵类型。 |
| [cc.BlendFunc](#ccblendfunc) | `—` | 用于纹理的混合函数 |
| [cc.Class](#ccclass) | `—` | 基类实现（不执行任何操作） |
| [cc.Color](#cccolor) | `—` | 颜色类，请使用cc.color()构造颜色 |
| [cc.configuration](#ccconfiguration) | `—` | cc.configuration 是一个单例对象，其中包含一些 openGL 变量 |
| [cc.ContainerStrategy](#cccontainerstrategy) | `cc.Class` | cc.ContainerStrategy类是容器扩展策略的根策略类， |
| [cc.ContentStrategy](#cccontentstrategy) | `cc.Class` | cc.ContentStrategy 类是内容规模策略的根策略类， |
| [cc.Director](#ccdirector) | `—` | — |
| [cc.DirectorDelegate](#ccdirectordelegate) | `cc.Class` | OpenGL投影协议 |
| [cc.DisplayLinkDirector](#ccdisplaylinkdirector) | `—` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| [cc.DrawingPrimitiveCanvas](#ccdrawingprimitivecanvas) | `cc.Class` | DrawingPrimitive 的 Canvas 实现版本用于 canvasMode |
| [cc.DrawingPrimitiveWebGL](#ccdrawingprimitivewebgl) | `cc.Class` | DrawingPrimitive 的 Canvas 实现版本用于 WebGlMode |
| [cc.EGLView](#cceglview) | `cc.Class` | cc.view 是代表游戏窗口的单例对象。 |
| [cc.Event](#ccevent) | `cc.Class` | 各类事件的基类。 |
| [cc.EventAcceleration](#cceventacceleration) | `cc.Event` | 加速事件 |
| [cc.EventCustom](#cceventcustom) | `cc.Event` | 自定义事件 |
| [cc.EventFocus](#cceventfocus) | `cc.Event` | UI 小部件的焦点更改事件 |
| [cc.EventKeyboard](#cceventkeyboard) | `cc.Event` | 键盘事件 |
| [cc.EventListener](#cceventlistener) | `cc.Class` | — |
| [cc.eventManager](#cceventmanager) | `—` | — |
| [cc.EventMouse](#cceventmouse) | `cc.Event` | 鼠标事件 |
| [cc.EventTouch](#cceventtouch) | `cc.Event` | 触摸事件 |
| [cc.FontDefinition](#ccfontdefinition) | `—` | 常见用法： |
| [cc.HashElement](#cchashelement) | `cc.Class` | — |
| [cc.inputManager](#ccinputmanager) | `—` | — |
| [cc.LabelTTF](#cclabelttf) | `cc.Sprite` | cc.LabelTTF 是 cc.TextureNode 的子类，它知道如何使用系统字体或 ttf 字体文件渲染文本标签 |
| [cc.Layer](#cclayer) | `cc.Node` | cc.Layer 是 cc.Node 的子类，它实现了 TouchEventsDelegate 协议。 |
| [cc.LayerColor](#cclayercolor) | `cc.Layer` | — |
| [cc.LayerGradient](#cclayergradient) | `cc.LayerColor` | — |
| [cc.LayerMultiplex](#cclayermultiplex) | `cc.Layer` | CCMultipleLayer 是一个能够复用其子级的 CCLayer。 |
| [cc.LoaderScene](#ccloaderscene) | `cc.Scene` | cc.LoaderScene是加载文件时可以加载的场景 |
| [cc.Node](#ccnode) | `cc.Class` | cc.Node是所有节点的根类。任何被绘制的东西或者包含被绘制的东西都是一个 cc.Node。 |
| [cc.plistParser](#ccplistparser) | `—` | — |
| [cc.PlistParser](#ccplistparser) | `cc.SAXParser` | cc.plistParser 是用于解析 plist 文件的单例对象 |
| [cc.Point](#ccpoint) | `—` | cc.Point 是点对象的类，请不要使用其构造函数来创建点，而是使用 cc.p() 别名函数。 |
| [cc.Quad2](#ccquad2) | `—` | — |
| [cc.Quad3](#ccquad3) | `—` | 3D 四边形。 4 \* 3 浮点数 |
| [cc.Rect](#ccrect) | `—` | cc.Rect 是矩形对象的类，请不要使用其构造函数来创建矩形，而是使用 cc.rect() 别名函数。 |
| [cc.ResolutionPolicy](#ccresolutionpolicy) | `cc.Class` | cc.ResolutionPolicy类是规模策略的根策略类， |
| [cc.saxParser](#ccsaxparser) | `—` | — |
| [cc.SAXParser](#ccsaxparser) | `cc.Class` | SAX 解析器 |
| [cc.Scene](#ccscene) | `cc.Node` | cc.Scene 是 cc.Node 的子类，仅用作抽象概念。 |
| [cc.Scheduler](#ccscheduler) | `cc.Class` | — |
| [cc.screen](#ccscreen) | `—` | 全屏 API 提供了一种使用用户的整个屏幕呈现 Web 内容的简单方法。 |
| [cc.Size](#ccsize) | `—` | cc.Size 是尺寸对象的类，请不要使用其构造函数来创建尺寸，而是使用 cc.size() 别名函数。 |
| [cc.Sprite](#ccsprite) | `cc.Node` | cc.Sprite 是一个 2d 图像 ( http://en.wikipedia.org/wiki/Sprite_(computer_graphics) ) |
| [cc.SpriteBatchNode](#ccspritebatchnode) | `cc.Node` | — |
| [cc.SpriteFrame](#ccspriteframe) | `cc.Class` | — |
| [cc.spriteFrameCache](#ccspriteframecache) | `—` | — |
| [cc.Tex2F](#cctex2f) | `—` | — |
| [cc.Texture2D](#cctexture2d) | `cc.Class` | — |
| [cc.TextureAtlas](#cctextureatlas) | `cc.Class` | 实现纹理图集的类。 |
| [cc.textureCache](#cctexturecache) | `—` | cc.textureCache 是一个单例对象，它是 cc.Texture2D 的全局缓存 |
| [cc.Timer](#cctimer) | `cc.Class` | cc.Scheduler 使用的轻量级计时器。 |
| [cc.Touch](#cctouch) | `cc.Class` | 触摸事件类 |
| [cc.V2F_C4B_T2F](#ccv2f_c4b_t2f) | `—` | — |
| [cc.V2F_C4B_T2F_Triangle](#ccv2f_c4b_t2f_triangle) | `—` | — |
| [cc.V3F_C4B_T2F](#ccv3f_c4b_t2f) | `—` | — |
| [cc.V3F_C4B_T2F_Quad](#ccv3f_c4b_t2f_quad) | `—` | — |
| [cc.Vertex2F](#ccvertex2f) | `—` | — |
| [cc.Vertex3F](#ccvertex3f) | `—` | — |
| [cc.visibleRect](#ccvisiblerect) | `—` | cc.visibleRect 是一个单例对象，它定义当前视图的实际可见矩形， |

## `cc._Dictionary`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc._Dictionary()

**方法**

| 签名 | 说明 |
| --- | --- |
| allKeys() → `any` | — |
| count() → `any` | — |
| ctor() → `any` | — |
| objectForKey(key: `any`) → `any` | — |
| removeAllObjects() → `any` | — |
| removeObjectForKey(key: `any`) → `any` | — |
| removeObjectsForKeys(keys: `any`) → `any` | — |
| setObject(value: `any`, key: `any`) → `any` | — |
| valueForKey(key: `any`) → `any` | — |

## `cc._EventListenerAcceleration`

> 继承自 `cc.EventListener` · 定义于 `src/cocos2d/core/event-manager/CCEventExtension.js`

**构造函数**：new cc._EventListenerAcceleration()

**方法**

| 签名 | 说明 |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor(callback?: `any`) → `any` | — |

## `cc._EventListenerCustom`

> 继承自 `cc.EventListener` · 定义于 `src/cocos2d/core/event-manager/CCEventListener.js`

**构造函数**：new cc._EventListenerCustom()

**方法**

| 签名 | 说明 |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor(listenerId?: `any`, callback?: `any`, target?: `any`) → `any` | — |

## `cc._EventListenerFocus`

> 继承自 `cc.EventListener` · 定义于 `src/cocos2d/core/event-manager/CCEventListener.js`

**构造函数**：new cc._EventListenerFocus()

**方法**

| 签名 | 说明 |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |

## `cc._EventListenerKeyboard`

> 继承自 `cc.EventListener` · 定义于 `src/cocos2d/core/event-manager/CCEventExtension.js`

**构造函数**：new cc._EventListenerKeyboard()

**方法**

| 签名 | 说明 |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |

## `cc._EventListenerMouse`

> 继承自 `cc.EventListener` · 定义于 `src/cocos2d/core/event-manager/CCEventListener.js`

**构造函数**：new cc._EventListenerMouse()

**方法**

| 签名 | 说明 |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |

## `cc._EventListenerTouchAllAtOnce`

> 继承自 `cc.EventListener` · 定义于 `src/cocos2d/core/event-manager/CCEventListener.js`

**构造函数**：new cc._EventListenerTouchAllAtOnce()

**方法**

| 签名 | 说明 |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |

## `cc._EventListenerTouchOneByOne`

> 继承自 `cc.EventListener` · 定义于 `src/cocos2d/core/event-manager/CCEventListener.js`

**构造函数**：new cc._EventListenerTouchOneByOne()

**方法**

| 签名 | 说明 |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |
| isSwallowTouches() → `any` | — |
| setSwallowTouches(needSwallow: `any`) → `any` | — |

## `cc._EventListenerVector`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/event-manager/CCEventManager.js`

**构造函数**：new cc._EventListenerVector()

**方法**

| 签名 | 说明 |
| --- | --- |
| clear() → `any` | — |
| clearFixedListeners() → `any` | — |
| clearSceneGraphListeners() → `any` | — |
| ctor() → `any` | — |
| empty() → `any` | — |
| getFixedPriorityListeners() → `any` | — |
| getSceneGraphPriorityListeners() → `any` | — |
| push(listener: `any`) → `any` | — |
| size() → `any` | — |

## `cc.$`

> 定义于 `src/cocos2d/core/platform/miniFramework.js`

**属性**

| 签名 | 说明 |
| --- | --- |
| className: `any` | — |
| rotation: `any` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| resize(x: `number`, y: `number`) → `cc.$` | 调整元素大小 |
| rotate(x: `number`) → `cc.$` | 旋转元素 |
| setSkew(x: `number`, y: `number`) → `cc.$` | 使元素倾斜 |
| translates(x: `number`, y: `number`) → `cc.$` | 移动元素 |

## `cc.Acceleration`

设备加速计以重力为单位报告每个轴的值

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.Acceleration(x: `number`, y: `number`, z: `number`, timestamp: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| timestamp: `any` | — |
| x: `any` | — |
| y: `any` | — |
| z: `any` | — |

## `cc.ActionManager`

cc.ActionManager是一个可以管理动作的类。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/CCActionManager.js`

**构造函数**：new cc.ActionManager()

**方法**

| 签名 | 说明 |
| --- | --- |
| addAction(action: `cc.Action`, target: `cc.Node`, paused: `boolean`) → `any` | 添加带有目标的动作。 |
| ctor() → `any` | — |
| getActionByTag(tag: `number`, target: `object`) → `cc.Action \| Null` | 获取给定标签和目标的动作 |
| numberOfRunningActionsInTarget(target: `object`) → `number` | 返回在特定目标中运行的动作数。 |
| pauseAllRunningActions() → `any[]` | 暂停所有正在运行的动作，返回动作已暂停的目标列表。 |
| pauseTarget(target: `object`) → `any` | 暂停目标：所有正在运行的动作和新添加的动作都将暂停。 |
| purgeSharedManager() → `any` | 清除共享动作管理器。它释放保留的实例。 |
| removeAction(action: `cc.Action`) → `any` | 删除给定动作引用的动作。 |
| removeActionByTag(tag: `number`, target: `object`) → `any` | 删除给定标签和目标的动作 |
| removeAllActions() → `any` | 删除所有目标的所有动作。 |
| removeAllActionsFromTarget(target: `object`, forceDelete: `boolean`) → `any` | 删除特定目标的所有动作。 |
| resumeTarget(target: `object`) → `any` | 恢复目标。所有排队的动作都将恢复。 |
| resumeTargets(targetsToResume: `any[]`) → `any` | 恢复一组目标（用于反转pauseAllRunningActions调用的便捷函数） |
| update(dt: `number`) → `any` | — |

## `cc.AffineTransform`

cc.AffineTransform 类表示仿射变换矩阵。它基本上由平移、旋转、缩放变换组成。

> 定义于 `src/cocos2d/core/cocoa/CCAffineTransform.js`

**构造函数**：new cc.AffineTransform(a: `number`, b: `number`, c: `number`, d: `number`, tx: `number`, ty: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| a: `any` | — |
| b: `any` | — |
| c: `any` | — |
| d: `any` | — |
| tx: `any` | — |
| ty: `any` | — |

## `cc.Animation`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/sprites/CCAnimation.js`

**构造函数**：new cc.Animation(frames: `any[]`, delay: `number`, loops?: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| addSpriteFrame(frame: `cc.SpriteFrame`) → `any` | 向 cc.Animation 添加一帧，该帧将添加一个“延迟单元”。 |
| addSpriteFrameWithFile(fileName: `string`) → `any` | 添加带有图像文件名的框架。在内部它将创建一个 cc.SpriteFrame 并添加它。该帧将添加一个“延迟单元”。 |
| addSpriteFrameWithTexture(texture: `cc.Texture2D`, rect: `cc.Rect`) → `any` | 添加带有纹理和矩形的框架。在内部它将创建一个 cc.SpriteFrame 并添加它。该帧将添加一个“延迟单元”。 |
| clone() → `cc.Animation` | 克隆当前动画 |
| copy(pZone: `any`) → `cc.Animation` | 克隆当前动画 |
| copyWithZone(pZone: `any`) → `cc.Animation` | 克隆当前动画 |
| ctor(frames: `any`, delay: `any`, loops: `any`) → `any` | — |
| getDelayPerUnit() → `number` | 返回“延迟单位”的延迟（以秒为单位） |
| getDuration() → `number` | 返回整个动画的持续时间（以秒为单位）。它是totalDelayUnits\*delayPerUnit的结果 |
| getFrames() → `any[]` | 返回动画帧数组 |
| getLoops() → `number` | 返回动画要循环的次数。 0 表示动画没有动画。 1、动画执行一次，... |
| getRestoreOriginalFrame() → `boolean` | 返回动画结束时是否恢复原始帧 |
| getTotalDelayUnits() → `number` | 返回 cc.Animation 的总延迟单位。 |
| initWithAnimationFrames(arrayOfAnimationFrames: `any[]`, delayPerUnit: `number`, loops?: `number`) → `any` | 用cc.AnimationFrame初始化一个cc.Animation，不要自己调用该方法，请传递参数给构造函数来初始化。 |
| initWithSpriteFrames(frames: `any[]`, delay: `number`, loops?: `number`) → `any` | 初始化一个带有帧和帧间延迟的 cc.Animation，不要自己调用此方法，请将参数传递给构造函数进行初始化。 |
| setDelayPerUnit(delayPerUnit: `number`) → `any` | 设置“延迟单位”的延迟（以秒为单位） |
| setFrames(frames: `any[]`) → `any` | 设置动画帧数组 |
| setLoops(value: `number`) → `any` | 设置动画要循环的次数。 0 表示动画没有动画。 1、动画执行一次，... |
| setRestoreOriginalFrame(restOrigFrame: `boolean`) → `any` | 设置动画结束时是否恢复原始帧 |

## `cc.animationCache`

> 定义于 `src/cocos2d/core/sprites/CCAnimationCache.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| addAnimation(animation: `cc.Animation`, name: `string`) → `any` | 添加带有名称的 cc.Animation。 |
| addAnimations(plist: `string`) → `any` | — |
| getAnimation(name: `string`) → `cc.Animation` | — |
| removeAnimation(name: `string`) → `any` | 从缓存中删除 cc.Animation。 |

## `cc.AnimationFrame`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/sprites/CCAnimation.js`

**构造函数**：new cc.AnimationFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `AnimationFrame` | 创建一个新的动画帧并将所有内容复制到其中 |
| copy(pZone: `any`) → `AnimationFrame` | 创建一个新的动画帧并将所有内容复制到其中 |
| copyWithZone(pZone: `any`) → `AnimationFrame` | 创建一个新的动画帧并将所有内容复制到其中 |
| ctor(spriteFrame: `any`, delayUnits: `any`, userInfo: `any`) → `any` | — |
| getDelayUnits() → `number` | 返回该帧需要多少个时间单位 getter |
| getSpriteFrame() → `cc.SpriteFrame` | 返回要使用的精灵帧 |
| getUserInfo() → `object` | 返回用户自定义信息 |
| initWithSpriteFrame(spriteFrame: `cc.SpriteFrame`, delayUnits: `number`, userInfo: `object`) → `any` | 使用精灵帧、延迟单位数和通知用户信息初始化动画帧 |
| setDelayUnits(delayUnits: `any`) → `any` | 设置帧需要多少个时间单位 |
| setSpriteFrame(spriteFrame: `cc.SpriteFrame`) → `any` | 设置要使用的精灵帧 |
| setUserInfo(userInfo: `object`) → `any` | 设置用户自定义信息 |

## `cc.AtlasNode`

cc.AtlasNode是cc.Node的子类，它知道如何渲染TextureAtlas对象。

> 继承自 `cc.Node` · 定义于 `src/cocos2d/core/base-nodes/CCAtlasNode.js`

**构造函数**：new cc.AtlasNode(tile: `string`, tileWidth: `number`, tileHeight: `number`, itemsToRender: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| color: `cc.Color` | — |
| opacity: `any` | — |
| quadsToDraw: `number` | 要绘制的四边形数量 |
| texture: `cc.Texture2D` | 当前使用的纹理 |
| textureAtlas: `cc.TextureAtlas` | cc.AtlasNode 的纹理图集 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(tile?: `any`, tileWidth?: `any`, tileHeight?: `any`, itemsToRender?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getBlendFunc() → `cc.BlendFunc` | 获取节点的混合函数 |
| getColor() → `cc.Color` | 获取图集节点的颜色值 |
| getQuadsToDraw() → `number` | 获取要渲染的四边形数量 |
| getTexture() → `cc.Texture2D` | 获取当前纹理 |
| getTextureAtlas() → `cc.TextureAtlas` | 获取图集纹理 |
| initWithTexture(texture: `cc.Texture2D`, tileWidth: `number`, tileHeight: `number`, itemsToRender: `number`) → `boolean` | 使用图集纹理、每个图块的宽度、高度以及要渲染的图块数量初始化 CCAtlasNode |
| initWithTileFile(tile: `string`, tileWidth: `number`, tileHeight: `number`, itemsToRender: `number`) → `boolean` | 使用图集纹理文件名、每个图块的宽度、高度以及要渲染的图块数量初始化 cc.AtlasNode 对象 |
| isOpacityModifyRGB() → `boolean` | 获取颜色是否应随不透明度值改变 |
| setBlendFunc(src: `number \| cc.BlendFunc`, dst: `number`) → `any` | 设置节点的混合函数 |
| setColor(color: `cc.Color`) → `any` | 设置节点的颜色 |
| setOpacity(opacity: `number`) → `any` | 设置节点的不透明度 |
| setOpacityModifyRGB(value: `boolean`) → `any` | 设置颜色是否随不透明度值改变， |
| setQuadsToDraw(quadsToDraw: `number`) → `any` | 设置要渲染的四边形数量 |
| setTexture(texture: `cc.Texture2D`) → `any` | 将当前纹理替换为新纹理 |
| setTextureAtlas(value: `cc.TextureAtlas`) → `any` | 设置图集纹理 |
| updateAtlasValues() → `any` | 更新 Atlas（索引顶点数组）。 |

## `cc.BakeSprite`

cc.BakeSprite 是一种将被缓存的精灵类型。

> 继承自 `cc.Sprite` · 定义于 `src/cocos2d/core/sprites/CCBakeSprite.js`

**构造函数**：new cc.BakeSprite()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getCacheCanvas() → `any` | — |
| getCacheContext() → `any` | — |
| resetCanvasSize(sizeOrWidth: `cc.Size \| number`, height?: `number`) → `any` | 重置缓存画布大小 |

## `cc.BlendFunc`

用于纹理的混合函数

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.BlendFunc(src1: `number`, dst1: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| dst: `any` | — |
| src: `any` | — |

## `cc.Class`

基类实现（不执行任何操作）

> 定义于 `src/cocos2d/core/platform/CCClass.js`

**构造函数**：new cc.Class()

## `cc.Color`

颜色类，请使用cc.color()构造颜色

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.Color(r: `number`, g: `number`, b: `number`, a: `number`)

## `cc.configuration`

cc.configuration 是一个单例对象，其中包含一些 openGL 变量

> 定义于 `src/cocos2d/core/CCConfiguration.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| checkForGLExtension(searchName: `string`) → `any` | 返回是否支持 OpenGL |
| dumpInfo() → `any` | 转储控制台上的当前配置 |
| gatherGPUInfo() → `any` | 收集 OpenGL / GPU 信息 |
| getMaxModelviewStackDepth() → `number` | OpenGL 最大模型视图堆栈深度。 |
| getMaxTextureSize() → `number` | OpenGL 最大纹理大小。 |
| getMaxTextureUnits() → `number` | 返回最大纹理单元 |
| getValue(key: `string`, default_value?: `string \| Bool \| number \| any`) → `string \| Bool \| number \| any` | 返回给定键的值。如果没有找到key，则返回默认值 |
| loadConfigFile(url: `string`) → `any` | 加载配置文件。如果钥匙已经存在，那么它们将被更换。否则将添加新密钥。 |
| setValue(key: `string`, value: `string \| Bool \| number \| any`) → `any` | 在配置字典中设置新的键/值对 |
| supportsATITC() → `boolean` | 是否支持 ATITC 纹理压缩 |
| supportsBGRA8888() → `boolean` | 是否支持 BGRA8888 纹理。 |
| supportsDiscardFramebuffer() → `boolean` | 是否支持glDiscardFramebufferEXT |
| supportsETC() → `boolean` | 是否支持ETC纹理压缩 |
| supportsNPOT() → `boolean` | GPU 是否支持 NPOT（非二的幂）纹理。 |
| supportsPVRTC() → `boolean` | 是否支持 PVR 纹理压缩 |
| supportsS3TC() → `boolean` | 是否支持S3TC纹理压缩 |
| supportsShareableVAO() → `boolean` | 是否支持可共享的 VAO。 |

## `cc.ContainerStrategy`

cc.ContainerStrategy类是容器扩展策略的根策略类，

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/platform/CCEGLView.js`

**构造函数**：new cc.ContainerStrategy()

**方法**

| 签名 | 说明 |
| --- | --- |
| apply(view: `cc.view`, designedResolution: `cc.Size`) → `any` | 应用此策略的函数 |
| postApply(view: `cc.view`) → `any` | 应用策略后的操纵 |
| preApply(view: `cc.view`) → `any` | 应用策略之前的操纵 |

## `cc.ContentStrategy`

cc.ContentStrategy 类是内容规模策略的根策略类，

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/platform/CCEGLView.js`

**构造函数**：new cc.ContentStrategy()

**方法**

| 签名 | 说明 |
| --- | --- |
| apply(view: `cc.view`, designedResolution: `cc.Size`) → `object` | 应用此策略的函数 |
| postApply(view: `cc.view`) → `any` | 应用策略后的操纵 |
| preApply(view: `cc.view`) → `any` | 应用策略之前的操纵 |

## `cc.Director`

> 定义于 `src/cocos2d/core/CCDirector.js`

**构造函数**：new cc.Director()

**方法**

| 签名 | 说明 |
| --- | --- |
| calculateDeltaTime() → `any` | 计算自上次调用以来的增量时间 |
| convertToGL(uiPoint: `cc.Point`) → `cc.Point` | 将视图坐标转换为 WebGL 坐标 |
| convertToUI(glPoint: `cc.Point`) → `cc.Point` | 将 WebGL 坐标转换为视图坐标 |
| ctor() → `any` | — |
| drawScene() → `any` | 画出场景。每一帧都会调用该方法。不要手动调用它。 |
| end() → `any` | 下一帧结束导演的生命 |
| getActionManager() → `cc.ActionManager` | 返回与该主管关联的 cc.ActionManager |
| getAnimationInterval() → `number` | 返回 FPS 值 |
| getContentScaleFactor() → `number` | 返回表面的大小（以像素为单位）。它可能与屏幕尺寸不同。 |
| getDelegate() → `cc.DirectorDelegate` | 返回 cc.director 委托。 |
| getDeltaTime() → `number` | 返回自上一帧以来的增量时间 |
| getNotificationNode() → `cc.Node` | 该对象将在访问主场景后被访问。 |
| getOpenGLView() → `cc.view` | 获取 CCEGLView，所有内容都在其中渲染。 |
| getProjection() → `number` | 设置 OpenGL 投影。 |
| getRunningScene() → `cc.Scene` | 返回当前正在运行的场景。导演一次只能运行一个场景 |
| getScheduler() → `cc.Scheduler` | 返回与该主管关联的 cc.Scheduler |
| getSecondsPerFrame() → `number` | 返回每帧的秒数 |
| getTotalFrames() → `number` | 返回自导演启动以来调用了多少帧 |
| getVisibleOrigin() → `cc.Point` | 返回运行场景的可见原点 |
| getVisibleSize() → `cc.Size` | 返回运行场景的可见尺寸 |
| getWinSize() → `cc.Size` | 返回 WebGL 视图的大小（以磅为单位）。 |
| getWinSizeInPixels() → `cc.Size` | 返回 OpenGL 视图的大小（以像素为单位）。 |
| getZEye() → `number` | 返回z眼，仅在WebGL模式下可用 |
| init() → `any` | — |
| isDisplayStats() → `boolean` | 返回是否显示FPS信息 |
| isNextDeltaTimeZero() → `boolean` | 返回下一个增量时间是否等于零 |
| isPaused() → `boolean` | 返回Director是否暂停 |
| isSendCleanupToScene() → `boolean` | 返回被替换的场景是否会收到清理消息。 |
| mainLoop() → `any` | 运行director的主循环 |
| pause() → `any` | 暂停导演的行情 |
| popScene() → `any` | 从队列中弹出一个场景。 |
| popToRootScene() → `any` | 弹出队列中的所有场景，直到队列中的根场景。 |
| popToSceneStackLevel(level: `number`) → `any` | 从队列中弹出所有场景，直到达到“level”。 |
| purgeCachedData() → `any` | 删除缓存的所有 cocos2d 缓存数据。它将清除 cc.textureCache、cc.spriteFrameCache、cc.animationCache |
| purgeDirector() → `any` | 清除 cc.director 本身，包括取消所有调度、删除所有事件侦听器、清理并退出正在运行的场景、停止所有动画、清除缓存数据。 |
| pushScene(scene: `cc.Scene`) → `any` | 暂停正在运行的场景的执行，将其推送到暂停场景的堆栈上。 |
| resume() → `any` | 暂停后恢复导演，如果当前场景没有暂停，则不会发生任何事情。 |
| runScene(scene: `cc.Scene`) → `any` | 运行一个场景。用新场景替换正在运行的场景或进入第一个场景。 |
| setActionManager(actionManager: `cc.ActionManager`) → `any` | 设置与该主管关联的 cc.ActionManager |
| setAlphaBlending(on: `boolean`) → `any` | 启用/禁用 OpenGL Alpha 混合。 |
| setAnimationInterval(value: `number`) → `any` | 设置动画间隔 |
| setClearColor(clearColor: `cc.Color`) → `any` | 设置清晰屏幕的颜色。 |
| setContentScaleFactor(scaleFactor: `number`) → `any` | 表面的大小（以像素为单位）。它可能与屏幕尺寸不同。 |
| setDefaultValues() → `any` | 根据 CCConfiguration 信息设置默认值 |
| setDelegate(delegate: `any`) → `cc.DirectorDelegate` | 设置 cc.director 委托。它应实现 CCDirectorDelegate 协议 |
| setDepthTest(on: `boolean`) → `any` | 启用或禁用 WebGL 深度测试。 |
| setDisplayStats(displayStats: `boolean`) → `any` | 设置是否在左下角显示FPS |
| setNextDeltaTimeZero(nextDeltaTimeZero: `boolean`) → `any` | 设置下一个增量时间是否为零 |
| setNextScene() → `any` | 开始注册的下一个场景 |
| setNotificationNode(node: `cc.Node`) → `any` | 设置通知节点 |
| setOpenGLView(openGLView: `cc.view`) → `any` | 设置渲染所有内容的视图，不要调用此函数。 |
| setProjection(projection: `number`) → `any` | 设置 OpenGL 投影。 |
| setScheduler(scheduler: `cc.Scheduler`) → `any` | 设置与该控制器关联的 cc.Scheduler |
| setViewport() → `any` | 更新视口。 |
| startAnimation() → `any` | 开始动画 |
| stopAnimation() → `any` | 停止动画 |

## `cc.DirectorDelegate`

OpenGL投影协议

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/CCDirectorWebGL.js`

**构造函数**：new cc.DirectorDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| updateProjection() → `any` | 更新投影时由 CCDirector 调用，并使用“自定义”投影 |

## `cc.DisplayLinkDirector`

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

> 定义于 `src/cocos2d/core/CCDirector.js`

**构造函数**：new cc.DisplayLinkDirector()

**方法**

| 签名 | 说明 |
| --- | --- |
| mainLoop() → `any` | — |
| setAnimationInterval(value: `any`) → `any` | — |
| startAnimation() → `any` | — |
| stopAnimation() → `any` | — |

## `cc.DrawingPrimitiveCanvas`

DrawingPrimitive 的 Canvas 实现版本用于 canvasMode

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/CCDrawingPrimitivesCanvas.js`

**构造函数**：new cc.DrawingPrimitiveCanvas(renderContext: `CanvasRenderingContext2D`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(renderContext: `cc.CanvasContextWrapper`) → `any` | cc.DrawingPrimitiveCanvas 的构造函数 |
| drawCardinalSpline(config: `any[]`, tension: `number`, segments: `number`) → `any` | 绘制基数样条路径 |
| drawCatmullRom(points: `any[]`, segments: `number`) → `any` | 绘制 CatmullRom 曲线 |
| drawCircle(center: `cc.Point`, radius: `number`, angle: `number`, segments: `number`, drawLineToCenter?: `boolean`) → `any` | 给定圆心、半径和线段数绘制一个圆。 |
| drawColorBall(ctx: `cc.CanvasContextWrapper`, radius: `number`, color: `cc.Color`) → `any` | 画一个色球 |
| drawCubicBezier(origin: `cc.Point`, control1: `cc.Point`, control2: `cc.Point`, destination: `cc.Point`, segments: `number`) → `any` | 绘制三次贝塞尔曲线路径 |
| drawImage(image: `HTMLImageElement \| HTMLCanvasElement`, sourcePoint: `cc.Point`, sourceSize: `cc.Size`, destPoint: `cc.Point`, destSize: `cc.Size`) → `any` | 画一个图像 |
| drawLine(origin: `cc.Point`, destination: `cc.Point`) → `any` | 绘制一条线，给出以点为单位测量的起点和终点 |
| drawPoint(point: `cc.Point`, size: `number`) → `any` | 绘制一个给定 x 和 y 坐标（以点为单位测量）的点 |
| drawPoints(points: `any[]`, numberOfPoints: `number`, size: `number`) → `any` | 绘制点数组。 |
| drawPoly(vertices: `any[]`, numOfVertices: `number`, closePolygon: `boolean`, fill?: `boolean`) → `any` | 给定指向 cc.Point 坐标的指针和以点为单位测量的顶点数，绘制一个多边形。 |
| drawQuadBezier(origin: `cc.Point`, control: `cc.Point`, destination: `cc.Point`, segments: `number`) → `any` | 绘制四边形贝塞尔曲线路径 |
| drawRect(origin: `cc.Point`, destination: `cc.Point`) → `any` | 绘制一个矩形，给定以点为单位的起点和终点。 |
| drawSolidPoly(polygons: `any[]`, numberOfPoints: `number`, color: `cc.Color`) → `any` | 给定指向 CGPoint 坐标的指针、以点为单位测量的顶点数以及颜色，绘制实心多边形。 |
| drawSolidRect(origin: `cc.Point`, destination: `cc.Point`, color: `cc.Color`) → `any` | 绘制一个实心矩形，给定以点为单位的起始点和目标点。 |
| drawStar(ctx: `cc.CanvasContextWrapper`, radius: `number`, color: `cc.Color`) → `any` | 画一颗星星 |
| fillText(strText: `string`, x: `number`, y: `number`) → `any` | 填充文字 |
| setDrawColor(r: `number`, g: `number`, b: `number`, a: `number`) → `any` | 用 4 个无符号字节设置绘图颜色 |
| setLineWidth(width: `number`) → `any` | 设置线宽。默认 1。 |
| setPointSize(pointSize: `number`) → `any` | 设置点大小（以磅为单位）。默认 1。 |

## `cc.DrawingPrimitiveWebGL`

DrawingPrimitive 的 Canvas 实现版本用于 WebGlMode

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/CCDrawingPrimitivesWebGL.js`

**构造函数**：new cc.DrawingPrimitiveWebGL()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(ctx: `ctx`) → `any` | cc.DrawingPrimitiveWebGL 的构造函数 |
| drawCardinalSpline(config: `any[]`, tension: `number`, segments: `number`) → `any` | 绘制基数样条路径 |
| drawCatmullRom(points: `any[]`, segments: `number`) → `any` | 画一条catmull rom线 |
| drawCircle(center: `cc.Point`, radius: `number`, angle: `number`, segments: `number`, drawLineToCenter: `boolean`) → `any` | 给定圆心、半径和线段数绘制一个圆。 |
| drawCubicBezier(origin: `cc.Point`, control1: `cc.Point`, control2: `cc.Point`, destination: `cc.Point`, segments: `number`) → `any` | 绘制三次贝塞尔曲线路径 |
| drawInit() → `any` | 初始化上下文 |
| drawLine(origin: `cc.Point`, destination: `cc.Point`) → `any` | 绘制一条线，给出以点为单位测量的起点和终点 |
| drawPoint(point: `cc.Point`) → `any` | 绘制一个给定 x 和 y 坐标（以点为单位测量）的点 |
| drawPoints(points: `any[]`, numberOfPoints: `number`) → `any` | 绘制点数组。 |
| drawPoly(vertices: `any[]`, numOfVertices: `number`, closePolygon: `boolean`) → `any` | 绘制一个多边形，给定一个指向 cc.Point 坐标的指针和以点为单位测量的顶点数。 |
| drawQuadBezier(origin: `cc.Point`, control: `cc.Point`, destination: `cc.Point`, segments: `number`) → `any` | 绘制四边形贝塞尔曲线路径 |
| drawRect(origin: `cc.Point`, destination: `cc.Point`) → `any` | 绘制一个矩形，给定以点为单位的起点和终点。 |
| drawSolidPoly(poli: `any[]`, numberOfPoints: `number`, color: `cc.Color`) → `any` | 绘制一个实心多边形，给定一个指向 CGPoint 坐标的指针、以点为单位测量的顶点数和颜色。 |
| drawSolidRect(origin: `cc.Point`, destination: `cc.Point`, color: `cc.Color`) → `any` | 绘制一个实心矩形，给定以点为单位的起始点和目标点。 |
| lazy_init() → `any` | — |
| setDrawColor(r: `number`, g: `number`, b: `number`, a: `number`) → `any` | 用 4 个无符号字节设置绘图颜色 |
| setLineWidth(width: `number`) → `any` | 设置线宽。默认 1。 |
| setPointSize(pointSize: `number`) → `any` | 设置点大小（以磅为单位）。默认 1。 |

## `cc.EGLView`

cc.view 是代表游戏窗口的单例对象。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/platform/CCEGLView.js`

**构造函数**：new cc.EGLView()

**方法**

| 签名 | 说明 |
| --- | --- |
| adjustViewPort(enabled: `boolean`) → `any` | 设置引擎是否修改网页中的“视口”元。 |
| canSetContentScaleFactor() → `boolean` | 返回开发人员是否可以设置内容的比例因子。 |
| centerWindow() → `any` | 空函数，保留用于 V3.13 API 兼容性。 |
| convertToLocationInView(tx: `number`, ty: `number`, relatedPos: `any`) → `cc.Point` | 根据相关位置返回翻译视图中的真实位置 |
| ctor() → `any` | cc.EGLView 的构造函数 |
| enableAutoFullScreen(enabled: `boolean`) → `any` | 如果启用，应用程序将尝试在移动设备上自动进入全屏模式 |
| enableRetina(enabled: `boolean`) → `any` | Apple 设备默认启用 Retina 支持，但其他设备禁用 Retina 支持， |
| end() → `any` | 强制销毁EGL视图，子类必须实现此方法。 |
| getCanvasSize() → `cc.Size` | 返回视图的画布大小。 |
| getContentTranslateLeftTop() → `cc.Size \| any` | 返回 EGLView 上的分辨率转换 |
| getDesignResolutionSize() → `cc.Size` | 返回视图的设计尺寸。 |
| getDevicePixelRatio() → `number` | 返回视网膜显示的设备像素比。 |
| getFrameSize() → `cc.Size` | 返回视图的帧大小。 |
| getResolutionPolicy() → `cc.ResolutionPolicy` | 返回当前的解析策略 |
| getScaleX() → `number` | 返回水平方向（X 轴）的比例因子。 |
| getScaleY() → `number` | 返回垂直方向（Y 轴）的比例因子。 |
| getScissorRect() → `cc.Rect` | 返回当前的剪刀矩形 |
| getTargetDensityDPI() → `string` | 返回 cc.view 的当前目标密度 dpi 值。 |
| getViewName() → `string` | 返回视图的名称 |
| getViewPortRect() → `cc.Rect` | 返回视口矩形。 |
| getVisibleOrigin() → `cc.Point` | 返回视口的可见原点。 |
| getVisibleOriginInPixel() → `cc.Point` | 返回视口的可见原点。 |
| getVisibleSize() → `cc.Size` | 返回视口的可见区域大小。 |
| getVisibleSizeInPixel() → `cc.Size` | 返回视口的可见区域大小。 |
| initialize() → `any` | — |
| isAutoFullScreenEnabled() → `boolean` | 检查是否开启自动全屏。 |
| isOpenGLReady() → `boolean` | 获取渲染系统是否准备好（无论是opengl还是canvas）， |
| isRetinaEnabled() → `boolean` | 检查是否启用视网膜显示。 |
| isScissorEnabled() → `boolean` | 返回 GL_SCISSOR_TEST 是否启用 |
| resizeWithBrowserSize(enabled: `boolean`) → `any` | 设置当浏览器尺寸改变时是否自动调整画布大小。 |
| setContentTranslateLeftTop(offsetLeft: `number`, offsetTop: `number`) → `any` | 设置 EGLView 上的分辨率转换 |
| setDesignResolutionSize(width: `number`, height: `number`, resolutionPolicy: `cc.ResolutionPolicy \| number`) → `any` | 使用设计的视图大小（以点为单位）设置分辨率策略。 |
| setDocumentPixelWidth(width: `any`) → `any` | — |
| setFrameSize(width: `number`, height: `number`) → `any` | 在本机上，它设置视图的帧大小。 |
| setFrameZoomFactor(zoomFactor: `any`) → `any` | — |
| setIMEKeyboardState(isOpen: `boolean`) → `any` | 打开或关闭IME键盘，子类必须实现此方法。 |
| setOrientation(orientation: `number`) → `any` | 设置游戏的方向，可以是横向、纵向或自动。 |
| setRealPixelResolution(width: `number`, height: `number`, resolutionPolicy: `cc.ResolutionPolicy \| number`) → `any` | 将文档正文设置为所需的像素分辨率并使其适合游戏内容。 |
| setResizeCallback(callback: `Function \| null`) → `any` | 设置cc.view的resize动作的回调函数， |
| setResolutionPolicy(resolutionPolicy: `cc.ResolutionPolicy \| number`) → `any` | 设置当前分辨率策略 |
| setScissorInPoints(x: `number`, y: `number`, w: `number`, h: `number`) → `any` | 设置带有点的剪刀矩形。 |
| setTargetDensityDPI(densityDPI: `string`) → `any` | — |
| setViewName(viewName: `string`) → `any` | 设置视图的名称 |
| setViewPortInPoints(x: `number`, y: `number`, w: `number`, h: `number`) → `any` | 设置带有点的视口矩形。 |
| swapBuffers() → `any` | 交换前后缓冲区，子类必须实现此方法。 |

## `cc.Event`

各类事件的基类。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/event-manager/CCEvent.js`

**构造函数**：new cc.Event()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(type: `any`) → `any` | — |
| getCurrentTarget() → `cc.Node` | — |
| getType() → `number` | 获取事件类型 |
| isStopped() → `boolean` | 检查事件是否已停止 |
| stopPropagation() → `any` | 停止当前事件的传播 |

## `cc.EventAcceleration`

加速事件

> 继承自 `cc.Event` · 定义于 `src/cocos2d/core/event-manager/CCEventExtension.js`

**构造函数**：new cc.EventAcceleration()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(acc: `any`) → `any` | — |

## `cc.EventCustom`

自定义事件

> 继承自 `cc.Event` · 定义于 `src/cocos2d/core/event-manager/CCEvent.js`

**构造函数**：new cc.EventCustom()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(eventName: `any`) → `any` | — |
| getEventName() → `string` | 获取事件名称 |
| getUserData() → `*` | 获取用户数据 |
| setUserData(data: `*`) → `any` | 设置用户数据 |

## `cc.EventFocus`

UI 小部件的焦点更改事件

> 继承自 `cc.Event` · 定义于 `src/cocos2d/core/event-manager/CCEvent.js`

**构造函数**：new cc.EventFocus()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(widgetLoseFocus?: `any`, widgetGetFocus?: `any`) → `any` | — |

## `cc.EventKeyboard`

键盘事件

> 继承自 `cc.Event` · 定义于 `src/cocos2d/core/event-manager/CCEventExtension.js`

**构造函数**：new cc.EventKeyboard()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(keyCode?: `any`, isPressed?: `any`) → `any` | — |

## `cc.EventListener`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/event-manager/CCEventListener.js`

**构造函数**：new cc.EventListener()

**方法**

| 签名 | 说明 |
| --- | --- |
| checkAvailable() → `boolean` | 检查监听器是否可用。 |
| clone() → `cc.EventListener` | 克隆监听器，其子类必须重写此方法。 |
| ctor(type: `number`, listenerID: `string`, callback: `function`) → `any` | 使用类型和回调函数初始化事件 |
| isEnabled() → `boolean` | 检查监听器是否开启 |
| setEnabled(enabled: `boolean`) → `any` | 启用或禁用侦听器 |

## `cc.eventManager`

> 定义于 `src/cocos2d/core/event-manager/CCEventManager.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| addCustomListener(eventName: `string`, callback: `function`, target: `any`) → `cc.EventListener` | 添加自定义事件侦听器。它将使用固定优先级 1。 |
| addListener(listener: `cc.EventListener \| any`, nodeOrPriority: `cc.Node \| number`) → `cc.EventListener` | — |
| dispatchCustomEvent(eventName: `string`, optionalUserData: `*`) → `any` | 调度带有事件名称和可选用户数据的自定义事件 |
| dispatchEvent(event: `cc.Event`) → `any` | 调度事件，同时从事件调度程序列表中删除所有标记为删除的 EventListener。 |
| frameUpdateListeners() → `any` | — |
| isEnabled() → `boolean` | 检查是否启用了调度事件 |
| pauseTarget(node: `cc.Node`, recursive?: `boolean`) → `any` | 暂停与指定目标关联的所有侦听器。 |
| removeAllListeners() → `any` | 删除所有侦听器 |
| removeCustomListeners(customEventName: `string`) → `any` | 删除具有相同事件名称的所有自定义侦听器 |
| removeListener(listener: `cc.EventListener`) → `any` | 删除监听器 |
| removeListeners(listenerType: `number \| cc.Node`, recursive?: `boolean`) → `any` | 删除具有相同事件侦听器类型的所有侦听器或删除节点的所有侦听器 |
| resumeTarget(node: `cc.Node`, recursive?: `boolean`) → `any` | 恢复与指定目标关联的所有侦听器。 |
| setEnabled(enabled: `boolean`) → `any` | 是否启用事件派发 |
| setPriority(listener: `cc.EventListener`, fixedPriority: `number`) → `any` | 将侦听器的优先级设置为固定值。 |

## `cc.EventMouse`

鼠标事件

> 继承自 `cc.Event` · 定义于 `src/cocos2d/core/event-manager/CCEvent.js`

**构造函数**：new cc.EventMouse()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(eventType: `any`) → `any` | — |
| getButton() → `number` | 返回鼠标按钮 |
| getDelta() → `cc.Point` | 返回从前一个位置到当前位置的增量距离 |
| getDeltaX() → `number` | 返回从前一个位置到当前位置的 X 轴增量距离 |
| getDeltaY() → `number` | 返回从前一个位置到当前位置的 Y 轴增量距离 |
| getLocation() → `cc.Point` | 返回光标位置 |
| getLocationInView() → `cc.Point` | 返回屏幕坐标中的当前光标位置 |
| getLocationX() → `number` | 返回位置 X 轴数据 |
| getLocationY() → `number` | 返回位置 Y 轴数据 |
| getScrollX() → `number` | 返回x轴滚动值 |
| getScrollY() → `number` | 返回 y 轴滚动值 |
| setButton(button: `number`) → `any` | 设置鼠标按钮 |
| setLocation(x: `number`, y: `number`) → `any` | 设置光标位置 |
| setScrollData(scrollX: `number`, scrollY: `number`) → `any` | 设置滚动数据 |

## `cc.EventTouch`

触摸事件

> 继承自 `cc.Event` · 定义于 `src/cocos2d/core/event-manager/CCEvent.js`

**构造函数**：new cc.EventTouch()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(widgetLoseFocus?: `any`, widgetGetFocus?: `any`) → `any` | 构造函数。 |
| getEventCode() → `number` | 返回事件代码 |
| getTouches() → `any[]` | 返回事件的触摸 |

## `cc.FontDefinition`

常见用法：

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.FontDefinition(properties: `any`)

## `cc.HashElement`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/CCActionManager.js`

**构造函数**：new cc.HashElement()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.HashElement 的构造函数。 |

## `cc.inputManager`

> 定义于 `src/cocos2d/core/platform/CCInputManager.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| getHTMLElementPosition(element: `HTMLElement`) → `any` | — |
| getMouseEvent(location: `cc.Point`, pos: `cc.Point`, eventType: `number`) → `cc.EventMouse` | — |
| getPointByEvent(event: `Touch`, pos: `cc.Point`) → `cc.Point` | — |
| getPreTouch(touch: `cc.Touch`) → `cc.Touch` | — |
| getSetOfTouchesEndOrCancel(touches: `any[]`) → `any[]` | — |
| getTouchByXY(tx: `number`, ty: `number`, pos: `cc.Point`) → `cc.Touch` | — |
| getTouchesByEvent(event: `Touch`, pos: `cc.Point`) → `any[]` | — |
| handleTouchesBegin(touches: `any[]`) → `any` | — |
| handleTouchesCancel(touches: `any[]`) → `any` | — |
| handleTouchesEnd(touches: `any[]`) → `any` | — |
| handleTouchesMove(touches: `any[]`) → `any` | — |
| registerSystemEvent(element: `HTMLElement`) → `any` | — |
| setPreTouch(touch: `cc.Touch`) → `any` | — |
| update(dt: `number`) → `any` | — |

## `cc.LabelTTF`

cc.LabelTTF 是 cc.TextureNode 的子类，它知道如何使用系统字体或 ttf 字体文件渲染文本标签

> 继承自 `cc.Sprite` · 定义于 `src/cocos2d/core/labelttf/CCLabelTTF.js`

**构造函数**：new cc.LabelTTF(text: `string`, fontName?: `string \| cc.FontDefinition`, fontSize?: `number`, dimensions?: `cc.Size`, hAlignment?: `number`, vAlignment?: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| boundingHeight: `number` | 标签边框的高度，实际内容高度受boundingHeight限制 |
| boundingSize: `cc.Size` | — |
| boundingWidth: `number` | 标签边框的宽度，实际内容宽度受boundingWidth限制 |
| color: `cc.Color` | — |
| fillStyle: `cc.Color` | 填充颜色 |
| font: `string` | 带有样式字符串的标签字体：例如“18 像素 Verdana” |
| fontName: `string` | 标签字体名称 |
| fontSize: `number` | 标签字体大小 |
| lineWidth: `number` | 笔划的线宽 |
| opacity: `number` | — |
| shadowBlur: `number` | 阴影的模糊大小 |
| shadowOffset: `any` | — |
| shadowOffsetX: `number` | 阴影的x轴偏移 |
| shadowOffsetY: `number` | 阴影的y轴偏移 |
| shadowOpacity: `number` | 阴影的不透明度 |
| string: `string` | 标签内容字符串 |
| strokeStyle: `cc.Color` | 描边颜色 |
| textAlign: `number` | 标签水平对齐：cc.TEXT_ALIGNMENT_LEFT\|cc.TEXT_ALIGNMENT_CENTER\|cc.TEXT_ALIGNMENT_RIGHT |
| verticalAlign: `number` | 标签垂直对齐：cc.VERTICAL_TEXT_ALIGNMENT_TOP\|cc.VERTICAL_TEXT_ALIGNMENT_CENTER\|cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(text?: `any`, fontName?: `any`, fontSize?: `any`, dimensions?: `any`, hAlignment?: `any`, vAlignment?: `any`) → `any` | — |
| description() → `any` | — |
| disableShadow() → `any` | 禁用阴影渲染 |
| disableStroke() → `any` | 禁用标签笔画 |
| enableShadow(a: `cc.Color \| number`, b: `cc.Size \| number`, c: `number`, d: `null \| number`) → `any` | 启用或禁用标签的阴影 |
| enableStroke(strokeColor: `cc.Color`, strokeSize: `number`) → `any` | 使用笔划参数启用标签笔划 |
| getContentSize() → `cc.Size` | 返回标签的实际内容大小，内容大小是标签实际占用的大小，维度是标签的外边界框。 |
| getDimensions() → `cc.Size` | 返回cc.LabelTTF的尺寸，该尺寸为标签的最大尺寸，设置它以便标签在需要时自动换行。 |
| getFontName() → `string` | 返回 cc.LabelTTF 的字体名称 |
| getFontSize() → `number` | 返回 cc.LabelTTF 的字体大小 |
| getHorizontalAlignment() → `cc.TEXT_ALIGNMENT_LEFT \| cc.TEXT_ALIGNMENT_CENTER \| cc.TEXT_ALIGNMENT_RIGHT` | 返回 cc.LabelTTF 的水平对齐方式 |
| getLineHeight() → `any` | — |
| getScale() → `number` | 返回节点的比例因子。 |
| getScaleX() → `number` | 返回该节点 X 轴上的比例因子 |
| getScaleY() → `number` | 返回该节点 Y 轴上的比例因子 |
| getString() → `string` | 返回标签的文本 |
| getTextDefinition() → `cc.FontDefinition` | 提取该标签使用的文本定义 |
| getVerticalAlignment() → `cc.VERTICAL_TEXT_ALIGNMENT_TOP \| cc.VERTICAL_TEXT_ALIGNMENT_CENTER \| cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM` | 返回 cc.LabelTTF 的垂直对齐方式 |
| init() → `any` | — |
| initWithString(label: `string`, fontName: `string`, fontSize: `number`, dimensions?: `cc.Size`, hAlignment?: `number`, vAlignment?: `number`) → `boolean` | 用字体名称、对齐方式、尺寸和字体大小初始化 cc.LabelTTF，不要自己调用它， |
| initWithStringAndTextDefinition(text: `string`, textDefinition: `cc.FontDefinition`) → `boolean` | 使用字体名称、对齐方式、尺寸和字体大小初始化 CCLabelTTF，不要自己调用它，您应该在构造函数中传递正确的参数来初始化标签。 |
| setDimensions(dim: `cc.Size \| number`, height?: `number`) → `any` | 设置cc.LabelTTF的Dimensions，尺寸为标签的最大尺寸，设置后标签会在需要时自动换行。 |
| setDrawMode(onCacheMode: `boolean`) → `any` | 设置要绘制的目标 |
| setFontFillColor(fillColor: `cc.Color`) → `any` | 设置文本填充颜色 |
| setFontName(fontName: `string`) → `any` | 设置 cc.LabelTTF 的字体名称 |
| setFontSize(fontSize: `number`) → `any` | 设置 cc.LabelTTF 的字体大小 |
| setHorizontalAlignment(alignment: `cc.TEXT_ALIGNMENT_LEFT \| cc.TEXT_ALIGNMENT_CENTER \| cc.TEXT_ALIGNMENT_RIGHT`) → `any` | 设置 cc.LabelTTF 的水平对齐方式 |
| setLineHeight(lineHeight: `any`) → `any` | — |
| setScale(scale: `number`, scaleY?: `number`) → `any` | 设置节点的比例因子。 1.0 是默认比例因子。该功能可以同时修改X和Y比例。 |
| setScaleX(newScaleX: `number`) → `any` | — |
| setScaleY(newScaleY: `number`) → `any` | — |
| setString(text: `string`) → `any` | 更改标签的文本内容 |
| setTextDefinition(theDefinition: `cc.FontDefinition`) → `any` | 设置此标签使用的文本定义 |
| setTextureRect(rect?: `any`, rotated?: `any`, untrimmedSize?: `any`) → `any` | — |
| setVerticalAlignment(verticalAlignment: `cc.VERTICAL_TEXT_ALIGNMENT_TOP \| cc.VERTICAL_TEXT_ALIGNMENT_CENTER \| cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM`) → `any` | 设置 cc.LabelTTF 的垂直对齐方式 |

## `cc.Layer`

cc.Layer 是 cc.Node 的子类，它实现了 TouchEventsDelegate 协议。

> 继承自 `cc.Node` · 定义于 `src/cocos2d/core/layers/CCLayer.js`

**构造函数**：new cc.Layer()

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child?: `any`, localZOrder?: `any`, tag?: `any`) → `any` | — |
| bake() → `any` | 设置图层将所有子级缓存到烘焙精灵，并通过烘焙精灵绘制自身。推荐在 UI 中使用它。 |
| ctor() → `any` | cc.Layer的构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| isBaked() → `boolean` | 确定图层是否已烘焙。 |
| unbake() → `any` | 取消图层以将所有子项缓存到烘焙精灵中。 |
| visit(parent?: `any`) → `any` | — |

## `cc.LayerColor`

> 继承自 `cc.Layer` · 定义于 `src/cocos2d/core/layers/CCLayer.js`

**构造函数**：new cc.LayerColor(color?: `cc.Color`, width?: `number`, height?: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| changeHeight(h: `number`) → `any` | 改变高度（以点为单位） **已弃用**：从 v3.0 开始请使用 setContentSize 代替 |
| changeWidth(w: `number`) → `any` | 更改宽度（以点为单位） **已弃用**：从 v3.0 开始请使用 setContentSize 代替 |
| changeWidthAndHeight(w: `number`, h: `number`) → `any` | 更改宽度和高度 **已弃用**：从 v3.0 开始请使用 setContentSize 代替 |
| ctor(color?: `any`, width?: `any`, height?: `any`) → `any` | cc.LayerColor 的构造函数 |
| getBlendFunc() → `cc.BlendFunc` | 返回混合函数 |
| init(color?: `any`, width?: `any`, height?: `any`) → `any` | 层的初始化，请勿自行调用该函数，应将参数传递给构造函数来初始化层 |
| isOpacityModifyRGB() → `any` | — |
| setBlendFunc(src: `number \| cc.BlendFunc`, dst?: `number`) → `any` | 设置混合函数，您可以分别传递 cc.BlendFunc 对象或源值和目标值 |
| setOpacityModifyRGB(value?: `any`) → `any` | — |
| visit(parent: `any`) → `any` | — |

## `cc.LayerGradient`

> 继承自 `cc.LayerColor` · 定义于 `src/cocos2d/core/layers/CCLayer.js`

**构造函数**：new cc.LayerGradient(start: `cc.Color`, end: `cc.Color`, v?: `cc.Point`)

**属性**

| 签名 | 说明 |
| --- | --- |
| colorStops: `any[]` | — |
| compressedInterpolation: `number` | 指示插值是否会被压缩 |
| endColor: `cc.Color` | 颜色渐变的结束颜色 |
| endOpacity: `number` | 颜色渐变的最终不透明度 |
| height: `any` | — |
| startColor: `cc.Color` | 颜色渐变的起始颜色 |
| startOpacity: `number` | 开始颜色渐变的不透明度 |
| vector: `number` | 颜色渐变的方向向量 |
| width: `any` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(start?: `any`, end?: `any`, v?: `any`, stops?: `any`) → `any` | cc.LayerGradient 的构造函数 |
| getColorStops() → `any[]` | 如果未指定停止点，则返回表示渐变的 colorStop 的对象数组 |
| getEndColor() → `cc.Color` | 返回结束颜色 |
| getEndOpacity() → `number` | 返回最终渐变不透明度 |
| getStartColor() → `cc.Color` | 返回起始颜色 |
| getStartOpacity() → `number` | 返回起始渐变不透明度 |
| getVector() → `cc.Point` | 返回梯度的方向向量 |
| init(start?: `any`, end?: `any`, v?: `any`, stops?: `any`) → `any` | 层的初始化，请勿自行调用该函数，应将参数传递给构造函数来初始化层 |
| isCompressedInterpolation() → `boolean` | 返回是否启用压缩插值 |
| setColorStops(colorStops: `any`) → `any` | 设置 colorStops 以使用多个点和颜色创建渐变 |
| setCompressedInterpolation(compress: `boolean`) → `any` | 设置是否启用压缩插值 |
| setContentSize(size: `cc.Size \| number`, height?: `number`) → `any` | 设置 LayerGradient 的未变换大小。 |
| setEndColor(color: `cc.Color`) → `any` | 设置结束渐变颜色 |
| setEndOpacity(o: `number`) → `any` | 设置结束渐变不透明度 |
| setStartColor(color: `cc.Color`) → `any` | 设置起始颜色 |
| setStartOpacity(o: `number`) → `any` | 设置起始渐变不透明度 |
| setVector(Var: `cc.Point`) → `any` | 设置渐变的方向向量 |

## `cc.LayerMultiplex`

CCMultipleLayer 是一个能够复用其子级的 CCLayer。

> 继承自 `cc.Layer` · 定义于 `src/cocos2d/core/layers/CCLayer.js`

**构造函数**：new cc.LayerMultiplex(layers: `any[]`)

**方法**

| 签名 | 说明 |
| --- | --- |
| addLayer(layer: `cc.Layer`) → `any` | 将图层添加到复用图层列表 |
| ctor(layers?: `any`) → `any` | cc.LayerMultiplex 的构造函数 |
| initWithLayers(layers: `any[]`) → `boolean` | 层复用的初始化，请勿自行调用该函数，应将参数传递给构造函数来初始化层复用 |
| switchTo(n: `number`) → `any` | 切换到由 n 索引的某个层。 |
| switchToAndReleaseMe(n: `number`) → `any` | 释放当前层并切换到由 n 索引的另一层。 |

## `cc.LoaderScene`

cc.LoaderScene是加载文件时可以加载的场景

> 继承自 `cc.Scene` · 定义于 `src/cocos2d/core/scenes/CCLoaderScene.js`

**构造函数**：new cc.LoaderScene()

**方法**

| 签名 | 说明 |
| --- | --- |
| init() → `boolean` | cc.LoaderScene 的构造函数 |
| initWithResources(resources: `any[]`, cb: `Function \| string`, target: `any`) → `any` | 初始化资源 |
| onEnter() → `any` | 自定义 onEnter |
| onExit() → `any` | 自定义退出 |

## `cc.Node`

cc.Node是所有节点的根类。任何被绘制的东西或者包含被绘制的东西都是一个 cc.Node。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/base-nodes/CCNode.js`

**构造函数**：new cc.Node()

**属性**

| 签名 | 说明 |
| --- | --- |
| actionManager: `cc.ActionManager` | 所有动作都使用的 CCActionManager 对象。 |
| anchorX: `number` | 锚点在 x 轴上的位置 |
| anchorY: `number` | 锚点在 y 轴上的位置 |
| arrivalOrder: `number` | 到达顺序，表明之前添加了哪些子项 |
| cascadeColor: `boolean` | 指示节点的颜色值是否影响其子节点，默认值为 false |
| cascadeOpacity: `boolean` | 指示节点的不透明度值是否影响其子节点，默认值为 false |
| children: `any[]` | 所有子节点 |
| childrenCount: `number` | 儿童人数 |
| color: `cc.Color` | 节点颜色，默认值为白色：(255, 255, 255) |
| glServerState: `number` | OpenGL服务器端的状态 |
| grid: `cc.GridBase` | 应用效果时使用的网格对象 |
| height: `number` | 节点高度 |
| ignoreAnchor: `boolean` | 指示是否忽略锚点属性进行定位 |
| opacity: `number` | 节点的不透明度，默认值为255 |
| opacityModifyRGB: `boolean` | 指示不透明度是否影响颜色值，默认值为 false |
| parent: `cc.Node` | 父节点 |
| rotation: `number` | 节点旋转 |
| rotationX: `number` | x 轴旋转 |
| rotationY: `number` | y 轴旋转 |
| running: `boolean` | 指示节点是否正在运行 |
| scale: `number` | 节点规模 |
| scaleX: `number` | x 轴上的比例 |
| scaleY: `number` | y 轴上的比例 |
| scheduler: `cc.Scheduler` | cc.Scheduler 用于安排所有“更新”和计时器。 |
| shaderProgram: `cc.GLProgram` | 该节点当前使用的着色器程序 |
| skewX: `number` | 偏斜 x |
| skewY: `number` | 偏斜 |
| tag: `number` | 节点标签 |
| userData: `any` | 自定义用户数据 |
| userObject: `any` | 用户分配的 CCObject，类似于 userData，但不是持有 void\*，而是持有 id |
| vertexZ: `number` | 该节点的 WebGL Z 顶点，如果所有节点都使用相同的 openGL Z 顶点，则 z 顺序工作正常 |
| visible: `boolean` | 指示节点是否可见 |
| width: `number` | 节点宽度 |
| x: `number` | 节点的x轴位置 |
| y: `number` | 节点的y轴位置 |
| zIndex: `number` | 深度 Z 顺序代表绘图顺序 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child: `cc.Node`, localZOrder?: `number`, tag?: `number \| string`) → `any` | “添加”逻辑必须仅在此方法中 |
| addComponent(component: `cc.Component`) → `any` | 将组件添加到节点的组件容器中。 |
| attr(attrs: `any`) → `any` | 属性配置功能 |
| boundingBox() → `cc.Rect` | 返回节点的“局部”轴对齐边界框。 **已弃用**：从 v3.0 开始，请改用 getBoundingBox |
| cleanup() → `any` | 停止所有正在运行的动作和调度程序 |
| convertToNodeSpace(worldPoint: `cc.Point`) → `cc.Point` | 将 Point 转换为节点（局部）空间坐标。结果以点为单位。 |
| convertToNodeSpaceAR(worldPoint: `cc.Point`) → `cc.Point` | 将 Point 转换为节点（局部）空间坐标。结果以点为单位。 |
| convertTouchToNodeSpace(touch: `cc.Touch`) → `cc.Point` | 采用 cc.Touch 而不是 cc.Point 的便捷方法 |
| convertTouchToNodeSpaceAR(touch: `cc.Touch`) → `cc.Point` | 将 cc.Touch（世界坐标）转换为本地坐标。这种方法就是AR（相对锚定）。 |
| convertToWorldSpace(nodePoint: `cc.Point`) → `cc.Point` | 将 Point 转换为世界空间坐标。结果以点为单位。 |
| convertToWorldSpaceAR(nodePoint: `cc.Point`) → `cc.Point` | 将本地点转换为世界空间坐标。结果以点为单位。 |
| ctor() → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| doEnumerate(name: `any`, callback: `any`) → `any` | — |
| doEnumerateRecursive(node: `any`, name: `any`, callback: `any`) → `any` | — |
| draw(ctx: `CanvasRenderingContext2D \| WebGLRenderingContext`) → `any` | 使用canvas 2d上下文或WebGL上下文的渲染函数，仅供内部使用，请勿调用此函数 |
| enumerateChildren(name: `name`, callback: `callback`) → `any` | 搜索接收节点的子节点以对共享名称的节点执行处理。 |
| getActionByTag(tag: `number`) → `cc.Action` | 按标签从正在运行的动作列表中返回动作。 |
| getActionManager() → `cc.ActionManager` | 返回所有动作使用的 CCActionManager 对象。 |
| getAnchorPoint() → `cc.Point` | 返回锚点的副本。 |
| getAnchorPointInPoints() → `cc.Point` | 返回锚点的副本（以绝对像素为单位）。 |
| getBoundingBox() → `cc.Rect` | 返回节点的“局部”轴对齐边界框。 |
| getBoundingBoxToWorld() → `cc.Rect` | 返回节点的“世界”轴对齐边界框。 |
| getCamera() → `null` | 返回空值 **已弃用**：自 v3.0 起，没有替代功能 |
| getChildByName(name: `string`) → `cc.Node` | 从给定名称的容器中返回一个子级 |
| getChildByTag(aTag: `number`) → `cc.Node` | 从给定标签的容器中返回一个子级 |
| getChildren() → `any[]` | 返回所有子项的数组 |
| getChildrenCount() → `number` | 返回子项的数量。 |
| getColor() → `cc.Color` | 返回节点的颜色 |
| getComponent(name: `string`) → `cc.Component` | 返回由给定名称标识的组件。 |
| getContentSize() → `cc.Size` | 返回节点未转换大小的副本。 |
| getDisplayedColor() → `cc.Color` | 返回Node的显示颜色， |
| getDisplayedOpacity() → `number` | 返回节点显示的不透明度， |
| getGlobalZOrder() → `number` | 返回节点的全局 Z 顺序。 |
| getGLProgramState() → `any` | — |
| getGLServerState() → `number` | 返回 OpenGL 服务器端的状态。 **已弃用**：从v3.0开始，不再需要 |
| getGrid() → `cc.GridBase` | 返回应用效果时使用的网格对象。 **已弃用**：自 v3.0 起，没有替代功能 |
| getLocalZOrder() → `number` | 返回该节点的局部 Z 顺序。 |
| getName() → `string` | 返回用于标识节点的字符串。 |
| getNodeToParentAffineTransform(ancestor: `any`) → `any` | — |
| getNodeToParentTransform(ancestor: `any`) → `cc.AffineTransform` | 返回将节点的（本地）空间坐标转换为父级空间坐标的矩阵。 |
| getNodeToWorldTransform() → `cc.AffineTransform` | 返回世界仿射变换矩阵。矩阵以像素为单位。 |
| getNormalizedPosition() → `cc.Point` | 返回标准化位置 |
| getNumberOfRunningActions() → `number` | 返回正在运行的动作数以及计划运行的动作数（actionsToAdd 和 actions 数组中的动作）。 |
| getOpacity() → `number` | 返回节点的不透明度 |
| getOrderOfArrival() → `number` | 返回到达顺序，指示之前应添加哪些子项。 |
| getParent() → `cc.Node` | 返回父节点的引用 |
| getParentToNodeTransform() → `cc.AffineTransform` | 返回将父级空间坐标转换为节点（本地）空间坐标的矩阵。 |
| getPosition() → `cc.Point` | 返回 cocos2d 坐标中节点位置 (x,y) 的副本。 (0,0) 是左下角。 |
| getPositionX() → `number` | 返回节点在 cocos2d 坐标中的 x 轴位置。 |
| getPositionY() → `number` | 返回节点在 cocos2d 坐标中的 y 轴位置。 |
| getRotation() → `number` | 返回节点的旋转（角度）（以度为单位）。 0 是默认旋转角度。正值顺时针旋转节点。 |
| getRotationX() → `number` | 返回 X 轴旋转（角度），表示节点的水平旋转倾斜（以度为单位）。 |
| getRotationY() → `number` | 返回 Y 轴旋转（角度），表示节点的垂直旋转倾斜（以度为单位）。 |
| getScale() → `number` | 返回节点的比例因子。 |
| getScaleX() → `number` | 返回该节点 X 轴上的比例因子 |
| getScaleY() → `number` | 返回该节点 Y 轴上的比例因子 |
| getScheduler() → `cc.Scheduler` | — |
| getShaderProgram() → `cc.GLProgram` | 返回该节点当前使用的着色器程序 |
| getSkewX() → `number` | 返回 X 方向的倾斜度 |
| getSkewY() → `number` | 返回 Y 轴的倾斜度 |
| getTag() → `number` | 返回一个用于轻松识别节点的标签。 |
| getUserData() → `object` | — |
| getUserObject() → `object` | 返回用户分配的 cocos2d 对象。 |
| getVertexZ() → `number` | 返回此节点的 WebGL Z 顶点。 |
| getWorldToNodeTransform() → `cc.AffineTransform` | 返回逆世界仿射变换矩阵。矩阵以像素为单位。 |
| getZOrder() → `number` | 返回该节点的 z 顺序 **已弃用**：从3.0开始，请使用getLocalZOrder代替 |
| ignoreAnchorPointForPosition(newValue: `boolean`) → `any` | — |
| init() → `boolean` | 初始化 cc.Node 实例 |
| isCascadeColorEnabled() → `boolean` | 返回节点的颜色值是否影响其子节点。 |
| isCascadeOpacityEnabled() → `boolean` | 返回节点的不透明度值是否影响其子节点。 |
| isIgnoreAnchorPointForPosition() → `boolean` | 返回定位此节点时是否忽略锚点。 |
| isOpacityModifyRGB() → `boolean` | 获取颜色是否应随不透明度值改变 |
| isRunning() → `boolean` | — |
| isVisible() → `boolean` | 返回节点是否可见 |
| nodeToParentTransform() → `cc.AffineTransform` | 返回将节点的（本地）空间坐标转换为父级空间坐标的矩阵。 **已弃用**：从 v3.0 开始，请使用 getNodeToParentTransform 代替 |
| nodeToWorldTransform() → `any` | **已弃用**：从 v3.0 开始，请使用 getNodeToWorldTransform 代替 |
| onEnter() → `any` | — |
| onEnterTransitionDidFinish() → `any` | — |
| onExit() → `any` | — |
| onExitTransitionDidStart() → `any` | 每次 cc.Node 离开“舞台”时调用的回调。 |
| parentToNodeTransform() → `any` | **已弃用**：从 v3.0 开始，请使用 getParentToNodeTransform 代替 |
| pause() → `any` | 暂停所有计划的选择器和动作。 |
| pauseSchedulerAndActions() → `any` | 暂停所有计划的选择器和动作。 **已弃用**：从 v3.0 开始，请使用暂停 |
| removeAllChildren(cleanup?: `boolean`) → `any` | 从容器中删除所有子项，并根据清理参数清理所有正在运行的动作。 |
| removeAllChildrenWithCleanup(cleanup?: `boolean`) → `any` | 从容器中删除所有子项，并根据清理参数清理所有正在运行的动作。 |
| removeAllComponents() → `any` | 删除 cc.Node 的所有组件，当 cc.Node 从舞台退出时调用。 |
| removeChild(child: `cc.Node`, cleanup?: `boolean`) → `any` | 从容器中取出一个孩子。它还将根据清理参数清理所有正在运行的动作。 |
| removeChildByTag(tag: `number`, cleanup?: `boolean`) → `any` | 通过标记值从容器中删除子项。它还将根据清理参数清理所有正在运行的动作。 |
| removeComponent(component: `string \| cc.Component`) → `any` | 删除由给定名称标识的组件或删除给定的组件对象 |
| removeFromParent(cleanup?: `boolean`) → `any` | 从其父节点中删除自身。如果 cleanup 为 true，则还删除所有动作和回调。 |
| removeFromParentAndCleanup(cleanup?: `boolean`) → `any` | 从其父节点中删除该节点本身。 **已弃用**：从v3.0开始，请使用removeFromParent()代替 |
| reorderChild(child: `cc.Node`, zOrder: `number`) → `any` | 根据新的 z 值对子项重新排序。 |
| resume() → `any` | 恢复所有计划的选择器和动作。 |
| resumeSchedulerAndActions() → `any` | 恢复所有计划的选择器和动作。 **已弃用**：从v3.0开始，请使用resume()代替 |
| runAction(action: `cc.Action`) → `cc.Action` | 执行一个动作，并返回执行的动作。 |
| schedule(callback: `function`, interval: `number`, repeat: `number`, delay: `number`, key: `string`) → `any` | 安排自定义选择器。 |
| scheduleOnce(callback: `function`, delay: `number`, key: `string`) → `any` | 安排一个只运行一次的回调函数，延迟为 0 或更大 |
| scheduleUpdate() → `any` | 安排“更新”方法。 |
| scheduleUpdateWithPriority(priority: `number`) → `any` | — |
| setActionManager(actionManager: `cc.ActionManager`) → `any` | 设置所有动作使用的 cc.ActionManager 对象。 |
| setAdditionalTransform(additionalTransform: `any`) → `any` | 设置附加变换。 |
| setAnchorPoint(point: `cc.Point \| number`, y?: `number`) → `any` | — |
| setCascadeColorEnabled(cascadeColorEnabled: `boolean`) → `any` | 启用或禁用级联颜色，如果启用级联，子节点的不透明度将为父级颜色与其自身颜色的级联值。 |
| setCascadeOpacityEnabled(cascadeOpacityEnabled: `boolean`) → `any` | 启用或禁用级联不透明度，如果启用级联，子节点的不透明度将是父节点不透明度与其自身不透明度的乘积。 |
| setColor(color: `cc.Color`) → `any` | 设置节点的颜色。 |
| setContentSize(size: `cc.Size \| number`, height?: `number`) → `any` | — |
| setGlobalZOrder(globalZOrder: `number`) → `any` | 定义节点渲染器的顺序。 |
| setGLProgramState(glProgramState: `any`) → `any` | — |
| setGLServerState(state: `number`) → `any` | 设置 OpenGL 服务器端的状态。 **已弃用**：从v3.0开始，不再需要 |
| setGrid(grid: `cc.GridBase`) → `any` | 更改应用效果时使用的网格对象 **已弃用**：自 v3.0 起，没有替代功能 |
| setLocalZOrder(localZOrder: `number`) → `any` | LocalZOrder 是用于相对于其兄弟节点对节点进行排序的“键”。 |
| setName(name: `string`) → `any` | 更改用于轻松识别节点的名称。 |
| setNodeDirty() → `any` | — |
| setNormalizedPosition(posOrX: `cc.Point \| number`, y?: `number`) → `any` | — |
| setOpacity(opacity: `number`) → `any` | 设置节点的不透明度 |
| setOpacityModifyRGB(opacityValue: `boolean`) → `any` | 设置颜色是否随不透明度值改变， |
| setOrderOfArrival(Var: `number`) → `any` | — |
| setParent(parent: `cc.Node`) → `any` | 设置父节点 |
| setPosition(newPosOrxValue: `cc.Point \| number`, yValue?: `number`) → `any` | — |
| setPositionX(x: `number`) → `any` | 设置节点在 cocos2d 坐标中的 x 轴位置。 |
| setPositionY(y: `number`) → `any` | 设置节点在 cocos2d 坐标中的 y 轴位置。 |
| setRotation(newRotation: `number`) → `any` | — |
| setRotationX(rotationX: `number`) → `any` | — |
| setRotationY(rotationY: `rotationY`) → `any` | — |
| setScale(scale: `number`, scaleY?: `number`) → `any` | 设置节点的比例因子。 1.0 是默认比例因子。该功能可以同时修改X和Y比例。 |
| setScaleX(newScaleX: `number`) → `any` | — |
| setScaleY(newScaleY: `number`) → `any` | — |
| setScheduler(scheduler: `scheduler`) → `any` | — |
| setShaderProgram(newShaderProgram: `cc.GLProgram`) → `any` | — |
| setSkewX(newSkewX: `number`) → `any` | — |
| setSkewY(newSkewY: `number`) → `any` | — |
| setTag(tag: `number`) → `any` | 更改用于轻松识别节点的标签。 |
| setUserData(Var: `object`) → `any` | — |
| setUserObject(newValue: `object`) → `any` | — |
| setVertexZ(Var: `number`) → `any` | — |
| setVisible(visible: `boolean`) → `any` | 设置节点是否可见 |
| setZOrder(z: `number`) → `any` | **已弃用**：从3.0开始，请使用setLocalZOrder代替 |
| sortAllChildren() → `any` | — |
| stopAction(action: `cc.Action`) → `any` | 停止并从正在运行的动作列表中删除事件。 |
| stopActionByTag(tag: `number`) → `any` | 通过其标签从正在运行的动作列表中删除事件。 |
| stopAllActions() → `any` | 停止并从正在运行的动作列表中删除所有动作。 |
| transform(parentCmd: `cc.Node.RenderCmd`, recursive: `boolean`) → `any` | 根据位置、比例、旋转和其他属性执行视图矩阵变换。 |
| transformAncestors() → `any` | — |
| unschedule(callback_fn: `function`) → `any` | 取消安排自定义回调函数。 |
| unscheduleAllCallbacks() → `any` | 取消安排所有已安排的回调函数：自定义回调函数和“更新”回调函数。 |
| unscheduleUpdate() → `any` | 取消安排“更新”方法。 |
| update(dt: `number`) → `any` | 如果在节点“活动”时调用“scheduleUpdate”，则更新将在每一帧自动调用。 |
| updateDisplayedColor(parentColor: `cc.Color`) → `any` | 更新Node的显示颜色 |
| updateDisplayedOpacity(parentOpacity: `number`) → `any` | 更新显示的不透明度 |
| updateTransform() → `any` | — |
| visit(parent: `cc.Node`) → `any` | 访问其子级并绘制它们的递归方法 |
| worldToNodeTransform() → `any` | **已弃用**：从 v3.0 开始，请使用 getWorldToNodeTransform 代替 |

## `cc.plistParser`

> 定义于 `src/cocos2d/core/platform/CCSAXParser.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| parse(xmlTxt: `string`) → `*` | 将 xml 字符串解析为 plist 对象。 |

## `cc.PlistParser`

cc.plistParser 是用于解析 plist 文件的单例对象

> 继承自 `cc.SAXParser` · 定义于 `src/cocos2d/core/platform/CCSAXParser.js`

**构造函数**：new cc.PlistParser()

**方法**

| 签名 | 说明 |
| --- | --- |
| parse(xmlTxt: `any`) → `any` | — |

## `cc.Point`

cc.Point 是点对象的类，请不要使用其构造函数来创建点，而是使用 cc.p() 别名函数。

> 定义于 `src/cocos2d/core/cocoa/CCGeometry.js`

**构造函数**：new cc.Point(x: `number`, y: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| x: `number` | — |
| y: `number` | — |

## `cc.Quad2`

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.Quad2(tl: `cc.Vertex2F`, tr: `cc.Vertex2F`, bl: `cc.Vertex2F`, br: `cc.Vertex2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.Quad3`

3D 四边形。 4 \* 3 浮点数

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.Quad3(bl: `cc.Vertex3F`, br: `cc.Vertex3F`, tl: `cc.Vertex3F`, tr: `cc.Vertex3F`)

**属性**

| 签名 | 说明 |
| --- | --- |
| bl: `any` | — |
| br: `any` | — |
| tl: `any` | — |
| tr: `any` | — |

## `cc.Rect`

cc.Rect 是矩形对象的类，请不要使用其构造函数来创建矩形，而是使用 cc.rect() 别名函数。

> 定义于 `src/cocos2d/core/cocoa/CCGeometry.js`

**构造函数**：new cc.Rect(x: `number`, y: `number`, width: `number`, height: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| height: `number` | — |
| width: `number` | — |
| x: `number` | — |
| y: `number` | — |

## `cc.ResolutionPolicy`

cc.ResolutionPolicy类是规模策略的根策略类，

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/platform/CCEGLView.js`

**构造函数**：new cc.ResolutionPolicy(containerStg: `cc.ContainerStrategy`, contentStg: `cc.ContentStrategy`)

**方法**

| 签名 | 说明 |
| --- | --- |
| apply(view: `cc.view`, designedResolution: `cc.Size`) → `object` | 应用此解析策略的函数 |
| ctor(containerStg: `cc.ContainerStrategy`, contentStg: `cc.ContentStrategy`) → `any` | cc.ResolutionPolicy 的构造函数 |
| postApply(view: `cc.view`) → `any` | 应用策略后的操纵 |
| preApply(view: `cc.view`) → `any` | 应用解析策略之前的操纵 |
| setContainerStrategy(containerStg: `cc.ContainerStrategy`) → `any` | 设置容器的缩放策略 |
| setContentStrategy(contentStg: `cc.ContentStrategy`) → `any` | 设置内容的规模策略 |

## `cc.saxParser`

> 定义于 `src/cocos2d/core/platform/CCSAXParser.js`

**构造函数**：new cc.saxParser()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.SAXParser 的构造函数 |
| parse(xmlTxt: `string`) → `Document` | — |

## `cc.SAXParser`

SAX 解析器

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/platform/CCSAXParser.js`

**构造函数**：new cc.SAXParser()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| parse(xmlTxt: `any`) → `any` | — |

## `cc.Scene`

cc.Scene 是 cc.Node 的子类，仅用作抽象概念。

> 继承自 `cc.Node` · 定义于 `src/cocos2d/core/scenes/CCScene.js`

**构造函数**：new cc.Scene()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |

## `cc.Scheduler`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/CCScheduler.js`

**构造函数**：new cc.Scheduler()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getTimeScale() → `number` | 返回调度程序的时间尺度 |
| isScheduled(callback: `any`, target: `any`) → `any` | — |
| isTargetPaused(target: `cc.Class`) → `boolean` | 返回目标是否暂停 |
| pauseAllTargets() → `any` | — |
| pauseAllTargetsWithMinPriority(minPriority: `number`) → `any` | 以最低优先级暂停所有目标的所有选择器。 |
| pauseTarget(target: `cc.Class`) → `any` | — |
| resumeTarget(target: `cc.Class`) → `any` | 恢复目标。 |
| resumeTargets(targetsToResume: `any[]`) → `any` | 恢复一组目标上的选择器。 |
| schedule(callback: `any`, target: `any`, interval: `any`, repeat: `any`, delay: `any`, paused: `any`, key: `any`) → `any` | — |
| scheduleCallbackForTarget(target: `cc.Class`, callback_fn: `function`, interval: `number`, repeat: `number`, delay: `number`, paused: `boolean`) → `any` | **已弃用**：从 v3.4 开始请使用 .schedule |
| scheduleUpdate(target: `any`, priority: `any`, paused: `any`) → `any` | — |
| scheduleUpdateForTarget(target: `cc.Class`, priority: `number`, paused: `boolean`) → `any` | **已弃用**：从 v3.4 开始请使用 .scheduleUpdate |
| setTimeScale(timeScale: `number`) → `any` | — |
| unschedule(key: `any`, target: `any`) → `any` | — |
| unscheduleAll() → `any` | — |
| unscheduleAllCallbacks() → `any` | **已弃用**：从 v3.4 开始，请使用 .unscheduleAllWithMinPriority |
| unscheduleAllCallbacksForTarget(target: `cc.Class`) → `any` | 取消安排给定目标的所有函数回调。这还包括“更新”回调函数。 **已弃用**：从 v3.4 开始请使用 .unscheduleAll |
| unscheduleAllCallbacksWithMinPriority(minPriority: `number`) → `any` | **已弃用**：从 v3.4 开始，请使用 .unscheduleAllWithMinPriority |
| unscheduleAllForTarget(target: `any`) → `any` | — |
| unscheduleAllWithMinPriority(minPriority: `any`) → `any` | — |
| unscheduleCallbackForTarget(target: `cc.Class`, callback: `function`) → `any` | **已弃用**：从 v3.4 开始请使用 .unschedule |
| unscheduleUpdate(target: `any`) → `any` | — |
| unscheduleUpdateForTarget(target: `cc.Class`) → `any` | 取消安排给定目标的更新回调函数 **已弃用**：从 v3.4 开始请使用 .unschedule |
| update(dt: `number`) → `any` | “更新”调度程序。 （你永远不应该调用这个方法，除非你知道你在做什么。） |

## `cc.screen`

全屏 API 提供了一种使用用户的整个屏幕呈现 Web 内容的简单方法。

> 定义于 `src/cocos2d/core/platform/CCScreen.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| autoFullScreen(element: `Element`, onFullScreenChange: `Function`) → `any` | 通过触摸/点击事件自动请求全屏 |
| exitFullScreen() → `boolean` | 退出完整模式。 |
| fullScreen() → `boolean` | 如果现在已满，则返回 true。 |
| init() → `any` | 初始化 |
| requestFullScreen(element: `Element`, onFullScreenChange: `Function`) → `any` | 将屏幕更改为全屏模式。 |

## `cc.Size`

cc.Size 是尺寸对象的类，请不要使用其构造函数来创建尺寸，而是使用 cc.size() 别名函数。

> 定义于 `src/cocos2d/core/cocoa/CCGeometry.js`

**构造函数**：new cc.Size(width: `number`, height: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| height: `number` | — |
| width: `number` | — |

## `cc.Sprite`

cc.Sprite 是一个 2d 图像 ( http://en.wikipedia.org/wiki/Sprite_(computer_graphics) )

> 继承自 `cc.Node` · 定义于 `src/cocos2d/core/sprites/CCSprite.js`

**构造函数**：new cc.Sprite(fileName: `string \| cc.SpriteFrame \| HTMLImageElement \| cc.Texture2D`, rect?: `cc.Rect`, rotated?: `boolean`)

**属性**

| 签名 | 说明 |
| --- | --- |
| atlasIndex: `number` | 纹理图集上使用的索引。 |
| batchNode: `cc.SpriteBatchNode` | 如果该精灵由 cc.SpriteBatchNode 渲染，则为批处理节点对象。 |
| color: `cc.Color` | — |
| dirty: `boolean` | 指示精灵是否需要更新。 |
| flippedX: `boolean` | 指示精灵是否在 x 轴上翻转。 |
| flippedY: `boolean` | 指示精灵是否在 y 轴上翻转。 |
| offsetX: `number` | 纹理中精灵在 x 轴上的偏移位置。由 Zwoptex 等编辑器自动计算。 |
| offsetY: `number` | 纹理中精灵在 x 轴上的偏移位置。由 Zwoptex 等编辑器自动计算。 |
| opacity: `any` | — |
| opacityModifyRGB: `boolean` | — |
| quad: `cc.V3F_C4B_T2F_Quad` | 四边形（纹理坐标、顶点坐标和颜色）信息。 |
| texture: `cc.Texture2D` | 用于渲染精灵的纹理。 |
| textureAtlas: `cc.TextureAtlas` | 通过 cc.SpriteBatchNode 渲染精灵时 cc.TextureAtlas 的弱引用。 |
| textureRectRotated: `boolean` | 指示纹理矩形是否旋转。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child?: `any`, localZOrder?: `any`, tag?: `any`) → `any` | 将子元素添加到精灵（覆盖 cc.Node） |
| addLoadedEventListener(callback: `Function`, target: `any`) → `any` | 为纹理加载事件添加事件侦听器。 **已弃用**：从3.1开始，请使用addEventListener代替 |
| ctor(fileName?: `any`, rect?: `any`, rotated?: `any`) → `any` | — |
| displayFrame() → `cc.SpriteFrame` | 返回当前显示的帧。 **已弃用**：从3.4开始，请使用getSpriteFrame代替 |
| getAtlasIndex() → `number` | 返回纹理图集上使用的索引。 |
| getBatchNode() → `cc.SpriteBatchNode \| null` | 如果此精灵由 cc.SpriteBatchNode 渲染，则返回批处理节点对象 |
| getBlendFunc() → `cc.BlendFunc` | 返回混合函数 |
| getOffsetPosition() → `cc.Point` | 返回精灵的偏移位置。由 Zwoptex 等编辑器自动计算。 |
| getQuad() → `cc.V3F_C4B_T2F_Quad \| null` | 返回四边形（纹理坐标、顶点坐标和颜色）信息。 |
| getSpriteFrame() → `cc.SpriteFrame` | 返回当前显示的帧。 |
| getTexture() → `cc.Texture2D` | 返回精灵节点的纹理 |
| getTextureAtlas() → `cc.TextureAtlas` | 当使用 cc.SpriteBatchNode 渲染精灵时，返回 cc.TextureAtlas 的弱引用 |
| getTextureRect() → `cc.Rect` | 返回 cc.Sprite 的矩形（以点为单位） |
| init() → `any` | 初始化一个空精灵，不进行任何初始化。 |
| initWithFile(filename: `string`, rect: `cc.Rect`) → `boolean` | — |
| initWithSpriteFrame(spriteFrame: `cc.SpriteFrame`) → `boolean` | 使用 SpriteFrame 初始化精灵。 SpriteFrame 中的纹理和矩形将应用到该精灵上。 |
| initWithSpriteFrameName(spriteFrameName: `string`) → `boolean` | 使用精灵帧名称初始化精灵。 |
| initWithTexture(texture: `cc.Texture2D \| HTMLImageElement \| HTMLCanvasElement`, rect?: `cc.Rect`, rotated?: `boolean`, counterclockwise?: `boolean`) → `boolean` | 使用纹理和以点为单位的矩形初始化精灵，可以选择旋转。 |
| isDirty() → `boolean` | 返回Atlas中的Sprite是否需要更新 |
| isFlippedX() → `boolean` | — |
| isFlippedY() → `boolean` | — |
| isFrameDisplayed(frame: `cc.SpriteFrame`) → `boolean` | 返回 cc.SpriteFrame 是否正在显示 |
| isOpacityModifyRGB() → `boolean` | 返回不透明度是否修改颜色。 |
| isTextureRectRotated() → `boolean` | 返回纹理矩形是否旋转。 |
| setAtlasIndex(atlasIndex: `number`) → `any` | 设置纹理图集上使用的索引。 |
| setBatchNode(spriteBatchNode: `cc.SpriteBatchNode \| null`) → `any` | 将批处理节点设置为精灵 |
| setBlendFunc(src: `number \| cc.BlendFunc`, dst: `number`) → `any` | 符合cc.TextureProtocol协议 |
| setDirty(bDirty: `boolean`) → `any` | 使精灵在地图集中更新。 |
| setDisplayFrame(newFrame: `cc.SpriteFrame \| string`) → `any` | 为精灵设置一个新的显示框架。 |
| setDisplayFrameWithAnimationName(animationName: `string`, frameIndex: `number`) → `any` | 更改带有动画名称和索引的显示帧。 |
| setFlippedX(flippedX: `boolean`) → `any` | 设置精灵是否水平翻转。 |
| setFlippedY(flippedY: `boolean`) → `any` | 设置精灵是否垂直翻转。 |
| setOpacityModifyRGB(modify: `boolean`) → `any` | 设置不透明度是否修改颜色。 |
| setSpriteFrame(newFrame: `cc.SpriteFrame \| string`) → `any` | 为精灵设置一个新的精灵帧。 |
| setTexture(texture: `cc.Texture2D \| string`) → `any` | 设置精灵的纹理 |
| setTextureAtlas(textureAtlas: `cc.TextureAtlas`) → `any` | 当使用 cc.SpriteBatchNode 渲染精灵时，设置 cc.TextureAtlas 的弱引用 |
| setTextureRect(rect: `cc.Rect`, rotated?: `boolean`, untrimmedSize?: `cc.Size`, needConvert?: `boolean`) → `any` | 以点为单位更新 CCSprite 的纹理矩形。 |
| setVertexRect(rect: `cc.Rect`) → `any` | — |
| textureLoaded() → `boolean` | 返回纹理是否已加载 |
| useBatchNode(batchNode: `cc.SpriteBatchNode`) → `any` | 告诉精灵使用批处理节点渲染。 |

## `cc.SpriteBatchNode`

> 继承自 `cc.Node` · 定义于 `src/cocos2d/core/sprites/CCSpriteBatchNode.js`

**构造函数**：new cc.SpriteBatchNode(fileImage: `string \| cc.Texture2D`)

**属性**

| 签名 | 说明 |
| --- | --- |
| descendants: `any[]` | 精灵批处理节点的后代 |
| shaderProgram: `cc.GLProgram` | — |
| texture: `cc.Texture2D` | — |
| textureAtlas: `cc.TextureAtlas` | 纹理图集 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child?: `any`, zOrder?: `any`, tag?: `any`) → `any` | 将子节点添加到精灵批处理节点（覆盖 cc.Node 的 addChild） |
| addSpriteWithoutQuad(child: `cc.Sprite`, z: `number`, aTag: `number`) → `cc.SpriteBatchNode` | **已弃用**：自 v3.12 起 |
| appendChild(sprite: `cc.Sprite`) → `any` | 在末尾添加子项 |
| atlasIndexForChild(sprite: `cc.Sprite`) → `number` | 返回子项的索引 **已弃用**：自 v3.12 起 |
| ctor(fileImage?: `any`) → `any` | — |
| getBlendFunc() → `cc.BlendFunc` | 返回用于纹理的混合函数 |
| getDescendants() → `any[]` | 返回 cc.SpriteBatchNode 的后代 **已弃用**：自 v3.12 起 |
| getTexture() → `cc.Texture2D` | 返回精灵批处理节点的纹理 |
| getTextureAtlas() → `cc.TextureAtlas` | 返回null，不再使用纹理图集 **已弃用**：自 v3.12 起 |
| highestAtlasIndexInChild(sprite: `cc.Sprite`) → `number` | 返回子项中最高的图集索引 **已弃用**：自 v3.12 起 |
| increaseAtlasCapacity() → `any` | 什么也不做 **已弃用**：自 v3.12 起 |
| init(fileImage?: `any`, capacity?: `any`) → `any` | — |
| initWithFile(fileImage: `string`, capacity: `number`) → `boolean` | — |
| initWithTexture(tex: `cc.Texture2D`) → `boolean` | 设置纹理属性 |
| insertChild(sprite: `cc.Sprite`, index: `number`) → `any` | 与 addChild(精灵, 索引) 相同 **已弃用**：自 v3.12 起 |
| insertQuadFromSprite(sprite: `cc.Sprite`, index: `number`) → `any` | **已弃用**：自 v3.12 起 |
| lowestAtlasIndexInChild(sprite: `cc.Sprite`) → `number` | 返回子级中最低的图集索引 **已弃用**：自 v3.12 起 |
| rebuildIndexInOrder(pobParent: `cc.Sprite`, index: `number`) → `number` | 什么也不做 **已弃用**：自 v3.12 起 |
| removeChildAtIndex(index: `number`, doCleanup: `boolean`) → `any` | 删除给定特定索引的子项。它还将根据清理参数清理正在运行的动作。 |
| removeSpriteFromAtlas(sprite: `cc.Sprite`, cleanup?: `boolean`) → `any` | 与removeChild相同 **已弃用**：自 v3.12 起 |
| reorderBatch(reorder: `boolean`) → `any` | Sprites 使用这个来启动 sortChildren，不要手动调用它 **已弃用**：自 v3.12 起 |
| setBlendFunc(src: `number \| cc.BlendFunc`, dst: `number`) → `any` | 设置纹理的源和目标混合函数 |
| setShaderProgram(newShaderProgram?: `any`) → `any` | — |
| setTexture(texture: `cc.Texture2D`) → `any` | 设置精灵批处理节点的纹理。 |
| setTextureAtlas(textureAtlas: `cc.TextureAtlas`) → `any` | cc.SpriteBatchNode 设置器的TextureAtlas **已弃用**：自 v3.12 起 |
| updateQuadFromSprite(sprite: `cc.Sprite`, index: `number`) → `any` | — |

## `cc.SpriteFrame`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/sprites/CCSpriteFrame.js`

**构造函数**：new cc.SpriteFrame(filename: `string \| cc.Texture2D`, rect: `cc.Rect`, rotated?: `boolean`, offset?: `cc.Point`, originalSize?: `cc.Size`)

**方法**

| 签名 | 说明 |
| --- | --- |
| addLoadedEventListener(callback: `Function`, target: `any`) → `any` | 为纹理加载事件添加事件侦听器。 **已弃用**：从3.1开始，请使用addEventListener代替 |
| clone() → `SpriteFrame` | 克隆精灵帧 |
| copy() → `cc.SpriteFrame` | 复制精灵帧 |
| copyWithZone() → `cc.SpriteFrame` | 复制精灵帧 |
| ctor(filename: `any`, rect: `any`, rotated: `any`, offset: `any`, originalSize: `any`) → `any` | — |
| getOffset() → `cc.Point` | 返回纹理中帧的偏移量 |
| getOffsetInPixels() → `cc.Point` | 返回精灵帧在纹理中的偏移量（以像素为单位） |
| getOriginalSize() → `cc.Size` | 返回修剪图像的原始大小 |
| getOriginalSizeInPixels() → `cc.Size` | 返回修剪图像的原始大小 |
| getRect() → `cc.Rect` | 返回纹理中精灵帧的矩形 |
| getRectInPixels() → `cc.Rect` | 获取纹理中帧的矩形 |
| getTexture() → `cc.Texture2D` | 返回框架的纹理 |
| initWithTexture(texture: `string \| cc.Texture2D`, rect: `cc.Rect`, rotated?: `boolean`, offset?: `cc.Point`, originalSize?: `cc.Size`) → `boolean` | 使用纹理、矩形、旋转、偏移和原始大小（以像素为单位）初始化 SpriteFrame。 |
| isRotated() → `boolean` | 返回精灵帧是否在纹理中旋转。 |
| setOffset(offsets: `cc.Point`) → `any` | 设置纹理中帧的偏移量 |
| setOffsetInPixels(offsetInPixels: `cc.Point`) → `any` | 设置精灵帧在纹理中的偏移量（以像素为单位） |
| setOriginalSize(sizeInPixels: `cc.Size`) → `any` | 设置修剪图像的原始尺寸 |
| setOriginalSizeInPixels(sizeInPixels: `cc.Size`) → `any` | 设置修剪图像的原始尺寸 |
| setRect(rect: `cc.Rect`) → `any` | 设置纹理中精灵帧的矩形 |
| setRectInPixels(rectInPixels: `cc.Rect`) → `any` | 设置纹理中框架的矩形 |
| setRotated(bRotated: `boolean`) → `any` | 设置精灵帧是否在纹理中旋转。 |
| setTexture(texture: `cc.Texture2D`) → `any` | 设置框架的纹理，纹理自动保留 |
| textureLoaded() → `boolean` | 返回纹理是否已加载 |

## `cc.spriteFrameCache`

> 定义于 `src/cocos2d/core/sprites/CCSpriteFrameCache.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| addSpriteFrame(frame: `cc.SpriteFrame`, frameName: `string`) → `any` | — |
| addSpriteFrames(url: `string`, texture?: `HTMLImageElement \| cc.Texture2D \| string`) → `any` | — |
| getSpriteFrame(name: `string`) → `cc.SpriteFrame` | — |
| removeSpriteFrameByName(name: `string`) → `any` | 从精灵帧缓存中删除精灵帧。 |
| removeSpriteFrames() → `any` | — |
| removeSpriteFramesFromFile(url: `string`) → `any` | — |
| removeSpriteFramesFromTexture(texture: `HTMLImageElement \| HTMLCanvasElement \| cc.Texture2D`) → `any` | — |

## `cc.Tex2F`

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.Tex2F(u: `number`, v: `number`, arrayBuffer: `any[]`, offset: `number`)

## `cc.Texture2D`

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/textures/CCTexture2D.js`

**构造函数**：new cc.Texture2D()

**属性**

| 签名 | 说明 |
| --- | --- |
| height: `number` | 内容高度（以磅为单位） |
| maxS: `number` | 纹理最大S |
| maxT: `number` | 纹理最大 T |
| name: `WebGLTexture` | WebGL纹理对象 |
| pixelFormat: `number` | 纹理的像素格式 |
| pixelsHeight: `number` | 高度（以像素为单位） |
| pixelsWidth: `number` | 宽度（以像素为单位） |
| shaderProgram: `cc.GLProgram` | drawAtPoint和drawInRect使用的着色器程序 |
| width: `number` | 内容宽度（以磅为单位） |

**方法**

| 签名 | 说明 |
| --- | --- |
| addLoadedEventListener(callback: `Function`, target: `cc.Node`) → `any` | 为加载事件添加监听器 **已弃用**：从3.1开始，请使用addEventListener代替 |
| bitsPerPixelForFormat(format: `any`) → `number` | 返回内存中 OpenGL 纹理的每像素位数 |
| ctor() → `any` | cc.Texture2D 的构造函数 |
| description() → `string` | 描述 |
| drawAtPoint(point: `cc.Point`) → `any` | 在给定点绘制纹理 |
| drawInRect(rect: `cc.Rect`) → `any` | 在矩形内绘制纹理 |
| generateMipmap() → `any` | 生成纹理的 mipmap 图像。 |
| getContentSize() → `cc.Size` | 内容大小 |
| getContentSizeInPixels() → `cc.Size` | 获取内容大小（以像素为单位） |
| getHtmlElementObj() → `HTMLElement` | HTMLElement 对象 getter |
| getMaxS() → `number` | 纹理最大S |
| getMaxT() → `number` | 获取纹理最大T |
| getName() → `WebGLTexture` | 获取 WebGLTexture 对象 |
| getPixelFormat() → `number` | 纹理的像素格式 |
| getPixelsHigh() → `number` | 高度（以像素为单位） |
| getPixelsWide() → `number` | 宽度（以像素为单位） |
| getShaderProgram() → `cc.GLProgram` | 返回drawAtPoint和drawInRect使用的着色器程序 |
| handleLoadedTexture(premultiplied?: `boolean`) → `any` | 纹理加载事件的处理程序 |
| hasMipmaps() → `boolean` | 是否使用mipmap |
| hasPremultipliedAlpha() → `boolean` | 纹理是否预乘 Alpha |
| initWithData(data: `any[]`, pixelFormat: `number`, pixelsWide: `number`, pixelsHigh: `number`, contentSize: `cc.Size`) → `boolean` | 使用带有数据的texture2d 进行初始化 |
| initWithElement(element: `HTMLImageElement \| HTMLCanvasElement`) → `any` | 使用 HTML 元素初始化 |
| initWithETCFile(file: `string`) → `boolean` | 从 ETC 文件初始化纹理（注意：initWithETCFile 在 HTML5 上不支持） |
| initWithImage(uiImage: `any`) → `boolean` | 从 UIImage 对象初始化纹理 |
| initWithPVRFile(file: `string`) → `boolean` | 从 PVR 文件初始化纹理 |
| initWithPVRTCData(data: `any[]`, level: `number`, bpp: `number`, hasAlpha: `boolean`, length: `number`, pixelFormat: `number`) → `boolean` | 从 PVRTC 缓冲区初始化纹理 |
| initWithString(text: `string`, fontName: `string \| cc.FontDefinition`, fontSize: `number`, dimensions: `cc.Size`, hAlignment: `number`, vAlignment: `number`) → `boolean` | 从具有尺寸、对齐方式、字体名称和字体大小的字符串初始化纹理（注意：initWithString 在 HTML5 上不支持） |
| isLoaded() → `boolean` | 是否加载纹理 |
| keepData(data: `any`, length: `any`) → `any` | — |
| releaseData(data: `any[]`) → `any` | 创建可变纹理需要这些函数 |
| releaseTexture() → `any` | 释放纹理 |
| removeLoadedEventListener(target: `cc.Node`) → `any` | 按目标从侦听器中删除侦听器 |
| setAliasTexParameters() → `any` | 设置别名纹理参数： |
| setAntiAliasTexParameters() → `any` | 设置抗锯齿纹理参数： |
| setMaxS(maxS: `number`) → `any` | 设置纹理最大S |
| setMaxT(maxT: `number`) → `any` | 设置纹理最大 T |
| setShaderProgram(shaderProgram: `cc.GLProgram`) → `any` | 设置drawAtPoint和drawInRect使用的着色器程序 |
| setTexParameters(texParams: `any \| number`, magFilter?: `number`, wrapS?: `number`, wrapT?: `number`) → `any` | 设置最小过滤器、放大过滤器、wrap s 和wrap t 纹理参数。 |
| stringForFormat() → `string` | 返回像素格式。 |

**静态属性**

| 签名 | 说明 |
| --- | --- |
| PIXEL_FORMAT_A8: `number` | 8 位纹理用作蒙版 |
| PIXEL_FORMAT_AI88: `number` | 用作遮罩的 16 位纹理 |
| PIXEL_FORMAT_DEFAULT: `number` | 默认纹理格式：RGBA8888 |
| PIXEL_FORMAT_I8: `number` | 8 位强度纹理 |
| PIXEL_FORMAT_PVRTC2: `number` | 2 位 PVRTC 压缩纹理：PVRTC2 |
| PIXEL_FORMAT_PVRTC4: `number` | 4 位 PVRTC 压缩纹理：PVRTC4 |
| PIXEL_FORMAT_RGB565: `number` | 没有 Alpha 通道的 16 位纹理 |
| PIXEL_FORMAT_RGB5A1: `number` | 16 位纹理：RGB5A1 |
| PIXEL_FORMAT_RGB888: `number` | 24位纹理：RGBA888 |
| PIXEL_FORMAT_RGBA4444: `number` | 16 位纹理：RGBA4444 |
| PIXEL_FORMAT_RGBA8888: `number` | 32位纹理：RGBA8888 |

## `cc.TextureAtlas`

实现纹理图集的类。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/textures/CCTextureAtlas.js`

**构造函数**：new cc.TextureAtlas()

**属性**

| 签名 | 说明 |
| --- | --- |
| capacity: `number` | 当前纹理图集大小可以存储的四边形数量。 |
| dirty: `boolean` | 指示VBO的数组缓冲区是否需要更新。 |
| quads: `any[]` | 将要渲染的四边形 |
| size: `cc.Size` | — |
| texture: `Image` | cc.TextureAtlas 的图像纹理。 |
| totalQuads: `number` | 将要绘制的四边形的数量。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addImage(url: `string`, cb: `Function`, target: `any`) → `cc.Texture2D` | 返回给定文件图像的Texture2D对象 |
| ctor(fileName: `string \| cc.Texture2D`, capacity: `number`) → `any` | 创建一个带有文件名和四边形初始容量的TextureAtlas。 |
| description() → `string` | 描述 |
| drawNumberOfQuads(n: `number`, start: `number`) → `any` | 从索引（偏移）绘制 n 个四边形。 |
| drawQuads() → `any` | 绘制所有 Atlas 的四边形 |
| fillWithEmptyQuadsFromIndex(index: `number`, amount: `number`) → `any` | 确保重新分配四边形后仍为空 |
| getCapacity() → `number` | 当前纹理图集大小可以存储的四边形数量 |
| getQuads() → `any[]` | 将要渲染的四边形 |
| getTexture() → `Image` | 纹理贴图集 |
| getTotalQuads() → `number` | 将要绘制的四边形的数量。 |
| increaseTotalQuadsWith(amount: `number`) → `any` | 由 CCParticleBatchNode 内部使用 |
| initWithFile(file: `string`, capacity: `number`) → `boolean` | 使用文件名和一定容量的四边形初始化一个TextureAtlas。 |
| initWithTexture(texture: `Image`, capacity: `number`) → `boolean` | 使用先前初始化的Texture2D对象初始化TextureAtlas，并且 |
| insertQuad(quad: `cc.V3F_C4B_T2F_Quad`, index: `number`) → `any` | 在特定索引处插入四边形（纹理、顶点和颜色） |
| insertQuadFromIndex(fromIndex: `number`, newIndex: `number`) → `any` | 删除位于某个索引处的四边形并将其插入到新索引处 |
| insertQuads(quads: `any[]`, index: `number`, amount: `number`) → `any` | — |
| isDirty() → `boolean` | VBO的数组缓冲区是否需要更新 |
| moveQuadsFromIndex(oldIndex: `number`, amount: `number`, newIndex: `number`) → `any` | 将一定数量的四边形从 oldIndex 移至 newIndex |
| removeAllQuads() → `any` | 删除所有四边形。 |
| removeQuadAtIndex(index: `number`) → `any` | 删除给定索引号处的四边形。 |
| removeQuadsAtIndex(index: `number`, amount: `number`) → `any` | 删除给定索引处给定数量的四边形 |
| resizeCapacity(newCapacity: `number`) → `boolean` | 调整 CCTextureAtlas 的容量大小。 |
| setDirty(dirty: `boolean`) → `any` | 指定VBO的数组缓冲区是否需要更新 |
| setQuads(quads: `any[]`) → `any` | — |
| setTexture(texture: `Image`) → `any` | — |
| updateQuad(quad: `cc.V3F_C4B_T2F_Quad`, index: `number`) → `any` | 更新某个索引处的四边形（纹理、顶点和颜色） |

## `cc.textureCache`

cc.textureCache 是一个单例对象，它是 cc.Texture2D 的全局缓存

> 定义于 `src/cocos2d/core/textures/CCTextureCache.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| addETCImage(filename: `string`) → `cc.Texture2D` | — |
| addPVRImage(path: `string`) → `cc.Texture2D` | 返回给定 PVR 文件名的Texture2D 对象 |
| addPVRTCImage(filename: `string`) → `cc.Texture2D` | — |
| addUIImage(image: `HTMLImageElement \| HTMLCanvasElement`, key: `string`) → `cc.Texture2D` | 返回给定 UIImage 图像的 Texture2D 对象 |
| cacheImage(path: `string`, texture: `Image \| HTMLImageElement \| HTMLCanvasElement`) → `any` | 缓存图像数据 |
| description() → `string` | 描述 |
| dumpCachedTextureInfo() → `any` | 将当前TextureCache的内容输出到cc.log |
| getKeyByTexture(texture: `Image`) → `string \| Null` | — |
| getTextureColors(texture: `Image`) → `any[]` | — |
| getTextureForKey(textureKeyName: `string`) → `cc.Texture2D \| Null` | 返回一个已经创建的纹理。如果纹理不存在则返回 null。 |
| removeAllTextures() → `any` | 清除加载纹理的字典。 |
| removeTexture(texture: `Image`) → `any` | 从给定纹理的缓存中删除纹理 |
| removeTextureForKey(textureKeyName: `string`) → `any` | 根据指定的键名从缓存中删除纹理 |
| textureForKey(textureKeyName: `string`) → `cc.Texture2D \| Null` | 返回一个已经创建的纹理。如果纹理不存在则返回 null。 |

## `cc.Timer`

cc.Scheduler 使用的轻量级计时器。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/CCScheduler.js`

**构造函数**：new cc.Timer()

**方法**

| 签名 | 说明 |
| --- | --- |
| cancel() → `any` | — |
| ctor() → `any` | cc.Timer 的构造函数。 |
| getCallback() → `any` | — |
| getInterval() → `number` | — |
| getKey() → `any` | — |
| initWithCallback(scheduler: `any`, callback: `any`, target: `any`, seconds: `any`, repeat: `any`, delay: `any`, key: `any`) → `any` | — |
| setInterval(interval: `number`) → `any` | — |
| trigger() → `any` | — |
| update(dt: `number`) → `any` | 触发计时器 |

## `cc.Touch`

触摸事件类

> 继承自 `cc.Class` · 定义于 `src/cocos2d/core/event-manager/CCTouch.js`

**构造函数**：new cc.Touch(x: `number`, y: `number`, id: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(x: `any`, y: `any`, id: `any`) → `any` | — |
| getDelta() → `cc.Point` | 返回屏幕坐标中从前一个触摸点到当前触摸点的增量距离 |
| getId() → `number` | 返回 cc.Touch 的 id **已弃用**：从 v3.0 开始，请使用 getID() 代替 |
| getID() → `number` | 返回 cc.Touch 的 id |
| getLocation() → `cc.Point` | 返回 OpenGL 坐标中的当前触摸位置 |
| getLocationInView() → `cc.Point` | 返回屏幕坐标中的当前触摸位置 |
| getLocationX() → `number` | 返回 X 轴位置值 |
| getLocationY() → `number` | 返回 Y 轴位置值 |
| getPreviousLocation() → `cc.Point` | 返回 OpenGL 坐标中的前一个触摸位置 |
| getPreviousLocationInView() → `cc.Point` | 返回屏幕坐标中的上一个触摸位置 |
| getStartLocation() → `cc.Point` | 返回 OpenGL 坐标中的开始触摸位置 |
| getStartLocationInView() → `cc.Point` | 返回屏幕坐标中的开始触摸位置 |
| setTouchInfo(id: `number`, x: `number`, y: `number`) → `any` | 设置触摸信息 |

## `cc.V2F_C4B_T2F`

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.V2F_C4B_T2F(vertices: `cc.Vertex2F`, colors: `cc.Color`, texCoords: `cc.Tex2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.V2F_C4B_T2F_Triangle`

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.V2F_C4B_T2F_Triangle(a: `cc.V2F_C4B_T2F`, b: `cc.V2F_C4B_T2F`, c: `cc.V2F_C4B_T2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.V3F_C4B_T2F`

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.V3F_C4B_T2F(vertices: `cc.Vertex3F`, colors: `cc.Color`, texCoords: `cc.Tex2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.V3F_C4B_T2F_Quad`

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.V3F_C4B_T2F_Quad(tl: `cc.V3F_C4B_T2F`, bl: `cc.V3F_C4B_T2F`, tr: `cc.V3F_C4B_T2F`, br: `cc.V3F_C4B_T2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.Vertex2F`

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.Vertex2F(x: `number`, y: `number`, arrayBuffer: `any[]`, offset: `number`)

## `cc.Vertex3F`

> 定义于 `src/cocos2d/core/platform/CCTypes.js`

**构造函数**：new cc.Vertex3F(x: `number`, y: `number`, z: `number`, arrayBuffer: `any[]`, offset: `number`)

## `cc.visibleRect`

cc.visibleRect 是一个单例对象，它定义当前视图的实际可见矩形，

> 定义于 `src/cocos2d/core/platform/CCVisibleRect.js`

**属性**

| 签名 | 说明 |
| --- | --- |
| bottom: `cc.Point` | 与游戏场景相关的屏幕底部中心坐标 |
| bottomLeft: `cc.Point` | 与游戏场景相关的屏幕左下坐标 |
| bottomRight: `cc.Point` | 与游戏场景相关的屏幕右下坐标 |
| center: `cc.Point` | 与游戏场景相关的屏幕中心坐标 |
| height: `number` | 屏幕高度 |
| left: `cc.Point` | 与游戏场景相关的屏幕左中心坐标 |
| right: `cc.Point` | 与游戏场景相关的屏幕右中心坐标 |
| top: `cc.Point` | 与游戏场景相关的屏幕顶部中心坐标 |
| topLeft: `cc.Point` | 与游戏场景相关的屏幕左上角坐标 |
| topRight: `cc.Point` | 与游戏场景相关的屏幕右上角坐标 |
| width: `number` | 屏幕宽度 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc._convertResponseBodyToText() → `any` | — |
| cc._EventListenerAcceleration.create() → `any` | — |
| cc._EventListenerCustom.create() → `any` | — |
| cc._EventListenerKeyboard.create() → `any` | — |
| cc._EventListenerMouse.create() → `any` | — |
| cc._EventListenerTouchAllAtOnce.create() → `any` | — |
| cc._EventListenerTouchOneByOne.create() → `any` | — |
| cc._pointApplyAffineTransform() → `any` | — |
| cc._pointPixelsToPointsOut() → `any` | — |
| cc._rectApplyAffineTransformIn() → `any` | — |
| cc._rectEqualToZero() → `any` | — |
| cc._sizePixelsToPointsOut() → `any` | — |
| cc._tmp.PrototypeCCNode() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| cc._tmp.PrototypeLabelTTF() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| cc._tmp.PrototypeSprite() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| cc._tmp.PrototypeTexture2D() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| cc._tmp.PrototypeTextureAtlas() → `any` | — |
| cc._tmp.WebGLTexture2D() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| cc._tmp.WebGLTextureAtlas() → `any` | — |
| cc._tmp.WebGLTextureCache() → `any` | — |
| cc._WebGLColor() → `any` | — |
| cc.$(x: `HTMLElement \| string`) → `cc.$` | 美元符号，像 jquery 一样经典，这个选择器向 HTMLElement 添加额外的方法，而不触及其原型 |
| cc.$.findpos() → `any` | — |
| cc.$.scale() → `any` | — |
| cc.$.skew() → `any` | — |
| cc.$new(x: `string`) → `cc.$` | 创建一个新元素，并添加 cc.$ 方法 |
| cc.affineTransformConcat(t1: `cc.AffineTransform`, t2: `cc.AffineTransform`) → `cc.AffineTransform` | 将一个变换矩阵连接到另一个变换矩阵并返回结果： |
| cc.affineTransformConcatIn(t1: `cc.AffineTransform`, t2: `cc.AffineTransform`) → `cc.AffineTransform` | 将一个变换矩阵连接到另一个变换矩阵 |
| cc.affineTransformEqualToTransform(t1: `cc.AffineTransform`, t2: `cc.AffineTransform`) → `boolean` | 如果仿射变换等于另一个，则返回 true，否则返回 false。 |
| cc.affineTransformIdentity() → `cc.AffineTransform` | 创建恒等变换矩阵： **已弃用**：从 v3.0 开始，请使用 cc.affineTransformMakeIdentity() 代替 |
| cc.affineTransformInvert(t: `cc.AffineTransform`) → `cc.AffineTransform` | 获取 AffineTransform 对象的逆变换 |
| cc.affineTransformInvertOut() → `any` | — |
| cc.affineTransformMake(a: `number`, b: `number`, c: `number`, d: `number`, tx: `number`, ty: `number`) → `cc.AffineTransform` | 创建一个 cc.AffineTransform 对象，其中包含矩阵中的所有内容 |
| cc.affineTransformMakeIdentity() → `cc.AffineTransform` | 创建恒等变换矩阵： |
| cc.affineTransformRotate(aTransform: `cc.AffineTransform`, anAngle: `number`) → `cc.AffineTransform` | 使用基本变换矩阵和基于它的旋转创建新的仿射变换。 |
| cc.affineTransformScale(t: `cc.AffineTransform`, sx: `number`, sy: `number`) → `cc.AffineTransform` | 使用基本变换矩阵和基于它的比例创建新的仿射变换。 |
| cc.affineTransformTranslate(t: `cc.AffineTransform`, tx: `number`, ty: `number`) → `cc.AffineTransform` | 使用基本变换矩阵和基于它的平移创建新的仿射变换。 |
| cc.Animation.create(frames: `any[]`, delay: `number`, loops?: `number`) → `cc.Animation` | 创建动画。 **已弃用**：自 v3.0 起，请使用新结构 |
| cc.AnimationFrame.create(spriteFrame: `cc.SpriteFrame`, delayUnits: `number`, userInfo: `object`) → `any` | 创建动画帧。 **已弃用**：从v3.0开始，请使用新的结构 |
| cc.arrayAppendObjectsToIndex(arr: `any[]`, addObjs: `any[]`, index: `number`) → `any[]` | 在索引处插入一些对象 |
| cc.arrayRemoveArray(arr: `any[]`, minusArr: `any[]`) → `any` | 从 arr 中删除 minusArr 中的所有值。对于 minusArr 中的每个 Value，arr 中第一个匹配的实例将被删除。 |
| cc.arrayRemoveObject(arr: `any[]`, delObj: `*`) → `any` | 搜索第一次出现的对象并将其删除。如果未找到对象，则该函数无效。 |
| cc.arrayVerifyType(arr: `any[]`, type: `function`) → `boolean` | 验证数组的类型 |
| cc.AtlasNode.CanvasRenderCmd() → `any` | — |
| cc.AtlasNode.create(tile: `string`, tileWidth: `number`, tileHeight: `number`, itemsToRender: `number`) → `cc.AtlasNode` | 创建一个 cc.AtlasNode，其中包含 Atlas 文件、每个项目的宽度和高度以及要渲染的项目数量 **已弃用**：自 v3.0 起，请使用新结构 |
| cc.AtlasNode.WebGLRenderCmd() → `any` | — |
| cc.BlendFunc._additive() → `any` | — |
| cc.BlendFunc._alphaNonPremultiplied() → `any` | — |
| cc.BlendFunc._alphaPremultiplied() → `any` | — |
| cc.BlendFunc._disable() → `any` | — |
| cc.blendFuncDisable() → `cc.BlendFunc` | — |
| cc.CanvasContextWrapper() → `any` | — |
| cc.CGAffineToGL(trans: `cc.AffineTransform`, mat: `cc.kmMat4`) → `any` | 将仿射变换对象转换为 kmMat4 对象 |
| cc.checkGLErrorDebug() → `any` | 检查 webgl 错误。如果存在错误，错误将显示在控制台中。 |
| cc.clampf(value: `number`, min_inclusive: `number`, max_inclusive: `number`) → `number` | 将值限制在 from 和 to 之间。 |
| cc.Class.extend(props: `object`) → `function` | 创建一个新的类，继承该类 |
| cc.clone(obj: `object \| any[]`) → `any[] \| object` | 创建一个新对象并将现有对象中的所有属性复制到新对象 |
| cc.color(r: `number \| string \| cc.Color`, g?: `number`, b?: `number`, a?: `number`) → `cc.Color` | 根据多种形式的参数生成颜色对象 |
| cc.colorEqual(color1: `cc.Color`, color2: `cc.Color`) → `boolean` | 如果两个 ccColor3B 相等，则返回 true。否则返回 false。 |
| cc.colorToHex(color: `cc.Color`) → `string` | 将 Color 转换为样式颜色字符串。 |
| cc.contentScaleFactor() → `number` | — |
| cc.copyArray(arr: `any[]`) → `any[]` | 将数组的项复制到新数组（其性能优于Array.slice） |
| cc.CustomRenderCmd() → `any` | — |
| cc.defineGetterSetter(proto: `any`, prop: `string`, getter: `function`, setter: `function`, getterName: `string`, setterName: `string`) → `any` | 常用getter setter配置函数 |
| cc.degreesToRadians(angle: `number`) → `number` | 将度数转换为弧度 |
| cc.Director._getInstance() → `any` | — |
| cc.disableDefaultGLStates() → `any` | — |
| cc.EGLView._getInstance() → `any` | — |
| cc.enableDefaultGLStates() → `any` | — |
| cc.EventHelper() → `any` | — |
| cc.EventListener.create(argObj: `object`) → `cc.EventListener` | 通过json对象创建EventListener对象 |
| cc.getImageFormatByData(imgData: `any[]`) → `number` | 通过图像数据获取图像格式 |
| cc.GLToCGAffine(mat: `cc.kmMat4`, trans: `cc.AffineTransform`) → `any` | 将 kmMat4 对象转换为仿射变换对象 |
| cc.hexToColor(hex: `string`) → `cc.Color` | 将样式颜色字符串转换为颜色。 |
| cc.incrementGLDraws(addNumber: `number`) → `any` | — |
| cc.inject() → `any` | — |
| cc.LabelTTF.__getFontHeightByDiv() → `any` | — |
| cc.LabelTTF.CacheCanvasRenderCmd() → `any` | — |
| cc.LabelTTF.CacheRenderCmd() → `any` | — |
| cc.LabelTTF.CanvasRenderCmd() → `any` | — |
| cc.LabelTTF.create(text: `string`, fontName?: `string \| cc.FontDefinition`, fontSize?: `number`, dimensions?: `cc.Size`, hAlignment?: `number`, vAlignment?: `number`) → `cc.LabelTTF \| Null` | 根据字体名称、对齐方式、尺寸和字体大小创建 cc.LabelTTF **已弃用**：从v3.0开始，请使用新的结构 |
| cc.LabelTTF.createWithFontDefinition() → `any` | **已弃用**：从v3.0开始，请使用新的结构 |
| cc.LabelTTF.RenderCmd() → `any` | — |
| cc.LabelTTF.WebGLRenderCmd() → `any` | — |
| cc.Layer.CanvasRenderCmd() → `any` | — |
| cc.Layer.create() → `cc.Layer \| Null` | 创建一个图层 **已弃用**：从v3.0开始，请使用新的结构 |
| cc.Layer.WebGLRenderCmd() → `any` | — |
| cc.LayerColor.CanvasRenderCmd() → `any` | — |
| cc.LayerColor.create(color: `cc.Color`, width?: `number \| Null`, height?: `number \| Null`) → `cc.LayerColor` | 创建一个 cc.Layer，其颜色、宽度和高度以点为单位 **已弃用**：自 v3.0 起请使用新结构 |
| cc.LayerColor.WebGLRenderCmd() → `any` | — |
| cc.LayerGradient.CanvasRenderCmd() → `any` | — |
| cc.LayerGradient.create(start: `cc.Color`, end: `cc.Color`, v: `cc.Point \| Null`, stops: `any[] \| NULL`) → `cc.LayerGradient` | 创建渐变层 **已弃用**：从v3.0开始，请使用新的结构 |
| cc.LayerGradient.WebGLRenderCmd() → `any` | — |
| cc.LayerMultiplex.create() → `cc.LayerMultiplex \| Null` | 使用可变参数列表创建具有一层或多层的 cc.LayerMultiplex。 **已弃用**：自 v3.0 起，请使用新结构 |
| cc.lerp(a: `number`, b: `number`, r: `number`) → `any` | — |
| cc.loader._str2Uint8Array() → `any` | — |
| cc.loader.loadBinary(url: `string`, cb?: `Function`) → `any` | 通过 url 加载二进制数据。 |
| cc.loader.loadBinarySync(url: `string`) → `Uint8Array` | 通过url同步加载二进制数据 |
| cc.LoaderScene.preload() → `cc.LoaderScene \| *` | cc.LoaderScene.preload 可以呈现一个带有下载进度的loaderScene。 |
| cc.Node.CanvasRenderCmd() → `any` | — |
| cc.Node.CanvasRenderCmd._getCompositeOperationByBlendFunc() → `any` | — |
| cc.Node.create() → `cc.Node` | 分配并初始化节点。 **已弃用**：从 v3.0 开始，请使用新的构造。 |
| cc.Node.RenderCmd() → `any` | — |
| cc.Node.WebGLRenderCmd() → `any` | — |
| cc.nodeDrawSetup(node: `cc.Node`) → `any` | 有用的宏，可设置 GL 服务器状态、正确的 GL 程序并设置模型视图投影矩阵 |
| cc.p(x: `number \| cc.Point`, y: `number`) → `cc.Point` | 创建 cc.Point 的辅助函数。 |
| cc.pAdd(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | 计算两点之和。 |
| cc.pAddIn(v1: `cc.Point`, v2: `cc.Point`) → `any` | 将一个点添加到另一个点（就地） |
| cc.pAngle(a: `cc.Point`, b: `cc.Point`) → `number` | — |
| cc.pAngleSigned(a: `cc.Point`, b: `cc.Point`) → `number` | — |
| cc.pClamp(p: `Point`, min_inclusive: `number`, max_inclusive: `number`) → `cc.Point` | 在 from 和 to 之间夹住一个点。 |
| cc.pCompMult(a: `cc.Point`, b: `cc.Point`) → `cc.Point` | 将 a 和 b 分量相乘，a.x\*b.x, a.y\*b.y |
| cc.pCompOp(p: `cc.Point`, opFunc: `Function`) → `cc.Point` | 对每个点分量运行数学运算函数 |
| cc.pCross(v1: `cc.Point`, v2: `cc.Point`) → `number` | 计算两点的叉积。 |
| cc.pDistance(v1: `cc.Point`, v2: `cc.Point`) → `number` | 计算两点之间的距离 |
| cc.pDistanceSQ(point1: `cc.Point`, point2: `cc.Point`) → `number` | 计算两点之间的平方距离（不调用 sqrt() ） |
| cc.pDot(v1: `cc.Point`, v2: `cc.Point`) → `number` | 计算两点的点积。 |
| cc.pForAngle(a: `number`) → `cc.Point` | 将弧度转换为标准化向量。 |
| cc.pFromSize(s: `cc.Size`) → `cc.Point` | 快速将 cc.Size 转换为 cc.Point |
| cc.pFuzzyEqual(a: `cc.Point`, b: `cc.Point`, variance: `number`) → `boolean` | — |
| cc.pIn(v1: `cc.Point`, v2: `cc.Point`) → `any` | 将一个点的位置复制到另一个点 |
| cc.pIntersectPoint(A: `cc.Point`, B: `cc.Point`, C: `cc.Point`, D: `cc.Point`) → `cc.Point` | ccpIntersectPoint 返回线 A-B、C-D 的交点 |
| cc.pLength(v: `cc.Point`) → `number` | 计算点与原点之间的距离 |
| cc.pLengthSQ(v: `cc.Point`) → `number` | 计算 cc.Point 的平方长度（不调用 sqrt() ） |
| cc.pLerp(a: `cc.Point`, b: `cc.Point`, alpha: `number`) → `cc.Point` | 两点 a 和 b 之间的线性插值 |
| cc.pLineIntersect(A: `cc.Point`, B: `cc.Point`, C: `cc.Point`, D: `cc.Point`, retP: `cc.Point`) → `boolean` | 一般线-线相交测试 |
| cc.pMidpoint(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | 计算两点之间的中点。 |
| cc.pMult(point: `cc.Point`, floatVar: `number`) → `cc.Point` | 返回点乘以给定因子。 |
| cc.pMultIn(point: `cc.Point`, floatVar: `number`) → `any` | 将点乘以给定因子（就地） |
| cc.pNeg(point: `cc.Point`) → `cc.Point` | 返回点的相反点。 |
| cc.pNormalize(v: `cc.Point`) → `cc.Point` | 返回点乘以长度 1。 |
| cc.pNormalizeIn(v: `cc.Point`) → `any` | 标准化点（就地） |
| cc.pointApplyAffineTransform(point: `cc.Point \| number`, transOrY: `cc.AffineTransform \| number`, t: `cc.AffineTransform`) → `cc.Point` | 对点应用仿射变换。 |
| cc.pointEqualToPoint(point1: `cc.Point`, point2: `cc.Point`) → `boolean` | 检查一个点的值是否等于另一个点的值 |
| cc.pointPixelsToPoints(pixels: `cc.Rect`) → `cc.Point` | 将点（以像素为单位）转换为点 |
| cc.pointPointsToPixels(points: `cc.Point`) → `cc.Point` | 将点转换为像素 |
| cc.pPerp(point: `cc.Point`) → `cc.Point` | 计算 v 的垂直线，逆时针旋转 90 度 -- cross(v, perp(v)) >= 0 |
| cc.pProject(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | 计算 v1 在 v2 上的投影。 |
| cc.pRotate(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | 旋转两点。 |
| cc.pRotateByAngle(v: `cc.Point`, pivot: `cc.Point`, angle: `number`) → `cc.Point` | 将点绕枢轴逆时针旋转一定角度 |
| cc.pRPerp(point: `cc.Point`) → `cc.Point` | 计算 v 的垂直线，顺时针旋转 90 度 -- cross(v, rperp(v)) <= 0 |
| cc.pSameAs(A: `cc.Point`, B: `cc.Point`) → `boolean` | 检查两个点是否相等 |
| cc.pSegmentIntersect(A: `cc.Point`, B: `cc.Point`, C: `cc.Point`, D: `cc.Point`) → `boolean` | 如果线段 A-B 与线段 C-D 相交，ccpSegmentIntersect 返回 YES。 |
| cc.pSub(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | 计算两点的差异。 |
| cc.pSubIn(v1: `cc.Point`, v2: `cc.Point`) → `any` | 从另一个点中减去一个点（就地） |
| cc.pToAngle(v: `cc.Point`) → `number` | 将向量转换为弧度。 |
| cc.pUnrotate(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | 取消旋转两个点。 |
| cc.pZeroIn(v: `cc.Point`) → `any` | 将点的位置设置为 0 |
| cc.radiansToDegrees(angle: `number`) → `number` | 将弧度转换为度数 |
| cc.radiansToDegress(angle: `number`) → `number` | 将弧度转换为度数 |
| cc.rand() → `number` | 获取 0 到 0xffffff 之间的随机数 |
| cc.random0To1() → `number` | 返回 0 到 1 之间的随机浮点数 |
| cc.randomMinus1To1() → `number` | 返回 -1 和 1 之间的随机浮点数 |
| cc.rect(x: `number \| cc.Rect`, y: `number`, w: `number`, h: `number`) → `cc.Rect` | 创建 cc.Rect 的辅助函数。 |
| cc.rectApplyAffineTransform(rect: `cc.Rect`, anAffineTransform: `cc.AffineTransform`) → `cc.Rect` | 在矩形上应用仿射变换。 |
| cc.rectContainsPoint(rect: `cc.Rect`, point: `cc.Point`) → `boolean` | 检查矩形是否包含点 |
| cc.rectContainsRect(rect1: `cc.Rect`, rect2: `cc.Rect`) → `boolean` | 检查 rect1 是否包含 rect2 |
| cc.rectEqualToRect(rect1: `cc.Rect`, rect2: `cc.Rect`) → `boolean` | 检查一个矩形的值是否等于另一个 |
| cc.rectGetMaxX(rect: `cc.Rect`) → `number` | 返回矩形最右边的 x 值 |
| cc.rectGetMaxY(rect: `cc.Rect`) → `number` | 返回矩形最上面的 y 值 |
| cc.rectGetMidX(rect: `cc.Rect`) → `number` | 返回矩形的中点 x 值 |
| cc.rectGetMidY(rect: `cc.Rect`) → `number` | 返回“rect”的中点 y 值 |
| cc.rectGetMinX(rect: `cc.Rect`) → `number` | 返回矩形最左边的 x 值 |
| cc.rectGetMinY(rect: `cc.Rect`) → `number` | 返回矩形最底部的 y 值 |
| cc.rectIntersection(rectA: `cc.Rect`, rectB: `cc.Rect`) → `cc.Rect` | 返回 2 个矩形的重叠部分 |
| cc.rectIntersectsRect(rectA: `cc.Rect`, rectB: `cc.Rect`) → `boolean` | 检查一个矩形是否与另一个矩形相交 |
| cc.rectOverlapsRect(rectA: `cc.Rect`, rectB: `cc.Rect`) → `boolean` | 检查一个矩形是否与另一个矩形重叠 |
| cc.rectPixelsToPoints(pixel: `cc.Rect`) → `cc.Rect` | 将像素的矩形转换为点 |
| cc.rectPointsToPixels(point: `cc.Rect`) → `cc.Rect` | 将点的矩形转换为像素 |
| cc.rectUnion(rectA: `cc.Rect`, rectB: `cc.Rect`) → `cc.Rect` | 返回包含两个源矩形的最小矩形。 |
| cc.Scene.create() → `cc.Scene` | 创建一个场景 **已弃用**：从 v3.0 开始，请使用 new cc.Scene() 代替。 |
| cc.SimplePool() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| cc.size(w: `number \| cc.Size`, h: `number`) → `cc.Size` | 创建 cc.Size 的辅助函数。 |
| cc.sizeApplyAffineTransform(size: `cc.Size`, t: `cc.AffineTransform`) → `cc.Size` | 对尺寸应用仿射变换。 |
| cc.sizeEqualToSize(size1: `cc.Size`, size2: `cc.Size`) → `boolean` | 检查一个点的值是否等于另一个点的值 |
| cc.sizePixelsToPoints(sizeInPixels: `cc.Size`) → `cc.Size` | 将像素大小转换为点 |
| cc.sizePointsToPixels(sizeInPoints: `cc.Size`) → `cc.Size` | 将大小（以点为单位）转换为像素 |
| cc.Sprite.CanvasRenderCmd() → `any` | — |
| cc.Sprite.CanvasRenderCmd._cutRotateImageToCanvas() → `any` | — |
| cc.Sprite.create(fileName: `string \| cc.SpriteFrame \| HTMLImageElement \| cc.Texture2D`, rect: `cc.Rect`, rotated?: `boolean`) → `cc.Sprite` | 使用图像路径或帧名称或纹理或 spriteFrame 创建精灵。 **已弃用**：自 v3.0 起，请使用新结构 |
| cc.Sprite.createWithSpriteFrame() → `any` | **已弃用**：自 v3.0 起，请使用新结构 |
| cc.Sprite.createWithSpriteFrameName() → `any` | **已弃用**：自 v3.0 起，请使用新结构 |
| cc.Sprite.createWithTexture() → `any` | **已弃用**：自 v3.0 起，请使用新结构 |
| cc.Sprite.WebGLRenderCmd() → `any` | — |
| cc.SpriteBatchNode.create(fileImage: `string \| cc.Texture2D`) → `cc.SpriteBatchNode` | **已弃用**：自 v3.0 起，请使用新结构 |
| cc.SpriteBatchNode.createWithTexture() → `any` | **已弃用**：自 v3.0 起，请使用新结构 |
| cc.SpriteFrame._frameWithTextureForCanvas() → `any` | — |
| cc.SpriteFrame.create(filename: `string \| cc.Texture2D`, rect: `cc.Rect`, rotated: `boolean`, offset: `cc.Point`, originalSize: `cc.Size`) → `cc.SpriteFrame` | **已弃用**：自 v3.0 起，请使用新结构 |
| cc.SpriteFrame.createWithTexture() → `any` | **已弃用**：自 v3.0 起，请使用新结构 |
| cc.swap(x: `string`, y: `string`, ref: `any`) → `any` | **已弃用**：从 v3.0 开始 |
| cc.tex2(u: `number`, v: `number`) → `cc.Tex2F` | 创建 Tex2F 类型的辅助宏：由 2 个浮点组成的 texcoord：u、y |
| cc.Texture2D._generateGrayTexture() → `any` | — |
| cc.TextureAtlas.create(fileName: `string \| cc.Texture2D`, capacity: `number`) → `cc.TextureAtlas \| Null` | 创建一个带有文件名和四边形初始容量的TextureAtlas。 **已弃用**：从 v3.0 开始，请使用 new cc.TextureAtlas(fileName,capacity) 代替 |
| cc.TextureAtlas.createWithTexture() → `any` | **已弃用**：从 v3.0 开始，请使用 new cc.TextureAtlas(texture) 代替 |
| cc.V3F_C4B_T2F_QuadCopy(sourceQuad: `cc.V3F_C4B_T2F_Quad`) → `cc.V3F_C4B_T2F_Quad` | — |
| cc.V3F_C4B_T2F_QuadsCopy(sourceQuads: `any[]`) → `any[]` | — |
| cc.V3F_C4B_T2F_QuadZero() → `cc.V3F_C4B_T2F_Quad` | — |
| cc.vertex2(x: `number`, y: `number`) → `cc.Vertex2F` | 创建由 2 个浮点数组成的 Vertex2F 类型的辅助宏：x、y |
| cc.vertex3(x: `number`, y: `number`, z: `number`) → `cc.Vertex3F` | 创建由 3 个浮点数组成的 Vertex3F 类型的辅助宏：x、y、z |
| cc.vertexLineIntersect(Ax: `number`, Ay: `number`, Bx: `number`, By: `number`, Cx: `number`, Cy: `number`, Dx: `number`, Dy: `number`) → `any` | 返回直线是否相交 |
| cc.vertexLineToPolygon(points: `Float32Array`, stroke: `number`, vertices: `Float32Array`, offset: `number`, nuPoints: `number`) → `any` | 将直线转换为多边形 |
| cc.vertexListIsClockwise(verts: `any[]`) → `boolean` | 返回由顶点列表定义的多边形是否是顺时针方向 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc._binaryLoader` | `any` | — |
| `cc._csbLoader` | `any` | — |
| `cc._EventListenerAcceleration.LISTENER_ID` | `string` | — |
| `cc._EventListenerFocus.LISTENER_ID` | `string` | — |
| `cc._EventListenerKeyboard.LISTENER_ID` | `string` | — |
| `cc._EventListenerMouse.LISTENER_ID` | `string` | — |
| `cc._EventListenerTouchAllAtOnce.LISTENER_ID` | `string` | — |
| `cc._EventListenerTouchOneByOne.LISTENER_ID` | `string` | — |
| `cc._fontLoader` | `any` | — |
| `cc._imgLoader` | `any` | — |
| `cc._jsLoader` | `any` | — |
| `cc._jsonLoader` | `any` | — |
| `cc._plistLoader` | `any` | — |
| `cc._serverImgLoader` | `any` | — |
| `cc._txtLoader` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc._WebGLColor.BYTES_PER_ELEMENT` | `number` | — |
| `cc.$.hd` | `boolean` | — |
| `cc.$.pfx` | `string` | — |
| `cc.ALIGN_BOTTOM` | `number` | 水平中心和垂直底部。 |
| `cc.ALIGN_BOTTOM_LEFT` | `number` | 水平左侧和垂直底部。 |
| `cc.ALIGN_BOTTOM_RIGHT` | `number` | 水平右侧和垂直底部。 |
| `cc.ALIGN_CENTER` | `number` | 水平中心和垂直中心。 |
| `cc.ALIGN_LEFT` | `number` | 水平向左，垂直居中。 |
| `cc.ALIGN_RIGHT` | `number` | 水平居右，垂直居中。 |
| `cc.ALIGN_TOP` | `number` | 水平中心和垂直顶部。 |
| `cc.ALIGN_TOP_LEFT` | `number` | 水平左侧和垂直顶部。 |
| `cc.ALIGN_TOP_RIGHT` | `number` | 水平右侧和垂直顶部。 |
| `cc.Animation.createWithAnimationFrames` | `Function` | **已弃用**：自 v3.0 起，请使用新结构 |
| `cc.ATTRIBUTE_NAME_COLOR` | `string` | — |
| `cc.ATTRIBUTE_NAME_MVMAT` | `string` | — |
| `cc.ATTRIBUTE_NAME_POSITION` | `string` | — |
| `cc.ATTRIBUTE_NAME_TEX_COORD` | `string` | — |
| `cc.BATCH_VERTEX_COUNT` | `number` | 单个批量绘制调用的最大顶点数。 |
| `cc.BLEND_DST` | `number` | 默认 gl Blend dst 函数。与预乘 Alpha 图像兼容。 |
| `cc.BLEND_SRC` | `number` | 默认 gl Blend src 函数。与预乘 Alpha 图像兼容。 |
| `cc.CLAMP_TO_EDGE` | `number` | 对于纹理，常量变量等于 gl.CLAMP_TO_EDGE |
| `cc.COCOSNODE_RENDER_SUBPIXEL` | `number` | — |
| `cc.CONCURRENCY_HTTP_REQUEST_COUNT` | `number` | http请求并发数限制，在某些移动浏览器中很有用 |
| `cc.ContainerStrategy.EQUAL_TO_FRAME` | `EqualToFrame` | — |
| `cc.ContainerStrategy.ORIGINAL_CONTAINER` | `OriginalContainer` | — |
| `cc.ContainerStrategy.PROPORTION_TO_FRAME` | `ProportionalToFrame` | — |
| `cc.ContentStrategy.EXACT_FIT` | `ExactFit` | — |
| `cc.ContentStrategy.FIXED_HEIGHT` | `FixedHeight` | — |
| `cc.ContentStrategy.FIXED_WIDTH` | `FixedWidth` | — |
| `cc.ContentStrategy.NO_BORDER` | `NoBorder` | — |
| `cc.ContentStrategy.SHOW_ALL` | `ShowAll` | — |
| `cc.CURRENT_ITEM` | `number` | 当前项目的默认标签 |
| `cc.DEFAULT_ENGINE` | `string` | 默认引擎 |
| `cc.defaultFPS` | `number` | 默认 fps 为 60 |
| `cc.DEG` | `number` | — |
| `cc.DENSITYDPI_DEVICE` | `string` | — |
| `cc.DENSITYDPI_HIGH` | `string` | — |
| `cc.DENSITYDPI_LOW` | `string` | — |
| `cc.DENSITYDPI_MEDIUM` | `string` | — |
| `cc.DIRECTOR_FPS_INTERVAL` | `number` | — |
| `cc.DIRECTOR_STATS_POSITION` | `cc.Point` | FPS 的位置（默认值：0,0（左下角）） |
| `cc.Director._fpsImage` | `Image` | — |
| `cc.Director._fpsImageLoaded` | `boolean` | — |
| `cc.Director.EVENT_AFTER_DRAW` | `string` | cc.Director抽奖后活动 |
| `cc.Director.EVENT_AFTER_UPDATE` | `string` | cc.Director更新后的事件 |
| `cc.Director.EVENT_AFTER_VISIT` | `string` | cc.Director来访后的活动 |
| `cc.Director.EVENT_PROJECTION_CHANGED` | `string` | cc.Director 的活动投影发生变化 |
| `cc.Director.firstUseDirector` | `boolean` | — |
| `cc.Director.PROJECTION_2D` | `number` | 2D 投影常数（正交投影） |
| `cc.Director.PROJECTION_3D` | `number` | 3D 投影常数，fovy=60、znear=0.5f 和 zfar=1500。 |
| `cc.Director.PROJECTION_CUSTOM` | `number` | 自定义投影常量，如果 cc.Director 的投影设置为它，它将在投影委托上调用“updateProjection”。 |
| `cc.Director.PROJECTION_DEFAULT` | `number` | cc.Director默认投影常量，默认投影为2D投影 |
| `cc.Director.sharedDirector` | `cc.DisplayLinkDirector` | — |
| `cc.DISABLE_TAG` | `number` | 默认禁用标签 |
| `cc.DRAWNODE_TOTAL_VERTICES` | `number` | — |
| `cc.DST_ALPHA` | `number` | — |
| `cc.DST_COLOR` | `number` | — |
| `cc.ENABLE_GL_STATE_CACHE` | `number` | — |
| `cc.ENABLE_STACKABLE_ACTIONS` | `number` | — |
| `cc.ENGINE_VERSION` | `string` | 当前使用的 cocos2d.js 版本。 |
| `cc.Event.ACCELERATION` | `number` | 加速事件的类型代码。 |
| `cc.Event.CUSTOM` | `number` | 自定义事件的类型代码。 |
| `cc.Event.FOCUS` | `number` | UI焦点事件的类型代码。 |
| `cc.Event.KEYBOARD` | `number` | 键盘事件的类型代码。 |
| `cc.Event.MOUSE` | `number` | 鼠标事件的类型代码。 |
| `cc.Event.TOUCH` | `number` | Touch事件的类型代码。 |
| `cc.EventListener.ACCELERATION` | `number` | 加速事件监听器的类型代码。 |
| `cc.EventListener.CUSTOM` | `number` | 自定义事件监听器的类型代码。 |
| `cc.EventListener.FOCUS` | `number` | 焦点变化事件监听器的类型代码。 |
| `cc.EventListener.KEYBOARD` | `number` | 键盘事件监听器的类型代码。 |
| `cc.EventListener.MOUSE` | `number` | 鼠标事件监听器的类型代码。 |
| `cc.EventListener.TOUCH_ALL_AT_ONCE` | `number` | 所有一次性触摸事件监听器的类型代码。 |
| `cc.EventListener.TOUCH_ONE_BY_ONE` | `number` | 一对一触摸事件监听器的类型代码。 |
| `cc.EventListener.UNKNOWN` | `number` | 未知事件监听器的类型代码。 |
| `cc.EventMouse.BUTTON_4` | `number` | 鼠标按钮4的标签 |
| `cc.EventMouse.BUTTON_5` | `number` | 鼠标按钮 5 的标签 |
| `cc.EventMouse.BUTTON_6` | `number` | 鼠标按钮 6 的标签 |
| `cc.EventMouse.BUTTON_7` | `number` | 鼠标按钮 7 的标签 |
| `cc.EventMouse.BUTTON_8` | `number` | 鼠标按钮 8 的标签 |
| `cc.EventMouse.BUTTON_LEFT` | `number` | 鼠标左键标签 |
| `cc.EventMouse.BUTTON_MIDDLE` | `number` | 鼠标中键标签（浏览器中右键编号为1） |
| `cc.EventMouse.BUTTON_RIGHT` | `number` | 鼠标右键标签（浏览器右键编号为2） |
| `cc.EventMouse.DOWN` | `number` | 鼠标按下事件的事件类型代码。 |
| `cc.EventMouse.MOVE` | `number` | 鼠标移动事件的事件类型代码。 |
| `cc.EventMouse.NONE` | `number` | 鼠标事件的无事件代码。 |
| `cc.EventMouse.SCROLL` | `number` | 鼠标滚动事件的事件类型代码。 |
| `cc.EventMouse.UP` | `number` | 鼠标松开事件的事件类型代码。 |
| `cc.EventTouch.EventCode` | `any` | — |
| `cc.EventTouch.MAX_TOUCHES` | `number` | 最大触摸次数 |
| `cc.FIX_ARTIFACTS_BY_STRECHING_TEXEL` | `number` | — |
| `cc.FLT_EPSILON` | `number` | — |
| `cc.FLT_MAX` | `number` | — |
| `cc.FLT_MIN` | `number` | — |
| `cc.FMT_JPG` | `number` | 图片格式：JPG |
| `cc.FMT_PNG` | `number` | 图片格式：PNG |
| `cc.FMT_RAWDATA` | `number` | 图像格式：RAWDATA |
| `cc.FMT_TIFF` | `number` | 图像格式：TIFF |
| `cc.FMT_UNKNOWN` | `number` | 图片格式：未知 |
| `cc.FMT_WEBP` | `number` | 图片格式：WEBP |
| `cc.g_NumberOfDraws` | `number` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.GL_ALL` | `number` | GL 服务器端状态 |
| `cc.INVALID_INDEX` | `number` | — |
| `cc.ITEM_SIZE` | `number` | 字体大小的默认大小 |
| `cc.KEY` | `any` | 键盘事件的按键映射 |
| `cc.LABELATLAS_DEBUG_DRAW` | `number` | — |
| `cc.LABELBMFONT_DEBUG_DRAW` | `number` | — |
| `cc.LabelTTF.__fontHeightCache` | `any` | — |
| `cc.LabelTTF._textAlign` | `any[]` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.LabelTTF._textBaseline` | `any[]` | — |
| `cc.LabelTTF.wrapInspection` | `boolean` | — |
| `cc.LINEAR` | `number` | 纹理的常量变量等于 gl.LINEAR |
| `cc.MIRRORED_REPEAT` | `number` | 纹理的常量变量等于 gl.MIRRORED_REPEAT |
| `cc.NODE_TAG_INVALID` | `number` | 默认节点标签 |
| `cc.Node._performing` | `number` | — |
| `cc.Node._performStacks` | `any[]` | — |
| `cc.Node._stateCallbackType` | `any` | — |
| `cc.Node.CanvasRenderCmd.RegionStatus` | `any` | — |
| `cc.NORMAL_TAG` | `number` | 正常的默认标签 |
| `cc.ONE` | `number` | — |
| `cc.ONE_MINUS_CONSTANT_ALPHA` | `number` | — |
| `cc.ONE_MINUS_CONSTANT_COLOR` | `number` | — |
| `cc.ONE_MINUS_DST_ALPHA` | `number` | — |
| `cc.ONE_MINUS_DST_COLOR` | `number` | — |
| `cc.ONE_MINUS_SRC_ALPHA` | `number` | — |
| `cc.ONE_MINUS_SRC_COLOR` | `number` | — |
| `cc.OPTIMIZE_BLEND_FUNC_FOR_PREMULTIPLIED_ALPHA` | `number` | — |
| `cc.ORIENTATION_AUTO` | `number` | 设备垂直定向，主页按钮位于顶部 (UIDeviceOrientationPortraitUpsideDown) |
| `cc.ORIENTATION_LANDSCAPE` | `number` | 设备水平定向，主页按钮位于右侧 (UIDeviceOrientationLandscapeLeft) |
| `cc.ORIENTATION_PORTRAIT` | `number` | 设备垂直定向，主页按钮位于底部 (UIDeviceOrientationPortrait) |
| `cc.PI` | `number` | PI 是圆的周长与其直径的比值。 |
| `cc.PI2` | `number` | — |
| `cc.plistParser` | `cc.PlistParser` | Plist 解析器 |
| `cc.POINT_EPSILON` | `number` | 最小使得 1.0+FLT_EPSILON != 1.0 |
| `cc.PVRHaveAlphaPremultiplied_` | `boolean` | — |
| `cc.Quad2.BYTES_PER_ELEMENT` | `number` | — |
| `cc.Quad3.BYTES_PER_ELEMENT` | `number` | — |
| `cc.RAD` | `number` | — |
| `cc.renderer._allNeedDraw` | `boolean` | — |
| `cc.renderer._clearFillStyle` | `string` | — |
| `cc.renderer.assignedZ` | `number` | — |
| `cc.rendererCanvas` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.rendererWebGL` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.REPEAT` | `number` | 纹理的常量变量等于 gl.REPEAT |
| `cc.REPEAT_FOREVER` | `number` | — |
| `cc.ResolutionPolicy.EXACT_FIT` | `number` | — |
| `cc.ResolutionPolicy.FIXED_HEIGHT` | `number` | — |
| `cc.ResolutionPolicy.FIXED_WIDTH` | `number` | — |
| `cc.ResolutionPolicy.NO_BORDER` | `number` | — |
| `cc.ResolutionPolicy.SHOW_ALL` | `number` | — |
| `cc.ResolutionPolicy.UNKNOWN` | `number` | — |
| `cc.RETINA_DISPLAY_FILENAME_SUFFIX` | `string` | — |
| `cc.s_globalOrderOfArrival` | `number` | XXX：是的，如果游戏以 60 FPS 运行并且每个帧精灵都重新排序，则节点可能每 15 天出现一次排序问题。 |
| `cc.Scheduler.PRIORITY_NON_SYSTEM` | `number` | 用户调度的最低优先级。 |
| `cc.Scheduler.PRIORITY_SYSTEM` | `number` | 为系统服务保留的优先级。 |
| `cc.SELECTED_TAG` | `number` | 默认选择的标签 |
| `cc.SHADER_POSITION_COLOR` | `string` | — |
| `cc.SHADER_POSITION_LENGTHTEXTURECOLOR` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE` | `string` | — |
| `cc.SHADER_POSITION_TEXTURE_UCOLOR` | `string` | — |
| `cc.SHADER_POSITION_TEXTUREA8COLOR` | `string` | — |
| `cc.SHADER_POSITION_TEXTURECOLOR` | `string` | — |
| `cc.SHADER_POSITION_TEXTURECOLORALPHATEST` | `string` | — |
| `cc.SHADER_POSITION_UCOLOR` | `string` | — |
| `cc.SHADER_SPRITE_POSITION_COLOR` | `string` | — |
| `cc.SHADER_SPRITE_POSITION_TEXTURECOLOR` | `string` | — |
| `cc.SHADER_SPRITE_POSITION_TEXTURECOLOR_GRAY` | `string` | — |
| `cc.SHADER_SPRITE_POSITION_TEXTURECOLORALPHATEST` | `string` | — |
| `cc.SPRITE_DEBUG_DRAW` | `number` | — |
| `cc.Sprite.INDEX_NOT_INITIALIZED` | `number` | cc.SpriteBatchNode 上的 cc.Sprite 索引无效 |
| `cc.SPRITEBATCHNODE_DEBUG_DRAW` | `number` | — |
| `cc.SPRITEBATCHNODE_RENDER_SUBPIXEL` | `number` | — |
| `cc.SRC_ALPHA` | `number` | — |
| `cc.SRC_ALPHA_SATURATE` | `number` | — |
| `cc.SRC_COLOR` | `number` | — |
| `cc.Tex2F.BYTES_PER_ELEMENT` | `number` | — |
| `cc.TEXT_ALIGNMENT_CENTER` | `number` | 文本对齐方式：居中 |
| `cc.TEXT_ALIGNMENT_LEFT` | `number` | 文本对齐方式：左对齐 |
| `cc.TEXT_ALIGNMENT_RIGHT` | `number` | 文本对齐方式：右对齐 |
| `cc.TEXTURE_ATLAS_USE_TRIANGLE_STRIP` | `number` | — |
| `cc.TEXTURE_ATLAS_USE_VAO` | `number` | — |
| `cc.TEXTURE_NPOT_SUPPORT` | `number` | **已弃用**：该值将在 1.1 中删除，如果设备支持，则默认加载 NPOT 纹理。 |
| `cc.Texture2D` | `any` | — |
| `cc.Touches` | `any[]` | — |
| `cc.TouchesIntergerDict` | `any` | — |
| `cc.UIInterfaceOrientationLandscapeLeft` | `number` | — |
| `cc.UIInterfaceOrientationLandscapeRight` | `number` | — |
| `cc.UIInterfaceOrientationPortrait` | `number` | — |
| `cc.UIInterfaceOrientationPortraitUpsideDown` | `number` | — |
| `cc.UINT_MAX` | `number` | 最大无符号整型值 |
| `cc.UNIFORM_ALPHA_TEST_VALUE_S` | `string` | — |
| `cc.UNIFORM_COSTIME` | `number` | — |
| `cc.UNIFORM_COSTIME_S` | `string` | — |
| `cc.UNIFORM_MAX` | `number` | — |
| `cc.UNIFORM_MVMATRIX` | `number` | — |
| `cc.UNIFORM_MVMATRIX_S` | `string` | — |
| `cc.UNIFORM_MVPMATRIX` | `number` | — |
| `cc.UNIFORM_MVPMATRIX_S` | `string` | — |
| `cc.UNIFORM_PMATRIX` | `number` | — |
| `cc.UNIFORM_PMATRIX_S` | `string` | — |
| `cc.UNIFORM_RANDOM01` | `number` | — |
| `cc.UNIFORM_RANDOM01_S` | `string` | — |
| `cc.UNIFORM_SAMPLER` | `number` | — |
| `cc.UNIFORM_SAMPLER_S` | `string` | — |
| `cc.UNIFORM_SINTIME` | `number` | — |
| `cc.UNIFORM_SINTIME_S` | `string` | — |
| `cc.UNIFORM_TIME` | `number` | — |
| `cc.UNIFORM_TIME_S` | `string` | — |
| `cc.USE_LA88_LABELS` | `number` | — |
| `cc.V2F_C4B_T2F_Triangle.BYTES_PER_ELEMENT` | `number` | — |
| `cc.V2F_C4B_T2F.BYTES_PER_ELEMENT` | `number` | — |
| `cc.V3F_C4B_T2F_Quad.BYTES_PER_ELEMENT` | `number` | — |
| `cc.V3F_C4B_T2F.BYTES_PER_ELEMENT` | `number` | — |
| `cc.VERTEX_ATTRIB_COLOR` | `number` | — |
| `cc.VERTEX_ATTRIB_FLAG_COLOR` | `number` | — |
| `cc.VERTEX_ATTRIB_FLAG_NONE` | `number` | — |
| `cc.VERTEX_ATTRIB_FLAG_POS_COLOR_TEX` | `number` | — |
| `cc.VERTEX_ATTRIB_FLAG_POSITION` | `number` | — |
| `cc.VERTEX_ATTRIB_FLAG_TEX_COORDS` | `number` | — |
| `cc.VERTEX_ATTRIB_MAX` | `number` | — |
| `cc.VERTEX_ATTRIB_POSITION` | `number` | — |
| `cc.VERTEX_ATTRIB_TEX_COORDS` | `number` | — |
| `cc.Vertex2F.BYTES_PER_ELEMENT` | `number` | — |
| `cc.Vertex3F.BYTES_PER_ELEMENT` | `number` | — |
| `cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM` | `number` | 文本对齐：底部 |
| `cc.VERTICAL_TEXT_ALIGNMENT_CENTER` | `number` | 文本对齐方式：居中 |
| `cc.VERTICAL_TEXT_ALIGNMENT_TOP` | `number` | 文本对齐：顶部 |
| `cc.view._orientationChanging` | `boolean` | — |
| `cc.ZERO` | `number` | — |
| `cc.ZOOM_ACTION_TAG` | `number` | 缩放动作标签的默认标签 |
