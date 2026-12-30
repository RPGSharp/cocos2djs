# GAF

源码目录：`src/external/gaf/` · 类 2 个 · 函数 48 个 · 常量/变量 44 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [gaf.Asset](#gafasset) | `—` | — |
| [gaf.Object](#gafobject) | `—` | — |

## `gaf.Asset`

> 定义于 `src/external/gaf/Library/GAFAsset.js`

**构造函数**：new gaf.Asset()

**方法**

| 签名 | 说明 |
| --- | --- |
| createObject() → `gaf.Object` | — |
| createObjectAndRun(looped: `boolean`) → `gaf.Object` | — |
| ctor() → `any` | — |
| desiredAtlasScale() → `number` | Desired atlas scale. |
| getGAFFileName() → `any` | — |
| getHeader() → `GAFHeader` | — |
| getSceneColor() → `cc.color4b` | — |
| getSceneFps() → `number` | — |
| getSceneHeight() → `number` | — |
| getSceneWidth() → `number` | — |
| initWithGAFBundle(zipFilePath: `string`, entryFile: `string`, delegate: `function({path:String})`) → `boolean` | — |
| initWithGAFFile(filePath: `string`, textureLoadDelegate: `String function(String)`) → `boolean` | — |
| isAssetVersionPlayable() → `any` | — |
| isLoaded() → `any` | — |
| setDesiredAtlasScale(desiredAtlasScale: `any`) → `any` | Sets desired atlas scale. Will choose nearest atlas scale from available. |
| setRootTimelineWithName(name: `string`) → `any` | — |
| setSceneColor(color4B: `color4b_object`) → `any` | — |
| setSceneFps(fps: `number`) → `any` | — |
| setSceneHeight(height: `number`) → `any` | — |
| setSceneWidth(width: `number`) → `any` | — |
| setTextureLoadDelegate(delegate: `function`) → `any` | — |

## `gaf.Object`

> 定义于 `src/external/gaf/Library/GAFObject.js`

**构造函数**：new gaf.Object()

**方法**

| 签名 | 说明 |
| --- | --- |
| clearSequence() → `any` | — |
| ctor(scale: `any`) → `any` | — |
| getBoundingBoxForCurrentFrame() → `cc.Rect` | — |
| getCurrentFrameIndex() → `number` | — |
| getEndFrame(frameLabel: `string`) → `number` | — |
| getExternalTransform() → `any` | — |
| getFps() → `number` | — |
| getIsAnimationRunning() → `boolean` | — |
| getObjectByName(name: `string`) → `gaf.Object` | — |
| getSequences() → `[string]` | — |
| getStartFrame(frameLabel: `string`) → `number` | — |
| getTotalFrameCount() → `number` | — |
| gotoAndPlay(value: `number \| string`) → `boolean` | — |
| gotoAndStop(value: `number \| string`) → `boolean` | — |
| hasSequences() → `boolean` | — |
| isDone() → `boolean` | — |
| isLooped() → `boolean` | — |
| isReversed() → `boolean` | — |
| isVisible() → `any` | — |
| isVisibleInCurrentFrame() → `boolean` | — |
| pauseAnimation() → `any` | — |
| playSequence(name: `string`, looped: `boolean`, resume: `boolean`) → `boolean` | — |
| resumeAnimation() → `any` | — |
| setAnchorPoint(point: `any`, y: `any`) → `any` | — |
| setAnimationFinishedPlayDelegate(delegate: `function(Object)`) → `any` | — |
| setAnimationRunning() → `any` | — |
| setAnimationStartedNextLoopDelegate(delegate: `function(Object)`) → `any` | — |
| setControlDelegate(func: `function`) → `any` | — |
| setExternalTransform(affineTransform: `any`) → `any` | — |
| setFps(fps: `number`) → `any` | — |
| setFrame(index: `number`) → `boolean` | — |
| setFramePlayedDelegate(delegate: `function(Object, frame)`) → `any` | — |
| setLocator(locator: `boolean`) → `any` | — |
| setLooped(looped: `boolean`) → `any` | — |
| setReversed(reversed: `boolean`) → `any` | — |
| setSequenceDelegate(delegate: `function(Object, sequenceName)`) → `any` | — |
| start() → `any` | — |
| stop() → `any` | — |
| visit(parentCmd: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `gaf.Asset.create(gafFilePath: `string`, delegate: `function({path:String})`) → `gaf.Asset`` | — |
| `gaf.Asset.createWithBundle(zipFilePath: `string`, entryFile: `string`, delegate: `function({path:String})`) → `gaf.Asset`` | — |
| `gaf.CCGAFLoader() → `any`` | — |
| `gaf.CGAffineTransformCocosFormatFromFlashFormat() → `any`` | — |
| `gaf.DataReader() → `any`` | — |
| `gaf.Loader() → `any`` | — |
| `gaf.Object._createNullObject() → `any`` | — |
| `gaf.ReadSingleTag() → `any`` | — |
| `gaf.ReadTags() → `any`` | — |
| `gaf.Sprite.CanvasRenderCmd() → `any`` | — |
| `gaf.Sprite.WebGLRenderCmd() → `any`` | — |
| `gaf.Tag() → `any`` | — |
| `gaf.Tag.DefineAnimationFrames.doParse() → `any`` | — |
| `gaf.Tag.DefineAnimationFrames2.doParse() → `any`` | — |
| `gaf.Tag.DefineAnimationMasks.doParse() → `any`` | — |
| `gaf.Tag.DefineAnimationMasks2.doParse() → `any`` | — |
| `gaf.Tag.DefineAnimationObjects.doParse() → `any`` | — |
| `gaf.Tag.DefineAnimationObjects2.doParse() → `any`` | — |
| `gaf.Tag.DefineAtlas.doParse() → `any`` | — |
| `gaf.Tag.DefineAtlas2.doParse() → `any`` | — |
| `gaf.Tag.DefineNamedParts.doParse() → `any`` | — |
| `gaf.Tag.DefineSequences.doParse() → `any`` | — |
| `gaf.Tag.DefineStage.doParse() → `any`` | — |
| `gaf.Tag.DefineTextFields.doParse() → `any`` | — |
| `gaf.Tag.DefineTimeline.doParse() → `any`` | — |
| `gaf.Tag._readActionArguments() → `any`` | — |
| `gaf.Tag._readFilter() → `any`` | — |
| `gaf.Tag.base() → `any`` | — |
| `gaf.Tag.base.doParse() → `any`` | — |
| `gaf.Tag.base.parse() → `any`` | — |
| `gaf.TimeLine.rearrangeSubobject() → `any`` | — |
| `gaf._AssetPreload() → `any`` | — |
| `gaf._AtlasLoader.checkAtlas() → `any`` | — |
| `gaf._AtlasLoader.execute() → `any`` | — |
| `gaf._AtlasLoader.load() → `any`` | — |
| `gaf._AtlasLoader.loadArray() → `any`` | — |
| `gaf._AtlasLoader.loadFront() → `any`` | — |
| `gaf._MaskProto() → `any`` | — |
| `gaf._SpriteProto() → `any`` | — |
| `gaf._TimeLineProto() → `any`` | — |
| `gaf._glShaderInit() → `any`` | — |
| `gaf._setup() → `any`` | — |
| `gaf._setupShaders() → `any`` | — |
| `gaf._shaderCreate() → `any`` | — |
| `gaf._shaderCreateAlpha() → `any`` | — |
| `gaf._shaderCreateBlur() → `any`` | — |
| `gaf._shaderCreateGlow() → `any`` | — |
| `gaf._stateHasCtx() → `any`` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `gaf.ACTION_DISPATCH_EVENT` | `number` | — |
| `gaf.ACTION_GO_TO_AND_PLAY` | `number` | — |
| `gaf.ACTION_GO_TO_AND_STOP` | `number` | — |
| `gaf.ACTION_PLAY` | `number` | — |
| `gaf.ACTION_STOP` | `number` | — |
| `gaf.EFFECT_BLUR` | `number` | — |
| `gaf.EFFECT_COLOR_MATRIX` | `number` | — |
| `gaf.EFFECT_DROP_SHADOW` | `number` | — |
| `gaf.EFFECT_GLOW` | `number` | — |
| `gaf.FIRST_FRAME_INDEX` | `number` | — |
| `gaf.PI_EVENT_TYPE` | `number` | — |
| `gaf.PI_FRAME` | `number` | — |
| `gaf.SHADER_COLOR_MATRIX_FRAG` | `string` | — |
| `gaf.SHADER_GAUSSIAN_BLUR_FRAG` | `string` | — |
| `gaf.SHADER_GLOW_FRAG` | `string` | — |
| `gaf.TYPE_TEXTURE` | `number` | — |
| `gaf.TYPE_TEXT_FIELD` | `number` | — |
| `gaf.TYPE_TIME_LINE` | `number` | — |
| `gaf.Tag.DefineAnimationFrames.tagName` | `string` | — |
| `gaf.Tag.DefineAnimationFrames2.tagName` | `string` | — |
| `gaf.Tag.DefineAnimationMasks.tagName` | `string` | — |
| `gaf.Tag.DefineAnimationMasks2.tagName` | `string` | — |
| `gaf.Tag.DefineAnimationObjects.tagName` | `string` | — |
| `gaf.Tag.DefineAnimationObjects2.tagName` | `string` | — |
| `gaf.Tag.DefineAtlas.tagName` | `string` | — |
| `gaf.Tag.DefineAtlas2.tagName` | `string` | — |
| `gaf.Tag.DefineNamedParts.tagName` | `string` | — |
| `gaf.Tag.DefineSequences.tagName` | `string` | — |
| `gaf.Tag.DefineStage.tagName` | `string` | — |
| `gaf.Tag.DefineTextFields.tagName` | `string` | — |
| `gaf.Tag.DefineTimeline.tagName` | `string` | — |
| `gaf.Tag.End.tagName` | `string` | — |
| `gaf.Tags` | `gaf.Tag` | — |
| `gaf.UNIFORM_ALPHA_COLOR_MATRIX_APPENDIX` | `string` | — |
| `gaf.UNIFORM_ALPHA_COLOR_MATRIX_BODY` | `string` | — |
| `gaf.UNIFORM_ALPHA_TINT_MULT` | `string` | — |
| `gaf.UNIFORM_ALPHA_TINT_OFFSET` | `string` | — |
| `gaf.UNIFORM_BLUR_TEXEL_OFFSET` | `string` | — |
| `gaf.UNIFORM_GLOW_COLOR` | `string` | — |
| `gaf.UNIFORM_GLOW_TEXEL_OFFSET` | `string` | — |
| `gaf._AtlasLoader` | `any` | Created by admiral on 19.02.2015. |
| `gaf._Shaders` | `any` | — |
| `gaf._Uniforms` | `any` | — |
| `gaf._initialized` | `boolean` | — |
