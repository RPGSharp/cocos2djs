# 节点网格 Node Grid

源码目录：`src/cocos2d/node-grid/` · 类 1 · 函数 2 · 常量/变量 0

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.NodeGrid](#ccnodegrid) | `—` | NodeGrid类是一个充当cc.Node装饰器的类， |

## `cc.NodeGrid`

NodeGrid类是一个充当cc.Node装饰器的类，

> 定义于 `src/cocos2d/node-grid/CCNodeGrid.js`

**构造函数**：new cc.NodeGrid()

**属性**

| 签名 | 说明 |
| --- | --- |
| grid: `cc.GridBase` | 应用效果时使用的网格对象 |
| target: `cc.Node` | 目标 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(rect: `any`) → `any` | — |
| getGrid() → `cc.GridBase` | 获取网格对象。 |
| getGridRect() → `cc.Rect` | — |
| setGrid(grid: `cc.GridBase`) → `any` | 设置网格对象。 |
| setGridRect(rect: `cc.Rect`) → `any` | — |
| setTarget(target: `cc.Node`) → `any` | 设定目标 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.NodeGrid.create() → `cc.NodeGrid` | 创建一个 NodeGrid。 **已弃用**：从 v3.0 开始，请改用新的 cc.NodeGrid。 |
| cc.NodeGrid.WebGLRenderCmd() → `any` | — |
