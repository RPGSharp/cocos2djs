# 特效 Effects

源码目录：`src/cocos2d/effects/` · 类 4 · 函数 3 · 常量/变量 0

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.Grabber](#ccgrabber) | `cc.Class` | 抓取屏幕内容的 FBO 类 |
| [cc.Grid3D](#ccgrid3d) | `cc.GridBase` | cc.Grid3D 是一个 3D 网格实现。每个顶点都有 3 个维度：x、y、z |
| [cc.GridBase](#ccgridbase) | `cc.Class` | cc.Grid 的基类 |
| [cc.TiledGrid3D](#cctiledgrid3d) | `cc.GridBase` | cc.TiledGrid3D 是 3D 网格实现。它与 Grid3D 的不同之处在于 |

## `cc.Grabber`

抓取屏幕内容的 FBO 类

> 继承自 `cc.Class` · 定义于 `src/cocos2d/effects/CCGrabber.js`

**构造函数**：new cc.Grabber()

**方法**

| 签名 | 说明 |
| --- | --- |
| afterRender(texture: `cc.Texture2D`) → `any` | 应该在绘制后调用 |
| beforeRender(texture: `cc.Texture2D`) → `any` | 应该在绘图之前调用 |
| ctor() → `any` | cc.Grabber 的构造函数 |
| destroy() → `any` | 删除固定基地运营基地 |
| grab(texture: `cc.Texture2D`) → `any` | 抢 |

## `cc.Grid3D`

cc.Grid3D 是一个 3D 网格实现。每个顶点都有 3 个维度：x、y、z

> 继承自 `cc.GridBase` · 定义于 `src/cocos2d/effects/CCGrid.js`

**构造函数**：new cc.Grid3D()

**方法**

| 签名 | 说明 |
| --- | --- |
| afterBlit() → `any` | — |
| beforeBlit() → `any` | — |
| blit(target?: `any`) → `any` | — |
| calculateVertexPoints() → `any` | — |
| ctor(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`, rect?: `cc.Rect`) → `any` | 创建一个 Grid3D 对象 |
| getNeedDepthTestForBlit() → `any` | — |
| getOriginalVertex(pos: `cc.Point`) → `cc.Vertex3F` | 返回给定位置处的原始（未变换）顶点 |
| getVertex(pos: `cc.Point`) → `cc.Vertex3F` | 返回给定位置的顶点 |
| originalVertex(pos: `cc.Point`) → `cc.Vertex3F` | 返回给定位置处的原始（未变换）顶点 |
| reuse() → `any` | — |
| setNeedDepthTestForBlit(needDepthTest: `any`) → `any` | — |
| setVertex(pos: `cc.Point`, vertex: `cc.Vertex3F`) → `any` | 在给定位置设置新顶点 |
| vertex(pos: `cc.Point`) → `cc.Vertex3F` | 返回给定位置的顶点 |

## `cc.GridBase`

cc.Grid 的基类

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
| ctor(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`, rect: `cc.Rect`) → `any` | 创建一个 cc.GridBase 对象 |
| getGridRect() → `cc.Rect` | 获取网格的矩形 |
| getGridSize() → `cc.Size` | 获取网格的大小 |
| getReuseGrid() → `number` | 获取网格被重复使用的次数 |
| getStep() → `cc.Point` | 获取网格之间的像素 |
| initWithSize(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`, rect?: `cc.Rect`) → `boolean` | — |
| isActive() → `boolean` | 网格是否处于活动状态 |
| isTextureFlipped() → `boolean` | 获取纹理是否翻转 |
| reuse() → `any` | — |
| set2DProjection() → `any` | — |
| setActive(active: `number`) → `any` | 网格是否处于活动状态 |
| setGridRect(rect: `cc.Rect`) → `any` | 设置网格的矩形 |
| setGridSize(gridSize: `cc.Size`) → `any` | 设置网格的大小 |
| setReuseGrid(reuseGrid: `any`) → `any` | 设置网格重复使用的次数 |
| setStep(step: `cc.Point`) → `any` | 设置网格之间的像素 |
| setTextureFlipped(flipped: `boolean`) → `any` | 设置纹理是否翻转 |

## `cc.TiledGrid3D`

cc.TiledGrid3D 是 3D 网格实现。它与 Grid3D 的不同之处在于

> 继承自 `cc.GridBase` · 定义于 `src/cocos2d/effects/CCGrid.js`

**构造函数**：new cc.TiledGrid3D()

**方法**

| 签名 | 说明 |
| --- | --- |
| blit(target?: `any`) → `any` | — |
| calculateVertexPoints() → `any` | — |
| ctor(gridSize?: `any`, texture?: `any`, flipped?: `any`, rect?: `any`) → `any` | 创建一个 TiledGrid3D 对象 |
| getOriginalTile(pos: `cc.Point`) → `cc.Quad3` | 返回给定位置的原始图块（未转换） |
| getTile(pos: `cc.Point`) → `cc.Quad3` | 返回给定位置的图块 |
| originalTile(pos: `cc.Point`) → `cc.Quad3` | 返回给定位置的原始图块（未转换）。 |
| reuse() → `any` | — |
| setTile(pos: `cc.Point`, coords: `cc.Quad3`) → `any` | 设置新图块 |
| tile(pos: `cc.Point`) → `cc.Quad3` | 返回给定位置的图块 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.Grid3D.create(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`) → `cc.Grid3D` | 创建一个 Grid3D 对象 |
| cc.GridBase.create(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`, rect?: `cc.Rect`) → `cc.GridBase` | 创建一个 cc.GridBase 对象 |
| cc.TiledGrid3D.create(gridSize: `cc.Size`, texture?: `cc.Texture2D`, flipped?: `boolean`) → `cc.TiledGrid3D` | 创建一个 TiledGrid3D 对象 **已弃用**：从 v3.0 开始，请使用 new cc.TiledGrid3D(gridSize,texture,flipped) 代替 |
