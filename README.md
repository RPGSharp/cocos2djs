# cocos2d.js (Web) v3.14

[![CI](https://github.com/RPGSharp/cocos2djs/actions/workflows/ci.yml/badge.svg)](https://github.com/RPGSharp/cocos2djs/actions/workflows/ci.yml)

A Web-only 2D game engine project based on Cocos2d-html5. It targets browsers exclusively, with JSB / native bindings and related compatibility code removed. Supports both Canvas and WebGL rendering.

[简体中文](README.zh-CN.md)

## Directory Layout

    index.html           Web entry page
    project.json         Engine and game script config (engineDir: "src/")
    main.js              Game bootstrap script
    resource.js          Asset manifest (example)
    myApp.js             Game scene (example)
    res/                 Example assets
    src/                 Engine source
        CCBoot.js        Bootstrapping and loader
        CCDebugger.js    Debugging and logging
        Base64Images.js  Embedded image data
        moduleConfig.json Module and script load list
        cocos2d/         Engine core modules
        extensions/      Extension modules
        external/        Third-party libraries
    @types/              TypeScript declarations (1:1 with src/)
    docs/                VitePress documentation (English default; zh/ Chinese translation)
    scripts/             Build, generation and integrity-check scripts
    licenses/            Third-party license files
    LICENSE              MIT license for cocos2djs

## Documentation

Online documentation: <https://rpgsharp.github.io/cocos2djs/> ([简体中文](https://rpgsharp.github.io/cocos2djs/zh/))

Documentation is bilingual: English is the default and baseline, and the Chinese edition under `/zh/` is translated from it. It is built with VitePress and deployed by GitHub Actions on pushes to `develop`. Bun is used as the package manager and bundler (`bun.lock`):

    bun install
    bun run docs:dev      # local dev server
    bun run docs:build    # static site in docs/.vitepress/dist
    bun run docs:preview  # preview built site

## Build and Generation Scripts

    bun run build         # bundle engine into cocos2d.js (optional modules: bun scripts/build-cocos2d.mjs cocos2d ccui)
    bun run check         # verify src/@types 1:1 mapping, module references and JS syntax
    bun run types:gen     # regenerate @types/ from src/ JSDoc
    bun run docs:api      # regenerate English docs/api/ and Chinese docs/zh/api/

`cocos2d.js` and `scripts/.model-stats.json` are generated artifacts and ignored by Git.

## Running

Start any static HTTP server in the project root, for example:

    python3 -m http.server 8080

Then open `http://localhost:8080/`. `index.html` loads `src/CCBoot.js`, which then loads the engine sources under `src/` by module according to `project.json` and `src/moduleConfig.json`.

## License

MIT. See `LICENSE` and `licenses/`.
