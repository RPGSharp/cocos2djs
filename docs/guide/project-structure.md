# Project Structure & Modules

## Directory Layout

```text
.
├── index.html           Web entry page
├── project.json         Engine and game script config (engineDir: "src/")
├── main.js              Game bootstrap script
├── resource.js          Example asset manifest
├── myApp.js             Example game scene
├── res/                 Example assets
├── src/                 All engine source
│   ├── CCBoot.js        Bootstrapping and loader
│   ├── CCDebugger.js    Debugging and logging
│   ├── Base64Images.js  Embedded image data
│   ├── moduleConfig.json Module and script load list
│   ├── cocos2d/         Engine core modules
│   ├── extensions/      Extension modules
│   └── external/        Third-party libraries
├── @types/              TypeScript declarations (1:1 with src/)
├── docs/                VitePress documentation (English baseline; zh/ for Chinese)
├── scripts/             Build, generation and integrity-check scripts
├── licenses/            Third-party license files
├── LICENSE              Project MIT license
├── tsconfig.json        TypeScript declaration check config
└── package.json         Bun scripts and package metadata
```

## Bootstrap Flow

`src/CCBoot.js` performs the following steps:

1. Reads `project.json` (or an externally supplied config); `engineDir` defaults to `src`.
2. Reads `src/moduleConfig.json` and expands `modules` into an ordered script list.
3. Loads engine scripts in order, then loads the game scripts listed in `jsList`.
4. Calls `cc.game.onStart` to start rendering and the scene loop.

If a prebuilt single-file engine (`cocos2d.js`) is loaded instead, `cc.Class` is already defined and step 2–3 are skipped; only `jsList` is loaded.

## Module List

The `module` object in `src/moduleConfig.json` defines module dependencies and script paths relative to `engineDir` (`src/`):

| Group | Modules |
| --- | --- |
| Core | `core`, `actions`, `actions3d`, `audio`, `clipping-nodes`, `compression`, `effects`, `kazmath`, `kazmathSIMD`, `labels`, `menus`, `motion-streak`, `node-grid`, `parallax`, `particle`, `physics`, `progress-timer`, `render-texture`, `shaders`, `shape-nodes`, `text-input`, `tilemap`, `transitions`, `base4webgl`, `cocos2d` |
| Extensions | `ccbreader`, `ccpool`, `ccui`, `cocostudio`, `editbox`, `gui`, `runtime`, `spine`, `pluginx`, `extensions` |
| Third-party | `box2d`, `chipmunk`, `gaf`, `socketio`, `external` |

`cocos2d` and `extensions` are aggregate modules that include their submodules; `core` is always loaded.

## Correspondence with @types/

Every `.js` file under `src/` has a `.d.ts` file at the same relative path under `@types/`, for example:

```text
src/cocos2d/core/base-nodes/CCNode.js
@types/cocos2d/core/base-nodes/CCNode.d.ts
```

`@types/index.d.ts` aggregates all declarations via `/// <reference path="..." />`. See [TypeScript Support](/guide/typescript).
