# CocosBuilder 读取器

源码目录：`src/extensions/ccb-reader/` · 类 33 · 函数 38 · 常量/变量 9

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.BuilderAnimationManager](#ccbuilderanimationmanager) | `cc.Class` | — |
| [cc.BuilderAnimationManagerDelegate](#ccbuilderanimationmanagerdelegate) | `cc.Class` | — |
| [cc.BuilderFileLoader](#ccbuilderfileloader) | `cc.NodeLoader` | — |
| [cc.BuilderKeyframe](#ccbuilderkeyframe) | `—` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| [cc.BuilderMemberVariableAssigner](#ccbuildermembervariableassigner) | `—` | — |
| [cc.BuilderReader](#ccbuilderreader) | `—` | 解析CocosBuilder生成的CCBI文件 |
| [cc.BuilderRotateTo](#ccbuilderrotateto) | `cc.ActionInterval` | — |
| [cc.BuilderRotateXTo](#ccbuilderrotatexto) | `cc.ActionInterval` | — |
| [cc.BuilderRotateYTo](#ccbuilderrotateyto) | `cc.ActionInterval` | — |
| [cc.BuilderScriptOwnerProtocol](#ccbuilderscriptownerprotocol) | `cc.Class` | — |
| [cc.BuilderSelectorResolver](#ccbuilderselectorresolver) | `cc.Class` | — |
| [cc.BuilderSequence](#ccbuildersequence) | `—` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| [cc.BuilderSequenceProperty](#ccbuildersequenceproperty) | `cc.Class` | — |
| [cc.BuilderSetSpriteFrame](#ccbuildersetspriteframe) | `cc.ActionInstant` | — |
| [cc.BuilderSoundEffect](#ccbuildersoundeffect) | `cc.ActionInstant` | — |
| [cc.BuilderValue](#ccbuildervalue) | `cc.Class` | — |
| [cc.ControlButtonLoader](#cccontrolbuttonloader) | `cc.ControlLoader` | — |
| [cc.ControlLoader](#cccontrolloader) | `cc.NodeLoader` | — |
| [cc.LabelBMFontLoader](#cclabelbmfontloader) | `cc.NodeLoader` | — |
| [cc.LabelTTFLoader](#cclabelttfloader) | `cc.NodeLoader` | — |
| [cc.LayerColorLoader](#cclayercolorloader) | `cc.LayerLoader` | — |
| [cc.LayerGradientLoader](#cclayergradientloader) | `cc.LayerLoader` | — |
| [cc.LayerLoader](#cclayerloader) | `cc.NodeLoader` | — |
| [cc.MenuItemImageLoader](#ccmenuitemimageloader) | `cc.MenuItemLoader` | — |
| [cc.MenuItemLoader](#ccmenuitemloader) | `cc.NodeLoader` | — |
| [cc.MenuLoader](#ccmenuloader) | `cc.LayerLoader` | — |
| [cc.NodeLoader](#ccnodeloader) | `cc.Class` | — |
| [cc.NodeLoaderLibrary](#ccnodeloaderlibrary) | `—` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| [cc.NodeLoaderListener](#ccnodeloaderlistener) | `—` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| [cc.ParticleSystemLoader](#ccparticlesystemloader) | `cc.NodeLoader` | — |
| [cc.Scale9SpriteLoader](#ccscale9spriteloader) | `cc.NodeLoader` | — |
| [cc.ScrollViewLoader](#ccscrollviewloader) | `cc.NodeLoader` | — |
| [cc.SpriteLoader](#ccspriteloader) | `cc.NodeLoader` | — |

## `cc.BuilderAnimationManager`

> 继承自 `cc.Class` · 定义于 `src/extensions/ccb-reader/CCBAnimationManager.js`

**构造函数**：new cc.BuilderAnimationManager()

**方法**

| 签名 | 说明 |
| --- | --- |
| addDocumentCallbackControlEvents(controlEvents: `any`) → `any` | — |
| addDocumentCallbackName(name: `any`) → `any` | — |
| addDocumentCallbackNode(node: `any`) → `any` | — |
| addDocumentOutletName(name: `any`) → `any` | — |
| addDocumentOutletNode(node: `any`) → `any` | — |
| addNode(node: `any`, seq: `any`) → `any` | — |
| ctor() → `any` | — |
| debug() → `any` | — |
| getActionForCallbackChannel(channel: `any`) → `any` | — |
| getActionForSoundChannel(channel: `any`) → `any` | — |
| getAutoPlaySequenceId() → `any` | — |
| getContainerSize(node: `any`) → `any` | — |
| getDelegate() → `any` | — |
| getDocumentCallbackControlEvents() → `any` | — |
| getDocumentCallbackNames() → `any` | — |
| getDocumentCallbackNodes() → `any` | — |
| getDocumentControllerName() → `any` | — |
| getDocumentOutletNames() → `any` | — |
| getDocumentOutletNodes() → `any` | — |
| getKeyframeCallbacks() → `any` | — |
| getLastCompletedSequenceName() → `any` | — |
| getOwner() → `any` | — |
| getRootContainerSize() → `any` | — |
| getRootNode() → `any` | — |
| getRunningSequenceName() → `any` | — |
| getSequences() → `any` | — |
| init() → `any` | — |
| moveAnimationsFromNode(fromNode: `any`, toNode: `any`) → `any` | — |
| runAnimations(name: `any`, tweenDuration: `any`) → `any` | — |
| runAnimationsForSequenceIdTweenDuration(nSeqId: `any`, tweenDuration: `any`) → `any` | — |
| runAnimationsForSequenceNamed(name: `any`) → `any` | — |
| runAnimationsForSequenceNamedTweenDuration(name: `any`, tweenDuration: `any`) → `any` | — |
| setAnimationCompletedCallback(target: `any`, callbackFunc: `any`) → `any` | — |
| setAutoPlaySequenceId(autoPlaySequenceId: `any`) → `any` | — |
| setBaseValue(value: `any`, node: `any`, propName: `any`) → `any` | — |
| setCallFunc(callFunc: `any`, callbackNamed: `any`) → `any` | — |
| setCompletedAnimationCallback(target: `any`, callbackFunc: `any`) → `any` | — |
| setDelegate(delegate: `any`) → `any` | — |
| setDocumentControllerName(name: `any`) → `any` | — |
| setOwner(owner: `any`) → `any` | — |
| setRootContainerSize(rootContainerSize: `any`) → `any` | — |
| setRootNode(rootNode: `any`) → `any` | — |
| setSequences(seqs: `any`) → `any` | — |

## `cc.BuilderAnimationManagerDelegate`

> 继承自 `cc.Class` · 定义于 `src/extensions/ccb-reader/CCBAnimationManager.js`

**构造函数**：new cc.BuilderAnimationManagerDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| completedAnimationSequenceNamed(name: `any`) → `any` | — |

## `cc.BuilderFileLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCControlLoader.js`

**构造函数**：new cc.BuilderFileLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeCCBFile(node: `any`, parent: `any`, propertyName: `any`, ccbFileNode: `any`, ccbReader: `any`) → `any` | — |

## `cc.BuilderKeyframe`

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

> 定义于 `src/extensions/ccb-reader/CCBKeyframe.js`

**构造函数**：new cc.BuilderKeyframe()

**方法**

| 签名 | 说明 |
| --- | --- |
| getEasingOpt() → `any` | — |
| getEasingType() → `any` | — |
| getTime() → `any` | — |
| getValue() → `any` | — |
| setEasingOpt(easingOpt: `any`) → `any` | — |
| setEasingType(easingType: `any`) → `any` | — |
| setTime(time: `any`) → `any` | — |
| setValue(value: `any`) → `any` | — |

## `cc.BuilderMemberVariableAssigner`

> 定义于 `src/extensions/ccb-reader/CCBReaderUtil.js`

**构造函数**：new cc.BuilderMemberVariableAssigner()

**方法**

| 签名 | 说明 |
| --- | --- |
| onAssignCCBCustomProperty(target: `any`, memberVariableName: `string`, value: `*`) → `boolean` | 分配自定义属性的回调函数。 |
| onAssignCCBMemberVariable(target: `any`, memberVariableName: `string`, node: `cc.Node`) → `boolean` | 给成员变量赋值的回调函数。 |

## `cc.BuilderReader`

解析CocosBuilder生成的CCBI文件

> 定义于 `src/extensions/ccb-reader/CCBReader.js`

**构造函数**：new cc.BuilderReader()

**方法**

| 签名 | 说明 |
| --- | --- |
| addDocumentCallbackControlEvents(controlEvents: `any`) → `any` | — |
| addDocumentCallbackName(name: `any`) → `any` | — |
| addDocumentCallbackNode(node: `any`) → `any` | — |
| addOwnerCallbackControlEvents(event: `any`) → `any` | — |
| addOwnerCallbackName(name: `any`) → `any` | — |
| addOwnerCallbackNode(node: `any`) → `any` | — |
| addOwnerOutletName(name: `any`) → `any` | — |
| addOwnerOutletNode(node: `any`) → `any` | — |
| createSceneWithNodeGraphFromFile(ccbFileName: `any`, owner: `any`, parentSize: `any`, animationManager: `any`) → `any` | — |
| ctor(ccNodeLoaderLibrary: `any`, ccbMemberVariableAssigner: `any`, ccbSelectorResolver: `any`, ccNodeLoaderListener: `any`) → `any` | — |
| getAnimatedProperties() → `any` | — |
| getAnimationManager() → `any` | — |
| getAnimationManagers() → `any` | — |
| getAnimationManagersForNodes() → `any` | — |
| getCCBMemberVariableAssigner() → `any` | — |
| getCCBRootPath() → `any` | — |
| getCCBSelectorResolver() → `any` | — |
| getLoadedSpriteSheet() → `any` | — |
| getNodesWithAnimationManagers() → `any` | — |
| getOwner() → `any` | — |
| getOwnerCallbackControlEvents() → `any` | — |
| getOwnerCallbackNames() → `any` | — |
| getOwnerCallbackNodes() → `any` | — |
| getOwnerOutletNames() → `any` | — |
| getOwnerOutletNodes() → `any` | — |
| initWithData(data: `any`, owner: `any`) → `any` | — |
| isJSControlled() → `any` | — |
| readBool() → `any` | — |
| readByte() → `any` | — |
| readCachedString() → `any` | — |
| readFileWithCleanUp(cleanUp: `any`) → `any` | — |
| readFloat() → `any` | — |
| readInt(signed: `any`) → `any` | — |
| readKeyframe(type: `any`) → `any` | — |
| readNodeGraphFromData(data: `any`, owner: `any`, parentSize: `any`) → `any` | — |
| readNodeGraphFromFile(ccbFileName: `any`, owner: `any`, parentSize: `any`, animationManager: `any`) → `any` | — |
| setAnimationManager(animationManager: `any`) → `any` | — |
| setAnimationManagers(animationManagers: `any`) → `any` | — |
| setCCBRootPath(rootPath: `any`) → `any` | — |

## `cc.BuilderRotateTo`

> 继承自 `cc.ActionInterval` · 定义于 `src/extensions/ccb-reader/CCBAnimationManager.js`

**构造函数**：new cc.BuilderRotateTo()

**方法**

| 签名 | 说明 |
| --- | --- |
| initWithDuration(duration?: `any`, angle?: `any`) → `any` | — |
| startWithTarget(node?: `any`) → `any` | — |
| update(time?: `any`) → `any` | — |

## `cc.BuilderRotateXTo`

> 继承自 `cc.ActionInterval` · 定义于 `src/extensions/ccb-reader/CCBAnimationManager.js`

**构造函数**：new cc.BuilderRotateXTo()

## `cc.BuilderRotateYTo`

> 继承自 `cc.ActionInterval` · 定义于 `src/extensions/ccb-reader/CCBAnimationManager.js`

**构造函数**：new cc.BuilderRotateYTo()

## `cc.BuilderScriptOwnerProtocol`

> 继承自 `cc.Class` · 定义于 `src/extensions/ccb-reader/CCBReaderUtil.js`

**构造函数**：new cc.BuilderScriptOwnerProtocol()

**方法**

| 签名 | 说明 |
| --- | --- |
| createNew() → `any` | — |

## `cc.BuilderSelectorResolver`

> 继承自 `cc.Class` · 定义于 `src/extensions/ccb-reader/CCBReaderUtil.js`

**构造函数**：new cc.BuilderSelectorResolver()

**方法**

| 签名 | 说明 |
| --- | --- |
| onResolveCCBCCCallFuncSelector(target: `any`, selectorName: `any`) → `any` | — |
| onResolveCCBCCControlSelector(target: `any`, selectorName: `any`) → `any` | — |
| onResolveCCBCCMenuItemSelector(target: `any`, selectorName: `any`) → `any` | — |

## `cc.BuilderSequence`

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

> 定义于 `src/extensions/ccb-reader/CCBSequence.js`

**构造函数**：new cc.BuilderSequence()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getCallbackChannel() → `any` | — |
| getChainedSequenceId() → `any` | — |
| getDuration() → `any` | — |
| getName() → `any` | — |
| getSequenceId() → `any` | — |
| getSoundChannel() → `any` | — |
| setCallbackChannel(channel: `any`) → `any` | — |
| setChainedSequenceId(chainedSequenceId: `any`) → `any` | — |
| setDuration(duration: `any`) → `any` | — |
| setName(name: `any`) → `any` | — |
| setSequenceId(sequenceId: `any`) → `any` | — |
| setSoundChannel(channel: `any`) → `any` | — |

## `cc.BuilderSequenceProperty`

> 继承自 `cc.Class` · 定义于 `src/extensions/ccb-reader/CCBSequence.js`

**构造函数**：new cc.BuilderSequenceProperty()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getKeyframes() → `any` | — |
| getName() → `any` | — |
| getType() → `any` | — |
| init() → `any` | — |
| setName(name: `any`) → `any` | — |
| setType(type: `any`) → `any` | — |

## `cc.BuilderSetSpriteFrame`

> 继承自 `cc.ActionInstant` · 定义于 `src/extensions/ccb-reader/CCBAnimationManager.js`

**构造函数**：new cc.BuilderSetSpriteFrame()

**方法**

| 签名 | 说明 |
| --- | --- |
| initWithSpriteFrame(spriteFrame: `any`) → `any` | — |
| update(time?: `any`) → `any` | — |

## `cc.BuilderSoundEffect`

> 继承自 `cc.ActionInstant` · 定义于 `src/extensions/ccb-reader/CCBAnimationManager.js`

**构造函数**：new cc.BuilderSoundEffect()

**方法**

| 签名 | 说明 |
| --- | --- |
| init(file: `any`) → `any` | — |
| update(dt?: `any`) → `any` | — |

## `cc.BuilderValue`

> 继承自 `cc.Class` · 定义于 `src/extensions/ccb-reader/CCBValue.js`

**构造函数**：new cc.BuilderValue()

**方法**

| 签名 | 说明 |
| --- | --- |
| getBoolValue() → `any` | — |
| getByteValue() → `any` | — |
| getFloatValue() → `any` | — |
| getIntValue() → `any` | — |
| getPointer() → `any` | — |
| getValue() → `any` | — |

## `cc.ControlButtonLoader`

> 继承自 `cc.ControlLoader` · 定义于 `src/extensions/ccb-reader/CCControlLoader.js`

**构造函数**：new cc.ControlButtonLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeCheck(node: `any`, parent: `any`, propertyName: `any`, check: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor3(node: `any`, parent: `any`, propertyName: `any`, ccColor3B: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloatScale(node: `any`, parent: `any`, propertyName: `any`, floatScale: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFontTTF(node: `any`, parent: `any`, propertyName: `any`, fontTTF: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypePoint(node: `any`, parent: `any`, propertyName: `any`, point: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSize(node: `any`, parent: `any`, propertyName: `any`, size: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSpriteFrame(node: `any`, parent: `any`, propertyName: `any`, spriteFrame: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeString(node: `any`, parent: `any`, propertyName: `any`, stringValue: `any`, ccbReader: `any`) → `any` | — |

## `cc.ControlLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCControlLoader.js`

**构造函数**：new cc.ControlLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlockCCControl(node: `any`, parent: `any`, propertyName: `any`, blockCCControlData: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeCheck(node: `any`, parent: `any`, propertyName: `any`, check: `any`, ccbReader: `any`) → `any` | — |

## `cc.LabelBMFontLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.LabelBMFontLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlendFunc(node: `any`, parent: `any`, propertyName: `any`, ccBlendFunc: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeByte(node: `any`, parent: `any`, propertyName: `any`, byteValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor3(node: `any`, parent: `any`, propertyName: `any`, ccColor3B: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFntFile(node: `any`, parent: `any`, propertyName: `any`, fntFile: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeText(node: `any`, parent: `any`, propertyName: `any`, textValue: `any`, ccbReader: `any`) → `any` | — |

## `cc.LabelTTFLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.LabelTTFLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlendFunc(node: `any`, parent: `any`, propertyName: `any`, ccBlendFunc: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeByte(node: `any`, parent: `any`, propertyName: `any`, byteValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor3(node: `any`, parent: `any`, propertyName: `any`, ccColor3B: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloatScale(node: `any`, parent: `any`, propertyName: `any`, floatScale: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFontTTF(node: `any`, parent: `any`, propertyName: `any`, fontTTF: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeIntegerLabeled(node: `any`, parent: `any`, propertyName: `any`, integerLabeled: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSize(node: `any`, parent: `any`, propertyName: `any`, size: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeText(node: `any`, parent: `any`, propertyName: `any`, textValue: `any`, ccbReader: `any`) → `any` | — |

## `cc.LayerColorLoader`

> 继承自 `cc.LayerLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.LayerColorLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlendFunc(node: `any`, parent: `any`, propertyName: `any`, ccBlendFunc: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeByte(node: `any`, parent: `any`, propertyName: `any`, byteValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor3(node: `any`, parent: `any`, propertyName: `any`, ccColor3B: `any`, ccbReader: `any`) → `any` | — |

## `cc.LayerGradientLoader`

> 继承自 `cc.LayerLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.LayerGradientLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlendFunc(node: `any`, parent: `any`, propertyName: `any`, ccBlendFunc: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeByte(node: `any`, parent: `any`, propertyName: `any`, byteValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor3(node: `any`, parent: `any`, propertyName: `any`, ccColor3B: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypePoint(node: `any`, parent: `any`, propertyName: `any`, point: `any`, ccbReader: `any`) → `any` | — |

## `cc.LayerLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.LayerLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeCheck(node: `any`, parent: `any`, propertyName: `any`, check: `any`, ccbReader: `any`) → `any` | — |

## `cc.MenuItemImageLoader`

> 继承自 `cc.MenuItemLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.MenuItemImageLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeSpriteFrame(node: `any`, parent: `any`, propertyName: `any`, spriteFrame: `any`, ccbReader: `any`) → `any` | — |

## `cc.MenuItemLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.MenuItemLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlock(node: `any`, parent: `any`, propertyName: `any`, blockData: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeCheck(node: `any`, parent: `any`, propertyName: `any`, check: `any`, ccbReader: `any`) → `any` | — |

## `cc.MenuLoader`

> 继承自 `cc.LayerLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.MenuLoader()

## `cc.NodeLoader`

> 继承自 `cc.Class` · 定义于 `src/extensions/ccb-reader/CCNodeLoader.js`

**构造函数**：new cc.NodeLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getCustomProperties() → `any` | — |
| loadCCNode(parent: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeAnimation(node: `any`, parent: `any`, propertyName: `any`, ccAnimation: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeBlendFunc(node: `any`, parent: `any`, propertyName: `any`, ccBlendFunc: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeBlock(node: `any`, parent: `any`, propertyName: `any`, blockData: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeBlockCCControl(node: `any`, parent: `any`, propertyName: `any`, blockCCControlData: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeByte(node: `any`, parent: `any`, propertyName: `any`, byteValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeCCBFile(node: `any`, parent: `any`, propertyName: `any`, ccbFileNode: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeCheck(node: `any`, parent: `any`, propertyName: `any`, check: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor3(node: `any`, parent: `any`, propertyName: `any`, ccColor3B: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor4FVar(node: `any`, parent: `any`, propertyName: `any`, ccColor4FVar: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeDegrees(node: `any`, parent: `any`, propertyName: `any`, degrees: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFlip(node: `any`, parent: `any`, propertyName: `any`, flip: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloat(node: `any`, parent: `any`, propertyName: `any`, floatValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloatScale(node: `any`, parent: `any`, propertyName: `any`, floatScale: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloatVar(node: `any`, parent: `any`, propertyName: `any`, floatVar: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloatXY(node: `any`, parent: `any`, propertyName: `any`, xy: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFntFile(node: `any`, parent: `any`, propertyName: `any`, fntFile: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFontTTF(node: `any`, parent: `any`, propertyName: `any`, fontTTF: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeInteger(node: `any`, parent: `any`, propertyName: `any`, integer: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeIntegerLabeled(node: `any`, parent: `any`, propertyName: `any`, integerLabeled: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypePoint(node: `any`, parent: `any`, propertyName: `any`, position: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypePointLock(node: `any`, parent: `any`, propertyName: `any`, pointLock: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypePosition(node: `any`, parent: `any`, propertyName: `any`, position: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeScaleLock(node: `any`, parent: `any`, propertyName: `any`, scaleLock: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSize(node: `any`, parent: `any`, propertyName: `any`, sizeValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSpriteFrame(node: `any`, parent: `any`, propertyName: `any`, spriteFrame: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeString(node: `any`, parent: `any`, propertyName: `any`, strValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeText(node: `any`, parent: `any`, propertyName: `any`, textValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeTexture(node: `any`, parent: `any`, propertyName: `any`, ccTexture2D: `any`, ccbReader: `any`) → `any` | — |
| parseProperties(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeAnimation(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeBlendFunc(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeBlock(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeBlockCCControl(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeByte(node: `any`, parent: `any`, ccbReader: `any`, propertyName: `any`) → `any` | — |
| parsePropTypeCCBFile(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeCheck(node: `any`, parent: `any`, ccbReader: `any`, propertyName: `any`) → `any` | — |
| parsePropTypeColor3(node: `any`, parent: `any`, ccbReader: `any`, propertyName: `any`) → `any` | — |
| parsePropTypeColor4FVar(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeDegrees(node: `any`, parent: `any`, ccbReader: `any`, propertyName: `any`) → `any` | — |
| parsePropTypeFlip(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeFloat(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeFloatScale(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeFloatVar(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeFloatXY(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeFntFile(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeFontTTF(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeInteger(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeIntegerLabeled(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypePoint(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypePointLock(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypePosition(node: `any`, parent: `any`, ccbReader: `any`, propertyName: `any`) → `any` | — |
| parsePropTypeScaleLock(node: `any`, parent: `any`, ccbReader: `any`, propertyName: `any`) → `any` | — |
| parsePropTypeSize(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeSpriteFrame(node: `any`, parent: `any`, ccbReader: `any`, propertyName: `any`) → `any` | — |
| parsePropTypeString(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeText(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |
| parsePropTypeTexture(node: `any`, parent: `any`, ccbReader: `any`) → `any` | — |

## `cc.NodeLoaderLibrary`

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

> 定义于 `src/extensions/ccb-reader/CCNodeLoaderLibrary.js`

**构造函数**：new cc.NodeLoaderLibrary()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getCCNodeLoader(className: `any`) → `any` | — |
| purge(releaseCCNodeLoaders: `any`) → `any` | — |
| registerCCNodeLoader(className: `any`, ccNodeLoader: `any`) → `any` | — |
| registerDefaultCCNodeLoaders() → `any` | — |
| unregisterCCNodeLoader(className: `any`) → `any` | — |

## `cc.NodeLoaderListener`

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

> 定义于 `src/extensions/ccb-reader/CCBReaderUtil.js`

**构造函数**：new cc.NodeLoaderListener()

**方法**

| 签名 | 说明 |
| --- | --- |
| onNodeLoaded(node: `any`, nodeLoader: `any`) → `any` | — |

## `cc.ParticleSystemLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.ParticleSystemLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlendFunc(node: `any`, parent: `any`, propertyName: `any`, ccBlendFunc: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor4FVar(node: `any`, parent: `any`, propertyName: `any`, ccColor4FVar: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloat(node: `any`, parent: `any`, propertyName: `any`, floatValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloatVar(node: `any`, parent: `any`, propertyName: `any`, floatVar: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeInteger(node: `any`, parent: `any`, propertyName: `any`, integerValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeIntegerLabeled(node: `any`, parent: `any`, propertyName: `any`, integerLabeled: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypePoint(node: `any`, parent: `any`, propertyName: `any`, point: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeTexture(node: `any`, parent: `any`, propertyName: `any`, ccTexture2D: `any`, ccbReader: `any`) → `any` | — |

## `cc.Scale9SpriteLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCControlLoader.js`

**构造函数**：new cc.Scale9SpriteLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlendFunc(node: `any`, parent: `any`, propertyName: `any`, ccBlendFunc: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeByte(node: `any`, parent: `any`, propertyName: `any`, byteValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor3(node: `any`, parent: `any`, propertyName: `any`, ccColor3B: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloat(node: `any`, parent: `any`, propertyName: `any`, floatValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSize(node: `any`, parent: `any`, propertyName: `any`, size: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSpriteFrame(node: `any`, parent: `any`, propertyName: `any`, spriteFrame: `any`, ccbReader: `any`) → `any` | — |

## `cc.ScrollViewLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCControlLoader.js`

**构造函数**：new cc.ScrollViewLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeCCBFile(node: `any`, parent: `any`, propertyName: `any`, ccbFileNode: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeCheck(node: `any`, parent: `any`, propertyName: `any`, check: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFloat(node: `any`, parent: `any`, propertyName: `any`, floatValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeIntegerLabeled(node: `any`, parent: `any`, propertyName: `any`, integerLabeled: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSize(node: `any`, parent: `any`, propertyName: `any`, size: `any`, ccbReader: `any`) → `any` | — |

## `cc.SpriteLoader`

> 继承自 `cc.NodeLoader` · 定义于 `src/extensions/ccb-reader/CCSpriteLoader.js`

**构造函数**：new cc.SpriteLoader()

**方法**

| 签名 | 说明 |
| --- | --- |
| onHandlePropTypeBlendFunc(node: `any`, parent: `any`, propertyName: `any`, ccbBlendFunc: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeByte(node: `any`, parent: `any`, propertyName: `any`, byteValue: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeColor3(node: `any`, parent: `any`, propertyName: `any`, ccColor3B: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeFlip(node: `any`, parent: `any`, propertyName: `any`, flip: `any`, ccbReader: `any`) → `any` | — |
| onHandlePropTypeSpriteFrame(node: `any`, parent: `any`, propertyName: `any`, ccSpriteFrame: `any`, ccbReader: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.BuilderFileLoader.loader() → `any` | — |
| cc.BuilderReader.concat() → `any` | — |
| cc.BuilderReader.deletePathExtension() → `any` | — |
| cc.BuilderReader.endsWith() → `any` | — |
| cc.BuilderReader.getResolutionScale() → `any` | — |
| cc.BuilderReader.getResourcePath() → `any` | — |
| cc.BuilderReader.lastPathComponent() → `any` | — |
| cc.BuilderReader.load() → `any` | — |
| cc.BuilderReader.loadAsScene() → `any` | — |
| cc.BuilderReader.registerController() → `any` | — |
| cc.BuilderReader.setResolutionScale() → `any` | — |
| cc.BuilderReader.setResourcePath() → `any` | — |
| cc.BuilderReader.toLowerCase() → `any` | — |
| cc.BuilderRotateTo.create() → `any` | — |
| cc.BuilderRotateXTo.create() → `any` | — |
| cc.BuilderRotateYTo.create() → `any` | — |
| cc.BuilderSetSpriteFrame.create() → `any` | — |
| cc.BuilderSoundEffect.create() → `any` | — |
| cc.BuilderValue.create() → `any` | — |
| cc.ControlButtonLoader.loader() → `any` | — |
| cc.getAbsolutePosition() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| cc.LabelBMFontLoader.loader() → `any` | — |
| cc.LabelTTFLoader.loader() → `any` | — |
| cc.LayerColorLoader.loader() → `any` | — |
| cc.LayerGradientLoader.loader() → `any` | — |
| cc.LayerLoader.loader() → `any` | — |
| cc.MenuItemImageLoader.loader() → `any` | — |
| cc.MenuLoader.loader() → `any` | — |
| cc.NodeLoader.loader() → `any` | — |
| cc.NodeLoaderLibrary.library() → `any` | — |
| cc.NodeLoaderLibrary.newDefaultCCNodeLoaderLibrary() → `any` | — |
| cc.NodeLoaderLibrary.purgeSharedCCNodeLoaderLibrary() → `any` | — |
| cc.NodeLoaderLibrary.sharedCCNodeLoaderLibrary() → `any` | — |
| cc.ParticleSystemLoader.loader() → `any` | — |
| cc.Scale9SpriteLoader.loader() → `any` | — |
| cc.ScrollViewLoader.loader() → `any` | — |
| cc.setRelativeScale() → `any` | — |
| cc.SpriteLoader.loader() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.BOOL_VALUE` | `number` | — |
| `cc.BuilderReader._ccbResolutionScale` | `number` | — |
| `cc.BuilderReader._controllerClassCache` | `any` | — |
| `cc.BuilderReader._resourcePath` | `string` | — |
| `cc.FLOAT_VALUE` | `number` | — |
| `cc.INT_VALUE` | `number` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.NodeLoaderLibrary.sSharedCCNodeLoaderLibrary` | `cc.NodeLoaderLibrary` | — |
| `cc.POINTER_VALUE` | `number` | — |
| `cc.UNSIGNEDCHAR_VALUE` | `number` | — |
