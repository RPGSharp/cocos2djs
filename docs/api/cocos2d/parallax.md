# Parallax

Source: `src/cocos2d/parallax/` · classes 2 · functions 4 · constants / vars 0

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.ParallaxNode](#ccparallaxnode) | `cc.Node` | cc.ParallaxNode: A node that simulates a parallax scroller |
| [cc.PointObject](#ccpointobject) | `cc.Class` | Parallax Object. |

## `cc.ParallaxNode`

cc.ParallaxNode: A node that simulates a parallax scroller

> Inherits from `cc.Node` · Defined in `src/cocos2d/parallax/CCParallaxNode.js`

**Constructor**:new cc.ParallaxNode()

**Properties**

| Signature | Description |
| --- | --- |
| parallaxArray: `any[]` | Parallax nodes array |

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child?: `any`, z?: `any`, ratio?: `any`, offset?: `any`) → `any` | Adds a child to the container with a z-order, a parallax ratio and a position offset |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getParallaxArray() → `any[]` | Gets the parallax array. |
| removeAllChildren(cleanup?: `boolean`) → `any` | Remove all children with cleanup |
| removeChild(child: `cc.Node`, cleanup: `boolean`) → `any` | Remove Child |
| setParallaxArray(value: `any[]`) → `any` | Set parallax array. |

## `cc.PointObject`

Parallax Object.

> Inherits from `cc.Class` · Defined in `src/cocos2d/parallax/CCParallaxNode.js`

**Constructor**:new cc.PointObject()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(ratio: `any`, offset: `any`) → `any` | — |
| getChild() → `cc.Node` | Gets the child. |
| getOffset() → `cc.Point` | Gets the offset. |
| getRatio() → `cc.Point` | Gets the ratio. |
| initWithCCPoint(ratio: `cc.Point`, offset: `cc.Point`) → `boolean` | initializes cc.PointObject |
| setChild(value: `cc.Node`) → `any` | Set the child. |
| setOffset(value: `cc.Point`) → `any` | Set the offset. |
| setRatio(value: `cc.Point`) → `any` | Set the ratio. |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.ParallaxNode.CanvasRenderCmd() → `any` | — |
| cc.ParallaxNode.create() → `cc.ParallaxNode` | Create new parallax node. **Deprecated**:since v3.0 please use new cc.ParallaxNode() instead. |
| cc.ParallaxNode.WebGLRenderCmd() → `any` | — |
| cc.PointObject.create(ratio: `cc.Point`, offset: `cc.Point`) → `cc.PointObject` | Create a object to stored parallax data. **Deprecated**:since v3.0 please use new cc.PointObject() instead. |
