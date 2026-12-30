# v3.13 Release Notes

The current version is **v3.13**: `cc.ENGINE_VERSION` is `"cocos2d.js v3.13"` and `package.json` declares `3.13.0`.

This release completes the Web-only restructuring and aligns the public API and TypeScript declarations with the V3.13 documentation.

## Web-only Removals

| Removed Item | Notes |
| --- | --- |
| Native platforms and `jsb.*` | All native platform support and JSB bindings are removed |
| `retain` / `release` | No-op JSB reference-counting methods are removed |
| `cc.associateWithNative` | JSB compatibility stub removed |
| `cc.sys.isNative` | Fixed to `false` with Web-only semantics |
| `garbageCollect`, `dumpRoot`, `restartVM`, `cleanScript` | JSB VM helper stubs removed |
| `cc.RenderTexture.saveToFile`, `newCCImage`, `listenToBackground`, `listenToForeground` | JSB stubs kept removed |
| `isOpacityModifyRGB` / `setOpacityModifyRGB` on `cc.Menu`, `cc.MenuItem`, `cc.ProgressTimer` | jsbinding-only stubs kept removed |

## V3.13 Web API Alignment

| Class | Additions |
| --- | --- |
| `cc.Timer` | Exposes the `CallbackTimer` alias with `ctor`, `getInterval`, `setInterval`, `update` |
| `cc.HashElement` | Provides `ctor` initialization |
| `cc.EGLView` | Corrected class docs (singleton `cc.view`), added `centerWindow` and `end` |
| `cc.LabelAtlas` | Corrected `@lends` and `startCharMap` type, added `updateAtlasValues` |
| `ccui.Button` | Added `titleFontColor` property alias |
| `ccui.Scale9Sprite` | Added `init`, `addLoadedEventListener`, `getOriginalSize`, `initWithBatchNode`, `setFlippedX/Y`, `isFlippedX/Y`, `setScale9Enabled`, `resizableSpriteWithCapInsets`, `updateWithSprite`, plus UV-based texture flipping |

## TypeScript Declarations

- `@types/` maps 1:1 to `src/` with 331 declaration files.
- `@types/index.d.ts` aggregates all declarations and is referenced by `package.json`'s `types` field.
- V3.13 type aliases (`ccs.Node`, `ccui.Node`, `ccui.ProtectedNode`, etc.) and `ctor` methods are declared.

## Upgrade Notes

1. Remove calls to `jsb.*` and `retain` / `release`; Web builds rely on JavaScript garbage collection.
2. Use Web asset APIs such as `cc.loader.load` instead of native-only resource APIs.
3. For `cc.Menu` / `cc.MenuItem` / `cc.ProgressTimer`, use general node color/opacity properties instead of the removed opacity-modify-RGB stubs.
4. Include `@types/index.d.ts` in TypeScript projects and check with [TypeScript Support](/guide/typescript).
