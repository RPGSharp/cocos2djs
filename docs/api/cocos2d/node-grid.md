# 节点网格 Node Grid

源码目录：`src/cocos2d/node-grid/` · 类 1 个 · 函数 2 个 · 常量/变量 0 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.NodeGrid](#ccnodegrid) | `—` | NodeGrid class is a class serves as a decorator of cc.Node, |

## `cc.NodeGrid`

NodeGrid class is a class serves as a decorator of cc.Node,

> 定义于 `src/cocos2d/node-grid/CCNodeGrid.js`

**构造函数**：new cc.NodeGrid()

**属性**

| 签名 | 说明 |
| --- | --- |
| grid: `cc.GridBase` | Grid object that is used when applying effects |
| target: `cc.Node` | Target |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(rect: `any`) → `any` | — |
| getGrid() → `cc.GridBase` | Gets the grid object. |
| getGridRect() → `cc.Rect` | — |
| setGrid(grid: `cc.GridBase`) → `any` | Set the grid object. |
| setGridRect(rect: `cc.Rect`) → `any` | — |
| setTarget(target: `cc.Node`) → `any` | Set the target |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.NodeGrid.WebGLRenderCmd() → `any`` | — |
| `cc.NodeGrid.create() → `cc.NodeGrid`` | Creates a NodeGrid. **已弃用**：since v3.0 please new cc.NodeGrid instead. |
