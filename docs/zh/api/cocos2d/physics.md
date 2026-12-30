# 物理 Physics

源码目录：`src/cocos2d/physics/` · 类 2 · 函数 10 · 常量/变量 4

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.PhysicsDebugNode](#ccphysicsdebugnode) | `cc.DrawNode` | 绘制物理引擎组件的节点。 |
| [cc.PhysicsSprite](#ccphysicssprite) | `—` | — |

## `cc.PhysicsDebugNode`

绘制物理引擎组件的节点。

> 继承自 `cc.DrawNode` · 定义于 `src/cocos2d/physics/CCPhysicsDebugNode.js`

**构造函数**：new cc.PhysicsDebugNode()

**属性**

| 签名 | 说明 |
| --- | --- |
| space: `cp.Space` | 物理世界空间 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(space?: `any`) → `any` | cc.PhysicsDebugNode 的构造函数 |
| draw(context?: `any`) → `any` | 画 |
| getSpace() → `cp.Space` | 获得空间 |
| setSpace(space: `cp.Space`) → `any` | 设置空间 |

## `cc.PhysicsSprite`

> 定义于 `src/cocos2d/physics/CCPhysicsSprite.js`

**构造函数**：new cc.PhysicsSprite()

**属性**

| 签名 | 说明 |
| --- | --- |
| body: `any` | — |
| dirty: `boolean` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.__convertVerts() → `any` | 将数字数组转换为向量数组(x,y) |
| cc.ColorForBody(body: `cp.Body`) → `cc.color` | 身体颜色 |
| cc.DrawConstraint(constraint: `cp.Constraint`) → `any` | 绘制约束 |
| cc.DrawShape(shape: `cp.Shape`) → `any` | 绘制形状 |
| cc.PhysicsDebugNode.CanvasRenderCmd() → `any` | — |
| cc.PhysicsDebugNode.create(space: `cp.Space`) → `cc.PhysicsDebugNode` | 为常规 Chipmunk 空间创建一个调试节点。 **已弃用**：从 v3.0 开始，请使用 new cc.PhysicsDebugNode(space) |
| cc.PhysicsDebugNode.WebGLRenderCmd() → `any` | — |
| cc.PhysicsSprite.CanvasRenderCmd() → `any` | — |
| cc.PhysicsSprite.create(fileName: `string \| cc.Texture2D \| cc.SpriteFrame`, rect: `cc.Rect`) → `cc.PhysicsSprite` | 使用文件名和矩形创建一个PhysicsSprite **已弃用**：从 v3.0 开始，请使用 new cc.PhysicsSprite(fileName, rect) 代替 |
| cc.PhysicsSprite.WebGLRenderCmd() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.CONSTRAINT_COLOR` | `cc.color` | — |
| `cc.PhysicsSprite._className` | `string` | — |
| `cc.PhysicsSprite.createWithSpriteFrame` | `Function` | **已弃用**：从 v3.0 开始，请使用 new cc.PhysicsSprite(spriteFrame) 代替 |
| `cc.PhysicsSprite.createWithSpriteFrameName` | `Function` | **已弃用**：从 v3.0 开始，请使用 new cc.PhysicsSprite(spriteFrameName) 代替 |
