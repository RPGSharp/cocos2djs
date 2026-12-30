# 快速开始

cocos2d.js v3.14 是面向 Web 平台的 2D 游戏引擎，直接以原生 JavaScript 脚本运行，无需编译或打包步骤。

## 运行示例

在项目根目录启动任意静态 HTTP 服务器：

```bash
python3 -m http.server 8080
```

访问 `http://localhost:8080/`。入口 `index.html` 加载 `src/CCBoot.js`，引导器再依据 `project.json` 与 `src/moduleConfig.json` 按模块加载 `src/` 下的引擎源码，最后执行 `jsList` 中的游戏脚本。

::: tip
请通过 HTTP 服务器访问，不要直接使用 `file://` 打开 `index.html`，否则 `project.json` 与资源加载会受到浏览器同源策略限制。
:::

## 最小项目配置

`project.json`：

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

`main.js` 中通过 `cc.game.onStart` 设置设计分辨率并启动场景：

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

## 创建一个场景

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

## 启用更多模块

默认仅加载 `cocos2d` 核心模块。若需要 UI、CocosStudio 或扩展 GUI，可在 `project.json` 中追加模块名：

```json
"modules": ["cocos2d", "ccui", "cocostudio", "gui"]
```

可用模块清单见 [目录结构与模块](/zh/guide/project-structure)，各模块提供的类与方法见 [API 参考](/zh/api/)。

## 单文件打包

若希望将引擎分发为名为 `cocos2d.js` 的单个脚本：

```bash
bun install
bun run build
```

然后将 `index.html` 中的 `<script src="src/CCBoot.js"></script>` 替换为 `<script src="cocos2d.js"></script>`。`CCBoot.js` 检测到打包后的 `cc.Class` 会跳过动态模块加载，而 `project.json` 的 `jsList` 仍会加载游戏脚本。可通过参数指定附加模块，例如 `bun scripts/build-cocos2d.mjs cocos2d ccui`。

## 生成文档站点

本仓库使用 VitePress 维护文档：

```bash
bun install
bun run docs:dev       # 本地开发预览
bun run docs:build     # 生成静态站点到 docs/.vitepress/dist
bun run docs:preview   # 预览构建产物
```
