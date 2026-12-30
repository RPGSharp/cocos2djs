# 特效 Effects

源码目录：`src/cocos2d/effects/` · 类 4 个 · 函数 3 个 · 常量/变量 0 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.Grabber](#ccgrabber) | `cc.Class` | FBO class that grabs the the contents of the screen |
| [cc.Grid3D](#ccgrid3d) | `cc.GridBase` | cc.Grid3D is a 3D grid implementation. Each vertex has 3 dimensions: x,y,z |
| [cc.GridBase](#ccgridbase) | `cc.Class` | Base class for cc.Grid |
| [cc.TiledGrid3D](#cctiledgrid3d) | `cc.GridBase` | cc.TiledGrid3D is a 3D grid implementation. It differs from Grid3D in that |

## `cc.Grabber`

FBO class that grabs the the contents of the screen

> 继承自 `cc.Class` · 定义于 `src/cocos2d/effects/CCGrabber.js`

**构造函数**：new cc.Grabber()

**方法**

| 签名 | 说明 |
| --- | --- |
| afterRender(texture: `cc.Texture2D`) → `any` | should be invoked after drawing |
| beforeRender(texture: `cc.Texture2D`) → `any` | should be invoked before drawing |
| ctor() → `any` | constructor of cc.Grabber |
| destroy() → `any` | delete FBO |
| grab(texture: `cc.Texture2D`) → `any` | grab |

## `cc.Grid3D`

cc.Grid3D is a 3D grid implementation. Each vertex has 3 dimensions: x,y,z

> 继承自 `cc.GridBase` · 定义于 `src/cocos2d/effects/CCGrid.js`

**构造函数**：new cc.Grid3D()

**方法**

| 签名 | 说明 |
| --- | --- |
| afterBlit() → `any` | — |
| beforeBlit() → `any` | — |
| blit(target?: `any`) → `any` | — |
| calculateVertexPoints() → `any` | — |
| ctor(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`, rect?: `cc.Rect`) → `any` | create one Grid3D object |
| getNeedDepthTestForBlit() → `any` | — |
| getOriginalVertex(pos: `cc.Point`) → `cc.Vertex3F` | returns the original (non-transformed) vertex at a given position |
| getVertex(pos: `cc.Point`) → `cc.Vertex3F` | returns the vertex at a given position |
| originalVertex(pos: `cc.Point`) → `cc.Vertex3F` | returns the original (non-transformed) vertex at a given position |
| reuse() → `any` | — |
| setNeedDepthTestForBlit(needDepthTest: `any`) → `any` | — |
| setVertex(pos: `cc.Point`, vertex: `cc.Vertex3F`) → `any` | sets a new vertex at a given position |
| vertex(pos: `cc.Point`) → `cc.Vertex3F` | returns the vertex at a given position |

## `cc.GridBase`

Base class for cc.Grid

> 继承自 `cc.Class` · 定义于 `src/cocos2d/effects/CCGrid.js`

**构造函数**：new cc.GridBase()

**方法**

| 签名 | 说明 |
| --- | --- |
| afterBlit() → `any` | — |
| afterDraw(target: `any`) → `any` | — |
| beforeBlit() → `any` | — |
| beforeDraw() → `any` | — |
| blit() → `any` | — |
| calculateVertexPoints() → `any` | — |
| ctor(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`, rect: `cc.Rect`) → `any` | create one cc.GridBase Object |
| getGridRect() → `cc.Rect` | get rect of the grid |
| getGridSize() → `cc.Size` | get size of the grid |
| getReuseGrid() → `number` | get number of times that the grid will be reused |
| getStep() → `cc.Point` | get pixels between the grids |
| initWithSize(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`, rect?: `cc.Rect`) → `boolean` | — |
| isActive() → `boolean` | whether or not the grid is active |
| isTextureFlipped() → `boolean` | get whether or not the texture is flipped |
| reuse() → `any` | — |
| set2DProjection() → `any` | — |
| setActive(active: `number`) → `any` | whether or not the grid is active |
| setGridRect(rect: `cc.Rect`) → `any` | set rect of the grid |
| setGridSize(gridSize: `cc.Size`) → `any` | set size of the grid |
| setReuseGrid(reuseGrid: `any`) → `any` | set number of times that the grid will be reused |
| setStep(step: `cc.Point`) → `any` | set pixels between the grids |
| setTextureFlipped(flipped: `boolean`) → `any` | set whether or not the texture is flipped |

## `cc.TiledGrid3D`

cc.TiledGrid3D is a 3D grid implementation. It differs from Grid3D in that

> 继承自 `cc.GridBase` · 定义于 `src/cocos2d/effects/CCGrid.js`

**构造函数**：new cc.TiledGrid3D()

**方法**

| 签名 | 说明 |
| --- | --- |
| blit(target?: `any`) → `any` | — |
| calculateVertexPoints() → `any` | — |
| ctor(gridSize?: `any`, texture?: `any`, flipped?: `any`, rect?: `any`) → `any` | create one TiledGrid3D object |
| getOriginalTile(pos: `cc.Point`) → `cc.Quad3` | returns the original tile (untransformed) at the given position |
| getTile(pos: `cc.Point`) → `cc.Quad3` | returns the tile at the given position |
| originalTile(pos: `cc.Point`) → `cc.Quad3` | returns the original tile (untransformed) at the given position. |
| reuse() → `any` | — |
| setTile(pos: `cc.Point`, coords: `cc.Quad3`) → `any` | sets a new tile |
| tile(pos: `cc.Point`) → `cc.Quad3` | returns the tile at the given position |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.Grid3D.create(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`) → `cc.Grid3D`` | create one Grid3D object |
| `cc.GridBase.create(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`, rect?: `cc.Rect`) → `cc.GridBase`` | create one cc.GridBase Object |
| `cc.TiledGrid3D.create(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`) → `cc.TiledGrid3D`` | create one TiledGrid3D object **已弃用**：since v3.0, please use new cc.TiledGrid3D(gridSize, texture, flipped) instead |
