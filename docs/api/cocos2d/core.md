# Core

Source: `src/cocos2d/core/` · classes 79 · functions 202 · constants / vars 244

## Class Index

| Class | Extends | Description |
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
| [cc.Acceleration](#ccacceleration) | `—` | the device accelerometer reports values for each axis in units of g-force |
| [cc.ActionManager](#ccactionmanager) | `cc.Class` | cc.ActionManager is a class that can manage actions. |
| [cc.AffineTransform](#ccaffinetransform) | `—` | cc.AffineTransform class represent an affine transform matrix. It's composed basically by translation, rotation, scale transformations. |
| [cc.Animation](#ccanimation) | `cc.Class` | — |
| [cc.animationCache](#ccanimationcache) | `—` | — |
| [cc.AnimationFrame](#ccanimationframe) | `cc.Class` | — |
| [cc.AtlasNode](#ccatlasnode) | `cc.Node` | cc.AtlasNode is a subclass of cc.Node, it knows how to render a TextureAtlas object. |
| [cc.BakeSprite](#ccbakesprite) | `cc.Sprite` | cc.BakeSprite is a type of sprite that will be cached. |
| [cc.BlendFunc](#ccblendfunc) | `—` | Blend Function used for textures |
| [cc.Class](#ccclass) | `—` | The base Class implementation (does nothing) |
| [cc.Color](#cccolor) | `—` | Color class, please use cc.color() to construct a color |
| [cc.configuration](#ccconfiguration) | `—` | cc.configuration is a singleton object which contains some openGL variables |
| [cc.ContainerStrategy](#cccontainerstrategy) | `cc.Class` | cc.ContainerStrategy class is the root strategy class of container's scale strategy, |
| [cc.ContentStrategy](#cccontentstrategy) | `cc.Class` | cc.ContentStrategy class is the root strategy class of content's scale strategy, |
| [cc.Director](#ccdirector) | `—` | — |
| [cc.DirectorDelegate](#ccdirectordelegate) | `cc.Class` | OpenGL projection protocol |
| [cc.DisplayLinkDirector](#ccdisplaylinkdirector) | `—` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| [cc.DrawingPrimitiveCanvas](#ccdrawingprimitivecanvas) | `cc.Class` | Canvas of DrawingPrimitive implement version use for canvasMode |
| [cc.DrawingPrimitiveWebGL](#ccdrawingprimitivewebgl) | `cc.Class` | Canvas of DrawingPrimitive implement version use for WebGlMode |
| [cc.EGLView](#cceglview) | `cc.Class` | cc.view is the singleton object which represents the game window. |
| [cc.Event](#ccevent) | `cc.Class` | Base class of all kinds of events. |
| [cc.EventAcceleration](#cceventacceleration) | `cc.Event` | The acceleration event |
| [cc.EventCustom](#cceventcustom) | `cc.Event` | The Custom event |
| [cc.EventFocus](#cceventfocus) | `cc.Event` | Focus change event for UI widget |
| [cc.EventKeyboard](#cceventkeyboard) | `cc.Event` | The keyboard event |
| [cc.EventListener](#cceventlistener) | `cc.Class` | — |
| [cc.eventManager](#cceventmanager) | `—` | — |
| [cc.EventMouse](#cceventmouse) | `cc.Event` | The mouse event |
| [cc.EventTouch](#cceventtouch) | `cc.Event` | The touch event |
| [cc.FontDefinition](#ccfontdefinition) | `—` | Common usage: |
| [cc.HashElement](#cchashelement) | `cc.Class` | — |
| [cc.inputManager](#ccinputmanager) | `—` | — |
| [cc.LabelTTF](#cclabelttf) | `cc.Sprite` | cc.LabelTTF is a subclass of cc.TextureNode that knows how to render text labels with system font or a ttf font file |
| [cc.Layer](#cclayer) | `cc.Node` | cc.Layer is a subclass of cc.Node that implements the TouchEventsDelegate protocol. |
| [cc.LayerColor](#cclayercolor) | `cc.Layer` | — |
| [cc.LayerGradient](#cclayergradient) | `cc.LayerColor` | — |
| [cc.LayerMultiplex](#cclayermultiplex) | `cc.Layer` | CCMultipleLayer is a CCLayer with the ability to multiplex it's children. |
| [cc.LoaderScene](#ccloaderscene) | `cc.Scene` | cc.LoaderScene is a scene that you can load it when you loading files |
| [cc.Node](#ccnode) | `cc.Class` | cc.Node is the root class of all node. Anything that gets drawn or contains things that get drawn is a cc.Node. |
| [cc.plistParser](#ccplistparser) | `—` | — |
| [cc.PlistParser](#ccplistparser) | `cc.SAXParser` | cc.plistParser is a singleton object for parsing plist files |
| [cc.Point](#ccpoint) | `—` | cc.Point is the class for point object, please do not use its constructor to create points, use cc.p() alias function instead. |
| [cc.Quad2](#ccquad2) | `—` | — |
| [cc.Quad3](#ccquad3) | `—` | A 3D Quad. 4 \* 3 floats |
| [cc.Rect](#ccrect) | `—` | cc.Rect is the class for rect object, please do not use its constructor to create rects, use cc.rect() alias function instead. |
| [cc.ResolutionPolicy](#ccresolutionpolicy) | `cc.Class` | cc.ResolutionPolicy class is the root strategy class of scale strategy, |
| [cc.saxParser](#ccsaxparser) | `—` | — |
| [cc.SAXParser](#ccsaxparser) | `cc.Class` | A SAX Parser |
| [cc.Scene](#ccscene) | `cc.Node` | cc.Scene is a subclass of cc.Node that is used only as an abstract concept. |
| [cc.Scheduler](#ccscheduler) | `cc.Class` | — |
| [cc.screen](#ccscreen) | `—` | The fullscreen API provides an easy way for web content to be presented using the user's entire screen. |
| [cc.Size](#ccsize) | `—` | cc.Size is the class for size object, please do not use its constructor to create sizes, use cc.size() alias function instead. |
| [cc.Sprite](#ccsprite) | `cc.Node` | cc.Sprite is a 2d image ( http://en.wikipedia.org/wiki/Sprite_(computer_graphics) ) |
| [cc.SpriteBatchNode](#ccspritebatchnode) | `cc.Node` | — |
| [cc.SpriteFrame](#ccspriteframe) | `cc.Class` | — |
| [cc.spriteFrameCache](#ccspriteframecache) | `—` | — |
| [cc.Tex2F](#cctex2f) | `—` | — |
| [cc.Texture2D](#cctexture2d) | `cc.Class` | — |
| [cc.TextureAtlas](#cctextureatlas) | `cc.Class` | A class that implements a Texture Atlas. |
| [cc.textureCache](#cctexturecache) | `—` | cc.textureCache is a singleton object, it's the global cache for cc.Texture2D |
| [cc.Timer](#cctimer) | `cc.Class` | Light weight timer used by cc.Scheduler. |
| [cc.Touch](#cctouch) | `cc.Class` | The touch event class |
| [cc.V2F_C4B_T2F](#ccv2f_c4b_t2f) | `—` | — |
| [cc.V2F_C4B_T2F_Triangle](#ccv2f_c4b_t2f_triangle) | `—` | — |
| [cc.V3F_C4B_T2F](#ccv3f_c4b_t2f) | `—` | — |
| [cc.V3F_C4B_T2F_Quad](#ccv3f_c4b_t2f_quad) | `—` | — |
| [cc.Vertex2F](#ccvertex2f) | `—` | — |
| [cc.Vertex3F](#ccvertex3f) | `—` | — |
| [cc.visibleRect](#ccvisiblerect) | `—` | cc.visibleRect is a singleton object which defines the actual visible rect of the current view, |

## `cc._Dictionary`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc._Dictionary()

**Methods**

| Signature | Description |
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

> Inherits from `cc.EventListener` · Defined in `src/cocos2d/core/event-manager/CCEventExtension.js`

**Constructor**:new cc._EventListenerAcceleration()

**Methods**

| Signature | Description |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor(callback?: `any`) → `any` | — |

## `cc._EventListenerCustom`

> Inherits from `cc.EventListener` · Defined in `src/cocos2d/core/event-manager/CCEventListener.js`

**Constructor**:new cc._EventListenerCustom()

**Methods**

| Signature | Description |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor(listenerId?: `any`, callback?: `any`, target?: `any`) → `any` | — |

## `cc._EventListenerFocus`

> Inherits from `cc.EventListener` · Defined in `src/cocos2d/core/event-manager/CCEventListener.js`

**Constructor**:new cc._EventListenerFocus()

**Methods**

| Signature | Description |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |

## `cc._EventListenerKeyboard`

> Inherits from `cc.EventListener` · Defined in `src/cocos2d/core/event-manager/CCEventExtension.js`

**Constructor**:new cc._EventListenerKeyboard()

**Methods**

| Signature | Description |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |

## `cc._EventListenerMouse`

> Inherits from `cc.EventListener` · Defined in `src/cocos2d/core/event-manager/CCEventListener.js`

**Constructor**:new cc._EventListenerMouse()

**Methods**

| Signature | Description |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |

## `cc._EventListenerTouchAllAtOnce`

> Inherits from `cc.EventListener` · Defined in `src/cocos2d/core/event-manager/CCEventListener.js`

**Constructor**:new cc._EventListenerTouchAllAtOnce()

**Methods**

| Signature | Description |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |

## `cc._EventListenerTouchOneByOne`

> Inherits from `cc.EventListener` · Defined in `src/cocos2d/core/event-manager/CCEventListener.js`

**Constructor**:new cc._EventListenerTouchOneByOne()

**Methods**

| Signature | Description |
| --- | --- |
| checkAvailable() → `any` | — |
| clone() → `any` | — |
| ctor() → `any` | — |
| isSwallowTouches() → `any` | — |
| setSwallowTouches(needSwallow: `any`) → `any` | — |

## `cc._EventListenerVector`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/event-manager/CCEventManager.js`

**Constructor**:new cc._EventListenerVector()

**Methods**

| Signature | Description |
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

> Defined in `src/cocos2d/core/platform/miniFramework.js`

**Properties**

| Signature | Description |
| --- | --- |
| className: `any` | — |
| rotation: `any` | — |

**Methods**

| Signature | Description |
| --- | --- |
| resize(x: `number`, y: `number`) → `cc.$` | resize the element |
| rotate(x: `number`) → `cc.$` | rotate the element |
| setSkew(x: `number`, y: `number`) → `cc.$` | skews the element |
| translates(x: `number`, y: `number`) → `cc.$` | move the element |

## `cc.Acceleration`

the device accelerometer reports values for each axis in units of g-force

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.Acceleration(x: `number`, y: `number`, z: `number`, timestamp: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| timestamp: `any` | — |
| x: `any` | — |
| y: `any` | — |
| z: `any` | — |

## `cc.ActionManager`

cc.ActionManager is a class that can manage actions.

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/CCActionManager.js`

**Constructor**:new cc.ActionManager()

**Methods**

| Signature | Description |
| --- | --- |
| addAction(action: `cc.Action`, target: `cc.Node`, paused: `boolean`) → `any` | Adds an action with a target. |
| ctor() → `any` | — |
| getActionByTag(tag: `number`, target: `object`) → `cc.Action \| Null` | Gets an action given its tag an a target |
| numberOfRunningActionsInTarget(target: `object`) → `number` | Returns the numbers of actions that are running in a certain target. |
| pauseAllRunningActions() → `any[]` | Pauses all running actions, returning a list of targets whose actions were paused. |
| pauseTarget(target: `object`) → `any` | Pauses the target: all running actions and newly added actions will be paused. |
| purgeSharedManager() → `any` | purges the shared action manager. It releases the retained instance. |
| removeAction(action: `cc.Action`) → `any` | Removes an action given an action reference. |
| removeActionByTag(tag: `number`, target: `object`) → `any` | Removes an action given its tag and the target |
| removeAllActions() → `any` | Removes all actions from all the targets. |
| removeAllActionsFromTarget(target: `object`, forceDelete: `boolean`) → `any` | Removes all actions from a certain target. |
| resumeTarget(target: `object`) → `any` | Resumes the target. All queued actions will be resumed. |
| resumeTargets(targetsToResume: `any[]`) → `any` | Resume a set of targets (convenience function to reverse a pauseAllRunningActions call) |
| update(dt: `number`) → `any` | — |

## `cc.AffineTransform`

cc.AffineTransform class represent an affine transform matrix. It's composed basically by translation, rotation, scale transformations.

> Defined in `src/cocos2d/core/cocoa/CCAffineTransform.js`

**Constructor**:new cc.AffineTransform(a: `number`, b: `number`, c: `number`, d: `number`, tx: `number`, ty: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| a: `any` | — |
| b: `any` | — |
| c: `any` | — |
| d: `any` | — |
| tx: `any` | — |
| ty: `any` | — |

## `cc.Animation`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/sprites/CCAnimation.js`

**Constructor**:new cc.Animation(frames: `any[]`, delay: `number`, loops?: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| addSpriteFrame(frame: `cc.SpriteFrame`) → `any` | Adds a frame to a cc.Animation, the frame will be added with one "delay unit". |
| addSpriteFrameWithFile(fileName: `string`) → `any` | Adds a frame with an image filename. Internally it will create a cc.SpriteFrame and it will add it. The frame will be added with one "delay unit". |
| addSpriteFrameWithTexture(texture: `cc.Texture2D`, rect: `cc.Rect`) → `any` | Adds a frame with a texture and a rect. Internally it will create a cc.SpriteFrame and it will add it. The frame will be added with one "delay unit". |
| clone() → `cc.Animation` | Clone the current animation |
| copy(pZone: `any`) → `cc.Animation` | Clone the current animation |
| copyWithZone(pZone: `any`) → `cc.Animation` | Clone the current animation |
| ctor(frames: `any`, delay: `any`, loops: `any`) → `any` | — |
| getDelayPerUnit() → `number` | Returns delay in seconds of the "delay unit" |
| getDuration() → `number` | Returns duration in seconds of the whole animation. It is the result of totalDelayUnits \* delayPerUnit |
| getFrames() → `any[]` | Returns the array of animation frames |
| getLoops() → `number` | Returns how many times the animation is going to loop. 0 means animation is not animated. 1, animation is executed one time, ... |
| getRestoreOriginalFrame() → `boolean` | Returns whether or not it shall restore the original frame when the animation finishes |
| getTotalDelayUnits() → `number` | Returns total delay units of the cc.Animation. |
| initWithAnimationFrames(arrayOfAnimationFrames: `any[]`, delayPerUnit: `number`, loops?: `number`) → `any` | Initializes a cc.Animation with cc.AnimationFrame, do not call this method yourself, please pass parameters to constructor to initialize. |
| initWithSpriteFrames(frames: `any[]`, delay: `number`, loops?: `number`) → `any` | Initializes a cc.Animation with frames and a delay between frames, do not call this method yourself, please pass parameters to constructor to initialize. |
| setDelayPerUnit(delayPerUnit: `number`) → `any` | Sets delay in seconds of the "delay unit" |
| setFrames(frames: `any[]`) → `any` | Sets array of animation frames |
| setLoops(value: `number`) → `any` | Sets how many times the animation is going to loop. 0 means animation is not animated. 1, animation is executed one time, ... |
| setRestoreOriginalFrame(restOrigFrame: `boolean`) → `any` | Sets whether or not it shall restore the original frame when the animation finishes |

## `cc.animationCache`

> Defined in `src/cocos2d/core/sprites/CCAnimationCache.js`

**Methods**

| Signature | Description |
| --- | --- |
| addAnimation(animation: `cc.Animation`, name: `string`) → `any` | Adds a cc.Animation with a name. |
| addAnimations(plist: `string`) → `any` | — |
| getAnimation(name: `string`) → `cc.Animation` | — |
| removeAnimation(name: `string`) → `any` | Deletes a cc.Animation from the cache. |

## `cc.AnimationFrame`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/sprites/CCAnimation.js`

**Constructor**:new cc.AnimationFrame()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `AnimationFrame` | Create a new animation frame and copy all contents into it |
| copy(pZone: `any`) → `AnimationFrame` | Create a new animation frame and copy all contents into it |
| copyWithZone(pZone: `any`) → `AnimationFrame` | Create a new animation frame and copy all contents into it |
| ctor(spriteFrame: `any`, delayUnits: `any`, userInfo: `any`) → `any` | — |
| getDelayUnits() → `number` | Returns how many units of time the frame takes getter |
| getSpriteFrame() → `cc.SpriteFrame` | Returns sprite frame to be used |
| getUserInfo() → `object` | Returns the user custom information |
| initWithSpriteFrame(spriteFrame: `cc.SpriteFrame`, delayUnits: `number`, userInfo: `object`) → `any` | initializes the animation frame with a spriteframe, number of delay units and a notification user info |
| setDelayUnits(delayUnits: `any`) → `any` | Sets how many units of time the frame takes setter |
| setSpriteFrame(spriteFrame: `cc.SpriteFrame`) → `any` | Sets sprite frame to be used |
| setUserInfo(userInfo: `object`) → `any` | Sets the user custom information |

## `cc.AtlasNode`

cc.AtlasNode is a subclass of cc.Node, it knows how to render a TextureAtlas object.

> Inherits from `cc.Node` · Defined in `src/cocos2d/core/base-nodes/CCAtlasNode.js`

**Constructor**:new cc.AtlasNode(tile: `string`, tileWidth: `number`, tileHeight: `number`, itemsToRender: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| color: `cc.Color` | — |
| opacity: `any` | — |
| quadsToDraw: `number` | Number of quads to draw |
| texture: `cc.Texture2D` | Current used texture |
| textureAtlas: `cc.TextureAtlas` | Texture atlas for cc.AtlasNode |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(tile?: `any`, tileWidth?: `any`, tileHeight?: `any`, itemsToRender?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getBlendFunc() → `cc.BlendFunc` | Get node's blend function |
| getColor() → `cc.Color` | Get color value of the atlas node |
| getQuadsToDraw() → `number` | Get the number of quads to be rendered |
| getTexture() → `cc.Texture2D` | Get the current texture |
| getTextureAtlas() → `cc.TextureAtlas` | Get the atlas texture |
| initWithTexture(texture: `cc.Texture2D`, tileWidth: `number`, tileHeight: `number`, itemsToRender: `number`) → `boolean` | Initializes an CCAtlasNode with an atlas texture, the width, the height of each tile and the quantity of tiles to render |
| initWithTileFile(tile: `string`, tileWidth: `number`, tileHeight: `number`, itemsToRender: `number`) → `boolean` | Initializes an cc.AtlasNode object with an atlas texture file name, the width, the height of each tile and the quantity of tiles to render |
| isOpacityModifyRGB() → `boolean` | Get whether color should be changed with the opacity value |
| setBlendFunc(src: `number \| cc.BlendFunc`, dst: `number`) → `any` | Set node's blend function |
| setColor(color: `cc.Color`) → `any` | Set node's color |
| setOpacity(opacity: `number`) → `any` | Set node's opacity |
| setOpacityModifyRGB(value: `boolean`) → `any` | Set whether color should be changed with the opacity value, |
| setQuadsToDraw(quadsToDraw: `number`) → `any` | Set the number of quads to be rendered |
| setTexture(texture: `cc.Texture2D`) → `any` | Replace the current texture with a new one |
| setTextureAtlas(value: `cc.TextureAtlas`) → `any` | Set the atlas texture |
| updateAtlasValues() → `any` | Updates the Atlas (indexed vertex array). |

## `cc.BakeSprite`

cc.BakeSprite is a type of sprite that will be cached.

> Inherits from `cc.Sprite` · Defined in `src/cocos2d/core/sprites/CCBakeSprite.js`

**Constructor**:new cc.BakeSprite()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| getCacheCanvas() → `any` | — |
| getCacheContext() → `any` | — |
| resetCanvasSize(sizeOrWidth: `cc.Size \| number`, height?: `number`) → `any` | reset the cache canvas size |

## `cc.BlendFunc`

Blend Function used for textures

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.BlendFunc(src1: `number`, dst1: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| dst: `any` | — |
| src: `any` | — |

## `cc.Class`

The base Class implementation (does nothing)

> Defined in `src/cocos2d/core/platform/CCClass.js`

**Constructor**:new cc.Class()

## `cc.Color`

Color class, please use cc.color() to construct a color

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.Color(r: `number`, g: `number`, b: `number`, a: `number`)

## `cc.configuration`

cc.configuration is a singleton object which contains some openGL variables

> Defined in `src/cocos2d/core/CCConfiguration.js`

**Methods**

| Signature | Description |
| --- | --- |
| checkForGLExtension(searchName: `string`) → `any` | returns whether or not an OpenGL is supported |
| dumpInfo() → `any` | Dumps the current configuration on the console |
| gatherGPUInfo() → `any` | gathers OpenGL / GPU information |
| getMaxModelviewStackDepth() → `number` | OpenGL Max Modelview Stack Depth. |
| getMaxTextureSize() → `number` | OpenGL Max texture size. |
| getMaxTextureUnits() → `number` | returns the maximum texture units |
| getValue(key: `string`, default_value?: `string \| Bool \| number \| any`) → `string \| Bool \| number \| any` | Returns the value of a given key. If the key is not found, it will return the default value |
| loadConfigFile(url: `string`) → `any` | Loads a config file. If the keys are already present, then they are going to be replaced. Otherwise the new keys are added. |
| setValue(key: `string`, value: `string \| Bool \| number \| any`) → `any` | Sets a new key/value pair in the configuration dictionary |
| supportsATITC() → `boolean` | Whether or not ATITC Texture Compressed is supported |
| supportsBGRA8888() → `boolean` | Whether or not BGRA8888 textures are supported. |
| supportsDiscardFramebuffer() → `boolean` | Whether or not glDiscardFramebufferEXT is supported |
| supportsETC() → `boolean` | Whether or not ETC Texture Compressed is supported |
| supportsNPOT() → `boolean` | Whether or not the GPU supports NPOT (Non Power Of Two) textures. |
| supportsPVRTC() → `boolean` | Whether or not PVR Texture Compressed is supported |
| supportsS3TC() → `boolean` | Whether or not S3TC Texture Compressed is supported |
| supportsShareableVAO() → `boolean` | Whether or not shareable VAOs are supported. |

## `cc.ContainerStrategy`

cc.ContainerStrategy class is the root strategy class of container's scale strategy,

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/platform/CCEGLView.js`

**Constructor**:new cc.ContainerStrategy()

**Methods**

| Signature | Description |
| --- | --- |
| apply(view: `cc.view`, designedResolution: `cc.Size`) → `any` | Function to apply this strategy |
| postApply(view: `cc.view`) → `any` | Manipulation after applying the strategy |
| preApply(view: `cc.view`) → `any` | Manipulation before appling the strategy |

## `cc.ContentStrategy`

cc.ContentStrategy class is the root strategy class of content's scale strategy,

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/platform/CCEGLView.js`

**Constructor**:new cc.ContentStrategy()

**Methods**

| Signature | Description |
| --- | --- |
| apply(view: `cc.view`, designedResolution: `cc.Size`) → `object` | Function to apply this strategy |
| postApply(view: `cc.view`) → `any` | Manipulation after applying the strategy |
| preApply(view: `cc.view`) → `any` | Manipulation before applying the strategy |

## `cc.Director`

> Defined in `src/cocos2d/core/CCDirector.js`

**Constructor**:new cc.Director()

**Methods**

| Signature | Description |
| --- | --- |
| calculateDeltaTime() → `any` | calculates delta time since last time it was called |
| convertToGL(uiPoint: `cc.Point`) → `cc.Point` | Converts a view coordinate to an WebGL coordinate |
| convertToUI(glPoint: `cc.Point`) → `cc.Point` | Converts an WebGL coordinate to a view coordinate |
| ctor() → `any` | — |
| drawScene() → `any` | Draw the scene. This method is called every frame. Don't call it manually. |
| end() → `any` | End the life of director in the next frame |
| getActionManager() → `cc.ActionManager` | Returns the cc.ActionManager associated with this director |
| getAnimationInterval() → `number` | Returns the FPS value |
| getContentScaleFactor() → `number` | Returns the size in pixels of the surface. It could be different than the screen size. |
| getDelegate() → `cc.DirectorDelegate` | Returns the cc.director delegate. |
| getDeltaTime() → `number` | Returns the delta time since last frame |
| getNotificationNode() → `cc.Node` | This object will be visited after the main scene is visited. |
| getOpenGLView() → `cc.view` | Get the CCEGLView, where everything is rendered. |
| getProjection() → `number` | Sets an OpenGL projection. |
| getRunningScene() → `cc.Scene` | Returns current running Scene. Director can only run one Scene at the time |
| getScheduler() → `cc.Scheduler` | Returns the cc.Scheduler associated with this director |
| getSecondsPerFrame() → `number` | Returns seconds per frame |
| getTotalFrames() → `number` | Returns how many frames were called since the director started |
| getVisibleOrigin() → `cc.Point` | Returns the visible origin of the running scene |
| getVisibleSize() → `cc.Size` | Returns the visible size of the running scene |
| getWinSize() → `cc.Size` | Returns the size of the WebGL view in points. |
| getWinSizeInPixels() → `cc.Size` | Returns the size of the OpenGL view in pixels. |
| getZEye() → `number` | Returns the z eye, only available in WebGL mode |
| init() → `any` | — |
| isDisplayStats() → `boolean` | Returns whether or not to display the FPS informations |
| isNextDeltaTimeZero() → `boolean` | Returns whether next delta time equals to zero |
| isPaused() → `boolean` | Returns whether or not the Director is paused |
| isSendCleanupToScene() → `boolean` | Returns whether or not the replaced scene will receive the cleanup message. |
| mainLoop() → `any` | Run main loop of director |
| pause() → `any` | Pause the director's ticker |
| popScene() → `any` | Pops out a scene from the queue. |
| popToRootScene() → `any` | Pops out all scenes from the queue until the root scene in the queue. |
| popToSceneStackLevel(level: `number`) → `any` | Pops out all scenes from the queue until it reaches "level". |
| purgeCachedData() → `any` | Removes cached all cocos2d cached data. It will purge the cc.textureCache, cc.spriteFrameCache, cc.animationCache |
| purgeDirector() → `any` | Purge the cc.director itself, including unschedule all schedule, remove all event listeners, clean up and exit the running scene, stops all animations, clear cached data. |
| pushScene(scene: `cc.Scene`) → `any` | Suspends the execution of the running scene, pushing it on the stack of suspended scenes. |
| resume() → `any` | Resume director after pause, if the current scene is not paused, nothing will happen. |
| runScene(scene: `cc.Scene`) → `any` | Run a scene. Replaces the running scene with a new one or enter the first scene. |
| setActionManager(actionManager: `cc.ActionManager`) → `any` | Sets the cc.ActionManager associated with this director |
| setAlphaBlending(on: `boolean`) → `any` | Enables/disables OpenGL alpha blending. |
| setAnimationInterval(value: `number`) → `any` | Sets animation interval |
| setClearColor(clearColor: `cc.Color`) → `any` | set color for clear screen. |
| setContentScaleFactor(scaleFactor: `number`) → `any` | The size in pixels of the surface. It could be different than the screen size. |
| setDefaultValues() → `any` | Sets the default values based on the CCConfiguration info |
| setDelegate(delegate: `any`) → `cc.DirectorDelegate` | Sets the cc.director delegate. It shall implement the CCDirectorDelegate protocol |
| setDepthTest(on: `boolean`) → `any` | Enables or disables WebGL depth test. |
| setDisplayStats(displayStats: `boolean`) → `any` | Sets whether display the FPS on the bottom-left corner |
| setNextDeltaTimeZero(nextDeltaTimeZero: `boolean`) → `any` | Sets whether next delta time equals to zero |
| setNextScene() → `any` | Starts the registered next scene |
| setNotificationNode(node: `cc.Node`) → `any` | Sets Notification Node |
| setOpenGLView(openGLView: `cc.view`) → `any` | Sets the view, where everything is rendered, do not call this function. |
| setProjection(projection: `number`) → `any` | Sets an OpenGL projection. |
| setScheduler(scheduler: `cc.Scheduler`) → `any` | Sets the cc.Scheduler associated with this director |
| setViewport() → `any` | Update the view port. |
| startAnimation() → `any` | Starts Animation |
| stopAnimation() → `any` | Stops animation |

## `cc.DirectorDelegate`

OpenGL projection protocol

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/CCDirectorWebGL.js`

**Constructor**:new cc.DirectorDelegate()

**Methods**

| Signature | Description |
| --- | --- |
| updateProjection() → `any` | Called by CCDirector when the projection is updated, and "custom" projection is used |

## `cc.DisplayLinkDirector`

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

> Defined in `src/cocos2d/core/CCDirector.js`

**Constructor**:new cc.DisplayLinkDirector()

**Methods**

| Signature | Description |
| --- | --- |
| mainLoop() → `any` | — |
| setAnimationInterval(value: `any`) → `any` | — |
| startAnimation() → `any` | — |
| stopAnimation() → `any` | — |

## `cc.DrawingPrimitiveCanvas`

Canvas of DrawingPrimitive implement version use for canvasMode

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/CCDrawingPrimitivesCanvas.js`

**Constructor**:new cc.DrawingPrimitiveCanvas(renderContext: `CanvasRenderingContext2D`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(renderContext: `cc.CanvasContextWrapper`) → `any` | Constructor of cc.DrawingPrimitiveCanvas |
| drawCardinalSpline(config: `any[]`, tension: `number`, segments: `number`) → `any` | draw a cardinal spline path |
| drawCatmullRom(points: `any[]`, segments: `number`) → `any` | draw a CatmullRom curve |
| drawCircle(center: `cc.Point`, radius: `number`, angle: `number`, segments: `number`, drawLineToCenter?: `boolean`) → `any` | draws a circle given the center, radius and number of segments. |
| drawColorBall(ctx: `cc.CanvasContextWrapper`, radius: `number`, color: `cc.Color`) → `any` | draw a color ball |
| drawCubicBezier(origin: `cc.Point`, control1: `cc.Point`, control2: `cc.Point`, destination: `cc.Point`, segments: `number`) → `any` | draws a cubic bezier path |
| drawImage(image: `HTMLImageElement \| HTMLCanvasElement`, sourcePoint: `cc.Point`, sourceSize: `cc.Size`, destPoint: `cc.Point`, destSize: `cc.Size`) → `any` | draw an image |
| drawLine(origin: `cc.Point`, destination: `cc.Point`) → `any` | draws a line given the origin and destination point measured in points |
| drawPoint(point: `cc.Point`, size: `number`) → `any` | draws a point given x and y coordinate measured in points |
| drawPoints(points: `any[]`, numberOfPoints: `number`, size: `number`) → `any` | draws an array of points. |
| drawPoly(vertices: `any[]`, numOfVertices: `number`, closePolygon: `boolean`, fill?: `boolean`) → `any` | draws a polygon given a pointer to cc.Point coordinates and the number of vertices measured in points. |
| drawQuadBezier(origin: `cc.Point`, control: `cc.Point`, destination: `cc.Point`, segments: `number`) → `any` | draws a quad bezier path |
| drawRect(origin: `cc.Point`, destination: `cc.Point`) → `any` | draws a rectangle given the origin and destination point measured in points. |
| drawSolidPoly(polygons: `any[]`, numberOfPoints: `number`, color: `cc.Color`) → `any` | draws a solid polygon given a pointer to CGPoint coordinates, the number of vertices measured in points, and a color. |
| drawSolidRect(origin: `cc.Point`, destination: `cc.Point`, color: `cc.Color`) → `any` | draws a solid rectangle given the origin and destination point measured in points. |
| drawStar(ctx: `cc.CanvasContextWrapper`, radius: `number`, color: `cc.Color`) → `any` | draw a star |
| fillText(strText: `string`, x: `number`, y: `number`) → `any` | fill text |
| setDrawColor(r: `number`, g: `number`, b: `number`, a: `number`) → `any` | set the drawing color with 4 unsigned bytes |
| setLineWidth(width: `number`) → `any` | set the line width. Default 1. |
| setPointSize(pointSize: `number`) → `any` | set the point size in points. Default 1. |

## `cc.DrawingPrimitiveWebGL`

Canvas of DrawingPrimitive implement version use for WebGlMode

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/CCDrawingPrimitivesWebGL.js`

**Constructor**:new cc.DrawingPrimitiveWebGL()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(ctx: `ctx`) → `any` | contructor of cc.DrawingPrimitiveWebGL |
| drawCardinalSpline(config: `any[]`, tension: `number`, segments: `number`) → `any` | draw a cardinal spline path |
| drawCatmullRom(points: `any[]`, segments: `number`) → `any` | draw a catmull rom line |
| drawCircle(center: `cc.Point`, radius: `number`, angle: `number`, segments: `number`, drawLineToCenter: `boolean`) → `any` | draws a circle given the center, radius and number of segments. |
| drawCubicBezier(origin: `cc.Point`, control1: `cc.Point`, control2: `cc.Point`, destination: `cc.Point`, segments: `number`) → `any` | draws a cubic bezier path |
| drawInit() → `any` | initlialize context |
| drawLine(origin: `cc.Point`, destination: `cc.Point`) → `any` | draws a line given the origin and destination point measured in points |
| drawPoint(point: `cc.Point`) → `any` | draws a point given x and y coordinate measured in points |
| drawPoints(points: `any[]`, numberOfPoints: `number`) → `any` | draws an array of points. |
| drawPoly(vertices: `any[]`, numOfVertices: `number`, closePolygon: `boolean`) → `any` | draws a polygon given a pointer to cc.Point coordiantes and the number of vertices measured in points. |
| drawQuadBezier(origin: `cc.Point`, control: `cc.Point`, destination: `cc.Point`, segments: `number`) → `any` | draws a quad bezier path |
| drawRect(origin: `cc.Point`, destination: `cc.Point`) → `any` | draws a rectangle given the origin and destination point measured in points. |
| drawSolidPoly(poli: `any[]`, numberOfPoints: `number`, color: `cc.Color`) → `any` | draws a solid polygon given a pointer to CGPoint coordiantes, the number of vertices measured in points, and a color. |
| drawSolidRect(origin: `cc.Point`, destination: `cc.Point`, color: `cc.Color`) → `any` | draws a solid rectangle given the origin and destination point measured in points. |
| lazy_init() → `any` | — |
| setDrawColor(r: `number`, g: `number`, b: `number`, a: `number`) → `any` | set the drawing color with 4 unsigned bytes |
| setLineWidth(width: `number`) → `any` | set the line width. Default 1. |
| setPointSize(pointSize: `number`) → `any` | set the point size in points. Default 1. |

## `cc.EGLView`

cc.view is the singleton object which represents the game window.

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/platform/CCEGLView.js`

**Constructor**:new cc.EGLView()

**Methods**

| Signature | Description |
| --- | --- |
| adjustViewPort(enabled: `boolean`) → `any` | Sets whether the engine modify the "viewport" meta in your web page. |
| canSetContentScaleFactor() → `boolean` | Returns whether developer can set content's scale factor. |
| centerWindow() → `any` | Empty function, kept for V3.13 API compatibility. |
| convertToLocationInView(tx: `number`, ty: `number`, relatedPos: `any`) → `cc.Point` | Returns the real location in view for a translation based on a related position |
| ctor() → `any` | Constructor of cc.EGLView |
| enableAutoFullScreen(enabled: `boolean`) → `any` | If enabled, the application will try automatically to enter full screen mode on mobile devices |
| enableRetina(enabled: `boolean`) → `any` | Retina support is enabled by default for Apple device but disabled for other devices, |
| end() → `any` | Force destroying EGL view, subclass must implement this method. |
| getCanvasSize() → `cc.Size` | Returns the canvas size of the view. |
| getContentTranslateLeftTop() → `cc.Size \| any` | Returns the resolution translate on EGLView |
| getDesignResolutionSize() → `cc.Size` | Returns the designed size for the view. |
| getDevicePixelRatio() → `number` | Returns device pixel ratio for retina display. |
| getFrameSize() → `cc.Size` | Returns the frame size of the view. |
| getResolutionPolicy() → `cc.ResolutionPolicy` | Returns the current resolution policy |
| getScaleX() → `number` | Returns scale factor of the horizontal direction (X axis). |
| getScaleY() → `number` | Returns scale factor of the vertical direction (Y axis). |
| getScissorRect() → `cc.Rect` | Returns the current scissor rectangle |
| getTargetDensityDPI() → `string` | Returns the current target-densitydpi value of cc.view. |
| getViewName() → `string` | Returns the name of the view |
| getViewPortRect() → `cc.Rect` | Returns the view port rectangle. |
| getVisibleOrigin() → `cc.Point` | Returns the visible origin of the view port. |
| getVisibleOriginInPixel() → `cc.Point` | Returns the visible origin of the view port. |
| getVisibleSize() → `cc.Size` | Returns the visible area size of the view port. |
| getVisibleSizeInPixel() → `cc.Size` | Returns the visible area size of the view port. |
| initialize() → `any` | — |
| isAutoFullScreenEnabled() → `boolean` | Check whether auto full screen is enabled. |
| isOpenGLReady() → `boolean` | Get whether render system is ready(no matter opengl or canvas), |
| isRetinaEnabled() → `boolean` | Check whether retina display is enabled. |
| isScissorEnabled() → `boolean` | Returns whether GL_SCISSOR_TEST is enable |
| resizeWithBrowserSize(enabled: `boolean`) → `any` | Sets whether resize canvas automatically when browser's size changed. |
| setContentTranslateLeftTop(offsetLeft: `number`, offsetTop: `number`) → `any` | Sets the resolution translate on EGLView |
| setDesignResolutionSize(width: `number`, height: `number`, resolutionPolicy: `cc.ResolutionPolicy \| number`) → `any` | Sets the resolution policy with designed view size in points. |
| setDocumentPixelWidth(width: `any`) → `any` | — |
| setFrameSize(width: `number`, height: `number`) → `any` | On native, it sets the frame size of view. |
| setFrameZoomFactor(zoomFactor: `any`) → `any` | — |
| setIMEKeyboardState(isOpen: `boolean`) → `any` | Open or close IME keyboard , subclass must implement this method. |
| setOrientation(orientation: `number`) → `any` | Sets the orientation of the game, it can be landscape, portrait or auto. |
| setRealPixelResolution(width: `number`, height: `number`, resolutionPolicy: `cc.ResolutionPolicy \| number`) → `any` | Sets the document body to desired pixel resolution and fit the game content to it. |
| setResizeCallback(callback: `Function \| null`) → `any` | Sets the callback function for cc.view's resize action, |
| setResolutionPolicy(resolutionPolicy: `cc.ResolutionPolicy \| number`) → `any` | Sets the current resolution policy |
| setScissorInPoints(x: `number`, y: `number`, w: `number`, h: `number`) → `any` | Sets Scissor rectangle with points. |
| setTargetDensityDPI(densityDPI: `string`) → `any` | — |
| setViewName(viewName: `string`) → `any` | Sets the name of the view |
| setViewPortInPoints(x: `number`, y: `number`, w: `number`, h: `number`) → `any` | Sets view port rectangle with points. |
| swapBuffers() → `any` | Exchanges the front and back buffers, subclass must implement this method. |

## `cc.Event`

Base class of all kinds of events.

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/event-manager/CCEvent.js`

**Constructor**:new cc.Event()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(type: `any`) → `any` | — |
| getCurrentTarget() → `cc.Node` | — |
| getType() → `number` | Gets the event type |
| isStopped() → `boolean` | Checks whether the event has been stopped |
| stopPropagation() → `any` | Stops propagation for current event |

## `cc.EventAcceleration`

The acceleration event

> Inherits from `cc.Event` · Defined in `src/cocos2d/core/event-manager/CCEventExtension.js`

**Constructor**:new cc.EventAcceleration()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(acc: `any`) → `any` | — |

## `cc.EventCustom`

The Custom event

> Inherits from `cc.Event` · Defined in `src/cocos2d/core/event-manager/CCEvent.js`

**Constructor**:new cc.EventCustom()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(eventName: `any`) → `any` | — |
| getEventName() → `string` | Gets event name |
| getUserData() → `*` | Gets user data |
| setUserData(data: `*`) → `any` | Sets user data |

## `cc.EventFocus`

Focus change event for UI widget

> Inherits from `cc.Event` · Defined in `src/cocos2d/core/event-manager/CCEvent.js`

**Constructor**:new cc.EventFocus()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(widgetLoseFocus?: `any`, widgetGetFocus?: `any`) → `any` | — |

## `cc.EventKeyboard`

The keyboard event

> Inherits from `cc.Event` · Defined in `src/cocos2d/core/event-manager/CCEventExtension.js`

**Constructor**:new cc.EventKeyboard()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(keyCode?: `any`, isPressed?: `any`) → `any` | — |

## `cc.EventListener`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/event-manager/CCEventListener.js`

**Constructor**:new cc.EventListener()

**Methods**

| Signature | Description |
| --- | --- |
| checkAvailable() → `boolean` | Checks whether the listener is available. |
| clone() → `cc.EventListener` | Clones the listener, its subclasses have to override this method. |
| ctor(type: `number`, listenerID: `string`, callback: `function`) → `any` | Initializes event with type and callback function |
| isEnabled() → `boolean` | Checks whether the listener is enabled |
| setEnabled(enabled: `boolean`) → `any` | Enables or disables the listener |

## `cc.eventManager`

> Defined in `src/cocos2d/core/event-manager/CCEventManager.js`

**Methods**

| Signature | Description |
| --- | --- |
| addCustomListener(eventName: `string`, callback: `function`, target: `any`) → `cc.EventListener` | Adds a Custom event listener. It will use a fixed priority of 1. |
| addListener(listener: `cc.EventListener \| any`, nodeOrPriority: `cc.Node \| number`) → `cc.EventListener` | — |
| dispatchCustomEvent(eventName: `string`, optionalUserData: `*`) → `any` | Dispatches a Custom Event with a event name an optional user data |
| dispatchEvent(event: `cc.Event`) → `any` | Dispatches the event, also removes all EventListeners marked for deletion from the event dispatcher list. |
| frameUpdateListeners() → `any` | — |
| isEnabled() → `boolean` | Checks whether dispatching events is enabled |
| pauseTarget(node: `cc.Node`, recursive?: `boolean`) → `any` | Pauses all listeners which are associated the specified target. |
| removeAllListeners() → `any` | Removes all listeners |
| removeCustomListeners(customEventName: `string`) → `any` | Removes all custom listeners with the same event name |
| removeListener(listener: `cc.EventListener`) → `any` | Remove a listener |
| removeListeners(listenerType: `number \| cc.Node`, recursive?: `boolean`) → `any` | Removes all listeners with the same event listener type or removes all listeners of a node |
| resumeTarget(node: `cc.Node`, recursive?: `boolean`) → `any` | Resumes all listeners which are associated the specified target. |
| setEnabled(enabled: `boolean`) → `any` | Whether to enable dispatching events |
| setPriority(listener: `cc.EventListener`, fixedPriority: `number`) → `any` | Sets listener's priority with fixed value. |

## `cc.EventMouse`

The mouse event

> Inherits from `cc.Event` · Defined in `src/cocos2d/core/event-manager/CCEvent.js`

**Constructor**:new cc.EventMouse()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(eventType: `any`) → `any` | — |
| getButton() → `number` | Returns mouse button |
| getDelta() → `cc.Point` | Returns the delta distance from the previous location to current location |
| getDeltaX() → `number` | Returns the X axis delta distance from the previous location to current location |
| getDeltaY() → `number` | Returns the Y axis delta distance from the previous location to current location |
| getLocation() → `cc.Point` | Returns cursor location |
| getLocationInView() → `cc.Point` | Returns the current cursor location in screen coordinates |
| getLocationX() → `number` | Returns location X axis data |
| getLocationY() → `number` | Returns location Y axis data |
| getScrollX() → `number` | Returns the x axis scroll value |
| getScrollY() → `number` | Returns the y axis scroll value |
| setButton(button: `number`) → `any` | Sets mouse button |
| setLocation(x: `number`, y: `number`) → `any` | Sets cursor location |
| setScrollData(scrollX: `number`, scrollY: `number`) → `any` | Sets scroll data |

## `cc.EventTouch`

The touch event

> Inherits from `cc.Event` · Defined in `src/cocos2d/core/event-manager/CCEvent.js`

**Constructor**:new cc.EventTouch()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(widgetLoseFocus?: `any`, widgetGetFocus?: `any`) → `any` | Constructor function. |
| getEventCode() → `number` | Returns event code |
| getTouches() → `any[]` | Returns touches of event |

## `cc.FontDefinition`

Common usage:

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.FontDefinition(properties: `any`)

## `cc.HashElement`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/CCActionManager.js`

**Constructor**:new cc.HashElement()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Constructor of cc.HashElement. |

## `cc.inputManager`

> Defined in `src/cocos2d/core/platform/CCInputManager.js`

**Methods**

| Signature | Description |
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

cc.LabelTTF is a subclass of cc.TextureNode that knows how to render text labels with system font or a ttf font file

> Inherits from `cc.Sprite` · Defined in `src/cocos2d/core/labelttf/CCLabelTTF.js`

**Constructor**:new cc.LabelTTF(text: `string`, fontName?: `string \| cc.FontDefinition`, fontSize?: `number`, dimensions?: `cc.Size`, hAlignment?: `number`, vAlignment?: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| boundingHeight: `number` | Height of the bounding box of label, the real content height is limited by boundingHeight |
| boundingSize: `cc.Size` | — |
| boundingWidth: `number` | Width of the bounding box of label, the real content width is limited by boundingWidth |
| color: `cc.Color` | — |
| fillStyle: `cc.Color` | The fill color |
| font: `string` | The label font with a style string: e.g. "18px Verdana" |
| fontName: `string` | Font name of label |
| fontSize: `number` | Font size of label |
| lineWidth: `number` | The line width for stroke |
| opacity: `number` | — |
| shadowBlur: `number` | The blur size of shadow |
| shadowOffset: `any` | — |
| shadowOffsetX: `number` | The x axis offset of shadow |
| shadowOffsetY: `number` | The y axis offset of shadow |
| shadowOpacity: `number` | The opacity of shadow |
| string: `string` | Content string of label |
| strokeStyle: `cc.Color` | The stroke color |
| textAlign: `number` | Horizontal Alignment of label: cc.TEXT_ALIGNMENT_LEFT\|cc.TEXT_ALIGNMENT_CENTER\|cc.TEXT_ALIGNMENT_RIGHT |
| verticalAlign: `number` | Vertical Alignment of label: cc.VERTICAL_TEXT_ALIGNMENT_TOP\|cc.VERTICAL_TEXT_ALIGNMENT_CENTER\|cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(text?: `any`, fontName?: `any`, fontSize?: `any`, dimensions?: `any`, hAlignment?: `any`, vAlignment?: `any`) → `any` | — |
| description() → `any` | — |
| disableShadow() → `any` | Disable shadow rendering |
| disableStroke() → `any` | Disable label stroke |
| enableShadow(a: `cc.Color \| number`, b: `cc.Size \| number`, c: `number`, d: `null \| number`) → `any` | Enable or disable shadow for the label |
| enableStroke(strokeColor: `cc.Color`, strokeSize: `number`) → `any` | Enable label stroke with stroke parameters |
| getContentSize() → `cc.Size` | Returns the actual content size of the label, the content size is the real size that the label occupied while dimension is the outer bounding box of the label. |
| getDimensions() → `cc.Size` | Returns the dimensions of cc.LabelTTF, the dimension is the maximum size of the label, set it so that label will automatically change lines when necessary. |
| getFontName() → `string` | Returns font name of cc.LabelTTF |
| getFontSize() → `number` | Returns font size of cc.LabelTTF |
| getHorizontalAlignment() → `cc.TEXT_ALIGNMENT_LEFT \| cc.TEXT_ALIGNMENT_CENTER \| cc.TEXT_ALIGNMENT_RIGHT` | Returns Horizontal Alignment of cc.LabelTTF |
| getLineHeight() → `any` | — |
| getScale() → `number` | Returns the scale factor of the node. |
| getScaleX() → `number` | Returns the scale factor on X axis of this node |
| getScaleY() → `number` | Returns the scale factor on Y axis of this node |
| getString() → `string` | Returns the text of the label |
| getTextDefinition() → `cc.FontDefinition` | Extract the text definition used by this label |
| getVerticalAlignment() → `cc.VERTICAL_TEXT_ALIGNMENT_TOP \| cc.VERTICAL_TEXT_ALIGNMENT_CENTER \| cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM` | Returns Vertical Alignment of cc.LabelTTF |
| init() → `any` | — |
| initWithString(label: `string`, fontName: `string`, fontSize: `number`, dimensions?: `cc.Size`, hAlignment?: `number`, vAlignment?: `number`) → `boolean` | Initializes the cc.LabelTTF with a font name, alignment, dimension and font size, do not call it by yourself, |
| initWithStringAndTextDefinition(text: `string`, textDefinition: `cc.FontDefinition`) → `boolean` | Initializes the CCLabelTTF with a font name, alignment, dimension and font size, do not call it by yourself, you should pass the correct arguments in constructor to initialize the label. |
| setDimensions(dim: `cc.Size \| number`, height?: `number`) → `any` | Set Dimensions of cc.LabelTTF, the dimension is the maximum size of the label, set it so that label will automatically change lines when necessary. |
| setDrawMode(onCacheMode: `boolean`) → `any` | set Target to draw on |
| setFontFillColor(fillColor: `cc.Color`) → `any` | Sets the text fill color |
| setFontName(fontName: `string`) → `any` | Sets font name of cc.LabelTTF |
| setFontSize(fontSize: `number`) → `any` | Sets font size of cc.LabelTTF |
| setHorizontalAlignment(alignment: `cc.TEXT_ALIGNMENT_LEFT \| cc.TEXT_ALIGNMENT_CENTER \| cc.TEXT_ALIGNMENT_RIGHT`) → `any` | Sets Horizontal Alignment of cc.LabelTTF |
| setLineHeight(lineHeight: `any`) → `any` | — |
| setScale(scale: `number`, scaleY?: `number`) → `any` | Sets the scale factor of the node. 1.0 is the default scale factor. This function can modify the X and Y scale at the same time. |
| setScaleX(newScaleX: `number`) → `any` | — |
| setScaleY(newScaleY: `number`) → `any` | — |
| setString(text: `string`) → `any` | Changes the text content of the label |
| setTextDefinition(theDefinition: `cc.FontDefinition`) → `any` | Sets the text definition used by this label |
| setTextureRect(rect?: `any`, rotated?: `any`, untrimmedSize?: `any`) → `any` | — |
| setVerticalAlignment(verticalAlignment: `cc.VERTICAL_TEXT_ALIGNMENT_TOP \| cc.VERTICAL_TEXT_ALIGNMENT_CENTER \| cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM`) → `any` | Sets Vertical Alignment of cc.LabelTTF |

## `cc.Layer`

cc.Layer is a subclass of cc.Node that implements the TouchEventsDelegate protocol.

> Inherits from `cc.Node` · Defined in `src/cocos2d/core/layers/CCLayer.js`

**Constructor**:new cc.Layer()

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child?: `any`, localZOrder?: `any`, tag?: `any`) → `any` | — |
| bake() → `any` | Sets the layer to cache all of children to a bake sprite, and draw itself by bake sprite. recommend using it in UI. |
| ctor() → `any` | Constructor of cc.Layer, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| isBaked() → `boolean` | Determines if the layer is baked. |
| unbake() → `any` | Cancel the layer to cache all of children to a bake sprite. |
| visit(parent?: `any`) → `any` | — |

## `cc.LayerColor`

> Inherits from `cc.Layer` · Defined in `src/cocos2d/core/layers/CCLayer.js`

**Constructor**:new cc.LayerColor(color?: `cc.Color`, width?: `number`, height?: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| changeHeight(h: `number`) → `any` | change height in Points **Deprecated**:since v3.0 please use setContentSize instead |
| changeWidth(w: `number`) → `any` | Changes width in Points **Deprecated**:since v3.0 please use setContentSize instead |
| changeWidthAndHeight(w: `number`, h: `number`) → `any` | Changes width and height **Deprecated**:since v3.0 please use setContentSize instead |
| ctor(color?: `any`, width?: `any`, height?: `any`) → `any` | Constructor of cc.LayerColor |
| getBlendFunc() → `cc.BlendFunc` | Returns the blend function |
| init(color?: `any`, width?: `any`, height?: `any`) → `any` | Initialization of the layer, please do not call this function by yourself, you should pass the parameters to constructor to initialize a layer |
| isOpacityModifyRGB() → `any` | — |
| setBlendFunc(src: `number \| cc.BlendFunc`, dst?: `number`) → `any` | Sets the blend func, you can pass either a cc.BlendFunc object or source and destination value separately |
| setOpacityModifyRGB(value?: `any`) → `any` | — |
| visit(parent: `any`) → `any` | — |

## `cc.LayerGradient`

> Inherits from `cc.LayerColor` · Defined in `src/cocos2d/core/layers/CCLayer.js`

**Constructor**:new cc.LayerGradient(start: `cc.Color`, end: `cc.Color`, v?: `cc.Point`)

**Properties**

| Signature | Description |
| --- | --- |
| colorStops: `any[]` | — |
| compressedInterpolation: `number` | Indicate whether or not the interpolation will be compressed |
| endColor: `cc.Color` | End color of the color gradient |
| endOpacity: `number` | End opacity of the color gradient |
| height: `any` | — |
| startColor: `cc.Color` | Start color of the color gradient |
| startOpacity: `number` | Start opacity of the color gradient |
| vector: `number` | Direction vector of the color gradient |
| width: `any` | — |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(start?: `any`, end?: `any`, v?: `any`, stops?: `any`) → `any` | Constructor of cc.LayerGradient |
| getColorStops() → `any[]` | Return an array of Object representing a colorStop for the gradient, if no stops was specified |
| getEndColor() → `cc.Color` | Returns the end color |
| getEndOpacity() → `number` | Returns the end gradient opacity |
| getStartColor() → `cc.Color` | Returns the starting color |
| getStartOpacity() → `number` | Returns the starting gradient opacity |
| getVector() → `cc.Point` | Returns the direction vector of the gradient |
| init(start?: `any`, end?: `any`, v?: `any`, stops?: `any`) → `any` | Initialization of the layer, please do not call this function by yourself, you should pass the parameters to constructor to initialize a layer |
| isCompressedInterpolation() → `boolean` | Returns whether compressed interpolation is enabled |
| setColorStops(colorStops: `any`) → `any` | Set the colorStops to create the gradient using multiple point & color |
| setCompressedInterpolation(compress: `boolean`) → `any` | Sets whether compressed interpolation is enabled |
| setContentSize(size: `cc.Size \| number`, height?: `number`) → `any` | Sets the untransformed size of the LayerGradient. |
| setEndColor(color: `cc.Color`) → `any` | Sets the end gradient color |
| setEndOpacity(o: `number`) → `any` | Sets the end gradient opacity |
| setStartColor(color: `cc.Color`) → `any` | Sets the starting color |
| setStartOpacity(o: `number`) → `any` | Sets starting gradient opacity |
| setVector(Var: `cc.Point`) → `any` | Sets the direction vector of the gradient |

## `cc.LayerMultiplex`

CCMultipleLayer is a CCLayer with the ability to multiplex it's children.

> Inherits from `cc.Layer` · Defined in `src/cocos2d/core/layers/CCLayer.js`

**Constructor**:new cc.LayerMultiplex(layers: `any[]`)

**Methods**

| Signature | Description |
| --- | --- |
| addLayer(layer: `cc.Layer`) → `any` | Add a layer to the multiplex layers list |
| ctor(layers?: `any`) → `any` | Constructor of cc.LayerMultiplex |
| initWithLayers(layers: `any[]`) → `boolean` | Initialization of the layer multiplex, please do not call this function by yourself, you should pass the parameters to constructor to initialize a layer multiplex |
| switchTo(n: `number`) → `any` | Switches to a certain layer indexed by n. |
| switchToAndReleaseMe(n: `number`) → `any` | Release the current layer and switches to another layer indexed by n. |

## `cc.LoaderScene`

cc.LoaderScene is a scene that you can load it when you loading files

> Inherits from `cc.Scene` · Defined in `src/cocos2d/core/scenes/CCLoaderScene.js`

**Constructor**:new cc.LoaderScene()

**Methods**

| Signature | Description |
| --- | --- |
| init() → `boolean` | Contructor of cc.LoaderScene |
| initWithResources(resources: `any[]`, cb: `Function \| string`, target: `any`) → `any` | init with resources |
| onEnter() → `any` | custom onEnter |
| onExit() → `any` | custom onExit |

## `cc.Node`

cc.Node is the root class of all node. Anything that gets drawn or contains things that get drawn is a cc.Node.

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/base-nodes/CCNode.js`

**Constructor**:new cc.Node()

**Properties**

| Signature | Description |
| --- | --- |
| actionManager: `cc.ActionManager` | The CCActionManager object that is used by all actions. |
| anchorX: `number` | Anchor point's position on x axis |
| anchorY: `number` | Anchor point's position on y axis |
| arrivalOrder: `number` | The arrival order, indicates which children is added previously |
| cascadeColor: `boolean` | Indicate whether node's color value affect its child nodes, default value is false |
| cascadeOpacity: `boolean` | Indicate whether node's opacity value affect its child nodes, default value is false |
| children: `any[]` | All children nodes |
| childrenCount: `number` | Number of children |
| color: `cc.Color` | Color of node, default value is white: (255, 255, 255) |
| glServerState: `number` | The state of OpenGL server side |
| grid: `cc.GridBase` | grid object that is used when applying effects |
| height: `number` | Height of node |
| ignoreAnchor: `boolean` | Indicate whether ignore the anchor point property for positioning |
| opacity: `number` | Opacity of node, default value is 255 |
| opacityModifyRGB: `boolean` | Indicate whether opacity affect the color value, default value is false |
| parent: `cc.Node` | Parent node |
| rotation: `number` | Rotation of node |
| rotationX: `number` | Rotation on x axis |
| rotationY: `number` | Rotation on y axis |
| running: `boolean` | Indicate whether node is running or not |
| scale: `number` | Scale of node |
| scaleX: `number` | Scale on x axis |
| scaleY: `number` | Scale on y axis |
| scheduler: `cc.Scheduler` | cc.Scheduler used to schedule all "updates" and timers. |
| shaderProgram: `cc.GLProgram` | The shader program currently used for this node |
| skewX: `number` | Skew x |
| skewY: `number` | Skew y |
| tag: `number` | Tag of node |
| userData: `any` | Custom user data |
| userObject: `any` | User assigned CCObject, similar to userData, but instead of holding a void\* it holds an id |
| vertexZ: `number` | WebGL Z vertex of this node, z order works OK if all the nodes uses the same openGL Z vertex |
| visible: `boolean` | Indicate whether node is visible or not |
| width: `number` | Width of node |
| x: `number` | x axis position of node |
| y: `number` | y axis position of node |
| zIndex: `number` | Z order in depth which stands for the drawing order |

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child: `cc.Node`, localZOrder?: `number`, tag?: `number \| string`) → `any` | "add" logic MUST only be in this method |
| addComponent(component: `cc.Component`) → `any` | Adds a component to the node's component container. |
| attr(attrs: `any`) → `any` | Properties configuration function |
| boundingBox() → `cc.Rect` | Returns a "local" axis aligned bounding box of the node. **Deprecated**:since v3.0, please use getBoundingBox instead |
| cleanup() → `any` | Stops all running actions and schedulers |
| convertToNodeSpace(worldPoint: `cc.Point`) → `cc.Point` | Converts a Point to node (local) space coordinates. The result is in Points. |
| convertToNodeSpaceAR(worldPoint: `cc.Point`) → `cc.Point` | Converts a Point to node (local) space coordinates. The result is in Points. |
| convertTouchToNodeSpace(touch: `cc.Touch`) → `cc.Point` | convenience methods which take a cc.Touch instead of cc.Point |
| convertTouchToNodeSpaceAR(touch: `cc.Touch`) → `cc.Point` | converts a cc.Touch (world coordinates) into a local coordinate. This method is AR (Anchor Relative). |
| convertToWorldSpace(nodePoint: `cc.Point`) → `cc.Point` | Converts a Point to world space coordinates. The result is in Points. |
| convertToWorldSpaceAR(nodePoint: `cc.Point`) → `cc.Point` | Converts a local Point to world space coordinates.The result is in Points. |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| doEnumerate(name: `any`, callback: `any`) → `any` | — |
| doEnumerateRecursive(node: `any`, name: `any`, callback: `any`) → `any` | — |
| draw(ctx: `CanvasRenderingContext2D \| WebGLRenderingContext`) → `any` | Render function using the canvas 2d context or WebGL context, internal usage only, please do not call this function |
| enumerateChildren(name: `name`, callback: `callback`) → `any` | Search the children of the receiving node to perform processing for nodes which share a name. |
| getActionByTag(tag: `number`) → `cc.Action` | Returns an action from the running action list by its tag. |
| getActionManager() → `cc.ActionManager` | Returns the CCActionManager object that is used by all actions. |
| getAnchorPoint() → `cc.Point` | Returns a copy of the anchor point. |
| getAnchorPointInPoints() → `cc.Point` | Returns a copy of the anchor point in absolute pixels. |
| getBoundingBox() → `cc.Rect` | Returns a "local" axis aligned bounding box of the node. |
| getBoundingBoxToWorld() → `cc.Rect` | Returns a "world" axis aligned bounding box of the node. |
| getCamera() → `null` | Returns null **Deprecated**:since v3.0, no alternative function |
| getChildByName(name: `string`) → `cc.Node` | Returns a child from the container given its name |
| getChildByTag(aTag: `number`) → `cc.Node` | Returns a child from the container given its tag |
| getChildren() → `any[]` | Returns an array of all children |
| getChildrenCount() → `number` | Returns the amount of children. |
| getColor() → `cc.Color` | Returns the color of Node |
| getComponent(name: `string`) → `cc.Component` | Returns a component identified by the name given. |
| getContentSize() → `cc.Size` | Returns a copy the untransformed size of the node. |
| getDisplayedColor() → `cc.Color` | Returns the displayed color of Node, |
| getDisplayedOpacity() → `number` | Returns the displayed opacity of Node, |
| getGlobalZOrder() → `number` | Return the Node's Global Z Order. |
| getGLProgramState() → `any` | — |
| getGLServerState() → `number` | Returns the state of OpenGL server side. **Deprecated**:since v3.0, no need anymore |
| getGrid() → `cc.GridBase` | Returns a grid object that is used when applying effects. **Deprecated**:since v3.0, no alternative function |
| getLocalZOrder() → `number` | Returns the local Z order of this node. |
| getName() → `string` | Returns a string that is used to identify the node. |
| getNodeToParentAffineTransform(ancestor: `any`) → `any` | — |
| getNodeToParentTransform(ancestor: `any`) → `cc.AffineTransform` | Returns the matrix that transform the node's (local) space coordinates into the parent's space coordinates. |
| getNodeToWorldTransform() → `cc.AffineTransform` | Returns the world affine transform matrix. The matrix is in Pixels. |
| getNormalizedPosition() → `cc.Point` | returns the normalized position |
| getNumberOfRunningActions() → `number` | Returns the numbers of actions that are running plus the ones that are schedule to run (actions in actionsToAdd and actions arrays). |
| getOpacity() → `number` | Returns the opacity of Node |
| getOrderOfArrival() → `number` | Returns the arrival order, indicates which children should be added previously. |
| getParent() → `cc.Node` | Returns a reference to the parent node |
| getParentToNodeTransform() → `cc.AffineTransform` | Returns the matrix that transform parent's space coordinates to the node's (local) space coordinates. |
| getPosition() → `cc.Point` | Returns a copy of the position (x,y) of the node in cocos2d coordinates. (0,0) is the left-bottom corner. |
| getPositionX() → `number` | Returns the x axis position of the node in cocos2d coordinates. |
| getPositionY() → `number` | Returns the y axis position of the node in cocos2d coordinates. |
| getRotation() → `number` | Returns the rotation (angle) of the node in degrees. 0 is the default rotation angle. Positive values rotate node clockwise. |
| getRotationX() → `number` | Returns the X axis rotation (angle) which represent a horizontal rotational skew of the node in degrees. |
| getRotationY() → `number` | Returns the Y axis rotation (angle) which represent a vertical rotational skew of the node in degrees. |
| getScale() → `number` | Returns the scale factor of the node. |
| getScaleX() → `number` | Returns the scale factor on X axis of this node |
| getScaleY() → `number` | Returns the scale factor on Y axis of this node |
| getScheduler() → `cc.Scheduler` | — |
| getShaderProgram() → `cc.GLProgram` | Return the shader program currently used for this node |
| getSkewX() → `number` | Returns the skew degrees in X |
| getSkewY() → `number` | Returns the skew degrees in Y |
| getTag() → `number` | Returns a tag that is used to identify the node easily. |
| getUserData() → `object` | — |
| getUserObject() → `object` | Returns a user assigned cocos2d object. |
| getVertexZ() → `number` | Returns WebGL Z vertex of this node. |
| getWorldToNodeTransform() → `cc.AffineTransform` | Returns the inverse world affine transform matrix. The matrix is in Pixels. |
| getZOrder() → `number` | Returns z order of this node **Deprecated**:since 3.0, please use getLocalZOrder instead |
| ignoreAnchorPointForPosition(newValue: `boolean`) → `any` | — |
| init() → `boolean` | Initializes the instance of cc.Node |
| isCascadeColorEnabled() → `boolean` | Returns whether node's color value affect its child nodes. |
| isCascadeOpacityEnabled() → `boolean` | Returns whether node's opacity value affect its child nodes. |
| isIgnoreAnchorPointForPosition() → `boolean` | Returns whether the anchor point will be ignored when you position this node. |
| isOpacityModifyRGB() → `boolean` | Get whether color should be changed with the opacity value |
| isRunning() → `boolean` | — |
| isVisible() → `boolean` | Returns if the node is visible |
| nodeToParentTransform() → `cc.AffineTransform` | Returns the matrix that transform the node's (local) space coordinates into the parent's space coordinates. **Deprecated**:since v3.0, please use getNodeToParentTransform instead |
| nodeToWorldTransform() → `any` | **Deprecated**:since v3.0, please use getNodeToWorldTransform instead |
| onEnter() → `any` | — |
| onEnterTransitionDidFinish() → `any` | — |
| onExit() → `any` | — |
| onExitTransitionDidStart() → `any` | callback that is called every time the cc.Node leaves the 'stage'. |
| parentToNodeTransform() → `any` | **Deprecated**:since v3.0, please use getParentToNodeTransform instead |
| pause() → `any` | Pauses all scheduled selectors and actions. |
| pauseSchedulerAndActions() → `any` | Pauses all scheduled selectors and actions. **Deprecated**:since v3.0, please use pause instead |
| removeAllChildren(cleanup?: `boolean`) → `any` | Removes all children from the container and do a cleanup all running actions depending on the cleanup parameter. |
| removeAllChildrenWithCleanup(cleanup?: `boolean`) → `any` | Removes all children from the container and do a cleanup all running actions depending on the cleanup parameter. |
| removeAllComponents() → `any` | Removes all components of cc.Node, it called when cc.Node is exiting from stage. |
| removeChild(child: `cc.Node`, cleanup?: `boolean`) → `any` | Removes a child from the container. It will also cleanup all running actions depending on the cleanup parameter. |
| removeChildByTag(tag: `number`, cleanup?: `boolean`) → `any` | Removes a child from the container by tag value. It will also cleanup all running actions depending on the cleanup parameter. |
| removeComponent(component: `string \| cc.Component`) → `any` | Removes a component identified by the given name or removes the component object given |
| removeFromParent(cleanup?: `boolean`) → `any` | Remove itself from its parent node. If cleanup is true, then also remove all actions and callbacks. |
| removeFromParentAndCleanup(cleanup?: `boolean`) → `any` | Removes this node itself from its parent node. **Deprecated**:since v3.0, please use removeFromParent() instead |
| reorderChild(child: `cc.Node`, zOrder: `number`) → `any` | Reorders a child according to a new z value. |
| resume() → `any` | Resumes all scheduled selectors and actions. |
| resumeSchedulerAndActions() → `any` | Resumes all scheduled selectors and actions. **Deprecated**:since v3.0, please use resume() instead |
| runAction(action: `cc.Action`) → `cc.Action` | Executes an action, and returns the action that is executed. |
| schedule(callback: `function`, interval: `number`, repeat: `number`, delay: `number`, key: `string`) → `any` | Schedules a custom selector. |
| scheduleOnce(callback: `function`, delay: `number`, key: `string`) → `any` | Schedules a callback function that runs only once, with a delay of 0 or larger |
| scheduleUpdate() → `any` | schedules the "update" method. |
| scheduleUpdateWithPriority(priority: `number`) → `any` | — |
| setActionManager(actionManager: `cc.ActionManager`) → `any` | Sets the cc.ActionManager object that is used by all actions. |
| setAdditionalTransform(additionalTransform: `any`) → `any` | Sets the additional transform. |
| setAnchorPoint(point: `cc.Point \| number`, y?: `number`) → `any` | — |
| setCascadeColorEnabled(cascadeColorEnabled: `boolean`) → `any` | Enable or disable cascade color, if cascade enabled, child nodes' opacity will be the cascade value of parent color and its own color. |
| setCascadeOpacityEnabled(cascadeOpacityEnabled: `boolean`) → `any` | Enable or disable cascade opacity, if cascade enabled, child nodes' opacity will be the multiplication of parent opacity and its own opacity. |
| setColor(color: `cc.Color`) → `any` | Sets the color of Node. |
| setContentSize(size: `cc.Size \| number`, height?: `number`) → `any` | — |
| setGlobalZOrder(globalZOrder: `number`) → `any` | Defines the oder in which the nodes are renderer. |
| setGLProgramState(glProgramState: `any`) → `any` | — |
| setGLServerState(state: `number`) → `any` | Sets the state of OpenGL server side. **Deprecated**:since v3.0, no need anymore |
| setGrid(grid: `cc.GridBase`) → `any` | Changes a grid object that is used when applying effects **Deprecated**:since v3.0, no alternative function |
| setLocalZOrder(localZOrder: `number`) → `any` | LocalZOrder is the 'key' used to sort the node relative to its siblings. |
| setName(name: `string`) → `any` | Changes the name that is used to identify the node easily. |
| setNodeDirty() → `any` | — |
| setNormalizedPosition(posOrX: `cc.Point \| number`, y?: `number`) → `any` | — |
| setOpacity(opacity: `number`) → `any` | Sets the opacity of Node |
| setOpacityModifyRGB(opacityValue: `boolean`) → `any` | Set whether color should be changed with the opacity value, |
| setOrderOfArrival(Var: `number`) → `any` | — |
| setParent(parent: `cc.Node`) → `any` | Sets the parent node |
| setPosition(newPosOrxValue: `cc.Point \| number`, yValue?: `number`) → `any` | — |
| setPositionX(x: `number`) → `any` | Sets the x axis position of the node in cocos2d coordinates. |
| setPositionY(y: `number`) → `any` | Sets the y axis position of the node in cocos2d coordinates. |
| setRotation(newRotation: `number`) → `any` | — |
| setRotationX(rotationX: `number`) → `any` | — |
| setRotationY(rotationY: `rotationY`) → `any` | — |
| setScale(scale: `number`, scaleY?: `number`) → `any` | Sets the scale factor of the node. 1.0 is the default scale factor. This function can modify the X and Y scale at the same time. |
| setScaleX(newScaleX: `number`) → `any` | — |
| setScaleY(newScaleY: `number`) → `any` | — |
| setScheduler(scheduler: `scheduler`) → `any` | — |
| setShaderProgram(newShaderProgram: `cc.GLProgram`) → `any` | — |
| setSkewX(newSkewX: `number`) → `any` | — |
| setSkewY(newSkewY: `number`) → `any` | — |
| setTag(tag: `number`) → `any` | Changes the tag that is used to identify the node easily. |
| setUserData(Var: `object`) → `any` | — |
| setUserObject(newValue: `object`) → `any` | — |
| setVertexZ(Var: `number`) → `any` | — |
| setVisible(visible: `boolean`) → `any` | Sets whether the node is visible |
| setZOrder(z: `number`) → `any` | **Deprecated**:since 3.0, please use setLocalZOrder instead |
| sortAllChildren() → `any` | — |
| stopAction(action: `cc.Action`) → `any` | Stops and removes an action from the running action list. |
| stopActionByTag(tag: `number`) → `any` | Removes an action from the running action list by its tag. |
| stopAllActions() → `any` | Stops and removes all actions from the running action list . |
| transform(parentCmd: `cc.Node.RenderCmd`, recursive: `boolean`) → `any` | Performs view-matrix transformation based on position, scale, rotation and other attributes. |
| transformAncestors() → `any` | — |
| unschedule(callback_fn: `function`) → `any` | unschedules a custom callback function. |
| unscheduleAllCallbacks() → `any` | unschedule all scheduled callback functions: custom callback functions, and the 'update' callback function. |
| unscheduleUpdate() → `any` | Unschedules the "update" method. |
| update(dt: `number`) → `any` | Update will be called automatically every frame if "scheduleUpdate" is called when the node is "live". |
| updateDisplayedColor(parentColor: `cc.Color`) → `any` | Update the displayed color of Node |
| updateDisplayedOpacity(parentOpacity: `number`) → `any` | Update displayed opacity |
| updateTransform() → `any` | — |
| visit(parent: `cc.Node`) → `any` | Recursive method that visit its children and draw them |
| worldToNodeTransform() → `any` | **Deprecated**:since v3.0, please use getWorldToNodeTransform instead |

## `cc.plistParser`

> Defined in `src/cocos2d/core/platform/CCSAXParser.js`

**Methods**

| Signature | Description |
| --- | --- |
| parse(xmlTxt: `string`) → `*` | parse a xml string as plist object. |

## `cc.PlistParser`

cc.plistParser is a singleton object for parsing plist files

> Inherits from `cc.SAXParser` · Defined in `src/cocos2d/core/platform/CCSAXParser.js`

**Constructor**:new cc.PlistParser()

**Methods**

| Signature | Description |
| --- | --- |
| parse(xmlTxt: `any`) → `any` | — |

## `cc.Point`

cc.Point is the class for point object, please do not use its constructor to create points, use cc.p() alias function instead.

> Defined in `src/cocos2d/core/cocoa/CCGeometry.js`

**Constructor**:new cc.Point(x: `number`, y: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| x: `number` | — |
| y: `number` | — |

## `cc.Quad2`

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.Quad2(tl: `cc.Vertex2F`, tr: `cc.Vertex2F`, bl: `cc.Vertex2F`, br: `cc.Vertex2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.Quad3`

A 3D Quad. 4 \* 3 floats

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.Quad3(bl: `cc.Vertex3F`, br: `cc.Vertex3F`, tl: `cc.Vertex3F`, tr: `cc.Vertex3F`)

**Properties**

| Signature | Description |
| --- | --- |
| bl: `any` | — |
| br: `any` | — |
| tl: `any` | — |
| tr: `any` | — |

## `cc.Rect`

cc.Rect is the class for rect object, please do not use its constructor to create rects, use cc.rect() alias function instead.

> Defined in `src/cocos2d/core/cocoa/CCGeometry.js`

**Constructor**:new cc.Rect(x: `number`, y: `number`, width: `number`, height: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| height: `number` | — |
| width: `number` | — |
| x: `number` | — |
| y: `number` | — |

## `cc.ResolutionPolicy`

cc.ResolutionPolicy class is the root strategy class of scale strategy,

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/platform/CCEGLView.js`

**Constructor**:new cc.ResolutionPolicy(containerStg: `cc.ContainerStrategy`, contentStg: `cc.ContentStrategy`)

**Methods**

| Signature | Description |
| --- | --- |
| apply(view: `cc.view`, designedResolution: `cc.Size`) → `object` | Function to apply this resolution policy |
| ctor(containerStg: `cc.ContainerStrategy`, contentStg: `cc.ContentStrategy`) → `any` | Constructor of cc.ResolutionPolicy |
| postApply(view: `cc.view`) → `any` | Manipulation after appyling the strategy |
| preApply(view: `cc.view`) → `any` | Manipulation before applying the resolution policy |
| setContainerStrategy(containerStg: `cc.ContainerStrategy`) → `any` | Setup the container's scale strategy |
| setContentStrategy(contentStg: `cc.ContentStrategy`) → `any` | Setup the content's scale strategy |

## `cc.saxParser`

> Defined in `src/cocos2d/core/platform/CCSAXParser.js`

**Constructor**:new cc.saxParser()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Constructor of cc.SAXParser |
| parse(xmlTxt: `string`) → `Document` | — |

## `cc.SAXParser`

A SAX Parser

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/platform/CCSAXParser.js`

**Constructor**:new cc.SAXParser()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| parse(xmlTxt: `any`) → `any` | — |

## `cc.Scene`

cc.Scene is a subclass of cc.Node that is used only as an abstract concept.

> Inherits from `cc.Node` · Defined in `src/cocos2d/core/scenes/CCScene.js`

**Constructor**:new cc.Scene()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |

## `cc.Scheduler`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/CCScheduler.js`

**Constructor**:new cc.Scheduler()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| getTimeScale() → `number` | Returns time scale of scheduler |
| isScheduled(callback: `any`, target: `any`) → `any` | — |
| isTargetPaused(target: `cc.Class`) → `boolean` | Returns whether or not the target is paused |
| pauseAllTargets() → `any` | — |
| pauseAllTargetsWithMinPriority(minPriority: `number`) → `any` | Pause all selectors from all targets with a minimum priority. |
| pauseTarget(target: `cc.Class`) → `any` | — |
| resumeTarget(target: `cc.Class`) → `any` | Resumes the target. |
| resumeTargets(targetsToResume: `any[]`) → `any` | Resume selectors on a set of targets. |
| schedule(callback: `any`, target: `any`, interval: `any`, repeat: `any`, delay: `any`, paused: `any`, key: `any`) → `any` | — |
| scheduleCallbackForTarget(target: `cc.Class`, callback_fn: `function`, interval: `number`, repeat: `number`, delay: `number`, paused: `boolean`) → `any` | **Deprecated**:since v3.4 please use .schedule |
| scheduleUpdate(target: `any`, priority: `any`, paused: `any`) → `any` | — |
| scheduleUpdateForTarget(target: `cc.Class`, priority: `number`, paused: `boolean`) → `any` | **Deprecated**:since v3.4 please use .scheduleUpdate |
| setTimeScale(timeScale: `number`) → `any` | — |
| unschedule(key: `any`, target: `any`) → `any` | — |
| unscheduleAll() → `any` | — |
| unscheduleAllCallbacks() → `any` | **Deprecated**:since v3.4 please use .unscheduleAllWithMinPriority |
| unscheduleAllCallbacksForTarget(target: `cc.Class`) → `any` | Unschedules all function callbacks for a given target. This also includes the "update" callback function. **Deprecated**:since v3.4 please use .unscheduleAll |
| unscheduleAllCallbacksWithMinPriority(minPriority: `number`) → `any` | **Deprecated**:since v3.4 please use .unscheduleAllWithMinPriority |
| unscheduleAllForTarget(target: `any`) → `any` | — |
| unscheduleAllWithMinPriority(minPriority: `any`) → `any` | — |
| unscheduleCallbackForTarget(target: `cc.Class`, callback: `function`) → `any` | **Deprecated**:since v3.4 please use .unschedule |
| unscheduleUpdate(target: `any`) → `any` | — |
| unscheduleUpdateForTarget(target: `cc.Class`) → `any` | Unschedules the update callback function for a given target **Deprecated**:since v3.4 please use .unschedule |
| update(dt: `number`) → `any` | 'update' the scheduler. (You should NEVER call this method, unless you know what you are doing.) |

## `cc.screen`

The fullscreen API provides an easy way for web content to be presented using the user's entire screen.

> Defined in `src/cocos2d/core/platform/CCScreen.js`

**Methods**

| Signature | Description |
| --- | --- |
| autoFullScreen(element: `Element`, onFullScreenChange: `Function`) → `any` | Automatically request full screen with a touch/click event |
| exitFullScreen() → `boolean` | exit the full mode. |
| fullScreen() → `boolean` | return true if it's full now. |
| init() → `any` | initialize |
| requestFullScreen(element: `Element`, onFullScreenChange: `Function`) → `any` | change the screen to full mode. |

## `cc.Size`

cc.Size is the class for size object, please do not use its constructor to create sizes, use cc.size() alias function instead.

> Defined in `src/cocos2d/core/cocoa/CCGeometry.js`

**Constructor**:new cc.Size(width: `number`, height: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| height: `number` | — |
| width: `number` | — |

## `cc.Sprite`

cc.Sprite is a 2d image ( http://en.wikipedia.org/wiki/Sprite_(computer_graphics) )

> Inherits from `cc.Node` · Defined in `src/cocos2d/core/sprites/CCSprite.js`

**Constructor**:new cc.Sprite(fileName: `string \| cc.SpriteFrame \| HTMLImageElement \| cc.Texture2D`, rect?: `cc.Rect`, rotated?: `boolean`)

**Properties**

| Signature | Description |
| --- | --- |
| atlasIndex: `number` | The index used on the TextureAtlas. |
| batchNode: `cc.SpriteBatchNode` | The batch node object if this sprite is rendered by cc.SpriteBatchNode. |
| color: `cc.Color` | — |
| dirty: `boolean` | Indicates whether the sprite needs to be updated. |
| flippedX: `boolean` | Indicates whether or not the sprite is flipped on x axis. |
| flippedY: `boolean` | Indicates whether or not the sprite is flipped on y axis. |
| offsetX: `number` | The offset position on x axis of the sprite in texture. Calculated automatically by editors like Zwoptex. |
| offsetY: `number` | The offset position on x axis of the sprite in texture. Calculated automatically by editors like Zwoptex. |
| opacity: `any` | — |
| opacityModifyRGB: `boolean` | — |
| quad: `cc.V3F_C4B_T2F_Quad` | The quad (tex coords, vertex coords and color) information. |
| texture: `cc.Texture2D` | Texture used to render the sprite. |
| textureAtlas: `cc.TextureAtlas` | The weak reference of the cc.TextureAtlas when the sprite is rendered using via cc.SpriteBatchNode. |
| textureRectRotated: `boolean` | Indicate whether the texture rectangle is rotated. |

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child?: `any`, localZOrder?: `any`, tag?: `any`) → `any` | Add child to sprite (override cc.Node) |
| addLoadedEventListener(callback: `Function`, target: `any`) → `any` | Add a event listener for texture loaded event. **Deprecated**:since 3.1, please use addEventListener instead |
| ctor(fileName?: `any`, rect?: `any`, rotated?: `any`) → `any` | — |
| displayFrame() → `cc.SpriteFrame` | Returns the current displayed frame. **Deprecated**:since 3.4, please use getSpriteFrame instead |
| getAtlasIndex() → `number` | Returns the index used on the TextureAtlas. |
| getBatchNode() → `cc.SpriteBatchNode \| null` | Returns the batch node object if this sprite is rendered by cc.SpriteBatchNode |
| getBlendFunc() → `cc.BlendFunc` | Returns the blend function |
| getOffsetPosition() → `cc.Point` | Returns the offset position of the sprite. Calculated automatically by editors like Zwoptex. |
| getQuad() → `cc.V3F_C4B_T2F_Quad \| null` | Returns the quad (tex coords, vertex coords and color) information. |
| getSpriteFrame() → `cc.SpriteFrame` | Returns the current displayed frame. |
| getTexture() → `cc.Texture2D` | Returns the texture of the sprite node |
| getTextureAtlas() → `cc.TextureAtlas` | Returns the weak reference of the cc.TextureAtlas when the sprite is rendered using via cc.SpriteBatchNode |
| getTextureRect() → `cc.Rect` | Returns the rect of the cc.Sprite in points |
| init() → `any` | Initializes an empty sprite with nothing init. |
| initWithFile(filename: `string`, rect: `cc.Rect`) → `boolean` | — |
| initWithSpriteFrame(spriteFrame: `cc.SpriteFrame`) → `boolean` | Initializes a sprite with a SpriteFrame. The texture and rect in SpriteFrame will be applied on this sprite. |
| initWithSpriteFrameName(spriteFrameName: `string`) → `boolean` | Initializes a sprite with a sprite frame name. |
| initWithTexture(texture: `cc.Texture2D \| HTMLImageElement \| HTMLCanvasElement`, rect?: `cc.Rect`, rotated?: `boolean`, counterclockwise?: `boolean`) → `boolean` | Initializes a sprite with a texture and a rect in points, optionally rotated. |
| isDirty() → `boolean` | Returns whether or not the Sprite needs to be updated in the Atlas |
| isFlippedX() → `boolean` | — |
| isFlippedY() → `boolean` | — |
| isFrameDisplayed(frame: `cc.SpriteFrame`) → `boolean` | Returns whether or not a cc.SpriteFrame is being displayed |
| isOpacityModifyRGB() → `boolean` | Returns whether opacity modify color or not. |
| isTextureRectRotated() → `boolean` | Returns whether or not the texture rectangle is rotated. |
| setAtlasIndex(atlasIndex: `number`) → `any` | Sets the index used on the TextureAtlas. |
| setBatchNode(spriteBatchNode: `cc.SpriteBatchNode \| null`) → `any` | Sets the batch node to sprite |
| setBlendFunc(src: `number \| cc.BlendFunc`, dst: `number`) → `any` | conforms to cc.TextureProtocol protocol |
| setDirty(bDirty: `boolean`) → `any` | Makes the sprite to be updated in the Atlas. |
| setDisplayFrame(newFrame: `cc.SpriteFrame \| string`) → `any` | Sets a new display frame to the sprite. |
| setDisplayFrameWithAnimationName(animationName: `string`, frameIndex: `number`) → `any` | Changes the display frame with animation name and index. |
| setFlippedX(flippedX: `boolean`) → `any` | Sets whether the sprite should be flipped horizontally or not. |
| setFlippedY(flippedY: `boolean`) → `any` | Sets whether the sprite should be flipped vertically or not. |
| setOpacityModifyRGB(modify: `boolean`) → `any` | Sets whether opacity modify color or not. |
| setSpriteFrame(newFrame: `cc.SpriteFrame \| string`) → `any` | Sets a new sprite frame to the sprite. |
| setTexture(texture: `cc.Texture2D \| string`) → `any` | Sets the texture of sprite |
| setTextureAtlas(textureAtlas: `cc.TextureAtlas`) → `any` | Sets the weak reference of the cc.TextureAtlas when the sprite is rendered using via cc.SpriteBatchNode |
| setTextureRect(rect: `cc.Rect`, rotated?: `boolean`, untrimmedSize?: `cc.Size`, needConvert?: `boolean`) → `any` | Updates the texture rect of the CCSprite in points. |
| setVertexRect(rect: `cc.Rect`) → `any` | — |
| textureLoaded() → `boolean` | Returns whether the texture have been loaded |
| useBatchNode(batchNode: `cc.SpriteBatchNode`) → `any` | Tell the sprite to use batch node render. |

## `cc.SpriteBatchNode`

> Inherits from `cc.Node` · Defined in `src/cocos2d/core/sprites/CCSpriteBatchNode.js`

**Constructor**:new cc.SpriteBatchNode(fileImage: `string \| cc.Texture2D`)

**Properties**

| Signature | Description |
| --- | --- |
| descendants: `any[]` | Descendants of sprite batch node |
| shaderProgram: `cc.GLProgram` | — |
| texture: `cc.Texture2D` | — |
| textureAtlas: `cc.TextureAtlas` | The texture atlas |

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child?: `any`, zOrder?: `any`, tag?: `any`) → `any` | Add child to the sprite batch node (override addChild of cc.Node) |
| addSpriteWithoutQuad(child: `cc.Sprite`, z: `number`, aTag: `number`) → `cc.SpriteBatchNode` | **Deprecated**:since v3.12 |
| appendChild(sprite: `cc.Sprite`) → `any` | Add child at the end |
| atlasIndexForChild(sprite: `cc.Sprite`) → `number` | Returns index for child **Deprecated**:since v3.12 |
| ctor(fileImage?: `any`) → `any` | — |
| getBlendFunc() → `cc.BlendFunc` | Returns the blending function used for the texture |
| getDescendants() → `any[]` | Return Descendants of cc.SpriteBatchNode **Deprecated**:since v3.12 |
| getTexture() → `cc.Texture2D` | Returns texture of the sprite batch node |
| getTextureAtlas() → `cc.TextureAtlas` | Return null, no texture atlas is used any more **Deprecated**:since v3.12 |
| highestAtlasIndexInChild(sprite: `cc.Sprite`) → `number` | Returns highest atlas index in child **Deprecated**:since v3.12 |
| increaseAtlasCapacity() → `any` | Do nothing **Deprecated**:since v3.12 |
| init(fileImage?: `any`, capacity?: `any`) → `any` | — |
| initWithFile(fileImage: `string`, capacity: `number`) → `boolean` | — |
| initWithTexture(tex: `cc.Texture2D`) → `boolean` | Set the texture property |
| insertChild(sprite: `cc.Sprite`, index: `number`) → `any` | Same as addChild(sprite, index) **Deprecated**:since v3.12 |
| insertQuadFromSprite(sprite: `cc.Sprite`, index: `number`) → `any` | **Deprecated**:since v3.12 |
| lowestAtlasIndexInChild(sprite: `cc.Sprite`) → `number` | Returns lowest atlas index in child **Deprecated**:since v3.12 |
| rebuildIndexInOrder(pobParent: `cc.Sprite`, index: `number`) → `number` | Do nothing **Deprecated**:since v3.12 |
| removeChildAtIndex(index: `number`, doCleanup: `boolean`) → `any` | Removes a child given a certain index. It will also cleanup the running actions depending on the cleanup parameter. |
| removeSpriteFromAtlas(sprite: `cc.Sprite`, cleanup?: `boolean`) → `any` | Same as removeChild **Deprecated**:since v3.12 |
| reorderBatch(reorder: `boolean`) → `any` | Sprites use this to start sortChildren, don't call this manually **Deprecated**:since v3.12 |
| setBlendFunc(src: `number \| cc.BlendFunc`, dst: `number`) → `any` | Sets the source and destination blending function for the texture |
| setShaderProgram(newShaderProgram?: `any`) → `any` | — |
| setTexture(texture: `cc.Texture2D`) → `any` | Sets the texture of the sprite batch node. |
| setTextureAtlas(textureAtlas: `cc.TextureAtlas`) → `any` | TextureAtlas of cc.SpriteBatchNode setter **Deprecated**:since v3.12 |
| updateQuadFromSprite(sprite: `cc.Sprite`, index: `number`) → `any` | — |

## `cc.SpriteFrame`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/sprites/CCSpriteFrame.js`

**Constructor**:new cc.SpriteFrame(filename: `string \| cc.Texture2D`, rect: `cc.Rect`, rotated?: `boolean`, offset?: `cc.Point`, originalSize?: `cc.Size`)

**Methods**

| Signature | Description |
| --- | --- |
| addLoadedEventListener(callback: `Function`, target: `any`) → `any` | Add a event listener for texture loaded event. **Deprecated**:since 3.1, please use addEventListener instead |
| clone() → `SpriteFrame` | Clone the sprite frame |
| copy() → `cc.SpriteFrame` | Copy the sprite frame |
| copyWithZone() → `cc.SpriteFrame` | Copy the sprite frame |
| ctor(filename: `any`, rect: `any`, rotated: `any`, offset: `any`, originalSize: `any`) → `any` | — |
| getOffset() → `cc.Point` | Returns the offset of the frame in the texture |
| getOffsetInPixels() → `cc.Point` | Returns the offset of the sprite frame in the texture in pixel |
| getOriginalSize() → `cc.Size` | Returns the original size of the trimmed image |
| getOriginalSizeInPixels() → `cc.Size` | Returns the original size of the trimmed image |
| getRect() → `cc.Rect` | Returns the rect of the sprite frame in the texture |
| getRectInPixels() → `cc.Rect` | Gets the rect of the frame in the texture |
| getTexture() → `cc.Texture2D` | Returns the texture of the frame |
| initWithTexture(texture: `string \| cc.Texture2D`, rect: `cc.Rect`, rotated?: `boolean`, offset?: `cc.Point`, originalSize?: `cc.Size`) → `boolean` | Initializes SpriteFrame with Texture, rect, rotated, offset and originalSize in pixels. |
| isRotated() → `boolean` | Returns whether the sprite frame is rotated in the texture. |
| setOffset(offsets: `cc.Point`) → `any` | Sets the offset of the frame in the texture |
| setOffsetInPixels(offsetInPixels: `cc.Point`) → `any` | Sets the offset of the sprite frame in the texture in pixel |
| setOriginalSize(sizeInPixels: `cc.Size`) → `any` | Sets the original size of the trimmed image |
| setOriginalSizeInPixels(sizeInPixels: `cc.Size`) → `any` | Sets the original size of the trimmed image |
| setRect(rect: `cc.Rect`) → `any` | Sets the rect of the sprite frame in the texture |
| setRectInPixels(rectInPixels: `cc.Rect`) → `any` | Sets the rect of the frame in the texture |
| setRotated(bRotated: `boolean`) → `any` | Set whether the sprite frame is rotated in the texture. |
| setTexture(texture: `cc.Texture2D`) → `any` | Sets the texture of the frame, the texture is retained automatically |
| textureLoaded() → `boolean` | Returns whether the texture have been loaded |

## `cc.spriteFrameCache`

> Defined in `src/cocos2d/core/sprites/CCSpriteFrameCache.js`

**Methods**

| Signature | Description |
| --- | --- |
| addSpriteFrame(frame: `cc.SpriteFrame`, frameName: `string`) → `any` | — |
| addSpriteFrames(url: `string`, texture?: `HTMLImageElement \| cc.Texture2D \| string`) → `any` | — |
| getSpriteFrame(name: `string`) → `cc.SpriteFrame` | — |
| removeSpriteFrameByName(name: `string`) → `any` | Deletes an sprite frame from the sprite frame cache. |
| removeSpriteFrames() → `any` | — |
| removeSpriteFramesFromFile(url: `string`) → `any` | — |
| removeSpriteFramesFromTexture(texture: `HTMLImageElement \| HTMLCanvasElement \| cc.Texture2D`) → `any` | — |

## `cc.Tex2F`

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.Tex2F(u: `number`, v: `number`, arrayBuffer: `any[]`, offset: `number`)

## `cc.Texture2D`

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/textures/CCTexture2D.js`

**Constructor**:new cc.Texture2D()

**Properties**

| Signature | Description |
| --- | --- |
| height: `number` | Content height in points |
| maxS: `number` | Texture max S |
| maxT: `number` | Texture max T |
| name: `WebGLTexture` | WebGLTexture Object |
| pixelFormat: `number` | Pixel format of the texture |
| pixelsHeight: `number` | Height in pixels |
| pixelsWidth: `number` | Width in pixels |
| shaderProgram: `cc.GLProgram` | The shader program used by drawAtPoint and drawInRect |
| width: `number` | Content width in points |

**Methods**

| Signature | Description |
| --- | --- |
| addLoadedEventListener(callback: `Function`, target: `cc.Node`) → `any` | add listener for loaded event **Deprecated**:since 3.1, please use addEventListener instead |
| bitsPerPixelForFormat(format: `any`) → `number` | returns the bits-per-pixel of the in-memory OpenGL texture |
| ctor() → `any` | constructor of cc.Texture2D |
| description() → `string` | description |
| drawAtPoint(point: `cc.Point`) → `any` | draws a texture at a given point |
| drawInRect(rect: `cc.Rect`) → `any` | draws a texture inside a rect |
| generateMipmap() → `any` | Generates mipmap images for the texture. |
| getContentSize() → `cc.Size` | content size |
| getContentSizeInPixels() → `cc.Size` | get content size in pixels |
| getHtmlElementObj() → `HTMLElement` | HTMLElement Object getter |
| getMaxS() → `number` | texture max S |
| getMaxT() → `number` | get texture max T |
| getName() → `WebGLTexture` | get WebGLTexture Object |
| getPixelFormat() → `number` | pixel format of the texture |
| getPixelsHigh() → `number` | height in pixels |
| getPixelsWide() → `number` | width in pixels |
| getShaderProgram() → `cc.GLProgram` | return shader program used by drawAtPoint and drawInRect |
| handleLoadedTexture(premultiplied?: `boolean`) → `any` | handler of texture loaded event |
| hasMipmaps() → `boolean` | whether or not use mipmap |
| hasPremultipliedAlpha() → `boolean` | whether or not the texture has their Alpha premultiplied |
| initWithData(data: `any[]`, pixelFormat: `number`, pixelsWide: `number`, pixelsHigh: `number`, contentSize: `cc.Size`) → `boolean` | Intializes with a texture2d with data |
| initWithElement(element: `HTMLImageElement \| HTMLCanvasElement`) → `any` | init with HTML element |
| initWithETCFile(file: `string`) → `boolean` | Initializes a texture from a ETC file (note: initWithETCFile does not support on HTML5) |
| initWithImage(uiImage: `any`) → `boolean` | Initializes a texture from a UIImage object |
| initWithPVRFile(file: `string`) → `boolean` | Initializes a texture from a PVR file |
| initWithPVRTCData(data: `any[]`, level: `number`, bpp: `number`, hasAlpha: `boolean`, length: `number`, pixelFormat: `number`) → `boolean` | Initializes a texture from a PVRTC buffer |
| initWithString(text: `string`, fontName: `string \| cc.FontDefinition`, fontSize: `number`, dimensions: `cc.Size`, hAlignment: `number`, vAlignment: `number`) → `boolean` | Initializes a texture from a string with dimensions, alignment, font name and font size (note: initWithString does not support on HTML5) |
| isLoaded() → `boolean` | whether texture is loaded |
| keepData(data: `any`, length: `any`) → `any` | — |
| releaseData(data: `any[]`) → `any` | These functions are needed to create mutable textures |
| releaseTexture() → `any` | release texture |
| removeLoadedEventListener(target: `cc.Node`) → `any` | remove listener from listeners by target |
| setAliasTexParameters() → `any` | sets alias texture parameters: |
| setAntiAliasTexParameters() → `any` | sets antialias texture parameters: |
| setMaxS(maxS: `number`) → `any` | set texture max S |
| setMaxT(maxT: `number`) → `any` | set texture max T |
| setShaderProgram(shaderProgram: `cc.GLProgram`) → `any` | set shader program used by drawAtPoint and drawInRect |
| setTexParameters(texParams: `any \| number`, magFilter?: `number`, wrapS?: `number`, wrapT?: `number`) → `any` | sets the min filter, mag filter, wrap s and wrap t texture parameters. |
| stringForFormat() → `string` | returns the pixel format. |

**Static Properties**

| Signature | Description |
| --- | --- |
| PIXEL_FORMAT_A8: `number` | 8-bit textures used as masks |
| PIXEL_FORMAT_AI88: `number` | 16-bit textures used as masks |
| PIXEL_FORMAT_DEFAULT: `number` | Default texture format: RGBA8888 |
| PIXEL_FORMAT_I8: `number` | 8-bit intensity texture |
| PIXEL_FORMAT_PVRTC2: `number` | 2-bit PVRTC-compressed texture: PVRTC2 |
| PIXEL_FORMAT_PVRTC4: `number` | 4-bit PVRTC-compressed texture: PVRTC4 |
| PIXEL_FORMAT_RGB565: `number` | 16-bit texture without Alpha channel |
| PIXEL_FORMAT_RGB5A1: `number` | 16-bit textures: RGB5A1 |
| PIXEL_FORMAT_RGB888: `number` | 24-bit texture: RGBA888 |
| PIXEL_FORMAT_RGBA4444: `number` | 16-bit textures: RGBA4444 |
| PIXEL_FORMAT_RGBA8888: `number` | 32-bit texture: RGBA8888 |

## `cc.TextureAtlas`

A class that implements a Texture Atlas.

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/textures/CCTextureAtlas.js`

**Constructor**:new cc.TextureAtlas()

**Properties**

| Signature | Description |
| --- | --- |
| capacity: `number` | Quantity of quads that can be stored with the current texture atlas size. |
| dirty: `boolean` | Indicates whether or not the array buffer of the VBO needs to be updated. |
| quads: `any[]` | Quads that are going to be rendered |
| size: `cc.Size` | — |
| texture: `Image` | Image texture for cc.TextureAtlas. |
| totalQuads: `number` | Quantity of quads that are going to be drawn. |

**Methods**

| Signature | Description |
| --- | --- |
| addImage(url: `string`, cb: `Function`, target: `any`) → `cc.Texture2D` | Returns a Texture2D object given an file image |
| ctor(fileName: `string \| cc.Texture2D`, capacity: `number`) → `any` | Creates a TextureAtlas with an filename and with an initial capacity for Quads. |
| description() → `string` | Description |
| drawNumberOfQuads(n: `number`, start: `number`) → `any` | Draws n quads from an index (offset). |
| drawQuads() → `any` | Draws all the Atlas's Quads |
| fillWithEmptyQuadsFromIndex(index: `number`, amount: `number`) → `any` | Ensures that after a realloc quads are still empty |
| getCapacity() → `number` | Quantity of quads that can be stored with the current texture atlas size |
| getQuads() → `any[]` | Quads that are going to be rendered |
| getTexture() → `Image` | Texture of the texture atlas |
| getTotalQuads() → `number` | Quantity of quads that are going to be drawn. |
| increaseTotalQuadsWith(amount: `number`) → `any` | Used internally by CCParticleBatchNode |
| initWithFile(file: `string`, capacity: `number`) → `boolean` | Initializes a TextureAtlas with a filename and with a certain capacity for Quads. |
| initWithTexture(texture: `Image`, capacity: `number`) → `boolean` | Initializes a TextureAtlas with a previously initialized Texture2D object, and |
| insertQuad(quad: `cc.V3F_C4B_T2F_Quad`, index: `number`) → `any` | Inserts a Quad (texture, vertex and color) at a certain index |
| insertQuadFromIndex(fromIndex: `number`, newIndex: `number`) → `any` | Removes the quad that is located at a certain index and inserts it at a new index |
| insertQuads(quads: `any[]`, index: `number`, amount: `number`) → `any` | — |
| isDirty() → `boolean` | whether or not the array buffer of the VBO needs to be updated |
| moveQuadsFromIndex(oldIndex: `number`, amount: `number`, newIndex: `number`) → `any` | Moves an amount of quads from oldIndex at newIndex |
| removeAllQuads() → `any` | Removes all Quads. |
| removeQuadAtIndex(index: `number`) → `any` | Removes a quad at a given index number. |
| removeQuadsAtIndex(index: `number`, amount: `number`) → `any` | Removes a given number of quads at a given index |
| resizeCapacity(newCapacity: `number`) → `boolean` | Resize the capacity of the CCTextureAtlas. |
| setDirty(dirty: `boolean`) → `any` | specify if the array buffer of the VBO needs to be updated |
| setQuads(quads: `any[]`) → `any` | — |
| setTexture(texture: `Image`) → `any` | — |
| updateQuad(quad: `cc.V3F_C4B_T2F_Quad`, index: `number`) → `any` | Updates a Quad (texture, vertex and color) at a certain index |

## `cc.textureCache`

cc.textureCache is a singleton object, it's the global cache for cc.Texture2D

> Defined in `src/cocos2d/core/textures/CCTextureCache.js`

**Methods**

| Signature | Description |
| --- | --- |
| addETCImage(filename: `string`) → `cc.Texture2D` | — |
| addPVRImage(path: `string`) → `cc.Texture2D` | Returns a Texture2D object given an PVR filename |
| addPVRTCImage(filename: `string`) → `cc.Texture2D` | — |
| addUIImage(image: `HTMLImageElement \| HTMLCanvasElement`, key: `string`) → `cc.Texture2D` | Returns a Texture2D object given an UIImage image |
| cacheImage(path: `string`, texture: `Image \| HTMLImageElement \| HTMLCanvasElement`) → `any` | Cache the image data |
| description() → `string` | Description |
| dumpCachedTextureInfo() → `any` | Output to cc.log the current contents of this TextureCache |
| getKeyByTexture(texture: `Image`) → `string \| Null` | — |
| getTextureColors(texture: `Image`) → `any[]` | — |
| getTextureForKey(textureKeyName: `string`) → `cc.Texture2D \| Null` | Returns an already created texture. Returns null if the texture doesn't exist. |
| removeAllTextures() → `any` | Purges the dictionary of loaded textures. |
| removeTexture(texture: `Image`) → `any` | Deletes a texture from the cache given a texture |
| removeTextureForKey(textureKeyName: `string`) → `any` | Deletes a texture from the cache given a its key name |
| textureForKey(textureKeyName: `string`) → `cc.Texture2D \| Null` | Returns an already created texture. Returns null if the texture doesn't exist. |

## `cc.Timer`

Light weight timer used by cc.Scheduler.

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/CCScheduler.js`

**Constructor**:new cc.Timer()

**Methods**

| Signature | Description |
| --- | --- |
| cancel() → `any` | — |
| ctor() → `any` | Constructor of cc.Timer. |
| getCallback() → `any` | — |
| getInterval() → `number` | — |
| getKey() → `any` | — |
| initWithCallback(scheduler: `any`, callback: `any`, target: `any`, seconds: `any`, repeat: `any`, delay: `any`, key: `any`) → `any` | — |
| setInterval(interval: `number`) → `any` | — |
| trigger() → `any` | — |
| update(dt: `number`) → `any` | triggers the timer |

## `cc.Touch`

The touch event class

> Inherits from `cc.Class` · Defined in `src/cocos2d/core/event-manager/CCTouch.js`

**Constructor**:new cc.Touch(x: `number`, y: `number`, id: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(x: `any`, y: `any`, id: `any`) → `any` | — |
| getDelta() → `cc.Point` | Returns the delta distance from the previous touche to the current one in screen coordinates |
| getId() → `number` | Returns the id of cc.Touch **Deprecated**:since v3.0, please use getID() instead |
| getID() → `number` | Returns the id of cc.Touch |
| getLocation() → `cc.Point` | Returns the current touch location in OpenGL coordinates |
| getLocationInView() → `cc.Point` | Returns the current touch location in screen coordinates |
| getLocationX() → `number` | Returns X axis location value |
| getLocationY() → `number` | Returns Y axis location value |
| getPreviousLocation() → `cc.Point` | Returns the previous touch location in OpenGL coordinates |
| getPreviousLocationInView() → `cc.Point` | Returns the previous touch location in screen coordinates |
| getStartLocation() → `cc.Point` | Returns the start touch location in OpenGL coordinates |
| getStartLocationInView() → `cc.Point` | Returns the start touch location in screen coordinates |
| setTouchInfo(id: `number`, x: `number`, y: `number`) → `any` | Sets information to touch |

## `cc.V2F_C4B_T2F`

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.V2F_C4B_T2F(vertices: `cc.Vertex2F`, colors: `cc.Color`, texCoords: `cc.Tex2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.V2F_C4B_T2F_Triangle`

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.V2F_C4B_T2F_Triangle(a: `cc.V2F_C4B_T2F`, b: `cc.V2F_C4B_T2F`, c: `cc.V2F_C4B_T2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.V3F_C4B_T2F`

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.V3F_C4B_T2F(vertices: `cc.Vertex3F`, colors: `cc.Color`, texCoords: `cc.Tex2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.V3F_C4B_T2F_Quad`

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.V3F_C4B_T2F_Quad(tl: `cc.V3F_C4B_T2F`, bl: `cc.V3F_C4B_T2F`, tr: `cc.V3F_C4B_T2F`, br: `cc.V3F_C4B_T2F`, arrayBuffer: `any[]`, offset: `number`)

## `cc.Vertex2F`

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.Vertex2F(x: `number`, y: `number`, arrayBuffer: `any[]`, offset: `number`)

## `cc.Vertex3F`

> Defined in `src/cocos2d/core/platform/CCTypes.js`

**Constructor**:new cc.Vertex3F(x: `number`, y: `number`, z: `number`, arrayBuffer: `any[]`, offset: `number`)

## `cc.visibleRect`

cc.visibleRect is a singleton object which defines the actual visible rect of the current view,

> Defined in `src/cocos2d/core/platform/CCVisibleRect.js`

**Properties**

| Signature | Description |
| --- | --- |
| bottom: `cc.Point` | Bottom center coordinate of the screen related to the game scene |
| bottomLeft: `cc.Point` | Bottom left coordinate of the screen related to the game scene |
| bottomRight: `cc.Point` | Bottom right coordinate of the screen related to the game scene |
| center: `cc.Point` | Center coordinate of the screen related to the game scene |
| height: `number` | Height of the screen |
| left: `cc.Point` | Left center coordinate of the screen related to the game scene |
| right: `cc.Point` | Right center coordinate of the screen related to the game scene |
| top: `cc.Point` | Top center coordinate of the screen related to the game scene |
| topLeft: `cc.Point` | Top left coordinate of the screen related to the game scene |
| topRight: `cc.Point` | Top right coordinate of the screen related to the game scene |
| width: `number` | Width of the screen |

## Global Functions

| Signature | Description |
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
| cc.$(x: `HTMLElement \| string`) → `cc.$` | the dollar sign, classic like jquery, this selector add extra methods to HTMLElement without touching its prototype |
| cc.$.findpos() → `any` | — |
| cc.$.scale() → `any` | — |
| cc.$.skew() → `any` | — |
| cc.$new(x: `string`) → `cc.$` | Creates a new element, and adds cc.$ methods |
| cc.affineTransformConcat(t1: `cc.AffineTransform`, t2: `cc.AffineTransform`) → `cc.AffineTransform` | Concatenate a transform matrix to another and return the result: |
| cc.affineTransformConcatIn(t1: `cc.AffineTransform`, t2: `cc.AffineTransform`) → `cc.AffineTransform` | Concatenate a transform matrix to another |
| cc.affineTransformEqualToTransform(t1: `cc.AffineTransform`, t2: `cc.AffineTransform`) → `boolean` | Return true if an affine transform equals to another, false otherwise. |
| cc.affineTransformIdentity() → `cc.AffineTransform` | Create a identity transformation matrix: **Deprecated**:since v3.0, please use cc.affineTransformMakeIdentity() instead |
| cc.affineTransformInvert(t: `cc.AffineTransform`) → `cc.AffineTransform` | Get the invert transform of an AffineTransform object |
| cc.affineTransformInvertOut() → `any` | — |
| cc.affineTransformMake(a: `number`, b: `number`, c: `number`, d: `number`, tx: `number`, ty: `number`) → `cc.AffineTransform` | Create a cc.AffineTransform object with all contents in the matrix |
| cc.affineTransformMakeIdentity() → `cc.AffineTransform` | Create a identity transformation matrix: |
| cc.affineTransformRotate(aTransform: `cc.AffineTransform`, anAngle: `number`) → `cc.AffineTransform` | Create a new affine transformation with a base transformation matrix and a rotation based on it. |
| cc.affineTransformScale(t: `cc.AffineTransform`, sx: `number`, sy: `number`) → `cc.AffineTransform` | Create a new affine transformation with a base transformation matrix and a scale based on it. |
| cc.affineTransformTranslate(t: `cc.AffineTransform`, tx: `number`, ty: `number`) → `cc.AffineTransform` | Create a new affine transformation with a base transformation matrix and a translation based on it. |
| cc.Animation.create(frames: `any[]`, delay: `number`, loops?: `number`) → `cc.Animation` | Creates an animation. **Deprecated**:since v3.0, please use new construction instead |
| cc.AnimationFrame.create(spriteFrame: `cc.SpriteFrame`, delayUnits: `number`, userInfo: `object`) → `any` | Creates an animation frame. **Deprecated**:since v3.0, please use the new construction instead |
| cc.arrayAppendObjectsToIndex(arr: `any[]`, addObjs: `any[]`, index: `number`) → `any[]` | Inserts some objects at index |
| cc.arrayRemoveArray(arr: `any[]`, minusArr: `any[]`) → `any` | Removes from arr all values in minusArr. For each Value in minusArr, the first matching instance in arr will be removed. |
| cc.arrayRemoveObject(arr: `any[]`, delObj: `*`) → `any` | Searches for the first occurrence of object and removes it. If object is not found the function has no effect. |
| cc.arrayVerifyType(arr: `any[]`, type: `function`) → `boolean` | Verify Array's Type |
| cc.AtlasNode.CanvasRenderCmd() → `any` | — |
| cc.AtlasNode.create(tile: `string`, tileWidth: `number`, tileHeight: `number`, itemsToRender: `number`) → `cc.AtlasNode` | Creates a cc.AtlasNode with an Atlas file the width and height of each item and the quantity of items to render **Deprecated**:since v3.0, please use new construction instead |
| cc.AtlasNode.WebGLRenderCmd() → `any` | — |
| cc.BlendFunc._additive() → `any` | — |
| cc.BlendFunc._alphaNonPremultiplied() → `any` | — |
| cc.BlendFunc._alphaPremultiplied() → `any` | — |
| cc.BlendFunc._disable() → `any` | — |
| cc.blendFuncDisable() → `cc.BlendFunc` | — |
| cc.CanvasContextWrapper() → `any` | — |
| cc.CGAffineToGL(trans: `cc.AffineTransform`, mat: `cc.kmMat4`) → `any` | convert an affine transform object to a kmMat4 object |
| cc.checkGLErrorDebug() → `any` | Check webgl error.Error will be shown in console if exists. |
| cc.clampf(value: `number`, min_inclusive: `number`, max_inclusive: `number`) → `number` | Clamp a value between from and to. |
| cc.Class.extend(props: `object`) → `function` | Create a new Class that inherits from this Class |
| cc.clone(obj: `object \| any[]`) → `any[] \| object` | Create a new object and copy all properties in an exist object to the new object |
| cc.color(r: `number \| string \| cc.Color`, g?: `number`, b?: `number`, a?: `number`) → `cc.Color` | Generate a color object based on multiple forms of parameters |
| cc.colorEqual(color1: `cc.Color`, color2: `cc.Color`) → `boolean` | returns true if both ccColor3B are equal. Otherwise it returns false. |
| cc.colorToHex(color: `cc.Color`) → `string` | convert Color to a string of color for style. |
| cc.contentScaleFactor() → `number` | — |
| cc.copyArray(arr: `any[]`) → `any[]` | Copy an array's item to a new array (its performance is better than Array.slice) |
| cc.CustomRenderCmd() → `any` | — |
| cc.defineGetterSetter(proto: `any`, prop: `string`, getter: `function`, setter: `function`, getterName: `string`, setterName: `string`) → `any` | Common getter setter configuration function |
| cc.degreesToRadians(angle: `number`) → `number` | converts degrees to radians |
| cc.Director._getInstance() → `any` | — |
| cc.disableDefaultGLStates() → `any` | — |
| cc.EGLView._getInstance() → `any` | — |
| cc.enableDefaultGLStates() → `any` | — |
| cc.EventHelper() → `any` | — |
| cc.EventListener.create(argObj: `object`) → `cc.EventListener` | Create a EventListener object by json object |
| cc.getImageFormatByData(imgData: `any[]`) → `number` | get image format by image data |
| cc.GLToCGAffine(mat: `cc.kmMat4`, trans: `cc.AffineTransform`) → `any` | Convert a kmMat4 object to an affine transform object |
| cc.hexToColor(hex: `string`) → `cc.Color` | convert a string of color for style to Color. |
| cc.incrementGLDraws(addNumber: `number`) → `any` | — |
| cc.inject() → `any` | — |
| cc.LabelTTF.__getFontHeightByDiv() → `any` | — |
| cc.LabelTTF.CacheCanvasRenderCmd() → `any` | — |
| cc.LabelTTF.CacheRenderCmd() → `any` | — |
| cc.LabelTTF.CanvasRenderCmd() → `any` | — |
| cc.LabelTTF.create(text: `string`, fontName?: `string \| cc.FontDefinition`, fontSize?: `number`, dimensions?: `cc.Size`, hAlignment?: `number`, vAlignment?: `number`) → `cc.LabelTTF \| Null` | creates a cc.LabelTTF from a font name, alignment, dimension and font size **Deprecated**:since v3.0, please use the new construction instead |
| cc.LabelTTF.createWithFontDefinition() → `any` | **Deprecated**:since v3.0, please use the new construction instead |
| cc.LabelTTF.RenderCmd() → `any` | — |
| cc.LabelTTF.WebGLRenderCmd() → `any` | — |
| cc.Layer.CanvasRenderCmd() → `any` | — |
| cc.Layer.create() → `cc.Layer \| Null` | Creates a layer **Deprecated**:since v3.0, please use the new construction instead |
| cc.Layer.WebGLRenderCmd() → `any` | — |
| cc.LayerColor.CanvasRenderCmd() → `any` | — |
| cc.LayerColor.create(color: `cc.Color`, width?: `number \| Null`, height?: `number \| Null`) → `cc.LayerColor` | Creates a cc.Layer with color, width and height in Points **Deprecated**:since v3.0 please use the new construction instead |
| cc.LayerColor.WebGLRenderCmd() → `any` | — |
| cc.LayerGradient.CanvasRenderCmd() → `any` | — |
| cc.LayerGradient.create(start: `cc.Color`, end: `cc.Color`, v: `cc.Point \| Null`, stops: `any[] \| NULL`) → `cc.LayerGradient` | Creates a gradient layer **Deprecated**:since v3.0, please use the new construction instead |
| cc.LayerGradient.WebGLRenderCmd() → `any` | — |
| cc.LayerMultiplex.create() → `cc.LayerMultiplex \| Null` | Creates a cc.LayerMultiplex with one or more layers using a variable argument list. **Deprecated**:since v3.0, please use new construction instead |
| cc.lerp(a: `number`, b: `number`, r: `number`) → `any` | — |
| cc.loader._str2Uint8Array() → `any` | — |
| cc.loader.loadBinary(url: `string`, cb?: `Function`) → `any` | Load binary data by url. |
| cc.loader.loadBinarySync(url: `string`) → `Uint8Array` | Load binary data by url synchronously |
| cc.LoaderScene.preload() → `cc.LoaderScene \| *` | cc.LoaderScene.preload can present a loaderScene with download progress. |
| cc.Node.CanvasRenderCmd() → `any` | — |
| cc.Node.CanvasRenderCmd._getCompositeOperationByBlendFunc() → `any` | — |
| cc.Node.create() → `cc.Node` | Allocates and initializes a node. **Deprecated**:since v3.0, please use new construction instead. |
| cc.Node.RenderCmd() → `any` | — |
| cc.Node.WebGLRenderCmd() → `any` | — |
| cc.nodeDrawSetup(node: `cc.Node`) → `any` | Helpful macro that setups the GL server state, the correct GL program and sets the Model View Projection matrix |
| cc.p(x: `number \| cc.Point`, y: `number`) → `cc.Point` | Helper function that creates a cc.Point. |
| cc.pAdd(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | Calculates sum of two points. |
| cc.pAddIn(v1: `cc.Point`, v2: `cc.Point`) → `any` | adds one point to another (inplace) |
| cc.pAngle(a: `cc.Point`, b: `cc.Point`) → `number` | — |
| cc.pAngleSigned(a: `cc.Point`, b: `cc.Point`) → `number` | — |
| cc.pClamp(p: `Point`, min_inclusive: `number`, max_inclusive: `number`) → `cc.Point` | Clamp a point between from and to. |
| cc.pCompMult(a: `cc.Point`, b: `cc.Point`) → `cc.Point` | Multiplies a nd b components, a.x\*b.x, a.y\*b.y |
| cc.pCompOp(p: `cc.Point`, opFunc: `Function`) → `cc.Point` | Run a math operation function on each point component |
| cc.pCross(v1: `cc.Point`, v2: `cc.Point`) → `number` | Calculates cross product of two points. |
| cc.pDistance(v1: `cc.Point`, v2: `cc.Point`) → `number` | Calculates the distance between two points |
| cc.pDistanceSQ(point1: `cc.Point`, point2: `cc.Point`) → `number` | Calculates the square distance between two points (not calling sqrt() ) |
| cc.pDot(v1: `cc.Point`, v2: `cc.Point`) → `number` | Calculates dot product of two points. |
| cc.pForAngle(a: `number`) → `cc.Point` | Converts radians to a normalized vector. |
| cc.pFromSize(s: `cc.Size`) → `cc.Point` | Quickly convert cc.Size to a cc.Point |
| cc.pFuzzyEqual(a: `cc.Point`, b: `cc.Point`, variance: `number`) → `boolean` | — |
| cc.pIn(v1: `cc.Point`, v2: `cc.Point`) → `any` | copies the position of one point to another |
| cc.pIntersectPoint(A: `cc.Point`, B: `cc.Point`, C: `cc.Point`, D: `cc.Point`) → `cc.Point` | ccpIntersectPoint return the intersection point of line A-B, C-D |
| cc.pLength(v: `cc.Point`) → `number` | Calculates distance between point an origin |
| cc.pLengthSQ(v: `cc.Point`) → `number` | Calculates the square length of a cc.Point (not calling sqrt() ) |
| cc.pLerp(a: `cc.Point`, b: `cc.Point`, alpha: `number`) → `cc.Point` | Linear Interpolation between two points a and b |
| cc.pLineIntersect(A: `cc.Point`, B: `cc.Point`, C: `cc.Point`, D: `cc.Point`, retP: `cc.Point`) → `boolean` | A general line-line intersection test |
| cc.pMidpoint(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | Calculates midpoint between two points. |
| cc.pMult(point: `cc.Point`, floatVar: `number`) → `cc.Point` | Returns point multiplied by given factor. |
| cc.pMultIn(point: `cc.Point`, floatVar: `number`) → `any` | multiplies the point with the given factor (inplace) |
| cc.pNeg(point: `cc.Point`) → `cc.Point` | Returns opposite of point. |
| cc.pNormalize(v: `cc.Point`) → `cc.Point` | Returns point multiplied to a length of 1. |
| cc.pNormalizeIn(v: `cc.Point`) → `any` | normalizes the point (inplace) |
| cc.pointApplyAffineTransform(point: `cc.Point \| number`, transOrY: `cc.AffineTransform \| number`, t: `cc.AffineTransform`) → `cc.Point` | Apply the affine transformation on a point. |
| cc.pointEqualToPoint(point1: `cc.Point`, point2: `cc.Point`) → `boolean` | Check whether a point's value equals to another |
| cc.pointPixelsToPoints(pixels: `cc.Rect`) → `cc.Point` | Converts a Point in pixels to points |
| cc.pointPointsToPixels(points: `cc.Point`) → `cc.Point` | Converts a Point in points to pixels |
| cc.pPerp(point: `cc.Point`) → `cc.Point` | Calculates perpendicular of v, rotated 90 degrees counter-clockwise -- cross(v, perp(v)) >= 0 |
| cc.pProject(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | Calculates the projection of v1 over v2. |
| cc.pRotate(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | Rotates two points. |
| cc.pRotateByAngle(v: `cc.Point`, pivot: `cc.Point`, angle: `number`) → `cc.Point` | Rotates a point counter clockwise by the angle around a pivot |
| cc.pRPerp(point: `cc.Point`) → `cc.Point` | Calculates perpendicular of v, rotated 90 degrees clockwise -- cross(v, rperp(v)) <= 0 |
| cc.pSameAs(A: `cc.Point`, B: `cc.Point`) → `boolean` | check to see if both points are equal |
| cc.pSegmentIntersect(A: `cc.Point`, B: `cc.Point`, C: `cc.Point`, D: `cc.Point`) → `boolean` | ccpSegmentIntersect return YES if Segment A-B intersects with segment C-D. |
| cc.pSub(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | Calculates difference of two points. |
| cc.pSubIn(v1: `cc.Point`, v2: `cc.Point`) → `any` | subtracts one point from another (inplace) |
| cc.pToAngle(v: `cc.Point`) → `number` | Converts a vector to radians. |
| cc.pUnrotate(v1: `cc.Point`, v2: `cc.Point`) → `cc.Point` | Unrotates two points. |
| cc.pZeroIn(v: `cc.Point`) → `any` | sets the position of the point to 0 |
| cc.radiansToDegrees(angle: `number`) → `number` | converts radians to degrees |
| cc.radiansToDegress(angle: `number`) → `number` | converts radians to degrees |
| cc.rand() → `number` | get a random number from 0 to 0xffffff |
| cc.random0To1() → `number` | returns a random float between 0 and 1 |
| cc.randomMinus1To1() → `number` | returns a random float between -1 and 1 |
| cc.rect(x: `number \| cc.Rect`, y: `number`, w: `number`, h: `number`) → `cc.Rect` | Helper function that creates a cc.Rect. |
| cc.rectApplyAffineTransform(rect: `cc.Rect`, anAffineTransform: `cc.AffineTransform`) → `cc.Rect` | Apply the affine transformation on a rect. |
| cc.rectContainsPoint(rect: `cc.Rect`, point: `cc.Point`) → `boolean` | Check whether a rect contains a point |
| cc.rectContainsRect(rect1: `cc.Rect`, rect2: `cc.Rect`) → `boolean` | Check whether the rect1 contains rect2 |
| cc.rectEqualToRect(rect1: `cc.Rect`, rect2: `cc.Rect`) → `boolean` | Check whether a rect's value equals to another |
| cc.rectGetMaxX(rect: `cc.Rect`) → `number` | Returns the rightmost x-value of a rect |
| cc.rectGetMaxY(rect: `cc.Rect`) → `number` | Return the topmost y-value of a rect |
| cc.rectGetMidX(rect: `cc.Rect`) → `number` | Return the midpoint x-value of a rect |
| cc.rectGetMidY(rect: `cc.Rect`) → `number` | Return the midpoint y-value of `rect' |
| cc.rectGetMinX(rect: `cc.Rect`) → `number` | Returns the leftmost x-value of a rect |
| cc.rectGetMinY(rect: `cc.Rect`) → `number` | Return the bottommost y-value of a rect |
| cc.rectIntersection(rectA: `cc.Rect`, rectB: `cc.Rect`) → `cc.Rect` | Returns the overlapping portion of 2 rectangles |
| cc.rectIntersectsRect(rectA: `cc.Rect`, rectB: `cc.Rect`) → `boolean` | Check whether a rect intersect with another |
| cc.rectOverlapsRect(rectA: `cc.Rect`, rectB: `cc.Rect`) → `boolean` | Check whether a rect overlaps another |
| cc.rectPixelsToPoints(pixel: `cc.Rect`) → `cc.Rect` | Converts a rect in pixels to points |
| cc.rectPointsToPixels(point: `cc.Rect`) → `cc.Rect` | Converts a rect in points to pixels |
| cc.rectUnion(rectA: `cc.Rect`, rectB: `cc.Rect`) → `cc.Rect` | Returns the smallest rectangle that contains the two source rectangles. |
| cc.Scene.create() → `cc.Scene` | creates a scene **Deprecated**:since v3.0,please use new cc.Scene() instead. |
| cc.SimplePool() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| cc.size(w: `number \| cc.Size`, h: `number`) → `cc.Size` | Helper function that creates a cc.Size. |
| cc.sizeApplyAffineTransform(size: `cc.Size`, t: `cc.AffineTransform`) → `cc.Size` | Apply the affine transformation on a size. |
| cc.sizeEqualToSize(size1: `cc.Size`, size2: `cc.Size`) → `boolean` | Check whether a point's value equals to another |
| cc.sizePixelsToPoints(sizeInPixels: `cc.Size`) → `cc.Size` | Converts a size in pixels to points |
| cc.sizePointsToPixels(sizeInPoints: `cc.Size`) → `cc.Size` | Converts a Size in points to pixels |
| cc.Sprite.CanvasRenderCmd() → `any` | — |
| cc.Sprite.CanvasRenderCmd._cutRotateImageToCanvas() → `any` | — |
| cc.Sprite.create(fileName: `string \| cc.SpriteFrame \| HTMLImageElement \| cc.Texture2D`, rect: `cc.Rect`, rotated?: `boolean`) → `cc.Sprite` | Create a sprite with image path or frame name or texture or spriteFrame. **Deprecated**:since v3.0, please use new construction instead |
| cc.Sprite.createWithSpriteFrame() → `any` | **Deprecated**:since v3.0, please use new construction instead |
| cc.Sprite.createWithSpriteFrameName() → `any` | **Deprecated**:since v3.0, please use new construction instead |
| cc.Sprite.createWithTexture() → `any` | **Deprecated**:since v3.0, please use new construction instead |
| cc.Sprite.WebGLRenderCmd() → `any` | — |
| cc.SpriteBatchNode.create(fileImage: `string \| cc.Texture2D`) → `cc.SpriteBatchNode` | **Deprecated**:since v3.0, please use new construction instead |
| cc.SpriteBatchNode.createWithTexture() → `any` | **Deprecated**:since v3.0, please use new construction instead |
| cc.SpriteFrame._frameWithTextureForCanvas() → `any` | — |
| cc.SpriteFrame.create(filename: `string \| cc.Texture2D`, rect: `cc.Rect`, rotated: `boolean`, offset: `cc.Point`, originalSize: `cc.Size`) → `cc.SpriteFrame` | **Deprecated**:since v3.0, please use new construction instead |
| cc.SpriteFrame.createWithTexture() → `any` | **Deprecated**:since v3.0, please use new construction instead |
| cc.swap(x: `string`, y: `string`, ref: `any`) → `any` | **Deprecated**:since v3.0 |
| cc.tex2(u: `number`, v: `number`) → `cc.Tex2F` | Helper macro that creates an Tex2F type: A texcoord composed of 2 floats: u, y |
| cc.Texture2D._generateGrayTexture() → `any` | — |
| cc.TextureAtlas.create(fileName: `string \| cc.Texture2D`, capacity: `number`) → `cc.TextureAtlas \| Null` | Creates a TextureAtlas with an filename and with an initial capacity for Quads. **Deprecated**:since v3.0, please use new cc.TextureAtlas(fileName, capacity) instead |
| cc.TextureAtlas.createWithTexture() → `any` | **Deprecated**:since v3.0, please use new cc.TextureAtlas(texture) instead |
| cc.V3F_C4B_T2F_QuadCopy(sourceQuad: `cc.V3F_C4B_T2F_Quad`) → `cc.V3F_C4B_T2F_Quad` | — |
| cc.V3F_C4B_T2F_QuadsCopy(sourceQuads: `any[]`) → `any[]` | — |
| cc.V3F_C4B_T2F_QuadZero() → `cc.V3F_C4B_T2F_Quad` | — |
| cc.vertex2(x: `number`, y: `number`) → `cc.Vertex2F` | Helper macro that creates an Vertex2F type composed of 2 floats: x, y |
| cc.vertex3(x: `number`, y: `number`, z: `number`) → `cc.Vertex3F` | Helper macro that creates an Vertex3F type composed of 3 floats: x, y, z |
| cc.vertexLineIntersect(Ax: `number`, Ay: `number`, Bx: `number`, By: `number`, Cx: `number`, Cy: `number`, Dx: `number`, Dy: `number`) → `any` | returns whether or not the line intersects |
| cc.vertexLineToPolygon(points: `Float32Array`, stroke: `number`, vertices: `Float32Array`, offset: `number`, nuPoints: `number`) → `any` | converts a line to a polygon |
| cc.vertexListIsClockwise(verts: `any[]`) → `boolean` | returns wheter or not polygon defined by vertex list is clockwise |

## Constants & Variables

| Name | Type | Description |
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
| `cc.ALIGN_BOTTOM` | `number` | Horizontal center and vertical bottom. |
| `cc.ALIGN_BOTTOM_LEFT` | `number` | Horizontal left and vertical bottom. |
| `cc.ALIGN_BOTTOM_RIGHT` | `number` | Horizontal right and vertical bottom. |
| `cc.ALIGN_CENTER` | `number` | Horizontal center and vertical center. |
| `cc.ALIGN_LEFT` | `number` | Horizontal left and vertical center. |
| `cc.ALIGN_RIGHT` | `number` | Horizontal right and vertical center. |
| `cc.ALIGN_TOP` | `number` | Horizontal center and vertical top. |
| `cc.ALIGN_TOP_LEFT` | `number` | Horizontal left and vertical top. |
| `cc.ALIGN_TOP_RIGHT` | `number` | Horizontal right and vertical top. |
| `cc.Animation.createWithAnimationFrames` | `Function` | **Deprecated**:since v3.0, please use new construction instead |
| `cc.ATTRIBUTE_NAME_COLOR` | `string` | — |
| `cc.ATTRIBUTE_NAME_MVMAT` | `string` | — |
| `cc.ATTRIBUTE_NAME_POSITION` | `string` | — |
| `cc.ATTRIBUTE_NAME_TEX_COORD` | `string` | — |
| `cc.BATCH_VERTEX_COUNT` | `number` | The maximum vertex count for a single batched draw call. |
| `cc.BLEND_DST` | `number` | default gl blend dst function. Compatible with premultiplied alpha images. |
| `cc.BLEND_SRC` | `number` | default gl blend src function. Compatible with premultiplied alpha images. |
| `cc.CLAMP_TO_EDGE` | `number` | the constant variable equals gl.CLAMP_TO_EDGE for texture |
| `cc.COCOSNODE_RENDER_SUBPIXEL` | `number` | — |
| `cc.CONCURRENCY_HTTP_REQUEST_COUNT` | `number` | The limit count for concurrency http request, useful in some mobile browsers |
| `cc.ContainerStrategy.EQUAL_TO_FRAME` | `EqualToFrame` | — |
| `cc.ContainerStrategy.ORIGINAL_CONTAINER` | `OriginalContainer` | — |
| `cc.ContainerStrategy.PROPORTION_TO_FRAME` | `ProportionalToFrame` | — |
| `cc.ContentStrategy.EXACT_FIT` | `ExactFit` | — |
| `cc.ContentStrategy.FIXED_HEIGHT` | `FixedHeight` | — |
| `cc.ContentStrategy.FIXED_WIDTH` | `FixedWidth` | — |
| `cc.ContentStrategy.NO_BORDER` | `NoBorder` | — |
| `cc.ContentStrategy.SHOW_ALL` | `ShowAll` | — |
| `cc.CURRENT_ITEM` | `number` | default tag for current item |
| `cc.DEFAULT_ENGINE` | `string` | Default engine |
| `cc.defaultFPS` | `number` | Default fps is 60 |
| `cc.DEG` | `number` | — |
| `cc.DENSITYDPI_DEVICE` | `string` | — |
| `cc.DENSITYDPI_HIGH` | `string` | — |
| `cc.DENSITYDPI_LOW` | `string` | — |
| `cc.DENSITYDPI_MEDIUM` | `string` | — |
| `cc.DIRECTOR_FPS_INTERVAL` | `number` | — |
| `cc.DIRECTOR_STATS_POSITION` | `cc.Point` | Position of the FPS (Default: 0,0 (bottom-left corner)) |
| `cc.Director._fpsImage` | `Image` | — |
| `cc.Director._fpsImageLoaded` | `boolean` | — |
| `cc.Director.EVENT_AFTER_DRAW` | `string` | The event after draw of cc.Director |
| `cc.Director.EVENT_AFTER_UPDATE` | `string` | The event after update of cc.Director |
| `cc.Director.EVENT_AFTER_VISIT` | `string` | The event after visit of cc.Director |
| `cc.Director.EVENT_PROJECTION_CHANGED` | `string` | The event projection changed of cc.Director |
| `cc.Director.firstUseDirector` | `boolean` | — |
| `cc.Director.PROJECTION_2D` | `number` | Constant for 2D projection (orthogonal projection) |
| `cc.Director.PROJECTION_3D` | `number` | Constant for 3D projection with a fovy=60, znear=0.5f and zfar=1500. |
| `cc.Director.PROJECTION_CUSTOM` | `number` | Constant for custom projection, if cc.Director's projection set to it, it calls "updateProjection" on the projection delegate. |
| `cc.Director.PROJECTION_DEFAULT` | `number` | Constant for default projection of cc.Director, default projection is 2D projection |
| `cc.Director.sharedDirector` | `cc.DisplayLinkDirector` | — |
| `cc.DISABLE_TAG` | `number` | default disabled tag |
| `cc.DRAWNODE_TOTAL_VERTICES` | `number` | — |
| `cc.DST_ALPHA` | `number` | — |
| `cc.DST_COLOR` | `number` | — |
| `cc.ENABLE_GL_STATE_CACHE` | `number` | — |
| `cc.ENABLE_STACKABLE_ACTIONS` | `number` | — |
| `cc.ENGINE_VERSION` | `string` | The current version of cocos2d.js being used. |
| `cc.Event.ACCELERATION` | `number` | The type code of Acceleration event. |
| `cc.Event.CUSTOM` | `number` | The type code of Custom event. |
| `cc.Event.FOCUS` | `number` | The type code of UI focus event. |
| `cc.Event.KEYBOARD` | `number` | The type code of Keyboard event. |
| `cc.Event.MOUSE` | `number` | The type code of Mouse event. |
| `cc.Event.TOUCH` | `number` | The type code of Touch event. |
| `cc.EventListener.ACCELERATION` | `number` | The type code of acceleration event listener. |
| `cc.EventListener.CUSTOM` | `number` | The type code of custom event listener. |
| `cc.EventListener.FOCUS` | `number` | The type code of Focus change event listener. |
| `cc.EventListener.KEYBOARD` | `number` | The type code of keyboard event listener. |
| `cc.EventListener.MOUSE` | `number` | The type code of mouse event listener. |
| `cc.EventListener.TOUCH_ALL_AT_ONCE` | `number` | The type code of all at once touch event listener. |
| `cc.EventListener.TOUCH_ONE_BY_ONE` | `number` | The type code of one by one touch event listener. |
| `cc.EventListener.UNKNOWN` | `number` | The type code of unknown event listener. |
| `cc.EventMouse.BUTTON_4` | `number` | The tag of Mouse button 4 |
| `cc.EventMouse.BUTTON_5` | `number` | The tag of Mouse button 5 |
| `cc.EventMouse.BUTTON_6` | `number` | The tag of Mouse button 6 |
| `cc.EventMouse.BUTTON_7` | `number` | The tag of Mouse button 7 |
| `cc.EventMouse.BUTTON_8` | `number` | The tag of Mouse button 8 |
| `cc.EventMouse.BUTTON_LEFT` | `number` | The tag of Mouse left button |
| `cc.EventMouse.BUTTON_MIDDLE` | `number` | The tag of Mouse middle button (The right button number is 1 on browser) |
| `cc.EventMouse.BUTTON_RIGHT` | `number` | The tag of Mouse right button (The right button number is 2 on browser) |
| `cc.EventMouse.DOWN` | `number` | The event type code of mouse down event. |
| `cc.EventMouse.MOVE` | `number` | The event type code of mouse move event. |
| `cc.EventMouse.NONE` | `number` | The none event code of mouse event. |
| `cc.EventMouse.SCROLL` | `number` | The event type code of mouse scroll event. |
| `cc.EventMouse.UP` | `number` | The event type code of mouse up event. |
| `cc.EventTouch.EventCode` | `any` | — |
| `cc.EventTouch.MAX_TOUCHES` | `number` | The maximum touch numbers |
| `cc.FIX_ARTIFACTS_BY_STRECHING_TEXEL` | `number` | — |
| `cc.FLT_EPSILON` | `number` | — |
| `cc.FLT_MAX` | `number` | — |
| `cc.FLT_MIN` | `number` | — |
| `cc.FMT_JPG` | `number` | Image Format:JPG |
| `cc.FMT_PNG` | `number` | Image Format:PNG |
| `cc.FMT_RAWDATA` | `number` | Image Format:RAWDATA |
| `cc.FMT_TIFF` | `number` | Image Format:TIFF |
| `cc.FMT_UNKNOWN` | `number` | Image Format:UNKNOWN |
| `cc.FMT_WEBP` | `number` | Image Format:WEBP |
| `cc.g_NumberOfDraws` | `number` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.GL_ALL` | `number` | GL server side states |
| `cc.INVALID_INDEX` | `number` | — |
| `cc.ITEM_SIZE` | `number` | default size for font size |
| `cc.KEY` | `any` | Key map for keyboard event |
| `cc.LABELATLAS_DEBUG_DRAW` | `number` | — |
| `cc.LABELBMFONT_DEBUG_DRAW` | `number` | — |
| `cc.LabelTTF.__fontHeightCache` | `any` | — |
| `cc.LabelTTF._textAlign` | `any[]` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.LabelTTF._textBaseline` | `any[]` | — |
| `cc.LabelTTF.wrapInspection` | `boolean` | — |
| `cc.LINEAR` | `number` | the constant variable equals gl.LINEAR for texture |
| `cc.MIRRORED_REPEAT` | `number` | the constant variable equals gl.MIRRORED_REPEAT for texture |
| `cc.NODE_TAG_INVALID` | `number` | Default Node tag |
| `cc.Node._performing` | `number` | — |
| `cc.Node._performStacks` | `any[]` | — |
| `cc.Node._stateCallbackType` | `any` | — |
| `cc.Node.CanvasRenderCmd.RegionStatus` | `any` | — |
| `cc.NORMAL_TAG` | `number` | default tag for normal |
| `cc.ONE` | `number` | — |
| `cc.ONE_MINUS_CONSTANT_ALPHA` | `number` | — |
| `cc.ONE_MINUS_CONSTANT_COLOR` | `number` | — |
| `cc.ONE_MINUS_DST_ALPHA` | `number` | — |
| `cc.ONE_MINUS_DST_COLOR` | `number` | — |
| `cc.ONE_MINUS_SRC_ALPHA` | `number` | — |
| `cc.ONE_MINUS_SRC_COLOR` | `number` | — |
| `cc.OPTIMIZE_BLEND_FUNC_FOR_PREMULTIPLIED_ALPHA` | `number` | — |
| `cc.ORIENTATION_AUTO` | `number` | Device oriented vertically, home button on the top (UIDeviceOrientationPortraitUpsideDown) |
| `cc.ORIENTATION_LANDSCAPE` | `number` | Device oriented horizontally, home button on the right (UIDeviceOrientationLandscapeLeft) |
| `cc.ORIENTATION_PORTRAIT` | `number` | Device oriented vertically, home button on the bottom (UIDeviceOrientationPortrait) |
| `cc.PI` | `number` | PI is the ratio of a circle's circumference to its diameter. |
| `cc.PI2` | `number` | — |
| `cc.plistParser` | `cc.PlistParser` | A Plist Parser |
| `cc.POINT_EPSILON` | `number` | smallest such that 1.0+FLT_EPSILON != 1.0 |
| `cc.PVRHaveAlphaPremultiplied_` | `boolean` | — |
| `cc.Quad2.BYTES_PER_ELEMENT` | `number` | — |
| `cc.Quad3.BYTES_PER_ELEMENT` | `number` | — |
| `cc.RAD` | `number` | — |
| `cc.renderer._allNeedDraw` | `boolean` | — |
| `cc.renderer._clearFillStyle` | `string` | — |
| `cc.renderer.assignedZ` | `number` | — |
| `cc.rendererCanvas` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.rendererWebGL` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.REPEAT` | `number` | the constant variable equals gl.REPEAT for texture |
| `cc.REPEAT_FOREVER` | `number` | — |
| `cc.ResolutionPolicy.EXACT_FIT` | `number` | — |
| `cc.ResolutionPolicy.FIXED_HEIGHT` | `number` | — |
| `cc.ResolutionPolicy.FIXED_WIDTH` | `number` | — |
| `cc.ResolutionPolicy.NO_BORDER` | `number` | — |
| `cc.ResolutionPolicy.SHOW_ALL` | `number` | — |
| `cc.ResolutionPolicy.UNKNOWN` | `number` | — |
| `cc.RETINA_DISPLAY_FILENAME_SUFFIX` | `string` | — |
| `cc.s_globalOrderOfArrival` | `number` | XXX: Yes, nodes might have a sort problem once every 15 days if the game runs at 60 FPS and each frame sprites are reordered. |
| `cc.Scheduler.PRIORITY_NON_SYSTEM` | `number` | Minimum priority level for user scheduling. |
| `cc.Scheduler.PRIORITY_SYSTEM` | `number` | Priority level reserved for system services. |
| `cc.SELECTED_TAG` | `number` | default selected tag |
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
| `cc.Sprite.INDEX_NOT_INITIALIZED` | `number` | cc.Sprite invalid index on the cc.SpriteBatchNode |
| `cc.SPRITEBATCHNODE_DEBUG_DRAW` | `number` | — |
| `cc.SPRITEBATCHNODE_RENDER_SUBPIXEL` | `number` | — |
| `cc.SRC_ALPHA` | `number` | — |
| `cc.SRC_ALPHA_SATURATE` | `number` | — |
| `cc.SRC_COLOR` | `number` | — |
| `cc.Tex2F.BYTES_PER_ELEMENT` | `number` | — |
| `cc.TEXT_ALIGNMENT_CENTER` | `number` | text alignment : center |
| `cc.TEXT_ALIGNMENT_LEFT` | `number` | text alignment : left |
| `cc.TEXT_ALIGNMENT_RIGHT` | `number` | text alignment : right |
| `cc.TEXTURE_ATLAS_USE_TRIANGLE_STRIP` | `number` | — |
| `cc.TEXTURE_ATLAS_USE_VAO` | `number` | — |
| `cc.TEXTURE_NPOT_SUPPORT` | `number` | **Deprecated**:This value will be removed in 1.1 and NPOT textures will be loaded by default if the device supports it. |
| `cc.Texture2D` | `any` | — |
| `cc.Touches` | `any[]` | — |
| `cc.TouchesIntergerDict` | `any` | — |
| `cc.UIInterfaceOrientationLandscapeLeft` | `number` | — |
| `cc.UIInterfaceOrientationLandscapeRight` | `number` | — |
| `cc.UIInterfaceOrientationPortrait` | `number` | — |
| `cc.UIInterfaceOrientationPortraitUpsideDown` | `number` | — |
| `cc.UINT_MAX` | `number` | maximum unsigned int value |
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
| `cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM` | `number` | text alignment : bottom |
| `cc.VERTICAL_TEXT_ALIGNMENT_CENTER` | `number` | text alignment : center |
| `cc.VERTICAL_TEXT_ALIGNMENT_TOP` | `number` | text alignment : top |
| `cc.view._orientationChanging` | `boolean` | — |
| `cc.ZERO` | `number` | — |
| `cc.ZOOM_ACTION_TAG` | `number` | default tag for zoom action tag |
