# TypeScript Support

`@types/` provides 1:1 `.d.ts` declarations for all 331 source files in `src/`, generated from JSDoc and the engine's public API.

## Setup

`package.json` declares the entry point:

```json
{
  "types": "@types/index.d.ts"
}
```

Include the declarations in a TypeScript project (or use the repository's `tsconfig.json`):

```json
{
  "compilerOptions": {
    "target": "ES2015",
    "lib": ["ES2015", "DOM"],
    "noEmit": true,
    "strict": false,
    "types": []
  },
  "include": ["@types/**/*.d.ts"]
}
```

Global namespaces `cc`, `ccui`, `ccs`, `sp`, `gaf`, `Box2D`, `cp` and `io` are available directly.

## Example

```ts
const scene = new cc.Scene();
const layer = new cc.Layer();
scene.addChild(layer);

const sprite = new cc.Sprite("res/HelloWorld.jpg");
sprite.setPosition(cc.p(100, 200));
sprite.setColor(cc.color(255, 0, 0));
layer.addChild(sprite, 1, 42);

sprite.runAction(cc.sequence(
    cc.moveTo(1.0, cc.p(200, 200)),
    cc.fadeOut(0.5)
));

cc.director.runScene(scene);
cc.loader.load("res/HelloWorld.jpg", (err: any, res: any) => {});

const button = new ccui.Button();
button.setTitleFontColor(cc.color(255, 255, 255));
```

## Declaration Shape

Declaration merging (`class` + `interface` + `namespace`) expresses runtime constructors, instance members and static members:

```ts
declare namespace cc {
    class Node {
        constructor(...args: any[]);
    }
    interface Node extends cc.Class {
        x: number;
        y: number;
        addChild(child: cc.Node, localZOrder?: number, tag?: number, ...args: any[]): any;
    }
    namespace Node {
        function create(): cc.Node;
    }
}
```

Because Cocos2d-JS APIs use dynamic arguments and overloads extensively, types that cannot be inferred reliably fall back to `any`, and method signatures end with `...args: any[]` to accommodate dynamic calls.

## Regenerating and Checking

```bash
bun run types:gen     # regenerate @types/ from src/ JSDoc
bun run docs:api      # regenerate English and Chinese API pages
bun run check         # verify 1:1 mapping, module references and JS syntax
```

Type declarations can be compiled with `npx -y typescript tsc --noEmit -p tsconfig.json`. Detailed signatures are listed in the [API Reference](/api/).
