# 3D 动作 Actions3D

源码目录：`src/cocos2d/actions3d/` · 类 28 · 函数 27 · 常量/变量 28

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.FadeOutBLTiles](#ccfadeoutbltiles) | `cc.FadeOutTRTiles` | cc.FadeOutBLTiles 动作。沿左下方向淡出图块。 |
| [cc.FadeOutDownTiles](#ccfadeoutdowntiles) | `cc.FadeOutUpTiles` | cc.FadeOutDownTiles 动作。向下淡出图块。 |
| [cc.FadeOutTRTiles](#ccfadeouttrtiles) | `cc.TiledGrid3DAction` | cc.FadeOutTRTiles 动作。沿右上角方向淡出图块。 |
| [cc.FadeOutUpTiles](#ccfadeoutuptiles) | `cc.FadeOutTRTiles` | cc.FadeOutUpTiles 动作。向上淡出图块。 |
| [cc.FlipX3D](#ccflipx3d) | `cc.Grid3DAction` | cc.FlipX3D action. |
| [cc.FlipY3D](#ccflipy3d) | `cc.FlipX3D` | cc.FlipY3D action. |
| [cc.Grid3DAction](#ccgrid3daction) | `cc.GridAction` | cc.Grid3D 动作的基类。 |
| [cc.GridAction](#ccgridaction) | `cc.ActionInterval` | 网格动作的基类 |
| [cc.JumpTiles3D](#ccjumptiles3d) | `cc.TiledGrid3DAction` | cc.JumpTiles3D action.执行 sin 函数以沿 Z 轴移动图块。 |
| [cc.Lens3D](#cclens3d) | `cc.Grid3DAction` | cc.Lens3D action. |
| [cc.Liquid](#ccliquid) | `cc.Grid3DAction` | cc.Liquid action. |
| [cc.PageTurn3D](#ccpageturn3d) | `cc.Grid3DAction` | — |
| [cc.ReuseGrid](#ccreusegrid) | `cc.ActionInstant` | cc.ReuseGrid 动作 |
| [cc.Ripple3D](#ccripple3d) | `cc.Grid3DAction` | cc.Ripple3D 动作。 |
| [cc.Shaky3D](#ccshaky3d) | `cc.Grid3DAction` | cc.Shaky3D 动作。 |
| [cc.ShakyTiles3D](#ccshakytiles3d) | `cc.TiledGrid3DAction` | cc.ShakyTiles3D 动作。 |
| [cc.ShatteredTiles3D](#ccshatteredtiles3d) | `cc.TiledGrid3DAction` | cc.ShatteredTiles3D 动作。 |
| [cc.ShuffleTiles](#ccshuffletiles) | `cc.TiledGrid3DAction` | cc.ShuffleTiles 动作，以随机顺序洗牌。 |
| [cc.SplitCols](#ccsplitcols) | `cc.TiledGrid3DAction` | cc.SplitCols 动作。 |
| [cc.SplitRows](#ccsplitrows) | `cc.TiledGrid3DAction` | cc.SplitRows 动作。 |
| [cc.StopGrid](#ccstopgrid) | `cc.ActionInstant` | — |
| [cc.Tile](#cctile) | `—` | 由position、startPosition和delta组成的Tile。 |
| [cc.TiledGrid3DAction](#cctiledgrid3daction) | `cc.GridAction` | cc.TiledGrid3D 动作的基类。 |
| [cc.TurnOffTiles](#ccturnofftiles) | `cc.TiledGrid3DAction` | cc.TurnOffTiles 动作。 |
| [cc.Twirl](#cctwirl) | `cc.Grid3DAction` | cc. 旋转动作。 |
| [cc.Waves](#ccwaves) | `cc.Grid3DAction` | cc.波浪动作。 |
| [cc.Waves3D](#ccwaves3d) | `cc.Grid3DAction` | cc.Waves3D 动作。 |
| [cc.WavesTiles3D](#ccwavestiles3d) | `cc.TiledGrid3DAction` | cc.WavesTiles3D 动作。 |

## `cc.FadeOutBLTiles`

cc.FadeOutBLTiles 动作。沿左下方向淡出图块。

> 继承自 `cc.FadeOutTRTiles` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.FadeOutBLTiles()

**方法**

| 签名 | 说明 |
| --- | --- |
| testFunc(pos: `cc.Point`, time: `number`) → `any` | 测试功能 |

## `cc.FadeOutDownTiles`

cc.FadeOutDownTiles 动作。向下淡出图块。

> 继承自 `cc.FadeOutUpTiles` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.FadeOutDownTiles()

**方法**

| 签名 | 说明 |
| --- | --- |
| testFunc(pos: `cc.Point`, time: `number`) → `any` | 测试功能 |

## `cc.FadeOutTRTiles`

cc.FadeOutTRTiles 动作。沿右上角方向淡出图块。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.FadeOutTRTiles()

**方法**

| 签名 | 说明 |
| --- | --- |
| testFunc(pos: `cc.Point`, time: `number`) → `any` | 测试功能 |
| transformTile(pos: `cc.Point`, distance: `number`) → `any` | 变换瓷砖 |
| turnOffTile(pos: `cc.Point`) → `any` | 关闭磁贴 |
| turnOnTile(pos: `cc.Point`) → `any` | 打开平铺 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.FadeOutUpTiles`

cc.FadeOutUpTiles 动作。向上淡出图块。

> 继承自 `cc.FadeOutTRTiles` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.FadeOutUpTiles()

**方法**

| 签名 | 说明 |
| --- | --- |
| testFunc(pos: `cc.Point`, time: `number`) → `any` | 测试功能 |
| transformTile(pos?: `any`, distance?: `any`) → `any` | — |

## `cc.FlipX3D`

cc.FlipX3D action.

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.FlipX3D(duration: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`) → `any` | 初始化带有持续时间的动作 |
| initWithSize(gridSize: `cc.Size`, duration: `number`) → `boolean` | 使用 gridSize 和持续时间初始化动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.FlipY3D`

cc.FlipY3D action.

> 继承自 `cc.FlipX3D` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.FlipY3D(duration: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Grid3DAction`

cc.Grid3D 动作的基类。

> 继承自 `cc.GridAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid.js`

**构造函数**：new cc.Grid3DAction()

**方法**

| 签名 | 说明 |
| --- | --- |
| getGrid() → `any` | 返回网格 |
| getGridRect() → `cc.Rect` | 获取网格的矩形 |
| getOriginalVertex(position: `cc.Point`) → `cc.Vertex3F` | 返回属于网格中某个位置的未变换顶点 |
| getVertex(position: `cc.Point`) → `cc.Vertex3F` | 返回属于网格中某个位置的顶点 |
| originalVertex(position: `cc.Point`) → `cc.Vertex3F` | 返回属于网格中某个位置的未变换顶点 |
| setVertex(position: `cc.Point`, vertex: `cc.Vertex3F`) → `any` | 将新顶点设置到网格的某个位置 |
| vertex(position: `cc.Point`) → `cc.Vertex3F` | 返回属于网格中某个位置的顶点。 |

## `cc.GridAction`

网格动作的基类

> 继承自 `cc.ActionInterval` · 定义于 `src/cocos2d/actions3d/CCActionGrid.js`

**构造函数**：new cc.GridAction(duration: `number`, gridSize: `cc.Size`)

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | 使用深复制来复制对象。 |
| ctor(duration?: `any`, gridSize?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getGrid() → `cc.GridBase` | 返回网格。 |
| initWithDuration(duration?: `any`, gridSize?: `any`) → `any` | 使用大小和持续时间初始化动作。 |
| reverse() → `any` | 创建 cc.ReverseTime 动作。与原来的运动轨迹相反。 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |

## `cc.JumpTiles3D`

cc.JumpTiles3D action.执行 sin 函数以沿 Z 轴移动图块。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.JumpTiles3D(duration: `number`, gridSize: `cc.Size`, numberOfJumps: `number`, amplitude: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, numberOfJumps?: `any`, amplitude?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAmplitude() → `number` | 获取 sin 的幅度 |
| getAmplitudeRate() → `number` | 获取振幅率 |
| initWithDuration(duration?: `any`, gridSize?: `any`, numberOfJumps?: `any`, amplitude?: `any`) → `any` | 使用跳跃次数、sin 幅度、网格大小和持续时间来初始化动作 |
| setAmplitude(amplitude: `number`) → `any` | 设置 sin 的幅度 |
| setAmplitudeRate(amplitudeRate?: `any`) → `any` | 设置振幅率 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Lens3D`

cc.Lens3D action.

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.Lens3D(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, radius: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, position?: `any`, radius?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getLensEffect() → `number` | 获取镜头中心位置 |
| getPosition() → `cc.Point` | 获取位置 |
| initWithDuration(duration?: `any`, gridSize?: `any`, position?: `any`, radius?: `any`) → `any` | 使用中心位置、半径、网格大小和持续时间初始化动作 |
| setConcave(concave: `boolean`) → `any` | 设置镜头是否凹 |
| setLensEffect(lensEffect: `number`) → `any` | 设置镜头中心位置 |
| setPosition(position: `cc.Point`) → `any` | 设置位置 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Liquid`

cc.Liquid action.

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.Liquid(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAmplitude() → `number` | 获取振幅 |
| getAmplitudeRate() → `number` | 获取振幅率 |
| initWithDuration(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | 用幅度、网格和持续时间初始化动作 |
| setAmplitude(amplitude: `number`) → `any` | 设定振幅 |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | 设置振幅率 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.PageTurn3D`

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionPageTurn3D.js`

**构造函数**：new cc.PageTurn3D()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `any` | — |
| getGrid() → `any` | — |
| update(time?: `any`) → `any` | 更新每个刻度 |

## `cc.ReuseGrid`

cc.ReuseGrid 动作

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions3d/CCActionGrid.js`

**构造函数**：new cc.ReuseGrid(times: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(times?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithTimes(times: `number`) → `boolean` | 使用当前网格将被重用的次数来初始化动作 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |

## `cc.Ripple3D`

cc.Ripple3D 动作。

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.Ripple3D(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, radius: `number`, waves: `number`, amplitude: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, position?: `any`, radius?: `any`, waves?: `any`, amplitude?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAmplitude() → `number` | 获取幅度 |
| getAmplitudeRate() → `any` | 获取幅度率 |
| getPosition() → `cc.Point` | 获取中心位置 |
| initWithDuration(duration?: `any`, gridSize?: `any`, position?: `any`, radius?: `any`, waves?: `any`, amplitude?: `any`) → `any` | 使用半径、波数、幅度、网格大小和持续时间初始化动作 |
| setAmplitude(amplitude: `number`) → `any` | 设置幅度 |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | 获取振幅率 |
| setPosition(position: `cc.Point`) → `any` | 设置中心位置 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Shaky3D`

cc.Shaky3D 动作。

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.Shaky3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shakeZ: `boolean`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, range?: `any`, shakeZ?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, gridSize?: `any`, range?: `any`, shakeZ?: `any`) → `any` | 使用范围、摇动 Z 顶点、网格和持续时间初始化动作 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ShakyTiles3D`

cc.ShakyTiles3D 动作。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.ShakyTiles3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shakeZ: `boolean`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, range?: `any`, shakeZ?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, gridSize?: `any`, range?: `any`, shakeZ?: `any`) → `any` | 使用范围、是否摇动 Z 顶点、网格大小和持续时间来初始化动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ShatteredTiles3D`

cc.ShatteredTiles3D 动作。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.ShatteredTiles3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shatterZ: `boolean`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, range?: `any`, shatterZ?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, gridSize?: `any`, range?: `any`, shatterZ?: `any`) → `any` | 使用范围、是否粉碎 Z 顶点、网格大小和持续时间来初始化动作。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.ShuffleTiles`

cc.ShuffleTiles 动作，以随机顺序洗牌。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.ShuffleTiles(duration: `number`, gridSize: `cc.Size`, seed: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, seed?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getDelta(pos: `cc.Size`) → `any` | 获取达美航空 |
| initWithDuration(duration?: `any`, gridSize?: `any`, seed?: `any`) → `any` | 使用随机种子、网格大小和持续时间初始化动作。 |
| placeTile(pos: `cc.Point`, tile: `cc.Tile`) → `any` | 放置瓷砖 |
| shuffle(array: `any[]`, len: `number`) → `any` | 随机播放 |
| startWithTarget(target: `cc.Node`) → `any` | 从目标开始 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.SplitCols`

cc.SplitCols 动作。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.SplitCols(duration: `number`, cols: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, cols?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, cols?: `any`) → `any` | 使用要拆分的列数和持续时间初始化动作 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.SplitRows`

cc.SplitRows 动作。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.SplitRows(duration: `number`, rows: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, rows?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, rows?: `any`) → `any` | 使用要拆分的行数和持续时间初始化动作 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.StopGrid`

> 继承自 `cc.ActionInstant` · 定义于 `src/cocos2d/actions3d/CCActionGrid.js`

**构造函数**：new cc.StopGrid()

**方法**

| 签名 | 说明 |
| --- | --- |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |

## `cc.Tile`

由position、startPosition和delta组成的Tile。

> 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.Tile(position?: `cc.Point`, startPosition?: `cc.Point`, delta?: `cc.Size`)

**属性**

| 签名 | 说明 |
| --- | --- |
| delta: `any` | — |
| position: `any` | — |
| startPosition: `any` | — |

## `cc.TiledGrid3DAction`

cc.TiledGrid3D 动作的基类。

> 继承自 `cc.GridAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid.js`

**构造函数**：new cc.TiledGrid3DAction()

**方法**

| 签名 | 说明 |
| --- | --- |
| getGrid() → `any` | 返回网格 |
| getOriginalTile(position: `cc.Point`) → `cc.Quad3` | 返回属于网格某个位置的未变换的图块 |
| getTile(position: `cc.Point`) → `cc.Quad3` | 返回属于网格某个位置的图块 |
| originalTile(position: `cc.Point`) → `cc.Quad3` | 返回属于网格某个位置的未变换的图块 |
| setTile(position: `cc.Point`, coords: `cc.Quad3`) → `any` | 将新图块设置到网格的某个位置 |
| tile(position: `cc.Point`) → `cc.Quad3` | 返回属于网格某个位置的图块 |

## `cc.TurnOffTiles`

cc.TurnOffTiles 动作。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.TurnOffTiles(duration: `number`, gridSize: `cc.Size`, seed?: `number \| Null`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, seed?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| initWithDuration(duration?: `any`, gridSize?: `any`, seed?: `any`) → `any` | 使用随机种子、网格大小和持续时间初始化动作。 |
| shuffle(array: `any[]`, len: `number`) → `any` | 随机播放 |
| startWithTarget(target: `cc.Node`) → `any` | 在动作开始之前调用。它还将设定目标。 |
| turnOffTile(pos: `cc.Point`) → `any` | 关闭标题。 |
| turnOnTile(pos: `cc.Point`) → `any` | 打开瓷砖。 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Twirl`

cc. 旋转动作。

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.Twirl(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, twirls: `number`, amplitude: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, position?: `any`, twirls?: `any`, amplitude?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAmplitude() → `number` | 获取振幅 |
| getAmplitudeRate() → `number` | 获取振幅率 |
| getPosition() → `cc.Point` | 获取旋转中心 |
| initWithDuration(duration?: `any`, gridSize?: `any`, position?: `any`, twirls?: `any`, amplitude?: `any`) → `any` | 使用中心位置、旋转次数、幅度、网格大小和持续时间初始化动作 |
| setAmplitude(amplitude: `number`) → `any` | 设定振幅 |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | 设置振幅率 |
| setPosition(position: `cc.Point`) → `any` | 设置旋转中心 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Waves`

cc.波浪动作。

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.Waves(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`, horizontal: `boolean`, vertical: `boolean`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`, horizontal?: `any`, vertical?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAmplitude() → `number` | 获取振幅 |
| getAmplitudeRate() → `number` | 获取振幅率 |
| initWithDuration(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`, horizontal?: `any`, vertical?: `any`) → `any` | 使用幅度、水平正弦、垂直正弦、网格和持续时间初始化动作 |
| setAmplitude(amplitude: `number`) → `any` | 设定振幅 |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | 设置振幅率 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.Waves3D`

cc.Waves3D 动作。

> 继承自 `cc.Grid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionGrid3D.js`

**构造函数**：new cc.Waves3D(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAmplitude() → `number` | 获取幅度 |
| getAmplitudeRate() → `number` | 获取幅度率 |
| initWithDuration(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | 使用持续时间、网格大小、波和幅度初始化动作 |
| setAmplitude(amplitude: `number`) → `any` | 设置幅度 |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | 设置振幅率 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## `cc.WavesTiles3D`

cc.WavesTiles3D 动作。

> 继承自 `cc.TiledGrid3DAction` · 定义于 `src/cocos2d/actions3d/CCActionTiledGrid.js`

**构造函数**：new cc.WavesTiles3D(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getAmplitude() → `number` | 获取波的振幅 |
| getAmplitudeRate() → `number` | 获取波的振幅率 |
| initWithDuration(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | 用波数、波幅、网格大小和持续时间初始化动作 |
| setAmplitude(amplitude: `number`) → `any` | 设置波的幅度 |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | 设置波的振幅率 |
| update(dt: `number`) → `any` | 每帧调用一次。时间是帧间隔的秒数。 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.fadeOutBLTiles() → `cc.FadeOutBLTiles` | 创建具有网格大小和持续时间的动作。 |
| cc.fadeOutDownTiles(duration: `number`, gridSize: `cc.Size`) → `cc.FadeOutDownTiles` | 创建具有网格大小和持续时间的动作。 |
| cc.fadeOutTRTiles() → `cc.FadeOutTRTiles` | 创建具有网格大小和持续时间的动作。 |
| cc.fadeOutUpTiles(duration: `number`, gridSize: `cc.Size`) → `cc.FadeOutUpTiles` | 创建具有网格大小和持续时间的动作。 |
| cc.flipX3D(duration: `number`) → `cc.FlipX3D` | 创建具有持续时间的 Flip X 3D 动作。 |
| cc.flipY3D(duration: `number`) → `cc.FlipY3D` | 创建具有持续时间的翻转 Y 3d 动作。 |
| cc.grid3DAction(duration: `number`, gridSize: `cc.Size`) → `cc.Grid3DAction` | 创建具有大小和持续时间的动作 |
| cc.gridAction(duration: `number`, gridSize: `cc.Size`) → `cc.GridAction` | 创建具有大小和持续时间的动作 |
| cc.jumpTiles3D(duration: `number`, gridSize: `cc.Size`, numberOfJumps: `number`, amplitude: `number`) → `cc.JumpTiles3D` | 创建具有跳跃次数、sin 幅度、网格大小和持续时间的动作。 |
| cc.lens3D(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, radius: `number`) → `cc.Lens3D` | 创建具有中心位置、半径的镜头 3d 动作 |
| cc.liquid(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`) → `cc.Liquid` | 创建具有幅度、网格和持续时间的动作 |
| cc.pageTurn3D(duration: `number`, gridSize: `cc.Size`) → `cc.PageTurn3D` | 创建 PageTurn3D 动作 |
| cc.reuseGrid(times: `number`) → `cc.ReuseGrid` | 创建一个动作，其中包含当前网格将被重用的次数 |
| cc.ripple3D(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, radius: `number`, waves: `number`, amplitude: `number`) → `cc.Ripple3D` | 创建具有半径、波数、振幅的波纹 3d 动作 |
| cc.shaky3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shakeZ: `boolean`) → `cc.Shaky3D` | 创建具有范围、摇动 Z 顶点、网格和持续时间的动作 |
| cc.shakyTiles3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shakeZ: `boolean`) → `cc.ShakyTiles3D` | 创建具有范围、是否摇动 Z 顶点、网格大小和持续时间的动作。 |
| cc.shatteredTiles3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shatterZ: `boolean`) → `cc.ShatteredTiles3D` | 创建具有范围、是否不粉碎 Z 顶点、网格大小和持续时间的动作。 |
| cc.shuffleTiles(duration: `number`, gridSize: `cc.Size`, seed: `number`) → `cc.ShuffleTiles` | 使用随机种子、网格大小和持续时间创建动作。 |
| cc.splitCols(duration: `number`, cols: `number`) → `cc.SplitCols` | 使用要拆分的列数和持续时间创建动作。 |
| cc.splitRows(duration: `number`, rows: `number`) → `cc.SplitRows` | 使用要拆分的行数和持续时间创建动作。 |
| cc.stopGrid() → `cc.StopGrid` | 分配并初始化动作 |
| cc.tiledGrid3DAction(duration: `number`, gridSize: `cc.Size`) → `cc.TiledGrid3DAction` | 创建具有持续时间和网格大小的动作 |
| cc.turnOffTiles(duration: `number`, gridSize: `cc.Size`, seed?: `number \| Null`) → `cc.TurnOffTiles` | 使用随机种子、网格大小和持续时间创建动作。 |
| cc.twirl(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, twirls: `number`, amplitude: `number`) → `cc.Twirl` | 创建具有中心位置、旋转次数、幅度、网格大小和持续时间的动作 |
| cc.waves(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`, horizontal: `boolean`, vertical: `boolean`) → `cc.Waves` | 使用幅度、水平正弦、垂直正弦、网格和持续时间初始化动作 |
| cc.waves3D(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`) → `any` | 创建具有持续时间、网格大小、波浪和幅度的波浪 3D 动作。 |
| cc.wavesTiles3D(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`) → `cc.WavesTiles3D` | 创建具有多个波、波幅、网格大小和持续时间的动作。 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.FadeOutBLTiles.create` | `any` | 请改用 cc.fadeOutBLTiles。 **已弃用**：自 v3.0 起请使用 cc.fadeOutBLTiles 代替。 |
| `cc.FadeOutDownTiles.create` | `any` | 请改用 cc.fadeOutDownTiles。 **已弃用**：自 v3.0 起请使用 cc.fadeOutDownTiles 代替。 |
| `cc.FadeOutTRTiles.create` | `any` | 请改用 cc.fadeOutTRTiles。 **已弃用**：自 v3.0 起请使用 cc.fadeOutTRTiles 代替。 |
| `cc.FadeOutUpTiles.create` | `any` | 请改用 cc.fadeOutUpTiles。 **已弃用**：自 v3.0 起请使用 cc.fadeOutUpTiles 代替。 |
| `cc.FlipX3D.create` | `any` | 请改用 cc.flipX3D。 **已弃用**：自 v3.0 起请使用 cc.flipX3D 代替。 |
| `cc.FlipY3D.create` | `any` | 请改用 cc.flipY3D。 **已弃用**：自 v3.0 起请使用 cc.flipY3D 代替。 |
| `cc.Grid3DAction.create` | `any` | 请改用 cc.grid3DAction。 **已弃用**：自 v3.0 起请使用 cc.grid3DAction 代替。 |
| `cc.GridAction.create` | `any` | 请改用 cc.gridAction。 **已弃用**：从 v3.0 开始请使用 cc.gridAction 代替。 |
| `cc.JumpTiles3D.create` | `any` | 请使用 cc.jumpTiles3D 代替 **已弃用**：自 v3.0 起请使用 cc.jumpTiles3D 代替。 |
| `cc.Lens3D.create` | `any` | 请改用cc.lens3D **已弃用**：自 v3.0 起请使用 cc.lens3D 代替。 |
| `cc.Liquid.create` | `any` | 请使用cc.liquid代替 **已弃用**：自 v3.0 请使用 cc.liquid 代替。 |
| `cc.PageTurn3D.create` | `any` | 请使用 cc.pageTurn3D 代替 **已弃用**：从 v3.0 开始，请改用 cc.pageTurn3D。 |
| `cc.renderer.childrenOrderDirty` | `boolean` | — |
| `cc.ReuseGrid.create` | `any` | 请使用 cc.reuseGrid 代替 **已弃用**：自 v3.0 起请使用 cc.reuseGrid 代替。 |
| `cc.Ripple3D.create` | `any` | 请使用 cc.ripple3D 代替 **已弃用**：自 v3.0 起请使用 cc.ripple3D 代替。 |
| `cc.Shaky3D.create` | `any` | 请使用 cc.shaky3D 代替 **已弃用**：自 v3.0 起请使用 cc.shaky3D 代替。 |
| `cc.ShakyTiles3D.create` | `any` | 请改用 cc.shakyTiles3D。 **已弃用**：自 v3.0 起请使用 cc.shakyTiles3D 代替。 |
| `cc.ShatteredTiles3D.create` | `any` | 请改用 cc.shatteredTiles3D。 **已弃用**：自 v3.0 起请使用 cc.shatteredTiles3D 代替。 |
| `cc.ShuffleTiles.create` | `any` | 请改用 cc.shuffleTiles。 **已弃用**：从 v3.0 开始请使用 cc.shuffleTiles 代替。 |
| `cc.SplitCols.create` | `any` | 请改用 cc.splitCols。 **已弃用**：自 v3.0 起请使用 cc.splitCols 代替。 |
| `cc.SplitRows.create` | `any` | 请使用 cc.splitRows 代替 **已弃用**：从 v3.0 开始请使用 cc.splitRows 代替。 |
| `cc.StopGrid.create` | `any` | 请改用 cc.stopGrid **已弃用**：从 v3.0 开始请使用 cc.stopGrid 代替。 |
| `cc.TiledGrid3DAction.create` | `any` | 请改用 cc.tiledGrid3DAction **已弃用**：自 v3.0 起请使用 cc.tiledGrid3DAction 代替。 |
| `cc.TurnOffTiles.create` | `any` | 请改用 cc.turnOffTiles。 **已弃用**：自 v3.0 起请使用 cc.turnOffTiles 代替。 |
| `cc.Twirl.create` | `any` | 请改用 cc.twirl **已弃用**：自 v3.0 起请使用 cc.twirl 代替。 |
| `cc.Waves.create` | `any` | 请使用 cc.waves 代替 **已弃用**：自 v3.0 起请使用 cc.waves 代替。 |
| `cc.Waves3D.create` | `any` | 请改用 cc.waves3D。 **已弃用**：自 v3.0 起请使用 cc.waves3D 代替。 |
| `cc.WavesTiles3D.create` | `any` | 请使用 cc.wavesTiles3D 代替 **已弃用**：自 v3.0 起请使用 cc.wavesTiles3D 代替。 |
