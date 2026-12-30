# v3.13 版本说明

当前版本为 **v3.13**，`cc.ENGINE_VERSION` 为 `"cocos2d.js v3.13"`，`package.json` 版本为 `3.13.0`。

本版本完成 Web-only 重构，并将公开 API 与 TypeScript 声明对齐 V3.13 文档。

## Web-only 移除项

| 移除项 | 说明 |
| --- | --- |
| 原生平台与 `jsb.*` | 移除其他平台支持及全部 JSB 绑定 API |
| `retain` / `release` | 移除 JSB 引用计数的空实现 |
| `cc.associateWithNative` | 移除 JSB 兼容空函数 |
| `cc.sys.isNative` | 固定为 `false`，仅保留 Web 语义 |
| `garbageCollect` / `dumpRoot` / `restartVM` / `cleanScript` | 移除 JSB 虚拟机相关空方法 |
| `cc.RenderTexture` 的 `saveToFile`、`newCCImage`、`listenToBackground`、`listenToForeground` | JSB 存根，保持移除 |
| `cc.Menu` / `cc.MenuItem` / `cc.ProgressTimer` 的 `isOpacityModifyRGB` / `setOpacityModifyRGB` | 仅用于 jsbinding 的空方法，保持移除 |

## 对齐 V3.13 的 Web API

| 类 | 补充内容 |
| --- | --- |
| `cc.Timer` | 暴露 `CallbackTimer` 别名，提供 `ctor`、`getInterval`、`setInterval`、`update` |
| `cc.HashElement` | 提供 `ctor` 初始化方法 |
| `cc.EGLView` | 修正类文档归属（单例为 `cc.view`），补充 `centerWindow`、`end` |
| `cc.LabelAtlas` | 修正 `@lends` 与 `startCharMap` 类型，补充 `updateAtlasValues` |
| `ccui.Button` | 补充 `titleFontColor` 属性别名 |
| `ccui.Scale9Sprite` | 补充 `init`、`addLoadedEventListener`、`getOriginalSize`、`initWithBatchNode`、`setFlippedX/Y`、`isFlippedX/Y`、`setScale9Enabled`、`resizableSpriteWithCapInsets`、`updateWithSprite`，并支持基于 UV 的纹理翻转 |

## TypeScript 声明

- `@types/` 与 `src/` 保持 1:1 路径对应，共 331 组文件。
- `@types/index.d.ts` 汇总所有声明，`package.json` 的 `types` 指向该文件。
- V3.13 类别名（`ccs.Node`、`ccui.Node`、`ccui.ProtectedNode` 等）及 `ctor` 方法均已在声明中体现。

## 升级建议

1. 移除对 `jsb.*` 与 `retain` / `release` 的调用；Web 端由 JavaScript 垃圾回收管理对象生命周期。
2. 使用 `cc.loader.load` 等 Web 资源接口，替换原生专用资源 API。
3. 若使用 `cc.Menu` / `cc.MenuItem` / `cc.ProgressTimer` 的透明度颜色修改接口，改用节点通用的颜色/透明度属性。
4. TypeScript 项目引入 `@types/index.d.ts` 后，按 [TypeScript 支持](/zh/guide/typescript) 校验类型。
