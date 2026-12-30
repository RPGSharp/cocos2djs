# Spine

Source: `src/extensions/spine/` · classes 2 · functions 6 · constants / vars 4

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [sp.Skeleton](#spskeleton) | `cc.Node` | — |
| [sp.SkeletonAnimation](#spskeletonanimation) | `sp.Skeleton` | The skeleton animation of spine. It updates animation's state and skeleton's world transform. |

## `sp.Skeleton`

> Inherits from `cc.Node` · Defined in `src/extensions/spine/CCSkeleton.js`

**Constructor**:new sp.Skeleton()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(skeletonDataFile?: `any`, atlasFile?: `any`, scale?: `any`) → `any` | The constructor of sp.Skeleton. override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| findBone(boneName: `string`) → `sp.spine.Bone` | Finds a bone by name. This does a string comparison for every bone. |
| findSlot(slotName: `string`) → `sp.spine.Slot` | Finds a slot by name. This does a string comparison for every slot. |
| getAttachment(slotName: `string`, attachmentName: `string`) → `sp.spine.Attachment` | Returns the attachment for the slot and attachment name. The skeleton looks first in its skin, then in the skeleton data’s default skin. |
| getBlendFunc() → `cc.BlendFunc` | Returns the blendFunc of sp.Skeleton. |
| getBoundingBox() → `cc.Rect` | Returns the bounding box of sp.Skeleton. |
| getDebugBonesEnabled() → `boolean` | Gets whether open debug bones. |
| getDebugSlotsEnabled() → `boolean` | Gets whether open debug slots. |
| getTextureAtlas(regionAttachment: `sp.spine.RegionAttachment \| sp.spine.BoundingBoxAttachment`) → `sp.spine.TextureAtlasRegion` | Return the renderer of attachment. |
| getTimeScale() → `any` | — |
| init() → `any` | Initializes a sp.Skeleton. please do not call this function by yourself, you should pass the parameters to constructor to initialize it. |
| initWithArgs(skeletonDataFile: `sp.spine.SkeletonData \| string`, atlasFile: `string \| spine.Atlas \| spine.SkeletonData`, scale?: `number`) → `any` | Initializes sp.Skeleton with Data. |
| isPremultipliedAlpha() → `boolean` | Returns whether to enable premultiplied alpha. |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| setAttachment(slotName: `string`, attachmentName: `string`) → `any` | Sets the attachment for the slot and attachment name. The skeleton looks first in its skin, then in the skeleton data’s default skin. |
| setBlendFunc(src: `cc.BlendFunc \| number`, dst?: `number`) → `any` | Sets the blendFunc of sp.Skeleton, it won't have any effect for skeleton, skeleton is using slot's data to determine the blend function. |
| setBonesToSetupPose() → `any` | Sets the bones to the setup pose, using the values from the `BoneData` list in the `SkeletonData`. |
| setDebugBones(enable: `boolean`) → `any` | Sets whether open debug bones. |
| setDebugBonesEnabled(enabled: `boolean`) → `any` | Sets whether open debug bones. |
| setDebugSlotsEnabled(enabled: `boolean`) → `any` | Sets whether open debug slots. |
| setDebugSolots(enable: `boolean`) → `any` | Sets whether open debug slots. |
| setPremultipliedAlpha(premultiplied: `number`) → `any` | Sets the premultiplied alpha value to sp.Skeleton. |
| setSkeletonData(skeletonData: `sp.spine.SkeletonData`, ownsSkeletonData: `sp.spine.SkeletonData`) → `any` | Sets skeleton data to sp.Skeleton. |
| setSkin(skinName: `string`) → `sp.spine.Skin` | Finds a skin by name and makes it the active skin. This does a string comparison for every skin. Note that setting the skin does not change which attachments are visible. |
| setSlotsToSetupPose() → `any` | Sets the slots to the setup pose, using the values from the `SlotData` list in the `SkeletonData`. |
| setTimeScale(scale: `number`) → `any` | Sets the time scale of sp.Skeleton. |
| setToSetupPose() → `any` | Sets the bones and slots to the setup pose. |
| update(dt: `number`) → `any` | Update will be called automatically every frame if "scheduleUpdate" is called when the node is "live". |
| updateWorldTransform() → `any` | Computes the world SRT from the local SRT for each bone. |

## `sp.SkeletonAnimation`

The skeleton animation of spine. It updates animation's state and skeleton's world transform.

> Inherits from `sp.Skeleton` · Defined in `src/extensions/spine/CCSkeletonAnimation.js`

**Constructor**:new sp.SkeletonAnimation()

**Methods**

| Signature | Description |
| --- | --- |
| addAnimation(trackIndex: `number`, name: `string`, loop: `boolean`, delay?: `number`) → `sp.spine.TrackEntry \| null` | Adds an animation to be played delay seconds after the current or last queued animation. |
| clearTrack(trackIndex: `number`) → `any` | Clears track of animation state by trackIndex. |
| clearTracks() → `any` | Clears all tracks of animation state. |
| findAnimation(name: `string`) → `sp.spine.Animation \| null` | Find animation with specified name |
| getCurrent(trackIndex: `any`) → `sp.spine.TrackEntry \| null` | Returns track entry by trackIndex. |
| getState() → `any` | — |
| init() → `any` | Initializes a sp.SkeletonAnimation. please do not call this function by yourself, you should pass the parameters to constructor to initialize it. |
| setAnimation(trackIndex: `number`, name: `string`, loop: `boolean`) → `sp.spine.TrackEntry \| null` | Set the current animation. Any queued animations are cleared. |
| setAnimationListener(target: `any`, callback: `Function`) → `any` | Sets event listener of sp.SkeletonAnimation. |
| setAnimationStateData(stateData: `sp.spine.AnimationStateData`) → `any` | Sets animation state data to sp.SkeletonAnimation. |
| setCompleteListener(listener: `any`) → `any` | — |
| setDisposeListener(listener: `function`) → `any` | Set the dispose listener |
| setEndListener(listener: `function`) → `any` | Set the end event listener. |
| setEventListener(listener: `any`) → `any` | — |
| setInterruptListener(listener: `function`) → `any` | Set the interrupt listener |
| setMix(fromAnimation: `string`, toAnimation: `string`, duration: `number`) → `any` | Mix applies all keyframe values, interpolated for the specified time and mixed with the current values. |
| setStartListener(listener: `function`) → `any` | Set the start event listener. |
| setTrackCompleteListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackDisposeListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackEndListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackEventListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackInterruptListener(entry: `any`, listener: `any`) → `any` | — |
| setTrackStartListener(entry: `any`, listener: `any`) → `any` | — |
| update(dt: `number`) → `any` | Update will be called automatically every frame if "scheduleUpdate" is called when the node is "live". |

## Global Functions

| Signature | Description |
| --- | --- |
| sp.Skeleton.CanvasRenderCmd() → `any` | — |
| sp.Skeleton.create(skeletonDataFile: `spine.SkeletonData \| string`, atlasFile: `string \| spine.Atlas \| spine.SkeletonData`, scale?: `number`) → `sp.Skeleton` | Creates a skeleton object. **Deprecated**:since v3.0, please use new sp.Skeleton(skeletonDataFile, atlasFile, scale) instead. |
| sp.Skeleton.WebGLRenderCmd() → `any` | — |
| sp.SkeletonTexture() → `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| sp.TrackEntryListeners() → `any` | — |
| sp.TrackEntryListeners.getListeners() → `any` | — |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `sp` | `any` | The main namespace of Spine, all classes, functions, properties and constants of Spine are defined in this namespace |
| `sp._atlasLoader` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `sp.ANIMATION_EVENT_TYPE` | `{START: number, END: number, COMPLETE: number, EVENT: number}` | The event type of spine skeleton animation. It contains event types: START(0), END(1), COMPLETE(2), EVENT(3). |
| `sp.SkeletonAnimation.createWithJsonFile` | `any` | Creates a skeleton animation object. **Deprecated**:since v3.0, please use new sp.SkeletonAnimation(skeletonDataFile, atlasFile, scale) instead. |
