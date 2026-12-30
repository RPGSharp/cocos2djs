# 视差 Parallax

源码目录：`src/cocos2d/parallax/` · 类 2 个 · 函数 4 个 · 常量/变量 0 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.ParallaxNode](#ccparallaxnode) | `cc.Node` | cc.ParallaxNode: A node that simulates a parallax scroller |
| [cc.PointObject](#ccpointobject) | `cc.Class` | Parallax Object. |

## `cc.ParallaxNode`

cc.ParallaxNode: A node that simulates a parallax scroller

> 继承自 `cc.Node` · 定义于 `src/cocos2d/parallax/CCParallaxNode.js`

**构造函数**：new cc.ParallaxNode()

**属性**

| 签名 | 说明 |
| --- | --- |
| parallaxArray: `any[]` | Parallax nodes array |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child?: `any`, z?: `any`, ratio?: `any`, offset?: `any`) → `any` | Adds a child to the container with a z-order, a parallax ratio and a position offset |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getParallaxArray() → `any[]` | Gets the parallax array. |
| removeAllChildren(cleanup?: `boolean`) → `any` | Remove all children with cleanup |
| removeChild(child: `cc.Node`, cleanup: `boolean`) → `any` | Remove Child |
| setParallaxArray(value: `any[]`) → `any` | Set parallax array. |

## `cc.PointObject`

Parallax Object.

> 继承自 `cc.Class` · 定义于 `src/cocos2d/parallax/CCParallaxNode.js`

**构造函数**：new cc.PointObject()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(ratio: `any`, offset: `any`) → `any` | — |
| getChild() → `cc.Node` | Gets the child. |
| getOffset() → `cc.Point` | Gets the offset. |
| getRatio() → `cc.Point` | Gets the ratio. |
| initWithCCPoint(ratio: `cc.Point`, offset: `cc.Point`) → `boolean` | initializes cc.PointObject |
| setChild(value: `cc.Node`) → `any` | Set the child. |
| setOffset(value: `cc.Point`) → `any` | Set the offset. |
| setRatio(value: `cc.Point`) → `any` | Set the ratio. |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.ParallaxNode.CanvasRenderCmd() → `any`` | — |
| `cc.ParallaxNode.WebGLRenderCmd() → `any`` | — |
| `cc.ParallaxNode.create() → `cc.ParallaxNode`` | Create new parallax node. **已弃用**：since v3.0 please use new cc.ParallaxNode() instead. |
| `cc.PointObject.create(ratio: `cc.Point`, offset: `cc.Point`) → `cc.PointObject`` | Create a object to stored parallax data. **已弃用**：since v3.0 please use new cc.PointObject() instead. |
