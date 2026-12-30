# 裁剪节点 Clipping Nodes

源码目录：`src/cocos2d/clipping-nodes/` · 类 1 个 · 函数 4 个 · 常量/变量 4 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.ClippingNode](#ccclippingnode) | `cc.Node` | — |

## `cc.ClippingNode`

> 继承自 `cc.Node` · 定义于 `src/cocos2d/clipping-nodes/CCClippingNode.js`

**构造函数**：new cc.ClippingNode(stencil?: `cc.Node`)

**属性**

| 签名 | 说明 |
| --- | --- |
| alphaThreshold: `number` | Threshold for alpha value. |
| inverted: `boolean` | Indicate whether in inverted mode. |
| stencil: `cc.Node` | he cc.Node to use as a stencil to do the clipping. |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(stencil?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAlphaThreshold() → `number` | — |
| getStencil() → `cc.Node` | The cc.Node to use as a stencil to do the clipping. |
| isInverted() → `boolean` | — |
| onEnter() → `any` | — |
| onEnterTransitionDidFinish() → `any` | — |
| onExit() → `any` | — |
| onExitTransitionDidStart() → `any` | — |
| setAlphaThreshold(alphaThreshold: `number`) → `any` | set alpha threshold. |
| setInverted(inverted: `boolean`) → `any` | set whether or not invert of stencil |
| setStencil(stencil: `cc.Node`) → `any` | Set stencil. |
| visit(parent?: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.ClippingNode.CanvasRenderCmd() → `any`` | — |
| `cc.ClippingNode.CanvasRenderCmd._getSharedCache() → `any`` | — |
| `cc.ClippingNode.WebGLRenderCmd() → `any`` | — |
| `cc.ClippingNode.create(stencil?: `cc.Node`) → `cc.ClippingNode`` | Creates and initializes a clipping node with an other node as its stencil. **已弃用**：since v3.0, please use "new cc.ClippingNode(stencil)" instead |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.ClippingNode.WebGLRenderCmd._init_once` | `boolean` | — |
| `cc.ClippingNode.WebGLRenderCmd._layer` | `number` | — |
| `cc.ClippingNode.WebGLRenderCmd._visit_once` | `boolean` | — |
| `cc.stencilBits` | `number` | the value of stencil bits. |
