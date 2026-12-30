# Physics

Source: `src/cocos2d/physics/` · classes 2 · functions 10 · constants / vars 4

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.PhysicsDebugNode](#ccphysicsdebugnode) | `cc.DrawNode` | A Node that draws the components of a physics engine. |
| [cc.PhysicsSprite](#ccphysicssprite) | `—` | — |

## `cc.PhysicsDebugNode`

A Node that draws the components of a physics engine.

> Inherits from `cc.DrawNode` · Defined in `src/cocos2d/physics/CCPhysicsDebugNode.js`

**Constructor**:new cc.PhysicsDebugNode()

**Properties**

| Signature | Description |
| --- | --- |
| space: `cp.Space` | Physic world space |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(space?: `any`) → `any` | constructor of cc.PhysicsDebugNode |
| draw(context?: `any`) → `any` | draw |
| getSpace() → `cp.Space` | get space |
| setSpace(space: `cp.Space`) → `any` | set space |

## `cc.PhysicsSprite`

> Defined in `src/cocos2d/physics/CCPhysicsSprite.js`

**Constructor**:new cc.PhysicsSprite()

**Properties**

| Signature | Description |
| --- | --- |
| body: `any` | — |
| dirty: `boolean` | — |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.__convertVerts() → `any` | Converts an array of numbers into an array of vectors(x,y) |
| cc.ColorForBody(body: `cp.Body`) → `cc.color` | color for body |
| cc.DrawConstraint(constraint: `cp.Constraint`) → `any` | draw constraint |
| cc.DrawShape(shape: `cp.Shape`) → `any` | draw shape |
| cc.PhysicsDebugNode.CanvasRenderCmd() → `any` | — |
| cc.PhysicsDebugNode.create(space: `cp.Space`) → `cc.PhysicsDebugNode` | Create a debug node for a regular Chipmunk space. **Deprecated**:since v3.0, please use new cc.PhysicsDebugNode(space) |
| cc.PhysicsDebugNode.WebGLRenderCmd() → `any` | — |
| cc.PhysicsSprite.CanvasRenderCmd() → `any` | — |
| cc.PhysicsSprite.create(fileName: `string \| cc.Texture2D \| cc.SpriteFrame`, rect: `cc.Rect`) → `cc.PhysicsSprite` | Create a PhysicsSprite with filename and rect **Deprecated**:since v3.0, please use new cc.PhysicsSprite(fileName, rect) instead |
| cc.PhysicsSprite.WebGLRenderCmd() → `any` | — |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.CONSTRAINT_COLOR` | `cc.color` | — |
| `cc.PhysicsSprite._className` | `string` | — |
| `cc.PhysicsSprite.createWithSpriteFrame` | `Function` | **Deprecated**:since v3.0, please use new cc.PhysicsSprite(spriteFrame) instead |
| `cc.PhysicsSprite.createWithSpriteFrameName` | `Function` | **Deprecated**:since v3.0, please use new cc.PhysicsSprite(spriteFrameName) instead |
