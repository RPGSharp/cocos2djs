# 目录结构与模块

## 目录结构

```text
.
├── index.html           Web 入口页面
├── project.json         引擎与游戏脚本配置（engineDir: "src/"）
├── main.js              游戏启动脚本
├── resource.js          示例资源清单
├── myApp.js             示例场景
├── res/                 示例资源
├── src/                 全部引擎源码
│   ├── CCBoot.js        引导与模块加载器
│   ├── CCDebugger.js    调试与日志
│   ├── Base64Images.js  内置图片数据
│   ├── moduleConfig.json 模块与脚本加载清单
│   ├── cocos2d/         引擎核心模块
│   ├── extensions/      扩展模块
│   └── external/        第三方库
├── @types/              与 src/ 1:1 对应的 TypeScript 声明
│   └── index.d.ts       声明汇总入口
├── docs/                VitePress 文档（API 位于 docs/api/）
├── licenses/            第三方许可证
├── LICENSE              本项目 MIT 协议
├── tsconfig.json        TypeScript 声明校验配置
└── package.json         TS 入口与文档脚本
```

## 引导流程

`src/CCBoot.js` 负责：

1. 读取 `project.json`（或外部传入的配置），默认 `engineDir` 为 `src`。
2. 读取 `src/moduleConfig.json`，将 `modules` 展开为有序的脚本列表。
3. 依次加载引擎脚本，再加载 `jsList` 中的游戏脚本。
4. 调用 `cc.game.onStart` 启动渲染与场景循环。

## 模块清单

`src/moduleConfig.json` 的 `module` 字段定义了模块依赖与脚本路径，路径均相对 `engineDir`（即 `src/`）：

| 分组 | 模块 |
| --- | --- |
| 核心 | `core`, `actions`, `actions3d`, `audio`, `clipping-nodes`, `compression`, `effects`, `kazmath`, `kazmathSIMD`, `labels`, `menus`, `motion-streak`, `node-grid`, `parallax`, `particle`, `physics`, `progress-timer`, `render-texture`, `shaders`, `shape-nodes`, `text-input`, `tilemap`, `transitions`, `base4webgl`, `cocos2d` |
| 扩展 | `ccbreader`, `ccpool`, `ccui`, `cocostudio`, `editbox`, `gui`, `runtime`, `spine`, `pluginx`, `extensions` |
| 第三方 | `box2d`, `chipmunk`, `gaf`, `socketio`, `external` |

`cocos2d` 与 `extensions` 是聚合模块，会自动纳入各自的子模块；`core` 始终会被加载。

## 与 @types/ 的对应

`src/` 下每个 `.js` 文件在 `@types/` 中都有同相对路径的 `.d.ts` 文件，例如：

```text
src/cocos2d/core/base-nodes/CCNode.js
@types/cocos2d/core/base-nodes/CCNode.d.ts
```

`@types/index.d.ts` 通过 `/// <reference path="..." />` 汇总所有声明，详见 [TypeScript 支持](/guide/typescript)。
