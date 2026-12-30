# 视差 Parallax

源码目录：`src/cocos2d/parallax/` · 类 2 · 函数 4 · 常量/变量 0

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.ParallaxNode](#ccparallaxnode) | `cc.Node` | cc.ParallaxNode：模拟视差滚动条的节点 |
| [cc.PointObject](#ccpointobject) | `cc.Class` | 视差对象。 |

## `cc.ParallaxNode`

cc.ParallaxNode：模拟视差滚动条的节点

> 继承自 `cc.Node` · 定义于 `src/cocos2d/parallax/CCParallaxNode.js`

**构造函数**：new cc.ParallaxNode()

**属性**

| 签名 | 说明 |
| --- | --- |
| parallaxArray: `any[]` | 视差节点数组 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child?: `any`, z?: `any`, ratio?: `any`, offset?: `any`) → `any` | 向容器添加一个具有 z 顺序、视差比和位置偏移量的子项 |
| ctor() → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getParallaxArray() → `any[]` | 获取视差数组。 |
| removeAllChildren(cleanup?: `boolean`) → `any` | 通过清理删除所有子项 |
| removeChild(child: `cc.Node`, cleanup: `boolean`) → `any` | 删除孩子 |
| setParallaxArray(value: `any[]`) → `any` | 设置视差数组。 |

## `cc.PointObject`

视差对象。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/parallax/CCParallaxNode.js`

**构造函数**：new cc.PointObject()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(ratio: `any`, offset: `any`) → `any` | — |
| getChild() → `cc.Node` | 得到了孩子。 |
| getOffset() → `cc.Point` | 获取偏移量。 |
| getRatio() → `cc.Point` | 获取比例。 |
| initWithCCPoint(ratio: `cc.Point`, offset: `cc.Point`) → `boolean` | 初始化 cc.PointObject |
| setChild(value: `cc.Node`) → `any` | 设置孩子。 |
| setOffset(value: `cc.Point`) → `any` | 设置偏移量。 |
| setRatio(value: `cc.Point`) → `any` | 设置比例。 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.ParallaxNode.CanvasRenderCmd() → `any` | — |
| cc.ParallaxNode.create() → `cc.ParallaxNode` | 创建新的视差节点。 **已弃用**：从 v3.0 开始，请使用 new cc.ParallaxNode() 代替。 |
| cc.ParallaxNode.WebGLRenderCmd() → `any` | — |
| cc.PointObject.create(ratio: `cc.Point`, offset: `cc.Point`) → `cc.PointObject` | 创建一个对象来存储视差数据。 **已弃用**：从 v3.0 开始，请使用 new cc.PointObject() 代替。 |
