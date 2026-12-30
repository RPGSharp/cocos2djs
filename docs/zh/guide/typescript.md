# TypeScript 支持

`@types/` 目录为 `src/` 下全部 331 个源码文件提供 1:1 对应的 `.d.ts` 声明，基于源码 JSDoc 与引擎公开接口生成。

## 接入方式

`package.json` 已提供 `types` 入口：

```json
{
  "types": "@types/index.d.ts"
}
```

在 TypeScript 工程中包含声明入口即可（或使用仓库的 `tsconfig.json`）：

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

全局命名空间 `cc`、`ccui`、`ccs`、`sp`、`gaf`、`Box2D`、`cp`、`io` 可直接使用。

## 示例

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

## 声明结构

声明使用 `class` + `interface` + `namespace` 合并表达运行时构造器、实例成员与静态成员，例如：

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

由于 cocos2d.js 的 API 大量使用动态参数与重载，无法从 JSDoc 精确推导的类型统一回落为 `any`，方法签名末尾附加 `...args: any[]` 以兼容动态调用。

## 重新生成与校验

```bash
bun run types:gen     # 从 src/ JSDoc 重新生成 @types/
bun run docs:api      # 重新生成中英文 API 文档
bun run check         # 校验 1:1 对应、模块引用与 JS 语法
```

可通过 `npx -y typescript tsc --noEmit -p tsconfig.json` 校验声明编译；具体类型与签名见 [API 参考](/zh/api/)。
