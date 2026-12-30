# 物理 Physics

源码目录：`src/cocos2d/physics/` · 类 2 个 · 函数 10 个 · 常量/变量 4 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.PhysicsDebugNode](#ccphysicsdebugnode) | `cc.DrawNode` | A Node that draws the components of a physics engine. |
| [cc.PhysicsSprite](#ccphysicssprite) | `—` | — |

## `cc.PhysicsDebugNode`

A Node that draws the components of a physics engine.

> 继承自 `cc.DrawNode` · 定义于 `src/cocos2d/physics/CCPhysicsDebugNode.js`

**构造函数**：new cc.PhysicsDebugNode()

**属性**

| 签名 | 说明 |
| --- | --- |
| space: `cp.Space` | Physic world space |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(space?: `any`) → `any` | constructor of cc.PhysicsDebugNode |
| draw(context?: `any`) → `any` | draw |
| getSpace() → `cp.Space` | get space |
| setSpace(space: `cp.Space`) → `any` | set space |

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
| `cc.ColorForBody(body: `cp.Body`) → `cc.color`` | color for body |
| `cc.DrawConstraint(constraint: `cp.Constraint`) → `any`` | draw constraint |
| `cc.DrawShape(shape: `cp.Shape`) → `any`` | draw shape |
| `cc.PhysicsDebugNode.CanvasRenderCmd() → `any`` | — |
| `cc.PhysicsDebugNode.WebGLRenderCmd() → `any`` | — |
| `cc.PhysicsDebugNode.create(space: `cp.Space`) → `cc.PhysicsDebugNode`` | Create a debug node for a regular Chipmunk space. **已弃用**：since v3.0, please use new cc.PhysicsDebugNode(space) |
| `cc.PhysicsSprite.CanvasRenderCmd() → `any`` | — |
| `cc.PhysicsSprite.WebGLRenderCmd() → `any`` | — |
| `cc.PhysicsSprite.create(fileName: `string \| cc.Texture2D \| cc.SpriteFrame`, rect: `cc.Rect`) → `cc.PhysicsSprite`` | Create a PhysicsSprite with filename and rect **已弃用**：since v3.0, please use new cc.PhysicsSprite(fileName, rect) instead |
| `cc.__convertVerts() → `any`` | Converts an array of numbers into an array of vectors(x,y) |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.CONSTRAINT_COLOR` | `cc.color` | — |
| `cc.PhysicsSprite._className` | `string` | — |
| `cc.PhysicsSprite.createWithSpriteFrame` | `Function` | **已弃用**：since v3.0, please use new cc.PhysicsSprite(spriteFrame) instead |
| `cc.PhysicsSprite.createWithSpriteFrameName` | `Function` | **已弃用**：since v3.0, please use new cc.PhysicsSprite(spriteFrameName) instead |
