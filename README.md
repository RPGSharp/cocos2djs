# Cocos2d-JS (Web) v3.14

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
    docs/                VitePress documentation (API in docs/api/)
    scripts/             Build, generation and integrity-check scripts
    licenses/            Third-party license files
    LICENSE              MIT license for cocos2djs

## Documentation

Online documentation: <https://rpgsharp.github.io/cocos2djs/>

Documentation is built with VitePress and deployed by GitHub Actions on pushes to `develop`:

    npm install
    npm run docs:dev      # local dev server
    npm run docs:build    # static site in docs/.vitepress/dist
    npm run docs:preview  # preview built site

## Build and Generation Scripts

    npm run build         # bundle engine into cocos2d.js (optional modules: node scripts/build-cocos2d.mjs cocos2d ccui)
    npm run check         # verify src/@types 1:1 mapping, module references and JS syntax
    npm run types:gen     # regenerate @types/ from src/ JSDoc
    npm run docs:api      # regenerate docs/api/ from the source model

`cocos2d.js` and `scripts/.model-stats.json` are generated artifacts and ignored by Git.

## Running

Start any static HTTP server in the project root, for example:

    python3 -m http.server 8080

Then open `http://localhost:8080/`. `index.html` loads `src/CCBoot.js`, which then loads the engine sources under `src/` by module according to `project.json` and `src/moduleConfig.json`.

## License

MIT. See `LICENSE` and `licenses/`.
