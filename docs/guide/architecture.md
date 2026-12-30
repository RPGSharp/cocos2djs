# Web Architecture

v3.14 targets browsers exclusively and retains no JSB / native platform bindings or compatibility layers.

## Web-only Constraints

- `cc.sys.isNative` is fixed to `false`; native platform constants and branches are removed.
- `jsb_apis.js`, `cc.associateWithNative`, and VM helpers (`garbageCollect`, `dumpRoot`, `restartVM`, `cleanScript`) are removed.
- `retain` / `release` no-op implementations are removed, along with JSB stubs on `cc.RenderTexture` (`saveToFile`, `newCCImage`, `listenToBackground`, `listenToForeground`).
- `src/CCBoot.js` defaults `engineDir` to `src` and only implements browser loading.

See [v3.14 Release Notes](/guide/migration-v3.14) for replacements and compatibility details.

## Rendering

The engine supports Canvas and WebGL backends, selected by `renderMode` in `project.json` and exposed at runtime via `cc._renderType`. Scene nodes cooperate with `cc.renderer` through per-node RenderCmd implementations; `cc.Node`, `cc.Sprite` and `ccui.Scale9Sprite` each provide CanvasRenderCmd and WebGLRenderCmd classes.

`cc.EGLView` abstracts the window and resolution policy; its singleton is `cc.view`:

```js
cc.view.setDesignResolutionSize(480, 800, cc.ResolutionPolicy.SHOW_ALL);
var size = cc.view.getVisibleSize();
```

Available resolution policies: `EXACT_FIT`, `NO_BORDER`, `SHOW_ALL`, `FIXED_HEIGHT`, `FIXED_WIDTH`.

## Core Runtime

| Subsystem | Main Classes | Responsibility |
| --- | --- | --- |
| Director & Scene | `cc.Director`, `cc.Scene` | Main loop, scene stack, projection and transitions |
| Node Tree | `cc.Node`, `cc.Layer`, `cc.Sprite` | Transforms, hierarchy, rendering and action host |
| Actions | `cc.Action`, `cc.ActionInterval`, `cc.ActionManager` | Time-driven tweens and composite actions |
| Scheduler | `cc.Scheduler`, `cc.Timer` | Per-frame and timed callbacks |
| Events | `cc.eventManager`, `cc.EventListener` | Touch, mouse, keyboard and custom events |
| Assets | `cc.loader`, `cc.spriteFrameCache`, `cc.textureCache` | Async loading and caching |
| Audio | `cc.audioEngine` | Web Audio / HTML5 Audio playback |

## Extension Modules

- `ccui`: UI widget and layout hierarchy based on `ccui.Widget` / `ccui.Layout` (Button, ImageView, ScrollView, ListView, Text, TextField, etc.).
- `cocostudio`: parsers for CocosStudio-exported armature, scenes and timelines.
- `gui`: ScrollView, TableView and ControlExtension widgets.
- `spine`, `gaf`, `box2d`, `chipmunk`: third-party animation and physics wrappers.

See the [API Reference](/api/) for each module's public interface.
