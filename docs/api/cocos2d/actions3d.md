# Actions 3D

Source: `src/cocos2d/actions3d/` · classes 28 · functions 27 · constants / vars 28

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.FadeOutBLTiles](#ccfadeoutbltiles) | `cc.FadeOutTRTiles` | cc.FadeOutBLTiles action. Fades out the tiles in a Bottom-Left direction. |
| [cc.FadeOutDownTiles](#ccfadeoutdowntiles) | `cc.FadeOutUpTiles` | cc.FadeOutDownTiles action. Fades out the tiles in downwards direction. |
| [cc.FadeOutTRTiles](#ccfadeouttrtiles) | `cc.TiledGrid3DAction` | cc.FadeOutTRTiles action. Fades out the tiles in a Top-Right direction. |
| [cc.FadeOutUpTiles](#ccfadeoutuptiles) | `cc.FadeOutTRTiles` | cc.FadeOutUpTiles action. Fades out the tiles in upwards direction. |
| [cc.FlipX3D](#ccflipx3d) | `cc.Grid3DAction` | cc.FlipX3D action. |
| [cc.FlipY3D](#ccflipy3d) | `cc.FlipX3D` | cc.FlipY3D action. |
| [cc.Grid3DAction](#ccgrid3daction) | `cc.GridAction` | Base class for cc.Grid3D actions. |
| [cc.GridAction](#ccgridaction) | `cc.ActionInterval` | Base class for Grid actions |
| [cc.JumpTiles3D](#ccjumptiles3d) | `cc.TiledGrid3DAction` | cc.JumpTiles3D action. A sin function is executed to move the tiles across the Z axis. |
| [cc.Lens3D](#cclens3d) | `cc.Grid3DAction` | cc.Lens3D action. |
| [cc.Liquid](#ccliquid) | `cc.Grid3DAction` | cc.Liquid action. |
| [cc.PageTurn3D](#ccpageturn3d) | `cc.Grid3DAction` | — |
| [cc.ReuseGrid](#ccreusegrid) | `cc.ActionInstant` | cc.ReuseGrid action |
| [cc.Ripple3D](#ccripple3d) | `cc.Grid3DAction` | cc.Ripple3D action. |
| [cc.Shaky3D](#ccshaky3d) | `cc.Grid3DAction` | cc.Shaky3D action. |
| [cc.ShakyTiles3D](#ccshakytiles3d) | `cc.TiledGrid3DAction` | cc.ShakyTiles3D action. |
| [cc.ShatteredTiles3D](#ccshatteredtiles3d) | `cc.TiledGrid3DAction` | cc.ShatteredTiles3D action. |
| [cc.ShuffleTiles](#ccshuffletiles) | `cc.TiledGrid3DAction` | cc.ShuffleTiles action, Shuffle the tiles in random order. |
| [cc.SplitCols](#ccsplitcols) | `cc.TiledGrid3DAction` | cc.SplitCols action. |
| [cc.SplitRows](#ccsplitrows) | `cc.TiledGrid3DAction` | cc.SplitRows action. |
| [cc.StopGrid](#ccstopgrid) | `cc.ActionInstant` | — |
| [cc.Tile](#cctile) | `—` | A Tile composed of position, startPosition and delta. |
| [cc.TiledGrid3DAction](#cctiledgrid3daction) | `cc.GridAction` | Base class for cc.TiledGrid3D actions. |
| [cc.TurnOffTiles](#ccturnofftiles) | `cc.TiledGrid3DAction` | cc.TurnOffTiles action. |
| [cc.Twirl](#cctwirl) | `cc.Grid3DAction` | cc.Twirl action. |
| [cc.Waves](#ccwaves) | `cc.Grid3DAction` | cc.Waves action. |
| [cc.Waves3D](#ccwaves3d) | `cc.Grid3DAction` | cc.Waves3D action. |
| [cc.WavesTiles3D](#ccwavestiles3d) | `cc.TiledGrid3DAction` | cc.WavesTiles3D action. |

## `cc.FadeOutBLTiles`

cc.FadeOutBLTiles action. Fades out the tiles in a Bottom-Left direction.

> Inherits from `cc.FadeOutTRTiles` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.FadeOutBLTiles()

**Methods**

| Signature | Description |
| --- | --- |
| testFunc(pos: `cc.Point`, time: `number`) → `any` | Test function |

## `cc.FadeOutDownTiles`

cc.FadeOutDownTiles action. Fades out the tiles in downwards direction.

> Inherits from `cc.FadeOutUpTiles` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.FadeOutDownTiles()

**Methods**

| Signature | Description |
| --- | --- |
| testFunc(pos: `cc.Point`, time: `number`) → `any` | Test function |

## `cc.FadeOutTRTiles`

cc.FadeOutTRTiles action. Fades out the tiles in a Top-Right direction.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.FadeOutTRTiles()

**Methods**

| Signature | Description |
| --- | --- |
| testFunc(pos: `cc.Point`, time: `number`) → `any` | Test function |
| transformTile(pos: `cc.Point`, distance: `number`) → `any` | Transform tile |
| turnOffTile(pos: `cc.Point`) → `any` | Turn Off Tile |
| turnOnTile(pos: `cc.Point`) → `any` | Turn on Tile |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.FadeOutUpTiles`

cc.FadeOutUpTiles action. Fades out the tiles in upwards direction.

> Inherits from `cc.FadeOutTRTiles` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.FadeOutUpTiles()

**Methods**

| Signature | Description |
| --- | --- |
| testFunc(pos: `cc.Point`, time: `number`) → `any` | Test function |
| transformTile(pos?: `any`, distance?: `any`) → `any` | — |

## `cc.FlipX3D`

cc.FlipX3D action.

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.FlipX3D(duration: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`) → `any` | initializes the action with duration |
| initWithSize(gridSize: `cc.Size`, duration: `number`) → `boolean` | initializes the action with gridSize and duration |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.FlipY3D`

cc.FlipY3D action.

> Inherits from `cc.FlipX3D` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.FlipY3D(duration: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Grid3DAction`

Base class for cc.Grid3D actions.

> Inherits from `cc.GridAction` · Defined in `src/cocos2d/actions3d/CCActionGrid.js`

**Constructor**:new cc.Grid3DAction()

**Methods**

| Signature | Description |
| --- | --- |
| getGrid() → `any` | returns the grid |
| getGridRect() → `cc.Rect` | get rect of the grid |
| getOriginalVertex(position: `cc.Point`) → `cc.Vertex3F` | returns the non-transformed vertex that belongs to certain position in the grid |
| getVertex(position: `cc.Point`) → `cc.Vertex3F` | returns the vertex than belongs to certain position in the grid |
| originalVertex(position: `cc.Point`) → `cc.Vertex3F` | returns the non-transformed vertex than belongs to certain position in the grid |
| setVertex(position: `cc.Point`, vertex: `cc.Vertex3F`) → `any` | sets a new vertex to a certain position of the grid |
| vertex(position: `cc.Point`) → `cc.Vertex3F` | returns the vertex than belongs to certain position in the grid. |

## `cc.GridAction`

Base class for Grid actions

> Inherits from `cc.ActionInterval` · Defined in `src/cocos2d/actions3d/CCActionGrid.js`

**Constructor**:new cc.GridAction(duration: `number`, gridSize: `cc.Size`)

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | to copy object with deep copy. |
| ctor(duration?: `any`, gridSize?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getGrid() → `cc.GridBase` | Returns the grid. |
| initWithDuration(duration?: `any`, gridSize?: `any`) → `any` | Initializes the action with size and duration. |
| reverse() → `any` | Create a cc.ReverseTime action. Opposite with the original motion trajectory. |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |

## `cc.JumpTiles3D`

cc.JumpTiles3D action. A sin function is executed to move the tiles across the Z axis.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.JumpTiles3D(duration: `number`, gridSize: `cc.Size`, numberOfJumps: `number`, amplitude: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, numberOfJumps?: `any`, amplitude?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAmplitude() → `number` | get amplitude of the sin |
| getAmplitudeRate() → `number` | get amplitude rate |
| initWithDuration(duration?: `any`, gridSize?: `any`, numberOfJumps?: `any`, amplitude?: `any`) → `any` | initializes the action with the number of jumps, the sin amplitude, the grid size and the duration |
| setAmplitude(amplitude: `number`) → `any` | set amplitude of the sin |
| setAmplitudeRate(amplitudeRate?: `any`) → `any` | set amplitude rate |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Lens3D`

cc.Lens3D action.

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.Lens3D(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, radius: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, position?: `any`, radius?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getLensEffect() → `number` | Get lens center position |
| getPosition() → `cc.Point` | get Position |
| initWithDuration(duration?: `any`, gridSize?: `any`, position?: `any`, radius?: `any`) → `any` | initializes the action with center position, radius, a grid size and duration |
| setConcave(concave: `boolean`) → `any` | Set whether lens is concave |
| setLensEffect(lensEffect: `number`) → `any` | Set lens center position |
| setPosition(position: `cc.Point`) → `any` | set Position |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Liquid`

cc.Liquid action.

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.Liquid(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAmplitude() → `number` | get amplitude |
| getAmplitudeRate() → `number` | get amplitude rate |
| initWithDuration(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | initializes the action with amplitude, a grid and duration |
| setAmplitude(amplitude: `number`) → `any` | set amplitude |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | set amplitude rate |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.PageTurn3D`

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionPageTurn3D.js`

**Constructor**:new cc.PageTurn3D()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `any` | — |
| getGrid() → `any` | — |
| update(time?: `any`) → `any` | Update each tick |

## `cc.ReuseGrid`

cc.ReuseGrid action

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions3d/CCActionGrid.js`

**Constructor**:new cc.ReuseGrid(times: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(times?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithTimes(times: `number`) → `boolean` | initializes an action with the number of times that the current grid will be reused |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |

## `cc.Ripple3D`

cc.Ripple3D action.

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.Ripple3D(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, radius: `number`, waves: `number`, amplitude: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, position?: `any`, radius?: `any`, waves?: `any`, amplitude?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAmplitude() → `number` | get Amplitude |
| getAmplitudeRate() → `any` | get Amplitude rate |
| getPosition() → `cc.Point` | get center position |
| initWithDuration(duration?: `any`, gridSize?: `any`, position?: `any`, radius?: `any`, waves?: `any`, amplitude?: `any`) → `any` | initializes the action with radius, number of waves, amplitude, a grid size and duration |
| setAmplitude(amplitude: `number`) → `any` | set Amplitude |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | get amplitude rate |
| setPosition(position: `cc.Point`) → `any` | set center position |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Shaky3D`

cc.Shaky3D action.

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.Shaky3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shakeZ: `boolean`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, range?: `any`, shakeZ?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, gridSize?: `any`, range?: `any`, shakeZ?: `any`) → `any` | initializes the action with a range, shake Z vertices, a grid and duration |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ShakyTiles3D`

cc.ShakyTiles3D action.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.ShakyTiles3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shakeZ: `boolean`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, range?: `any`, shakeZ?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, gridSize?: `any`, range?: `any`, shakeZ?: `any`) → `any` | Initializes the action with a range, whether or not to shake Z vertices, a grid size, and duration. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ShatteredTiles3D`

cc.ShatteredTiles3D action.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.ShatteredTiles3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shatterZ: `boolean`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, range?: `any`, shatterZ?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, gridSize?: `any`, range?: `any`, shatterZ?: `any`) → `any` | Initializes the action with a range, whether or not to shatter Z vertices, a grid size and duration. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.ShuffleTiles`

cc.ShuffleTiles action, Shuffle the tiles in random order.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.ShuffleTiles(duration: `number`, gridSize: `cc.Size`, seed: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, seed?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getDelta(pos: `cc.Size`) → `any` | Get Delta |
| initWithDuration(duration?: `any`, gridSize?: `any`, seed?: `any`) → `any` | Initializes the action with a random seed, the grid size and the duration. |
| placeTile(pos: `cc.Point`, tile: `cc.Tile`) → `any` | Place Tile |
| shuffle(array: `any[]`, len: `number`) → `any` | Shuffle |
| startWithTarget(target: `cc.Node`) → `any` | Start with target |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.SplitCols`

cc.SplitCols action.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.SplitCols(duration: `number`, cols: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, cols?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, cols?: `any`) → `any` | initializes the action with the number of columns to split and the duration |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.SplitRows`

cc.SplitRows action.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.SplitRows(duration: `number`, rows: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, rows?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, rows?: `any`) → `any` | initializes the action with the number of rows to split and the duration |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.StopGrid`

> Inherits from `cc.ActionInstant` · Defined in `src/cocos2d/actions3d/CCActionGrid.js`

**Constructor**:new cc.StopGrid()

**Methods**

| Signature | Description |
| --- | --- |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |

## `cc.Tile`

A Tile composed of position, startPosition and delta.

> Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.Tile(position?: `cc.Point`, startPosition?: `cc.Point`, delta?: `cc.Size`)

**Properties**

| Signature | Description |
| --- | --- |
| delta: `any` | — |
| position: `any` | — |
| startPosition: `any` | — |

## `cc.TiledGrid3DAction`

Base class for cc.TiledGrid3D actions.

> Inherits from `cc.GridAction` · Defined in `src/cocos2d/actions3d/CCActionGrid.js`

**Constructor**:new cc.TiledGrid3DAction()

**Methods**

| Signature | Description |
| --- | --- |
| getGrid() → `any` | returns the grid |
| getOriginalTile(position: `cc.Point`) → `cc.Quad3` | returns the non-transformed tile that belongs to a certain position of the grid |
| getTile(position: `cc.Point`) → `cc.Quad3` | returns the tile that belongs to a certain position of the grid |
| originalTile(position: `cc.Point`) → `cc.Quad3` | returns the non-transformed tile that belongs to a certain position of the grid |
| setTile(position: `cc.Point`, coords: `cc.Quad3`) → `any` | sets a new tile to a certain position of the grid |
| tile(position: `cc.Point`) → `cc.Quad3` | returns the tile that belongs to a certain position of the grid |

## `cc.TurnOffTiles`

cc.TurnOffTiles action.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.TurnOffTiles(duration: `number`, gridSize: `cc.Size`, seed?: `number \| Null`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, seed?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithDuration(duration?: `any`, gridSize?: `any`, seed?: `any`) → `any` | Initializes the action with a random seed, the grid size and the duration. |
| shuffle(array: `any[]`, len: `number`) → `any` | Shuffle |
| startWithTarget(target: `cc.Node`) → `any` | called before the action start. It will also set the target. |
| turnOffTile(pos: `cc.Point`) → `any` | Turn off title. |
| turnOnTile(pos: `cc.Point`) → `any` | Turn on tile. |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Twirl`

cc.Twirl action.

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.Twirl(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, twirls: `number`, amplitude: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, position?: `any`, twirls?: `any`, amplitude?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAmplitude() → `number` | get amplitude |
| getAmplitudeRate() → `number` | get amplitude rate |
| getPosition() → `cc.Point` | get twirl center |
| initWithDuration(duration?: `any`, gridSize?: `any`, position?: `any`, twirls?: `any`, amplitude?: `any`) → `any` | initializes the action with center position, number of twirls, amplitude, a grid size and duration |
| setAmplitude(amplitude: `number`) → `any` | set amplitude |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | set amplitude rate |
| setPosition(position: `cc.Point`) → `any` | set twirl center |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Waves`

cc.Waves action.

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.Waves(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`, horizontal: `boolean`, vertical: `boolean`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`, horizontal?: `any`, vertical?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAmplitude() → `number` | get amplitude |
| getAmplitudeRate() → `number` | get amplitude rate |
| initWithDuration(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`, horizontal?: `any`, vertical?: `any`) → `any` | initializes the action with amplitude, horizontal sin, vertical sin, a grid and duration |
| setAmplitude(amplitude: `number`) → `any` | set amplitude |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | set amplitude rate |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.Waves3D`

cc.Waves3D action.

> Inherits from `cc.Grid3DAction` · Defined in `src/cocos2d/actions3d/CCActionGrid3D.js`

**Constructor**:new cc.Waves3D(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAmplitude() → `number` | get Amplitude |
| getAmplitudeRate() → `number` | get Amplitude Rate |
| initWithDuration(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | initializes an action with duration, grid size, waves and amplitude |
| setAmplitude(amplitude: `number`) → `any` | set Amplitude |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | set Amplitude Rate |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## `cc.WavesTiles3D`

cc.WavesTiles3D action.

> Inherits from `cc.TiledGrid3DAction` · Defined in `src/cocos2d/actions3d/CCActionTiledGrid.js`

**Constructor**:new cc.WavesTiles3D(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getAmplitude() → `number` | get amplitude of waves |
| getAmplitudeRate() → `number` | get amplitude rate of waves |
| initWithDuration(duration?: `any`, gridSize?: `any`, waves?: `any`, amplitude?: `any`) → `any` | initializes the action with a number of waves, the waves amplitude, the grid size and the duration |
| setAmplitude(amplitude: `number`) → `any` | set amplitude of waves |
| setAmplitudeRate(amplitudeRate: `number`) → `any` | set amplitude rate of waves |
| update(dt: `number`) → `any` | Called once per frame. Time is the number of seconds of a frame interval. |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.fadeOutBLTiles() → `cc.FadeOutBLTiles` | Creates the action with the grid size and the duration. |
| cc.fadeOutDownTiles(duration: `number`, gridSize: `cc.Size`) → `cc.FadeOutDownTiles` | Creates the action with the grid size and the duration. |
| cc.fadeOutTRTiles() → `cc.FadeOutTRTiles` | Creates the action with the grid size and the duration. |
| cc.fadeOutUpTiles(duration: `number`, gridSize: `cc.Size`) → `cc.FadeOutUpTiles` | Creates the action with the grid size and the duration. |
| cc.flipX3D(duration: `number`) → `cc.FlipX3D` | Create a Flip X 3D action with duration. |
| cc.flipY3D(duration: `number`) → `cc.FlipY3D` | Create a flip Y 3d action with duration. |
| cc.grid3DAction(duration: `number`, gridSize: `cc.Size`) → `cc.Grid3DAction` | creates the action with size and duration |
| cc.gridAction(duration: `number`, gridSize: `cc.Size`) → `cc.GridAction` | creates the action with size and duration |
| cc.jumpTiles3D(duration: `number`, gridSize: `cc.Size`, numberOfJumps: `number`, amplitude: `number`) → `cc.JumpTiles3D` | creates the action with the number of jumps, the sin amplitude, the grid size and the duration. |
| cc.lens3D(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, radius: `number`) → `cc.Lens3D` | creates a lens 3d action with center position, radius |
| cc.liquid(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`) → `cc.Liquid` | creates the action with amplitude, a grid and duration |
| cc.pageTurn3D(duration: `number`, gridSize: `cc.Size`) → `cc.PageTurn3D` | create PageTurn3D action |
| cc.reuseGrid(times: `number`) → `cc.ReuseGrid` | creates an action with the number of times that the current grid will be reused |
| cc.ripple3D(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, radius: `number`, waves: `number`, amplitude: `number`) → `cc.Ripple3D` | creates a ripple 3d action with radius, number of waves, amplitude |
| cc.shaky3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shakeZ: `boolean`) → `cc.Shaky3D` | creates the action with a range, shake Z vertices, a grid and duration |
| cc.shakyTiles3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shakeZ: `boolean`) → `cc.ShakyTiles3D` | Creates the action with a range, whether or not to shake Z vertices, a grid size, and duration. |
| cc.shatteredTiles3D(duration: `number`, gridSize: `cc.Size`, range: `number`, shatterZ: `boolean`) → `cc.ShatteredTiles3D` | Creates the action with a range, whether of not to shatter Z vertices, a grid size and duration. |
| cc.shuffleTiles(duration: `number`, gridSize: `cc.Size`, seed: `number`) → `cc.ShuffleTiles` | Creates the action with a random seed, the grid size and the duration. |
| cc.splitCols(duration: `number`, cols: `number`) → `cc.SplitCols` | creates the action with the number of columns to split and the duration. |
| cc.splitRows(duration: `number`, rows: `number`) → `cc.SplitRows` | creates the action with the number of rows to split and the duration. |
| cc.stopGrid() → `cc.StopGrid` | Allocates and initializes the action |
| cc.tiledGrid3DAction(duration: `number`, gridSize: `cc.Size`) → `cc.TiledGrid3DAction` | Creates the action with duration and grid size |
| cc.turnOffTiles(duration: `number`, gridSize: `cc.Size`, seed?: `number \| Null`) → `cc.TurnOffTiles` | Creates the action with a random seed, the grid size and the duration. |
| cc.twirl(duration: `number`, gridSize: `cc.Size`, position: `cc.Point`, twirls: `number`, amplitude: `number`) → `cc.Twirl` | creates the action with center position, number of twirls, amplitude, a grid size and duration |
| cc.waves(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`, horizontal: `boolean`, vertical: `boolean`) → `cc.Waves` | initializes the action with amplitude, horizontal sin, vertical sin, a grid and duration |
| cc.waves3D(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`) → `any` | Create a wave 3d action with duration, grid size, waves and amplitude. |
| cc.wavesTiles3D(duration: `number`, gridSize: `cc.Size`, waves: `number`, amplitude: `number`) → `cc.WavesTiles3D` | creates the action with a number of waves, the waves amplitude, the grid size and the duration. |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.FadeOutBLTiles.create` | `any` | Please use cc.fadeOutBLTiles instead. **Deprecated**:since v3.0 Please use cc.fadeOutBLTiles instead. |
| `cc.FadeOutDownTiles.create` | `any` | Please use cc.fadeOutDownTiles instead. **Deprecated**:since v3.0 Please use cc.fadeOutDownTiles instead. |
| `cc.FadeOutTRTiles.create` | `any` | Please use cc.fadeOutTRTiles instead. **Deprecated**:since v3.0 Please use cc.fadeOutTRTiles instead. |
| `cc.FadeOutUpTiles.create` | `any` | Please use cc.fadeOutUpTiles instead. **Deprecated**:since v3.0 Please use cc.fadeOutUpTiles instead. |
| `cc.FlipX3D.create` | `any` | Please use cc.flipX3D instead. **Deprecated**:since v3.0 Please use cc.flipX3D instead. |
| `cc.FlipY3D.create` | `any` | Please use cc.flipY3D instead. **Deprecated**:since v3.0 Please use cc.flipY3D instead. |
| `cc.Grid3DAction.create` | `any` | Please use cc.grid3DAction instead. **Deprecated**:since v3.0 Please use cc.grid3DAction instead. |
| `cc.GridAction.create` | `any` | Please use cc.gridAction instead. **Deprecated**:since v3.0 Please use cc.gridAction instead. |
| `cc.JumpTiles3D.create` | `any` | Please use cc.jumpTiles3D instead **Deprecated**:since v3.0 Please use cc.jumpTiles3D instead. |
| `cc.Lens3D.create` | `any` | Please use cc.lens3D instead **Deprecated**:since v3.0 Please use cc.lens3D instead. |
| `cc.Liquid.create` | `any` | Please use cc.liquid instead **Deprecated**:since v3.0 Please use cc.liquid instead. |
| `cc.PageTurn3D.create` | `any` | Please use cc.pageTurn3D instead **Deprecated**:since v3.0 please use cc.pageTurn3D instead. |
| `cc.renderer.childrenOrderDirty` | `boolean` | — |
| `cc.ReuseGrid.create` | `any` | Please use cc.reuseGrid instead **Deprecated**:since v3.0 Please use cc.reuseGrid instead. |
| `cc.Ripple3D.create` | `any` | Please use cc.ripple3D instead **Deprecated**:since v3.0 Please use cc.ripple3D instead. |
| `cc.Shaky3D.create` | `any` | Please use cc.shaky3D instead **Deprecated**:since v3.0 Please use cc.shaky3D instead. |
| `cc.ShakyTiles3D.create` | `any` | Please use cc.shakyTiles3D instead. **Deprecated**:since v3.0 Please use cc.shakyTiles3D instead. |
| `cc.ShatteredTiles3D.create` | `any` | Please use cc.shatteredTiles3D instead. **Deprecated**:since v3.0 Please use cc.shatteredTiles3D instead. |
| `cc.ShuffleTiles.create` | `any` | Please use cc.shuffleTiles instead. **Deprecated**:since v3.0 Please use cc.shuffleTiles instead. |
| `cc.SplitCols.create` | `any` | Please use cc.splitCols instead. **Deprecated**:since v3.0 Please use cc.splitCols instead. |
| `cc.SplitRows.create` | `any` | Please use cc.splitRows instead **Deprecated**:since v3.0 Please use cc.splitRows instead. |
| `cc.StopGrid.create` | `any` | Please use cc.stopGrid instead **Deprecated**:since v3.0 Please use cc.stopGrid instead. |
| `cc.TiledGrid3DAction.create` | `any` | Please use cc.tiledGrid3DAction instead **Deprecated**:since v3.0 Please use cc.tiledGrid3DAction instead. |
| `cc.TurnOffTiles.create` | `any` | Please use cc.turnOffTiles instead. **Deprecated**:since v3.0 Please use cc.turnOffTiles instead. |
| `cc.Twirl.create` | `any` | Please use cc.twirl instead **Deprecated**:since v3.0 Please use cc.twirl instead. |
| `cc.Waves.create` | `any` | Please use cc.waves instead **Deprecated**:since v3.0 Please use cc.waves instead. |
| `cc.Waves3D.create` | `any` | Please use cc.waves3D instead. **Deprecated**:since v3.0 Please use cc.waves3D instead. |
| `cc.WavesTiles3D.create` | `any` | Please use cc.wavesTiles3D instead **Deprecated**:since v3.0 Please use cc.wavesTiles3D instead. |
