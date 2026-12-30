# 裁剪节点 Clipping Nodes

源码目录：`src/cocos2d/clipping-nodes/` · 类 1 · 函数 4 · 常量/变量 4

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
| alphaThreshold: `number` | alpha 值的阈值。 |
| inverted: `boolean` | 指示是否处于倒置模式。 |
| stencil: `cc.Node` | 他 cc.Node 用作模板来进行裁剪。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(stencil?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAlphaThreshold() → `number` | — |
| getStencil() → `cc.Node` | cc.Node 用作模板来进行裁剪。 |
| isInverted() → `boolean` | — |
| onEnter() → `any` | — |
| onEnterTransitionDidFinish() → `any` | — |
| onExit() → `any` | — |
| onExitTransitionDidStart() → `any` | — |
| setAlphaThreshold(alphaThreshold: `number`) → `any` | 设置阿尔法阈值。 |
| setInverted(inverted: `boolean`) → `any` | 设置是否反转模板 |
| setStencil(stencil: `cc.Node`) → `any` | 设置模板。 |
| visit(parent?: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.ClippingNode.CanvasRenderCmd() → `any` | — |
| cc.ClippingNode.CanvasRenderCmd._getSharedCache() → `any` | — |
| cc.ClippingNode.create(stencil?: `cc.Node`) → `cc.ClippingNode` | 创建并初始化一个剪辑节点，并使用另一个节点作为其模板。 **已弃用**：从 v3.0 开始，请使用“new cc.ClippingNode(stencil)”代替 |
| cc.ClippingNode.WebGLRenderCmd() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.ClippingNode.WebGLRenderCmd._init_once` | `boolean` | — |
| `cc.ClippingNode.WebGLRenderCmd._layer` | `number` | — |
| `cc.ClippingNode.WebGLRenderCmd._visit_once` | `boolean` | — |
| `cc.stencilBits` | `number` | 模板位的值。 |
