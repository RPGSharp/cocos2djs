# Cocos2d-JS (Web)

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
    licenses/            License files

## Running

Start any static HTTP server in the project root, for example:

    python3 -m http.server 8080

Then open `http://localhost:8080/`. `index.html` loads `src/CCBoot.js`, which then loads the engine sources under `src/` by module according to `project.json` and `src/moduleConfig.json`.

## License

MIT. See `licenses/`.
