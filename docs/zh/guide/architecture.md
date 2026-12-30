# Web 架构

v3.13 仅面向浏览器，引擎中不保留 JSB / 原生平台绑定及其兼容层。

## Web-only 约束

- `cc.sys.isNative` 固定为 `false`，原生平台常量与分支已移除。
- 删除 `jsb_apis.js`、`cc.associateWithNative`、垃圾回收/虚拟机相关空方法（`garbageCollect`、`dumpRoot`、`restartVM`、`cleanScript`）。
- 删除 `retain` / `release` 空实现及 JSB 专用存根，包括 `cc.RenderTexture.saveToFile`、`newCCImage`、`listenToBackground`、`listenToForeground`。
- `src/CCBoot.js` 默认 `engineDir` 为 `src`，加载流程只针对浏览器。

替代方案与兼容细节见 [v3.13 版本说明](/zh/guide/migration-v3.13)。

## 渲染

引擎支持 Canvas 与 WebGL 两种渲染模式，由 `project.json` 的 `renderMode` 决定；运行时可通过 `cc._renderType` 判断当前后端。场景节点通过各自的 RenderCmd 与 `cc.renderer` 协作完成绘制，例如 `cc.Node`、`cc.Sprite`、`ccui.Scale9Sprite` 都提供 CanvasRenderCmd / WebGLRenderCmd 实现。

`cc.EGLView` 是窗口与分辨率策略的抽象，单例为 `cc.view`：

```js
cc.view.setDesignResolutionSize(480, 800, cc.ResolutionPolicy.SHOW_ALL);
var size = cc.view.getVisibleSize();
```

支持的分辨率策略包括 `EXACT_FIT`、`NO_BORDER`、`SHOW_ALL`、`FIXED_HEIGHT`、`FIXED_WIDTH`。

## 核心运行时

| 子系统 | 主要类 | 职责 |
| --- | --- | --- |
| 导演与场景 | `cc.Director`, `cc.Scene` | 主循环、场景栈、投影与转场 |
| 节点树 | `cc.Node`, `cc.Layer`, `cc.Sprite` | 变换、层级、渲染与动作宿主 |
| 动作 | `cc.Action`, `cc.ActionInterval`, `cc.ActionManager` | 时间驱动的补间与组合动作 |
| 调度器 | `cc.Scheduler`, `cc.Timer` | 帧回调与定时回调 |
| 事件 | `cc.eventManager`, `cc.EventListener` | 触摸、鼠标、键盘与自定义事件 |
| 资源 | `cc.loader`, `cc.spriteFrameCache`, `cc.textureCache` | 异步加载与缓存 |
| 音频 | `cc.audioEngine` | Web Audio / HTML5 Audio 播放 |

## 扩展模块

- `ccui`：基于 `ccui.Widget` / `ccui.Layout` 的 UI 组件体系（Button、ImageView、ScrollView、ListView、Text、TextField 等）。
- `cocostudio`：CocosStudio 导出的骨骼动画、场景与时间线解析。
- `gui`：ScrollView、TableView 与 ControlExtension 等扩展控件。
- `spine`、`gaf`、`box2d`、`chipmunk`：第三方动画与物理库封装。

各模块公开接口见 [API 参考](/zh/api/)。
