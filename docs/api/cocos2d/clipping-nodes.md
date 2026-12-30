# Clipping Nodes

Source: `src/cocos2d/clipping-nodes/` · classes 1 · functions 4 · constants / vars 4

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.ClippingNode](#ccclippingnode) | `cc.Node` | — |

## `cc.ClippingNode`

> Inherits from `cc.Node` · Defined in `src/cocos2d/clipping-nodes/CCClippingNode.js`

**Constructor**:new cc.ClippingNode(stencil?: `cc.Node`)

**Properties**

| Signature | Description |
| --- | --- |
| alphaThreshold: `number` | Threshold for alpha value. |
| inverted: `boolean` | Indicate whether in inverted mode. |
| stencil: `cc.Node` | he cc.Node to use as a stencil to do the clipping. |

**Methods**

| Signature | Description |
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

## Global Functions

| Signature | Description |
| --- | --- |
| cc.ClippingNode.CanvasRenderCmd() → `any` | — |
| cc.ClippingNode.CanvasRenderCmd._getSharedCache() → `any` | — |
| cc.ClippingNode.create(stencil?: `cc.Node`) → `cc.ClippingNode` | Creates and initializes a clipping node with an other node as its stencil. **Deprecated**:since v3.0, please use "new cc.ClippingNode(stencil)" instead |
| cc.ClippingNode.WebGLRenderCmd() → `any` | — |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.ClippingNode.WebGLRenderCmd._init_once` | `boolean` | — |
| `cc.ClippingNode.WebGLRenderCmd._layer` | `number` | — |
| `cc.ClippingNode.WebGLRenderCmd._visit_once` | `boolean` | — |
| `cc.stencilBits` | `number` | the value of stencil bits. |
