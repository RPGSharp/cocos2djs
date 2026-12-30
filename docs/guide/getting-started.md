# Getting Started

Cocos2d-JS v3.14 is a Web-only 2D game engine. It runs directly as native JavaScript in the browser; no compilation or bundling step is required.

## Running the Example

Start any static HTTP server in the project root:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/`. `index.html` loads `src/CCBoot.js`, which then loads the engine sources under `src/` by module according to `project.json` and `src/moduleConfig.json`, and finally executes the game scripts listed in `jsList`.

::: tip
Serve the project over HTTP rather than opening `index.html` via `file://`, otherwise browser same-origin policies will block loading `project.json` and assets.
:::

## Minimal Project Configuration

`project.json`:

```json
{
    "engineDir": "src/",
    "modules": ["cocos2d"],
    "jsList": [
        "resource.js",
        "myApp.js"
    ]
}
```

In `main.js`, set the design resolution and start the scene from `cc.game.onStart`:

```js
cc.game.onStart = function () {
    var designSize = cc.size(480, 800);
    cc.view.setDesignResolutionSize(
        designSize.width,
        designSize.height,
        cc.ResolutionPolicy.SHOW_ALL
    );
    cc.LoaderScene.preload(g_resources, function () {
        cc.director.runScene(new MyScene());
    }, this);
};
cc.game.run();
```

## Creating a Scene

```js
var MyScene = cc.Scene.extend({
    onEnter: function () {
        this._super();
        var layer = new cc.LayerColor(cc.color(30, 30, 40));
        this.addChild(layer);

        var sprite = new cc.Sprite("res/HelloWorld.jpg");
        sprite.setPosition(cc.p(240, 400));
        layer.addChild(sprite);

        sprite.runAction(cc.sequence(
            cc.moveTo(1.0, cc.p(320, 400)),
            cc.fadeOut(0.5)
        ));
    }
});
```

## Enabling More Modules

Only the `cocos2d` core module is loaded by default. To use UI, CocosStudio or extended GUI, append module names in `project.json`:

```json
"modules": ["cocos2d", "ccui", "cocostudio", "gui"]
```

See [Project Structure & Modules](/guide/project-structure) for the full module list, and the [API Reference](/api/) for classes and methods provided by each module.

## Single-File Bundle

To distribute the engine as one script named `cocos2d.js`:

```bash
bun install
bun run build
```

Then replace `<script src="src/CCBoot.js"></script>` with `<script src="cocos2d.js"></script>` in `index.html`. `CCBoot.js` detects the bundled `cc.Class` and skips dynamic module loading, while `jsList` in `project.json` still loads your game scripts. Pass extra modules to include, for example `bun scripts/build-cocos2d.mjs cocos2d ccui`.

## Documentation Site

This repository uses VitePress for documentation:

```bash
bun install
bun run docs:dev       # local dev server
bun run docs:build     # static site in docs/.vitepress/dist
bun run docs:preview   # preview built site
```
