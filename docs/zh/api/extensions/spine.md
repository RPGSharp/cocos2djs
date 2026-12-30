# Spine 骨骼动画

源码目录：`src/extensions/spine/` · 类 2 · 函数 6 · 常量/变量 4

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [sp.Skeleton](#spskeleton) | `cc.Node` | — |
| [sp.SkeletonAnimation](#spskeletonanimation) | `sp.Skeleton` | 脊柱的骨骼动画。它更新动画的状态和骨骼的世界变换。 |

## `sp.Skeleton`

> 继承自 `cc.Node` · 定义于 `src/extensions/spine/CCSkeleton.js`

**构造函数**：new sp.Skeleton()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(skeletonDataFile?: `any`, atlasFile?: `any`, scale?: `any`) → `any` | sp.Skeleton 的构造函数。重写它以扩展构造行为，请记住在扩展的“ctor”函数中调用“this._super()”。 |
| findBone(boneName: `string`) → `sp.spine.Bone` | 按名称找到骨头。这会对每个骨骼进行字符串比较。 |
| findSlot(slotName: `string`) → `sp.spine.Slot` | 按名称查找插槽。这会对每个槽进行字符串比较。 |
| getAttachment(slotName: `string`, attachmentName: `string`) → `sp.spine.Attachment` | 返回插槽的附件和附件名称。骨架首先查看其皮肤，然后查看骨架数据的默认皮肤。 |
| getBlendFunc() → `cc.BlendFunc` | 返回 sp.Skeleton 的 BlendFunc。 |
| getBoundingBox() → `cc.Rect` | 返回 sp.Skeleton 的边界框。 |
| getDebugBonesEnabled() → `boolean` | 获取是否打开调试骨骼。 |
| getDebugSlotsEnabled() → `boolean` | 获取是否打开调试槽。 |
| getTextureAtlas(regionAttachment: `sp.spine.RegionAttachment \| sp.spine.BoundingBoxAttachment`) → `sp.spine.TextureAtlasRegion` | 返回附件的渲染器。 |
| getTimeScale() → `any` | — |
| init() → `any` | 初始化 sp.Skeleton。请不要自己调用该函数，您应该将参数传递给构造函数来初始化它。 |
| initWithArgs(skeletonDataFile: `sp.spine.SkeletonData \| string`, atlasFile: `string \| spine.Atlas \| spine.SkeletonData`, scale?: `number`) → `any` | 使用数据初始化 sp.Skeleton。 |
| isPremultipliedAlpha() → `boolean` | 返回是否启用预乘 alpha。 |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| setAttachment(slotName: `string`, attachmentName: `string`) → `any` | 设置插槽的附件和附件名称。骨架首先查看其皮肤，然后查看骨架数据的默认皮肤。 |
| setBlendFunc(src: `cc.BlendFunc \| number`, dst?: `number`) → `any` | 设置sp.Skeleton的blendFunc，它不会对骨骼产生任何影响，骨骼是使用slot的数据来确定混合函数。 |
| setBonesToSetupPose() → `any` | 使用“SkeletonData”中“BoneData”列表中的值将骨骼设置为设置姿势。 |
| setDebugBones(enable: `boolean`) → `any` | 设置是否打开调试骨骼。 |
| setDebugBonesEnabled(enabled: `boolean`) → `any` | 设置是否打开调试骨骼。 |
| setDebugSlotsEnabled(enabled: `boolean`) → `any` | 设置是否打开调试槽。 |
| setDebugSolots(enable: `boolean`) → `any` | 设置是否打开调试槽。 |
| setPremultipliedAlpha(premultiplied: `number`) → `any` | 将预乘 alpha 值设置为 sp.Skeleton。 |
| setSkeletonData(skeletonData: `sp.spine.SkeletonData`, ownsSkeletonData: `sp.spine.SkeletonData`) → `any` | 将骨架数据设置为 sp.Skeleton。 |
| setSkin(skinName: `string`) → `sp.spine.Skin` | 按名称查找皮肤并将其设为活动皮肤。这会对每个皮肤进行字符串比较。请注意，设置皮肤不会更改哪些附件可见。 |
| setSlotsToSetupPose() → `any` | 使用“SkeletonData”中“SlotData”列表中的值将插槽设置为设置姿势。 |
| setTimeScale(scale: `number`) → `any` | 设置 sp.Skeleton 的时间尺度。 |
| setToSetupPose() → `any` | 将骨骼和插槽设置为设置姿势。 |
| update(dt: `number`) → `any` | 如果在节点“活动”时调用“scheduleUpdate”，则更新将在每一帧自动调用。 |
| updateWorldTransform() → `any` | 根据每个骨骼的本地 SRT 计算世界 SRT。 |

## `sp.SkeletonAnimation`

脊柱的骨骼动画。它更新动画的状态和骨骼的世界变换。

> 继承自 `sp.Skeleton` · 定义于 `src/extensions/spine/CCSkeletonAnimation.js`

**构造函数**：new sp.SkeletonAnimation()

**方法**

| 签名 | 说明 |
| --- | --- |
| addAnimation(trackIndex: `number`, name: `string`, loop: `boolean`, delay?: `number`) → `sp.spine.TrackEntry \| null` | 添加要在当前或最后一个排队动画之后延迟几秒播放的动画。 |
| clearTrack(trackIndex: `number`) → `any` | 通过 trackIndex 清除动画状态的轨迹。 |
| clearTracks() → `any` | 清除动画状态的所有轨迹。 |
| findAnimation(name: `string`) → `sp.spine.Animation \| null` | 查找指定名称的动画 |
| getCurrent(trackIndex: `any`) → `sp.spine.TrackEntry \| null` | 按 trackIndex 返回曲目条目。 |
| getState() → `any` | — |
| init() → `any` | 初始化 sp.SkeletonAnimation。请不要自己调用该函数，您应该将参数传递给构造函数来初始化它。 |
| setAnimation(trackIndex: `number`, name: `string`, loop: `boolean`) → `sp.spine.TrackEntry \| null` | 设置当前动画。所有排队的动画都会被清除。 |
| setAnimationListener(target: `any`, callback: `Function`) → `any` | 设置 sp.SkeletonAnimation 的事件监听器。 |
| setAnimationStateData(stateData: `sp.spine.AnimationStateData`) → `any` | 将动画状态数据设置为 sp.SkeletonAnimation。 |
| setCompleteListener(listener: `any`) → `any` | — |
| setDisposeListener(listener: `function`) → `any` | 设置处置侦听器 |
| setEndListener(listener: `function`) → `any` | 设置结束事件监听器。 |
| setEventListener(listener: `any`) → `any` | — |
| setInterruptListener(listener: `function`) → `any` | 设置中断监听器 |
| setMix(fromAnimation: `string`, toAnimation: `string`, duration: `number`) → `any` | 混合应用所有关键帧值，在指定时间内插值并与当前值混合。 |
| setStartListener(listener: `function`) → `any` | 设置启动事件监听器。 |
| setTrackCompleteListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackDisposeListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackEndListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackEventListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackInterruptListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackStartListener(entry: `any`, listener: `any`) → `any` | — |
| update(dt: `number`) → `any` | 如果在节点“活动”时调用“scheduleUpdate”，则更新将在每一帧自动调用。 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| sp.Skeleton.CanvasRenderCmd() → `any` | — |
| sp.Skeleton.create(skeletonDataFile: `spine.SkeletonData \| string`, atlasFile: `string \| spine.Atlas \| spine.SkeletonData`, scale?: `number`) → `sp.Skeleton` | 创建一个骨架对象。 **已弃用**：从 v3.0 开始，请使用 new sp.Skeleton(sculptureDataFile, atlasFile, scale) 代替。 |
| sp.Skeleton.WebGLRenderCmd() → `any` | — |
| sp.SkeletonTexture() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| sp.TrackEntryListeners() → `any` | — |
| sp.TrackEntryListeners.getListeners() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `sp` | `any` | Spine的主命名空间，Spine的所有类、函数、属性和常量都定义在这个命名空间中 |
| `sp._atlasLoader` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `sp.ANIMATION_EVENT_TYPE` | `{START: number, END: number, COMPLETE: number, EVENT: number}` | 脊柱骨骼动画的事件类型。它包含事件类型：START(0)、END(1)、COMPLETE(2)、EVENT(3)。 |
| `sp.SkeletonAnimation.createWithJsonFile` | `any` | 创建骨骼动画对象。 **已弃用**：从 v3.0 开始，请使用 new sp.SkeletonAnimation(sculptureDataFile, atlasFile, scale) 代替。 |
