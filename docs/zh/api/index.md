# API 参考

Cocos2d-JS **v3.14** API 参考由引擎源码 JSDoc 与公开接口生成，与 V3.13 Web API 对齐；类型签名参见 `@types/`。

::: tip
成员说明摘自源码中的英文 JSDoc；本中文版结构以 [English](/api/) 英文文档为基准翻译。
:::

## 命名空间

| 命名空间 | 说明 |
| --- | --- |
| `cc` | 引擎核心：节点、动作、导演、渲染、事件、调度、粒子、瓦片地图等 |
| `ccui` | CocosGUI UI 组件与布局 |
| `ccs` | CocosStudio 骨骼动画与时间线 |
| `sp` | Spine 骨骼动画 |
| `gaf` | GAF 动画运行时 |
| `Box2D` / `cp` / `io` | 第三方物理与网络库 |

## 模块目录

### 引导与加载

| 文档 | 类 | 函数 | 常量/变量 |
| --- | ---: | ---: | ---: |
| [引导与加载](./boot.md) | 7 | 21 | 16 |

### 核心引擎（cocos2d）

| 文档 | 类 | 函数 | 常量/变量 |
| --- | ---: | ---: | ---: |
| [动作 Actions](./cocos2d/actions.md) | 84 | 126 | 74 |
| [3D 动作 Actions3D](./cocos2d/actions3d.md) | 28 | 27 | 28 |
| [音频 Audio](./cocos2d/audio.md) | 1 | 2 | 3 |
| [裁剪节点 Clipping Nodes](./cocos2d/clipping-nodes.md) | 1 | 4 | 4 |
| [压缩 Compression](./cocos2d/compression.md) | 1 | 11 | 11 |
| [核心 Core](./cocos2d/core.md) | 79 | 202 | 244 |
| [特效 Effects](./cocos2d/effects.md) | 4 | 3 | 0 |
| [数学 Kazmath](./cocos2d/kazmath.md) | 6 | 71 | 13 |
| [文本标签 Labels](./cocos2d/labels.md) | 2 | 6 | 1 |
| [菜单 Menus](./cocos2d/menus.md) | 8 | 12 | 7 |
| [运动拖尾 Motion Streak](./cocos2d/motion-streak.md) | 1 | 2 | 0 |
| [节点网格 Node Grid](./cocos2d/node-grid.md) | 1 | 2 | 0 |
| [视差 Parallax](./cocos2d/parallax.md) | 2 | 4 | 0 |
| [粒子 Particle](./cocos2d/particle.md) | 20 | 18 | 14 |
| [物理 Physics](./cocos2d/physics.md) | 2 | 10 | 4 |
| [进度计时器 Progress Timer](./cocos2d/progress-timer.md) | 3 | 5 | 6 |
| [渲染纹理 Render Texture](./cocos2d/render-texture.md) | 1 | 4 | 3 |
| [着色器 Shaders](./cocos2d/shaders.md) | 2 | 20 | 28 |
| [图形节点 Shape Nodes](./cocos2d/shape-nodes.md) | 1 | 4 | 3 |
| [文本输入 Text Input](./cocos2d/text-input.md) | 6 | 2 | 0 |
| [瓦片地图 Tilemap](./cocos2d/tilemap.md) | 8 | 13 | 24 |
| [场景转场 Transitions](./cocos2d/transitions.md) | 30 | 30 | 7 |

### 扩展模块（extensions）

| 文档 | 类 | 函数 | 常量/变量 |
| --- | ---: | ---: | ---: |
| [CocosBuilder 读取器](./extensions/ccb-reader.md) | 33 | 38 | 9 |
| [对象池 CCPool](./extensions/ccpool.md) | 1 | 0 | 0 |
| [UI 组件 CCUI](./extensions/ccui.md) | 42 | 44 | 202 |
| [CocosStudio](./extensions/cocostudio.md) | 79 | 98 | 152 |
| [输入框 EditBox](./extensions/editbox.md) | 2 | 3 | 17 |
| [扩展 GUI](./extensions/gui.md) | 23 | 23 | 18 |
| [运行时加载 Runtime](./extensions/runtime.md) | 2 | 13 | 11 |
| [Spine 骨骼动画](./extensions/spine.md) | 2 | 6 | 4 |

### 第三方库（external）

| 文档 | 类 | 函数 | 常量/变量 |
| --- | ---: | ---: | ---: |
| [Box2D](./external/box2d.md) | 0 | 0 | 87 |
| [Chipmunk](./external/chipmunk.md) | 0 | 14 | 1 |
| [GAF](./external/gaf.md) | 2 | 48 | 44 |

## 统计

- 模块 API 页面（另含本总览页）： 34
- 类与接口： 484
- 全局函数： 886
- 常量与变量： 1035
- TypeScript 声明（与 `src/` 1:1 对应）： 331
- V3.13 对齐符号： 407
