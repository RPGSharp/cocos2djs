# Boot & Loader

Source: `src/` · classes 7 · functions 21 · constants / vars 16

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc](#cc) | `—` | — |
| [cc.async](#ccasync) | `—` | — |
| [cc.AsyncPool](#ccasyncpool) | `—` | Async Pool class, a helper of cc.async |
| [cc.game](#ccgame) | `—` | An object to boot the game. |
| [cc.Loader](#ccloader) | `—` | — |
| [cc.path](#ccpath) | `—` | — |
| [cc.sys](#ccsys) | `—` | — |

## `cc`

> Defined in `src/CCBoot.js`

**Properties**

| Signature | Description |
| --- | --- |
| Loader: `any` | Resource loading management. Created by in CCBoot.js as a singleton |

## `cc.async`

> Defined in `src/CCBoot.js`

**Methods**

| Signature | Description |
| --- | --- |
| map(tasks: `any[] \| any`, iterator: `function \| any`, callback?: `function`, target?: `any`) → `cc.AsyncPool` | Do tasks by iterator. |
| mapLimit(tasks: `any[] \| any`, limit: `number`, iterator: `function`, cb: `function`, target?: `any`) → `any` | Do tasks by iterator limit. |
| parallel(tasks: `any[] \| any`, cb: `function`, target?: `any`) → `cc.AsyncPool` | Do tasks parallel. |
| series(tasks: `any[] \| any`, cb?: `function`, target?: `any`) → `cc.AsyncPool` | Do tasks series. |
| waterfall(tasks: `any[] \| any`, cb: `function`, target?: `any`) → `cc.AsyncPool` | Do tasks waterfall. |

## `cc.AsyncPool`

Async Pool class, a helper of cc.async

> Defined in `src/CCBoot.js`

**Constructor**:new cc.AsyncPool(srcObj: `any \| any[]`, limit: `number`, iterator: `function`, onEnd: `function`, target: `object`)

## `cc.game`

An object to boot the game.

> Defined in `src/CCBoot.js`

**Properties**

| Signature | Description |
| --- | --- |
| canvas: `any` | The canvas of the game, equals to cc._canvas |
| config: `any` | Config of game |
| CONFIG_KEY: `any` | Keys found in project.json. |
| container: `any` | The container of game canvas, equals to cc.container |
| EVENT_HIDE: `string` | Event that is fired when the game is hidden. |
| EVENT_RENDERER_INITED: `string` | Event that is fired when the renderer is done being initialized. |
| EVENT_RESIZE: `string` | Event that is fired when the game is resized. |
| EVENT_SHOW: `string` | Event that is fired when the game is shown. |
| frame: `any` | The outer frame of the game canvas, parent of cc.container |
| onStart: `Function \| null` | Callback when the scripts of engine have been load. |
| onStop: `Function \| null` | Callback when game exits. |
| RENDER_TYPE_CANVAS: `number` | @constant {Number} |
| RENDER_TYPE_OPENGL: `number` | @constant {Number} |
| RENDER_TYPE_WEBGL: `number` | @constant {Number} |

**Methods**

| Signature | Description |
| --- | --- |
| end() → `any` | End game, it will close the game window |
| isPaused() → `any` | Check whether the game is paused. |
| pause() → `any` | Pause the game. |
| prepare(cb: `any`) → `any` | Prepare game. |
| restart() → `any` | Restart game. |
| resume() → `any` | Resume the game from pause. |
| run(config?: `any \| Function`, onStart?: `onStart`) → `any` | Run game with configuration object and onStart function. |
| setFrameRate(frameRate: `any`) → `any` | Set frameRate of game. |
| step() → `any` | Run the game frame by frame. |

**Static Properties**

| Signature | Description |
| --- | --- |
| DEBUG_MODE_ERROR: `number` | Debug mode: Error to console. |
| DEBUG_MODE_ERROR_FOR_WEB_PAGE: `number` | Debug mode: Error to web page. |
| DEBUG_MODE_INFO: `number` | Debug mode: Info, warning, error to console. |
| DEBUG_MODE_INFO_FOR_WEB_PAGE: `number` | Debug mode: Info, warning, error to web page. |
| DEBUG_MODE_NONE: `number` | Debug mode: No debugging. {@static} |
| DEBUG_MODE_WARN: `number` | Debug mode: Warning, error to console. |
| DEBUG_MODE_WARN_FOR_WEB_PAGE: `number` | Debug mode: Warning, error to web page. |

## `cc.Loader`

> Defined in `src/CCBoot.js`

**Constructor**:new cc.Loader()

**Properties**

| Signature | Description |
| --- | --- |
| audioPath: `string` | Root path of audio resources |
| cache: `any` | Cache for data loaded. |
| resPath: `string` | Root path of resources. |

**Methods**

| Signature | Description |
| --- | --- |
| getRes(url: `any`) → `*` | Get resource data by url. |
| getUrl(basePath: `string`, url?: `string`) → `*` | Get url with basePath. |
| getXMLHttpRequest() → `XMLHttpRequest` | Get XMLHttpRequest. |
| isLoading(url: `any`) → `any` | — |
| load(resources: `string`, option?: `function`, loadCallback?: `function \| any`) → `cc.AsyncPool` | Load resources then call the callback. |
| loadAliases(url: `string`, callback?: `Function`) → `any` | — |
| loadCsb(url: `any`, cb: `any`) → `any` | — |
| loadImg(url: `!string`, option?: `object`, callback: `function`, img: `any`) → `Image` | Load a single image. |
| loadJs(baseDir?: `string`, jsList: `array`, cb?: `function`) → `*` | Load js files. |
| loadJson(url: `string`, cb?: `function`) → `any` | Load a single resource as json. |
| loadJsWithImg(baseDir?: `string`, jsList: `array`, cb?: `function`) → `any` | Load js width loading image. |
| loadTxt(url: `string`, cb?: `function`) → `any` | Load a single resource as txt. |
| register(extNames: `string`, loader: `function`) → `any` | Register a resource loader into loader. |
| release(url: `any`) → `any` | Release the cache of resource by url. |
| releaseAll() → `any` | Resource cache of all resources. |

## `cc.path`

> Defined in `src/CCBoot.js`

**Methods**

| Signature | Description |
| --- | --- |
| basename(pathStr: `string`, extname?: `string`) → `*` | Get the file name of a file path. |
| changeBasename(pathStr: `string`, basename: `string`, isSameExt?: `boolean`) → `string` | Change file name of a file path. |
| changeExtname(pathStr: `string`, extname?: `string`) → `string` | Change extname of a file path. |
| dirname(pathStr: `string`) → `*` | Get dirname of a file path. |
| extname(pathStr: `string`) → `*` | Get the ext name of a path. |
| join() → `string` | Join strings to be a path. |
| mainFileName(fileName: `string`) → `string` | Get the main name of a file name |

## `cc.sys`

> Defined in `src/CCBoot.js`

**Properties**

| Signature | Description |
| --- | --- |
| browserType: `string` | Indicate the running browser type |
| browserVersion: `string` | Indicate the running browser version |
| capabilities: `any` | The capabilities of the current platform |
| DESKTOP_BROWSER: `number` | — |
| isMobile: `boolean` | Indicate whether system is mobile system |
| isNative: `boolean` | Is native ? Always false in the web-only engine. |
| language: `string` | Indicate the current language of the running system |
| LANGUAGE_ARABIC: `number` | Arabic language code |
| LANGUAGE_CHINESE: `number` | Chinese language code |
| LANGUAGE_DUTCH: `number` | Spanish language code |
| LANGUAGE_ENGLISH: `number` | English language code |
| LANGUAGE_FRENCH: `number` | French language code |
| LANGUAGE_GERMAN: `number` | German language code |
| LANGUAGE_HUNGARIAN: `number` | Hungarian language code |
| LANGUAGE_ITALIAN: `number` | Italian language code |
| LANGUAGE_JAPANESE: `number` | Japanese language code |
| LANGUAGE_KOREAN: `number` | Korean language code |
| LANGUAGE_NORWEGIAN: `number` | Norwegian language code |
| LANGUAGE_POLISH: `number` | Polish language code |
| LANGUAGE_PORTUGUESE: `number` | Portuguese language code |
| LANGUAGE_RUSSIAN: `number` | Russian language code |
| LANGUAGE_SPANISH: `number` | Spanish language code |
| LANGUAGE_UNKNOWN: `number` | Unknown language code |
| localStorage: `any` | cc.sys.localStorage is a local storage component. |
| MOBILE_BROWSER: `number` | — |
| os: `string` | Indicate the running os name |
| OS_ANDROID: `string` | — |
| OS_BADA: `string` | — |
| OS_BLACKBERRY: `string` | — |
| OS_IOS: `string` | — |
| OS_LINUX: `string` | — |
| OS_MARMALADE: `string` | — |
| OS_OSX: `string` | — |
| OS_UNKNOWN: `string` | — |
| OS_WINDOWS: `string` | — |
| OS_WINRT: `string` | — |
| OS_WP8: `string` | — |
| osMainVersion: `number` | Indicate the running os main version number |
| osVersion: `string` | Indicate the running os version string |
| platform: `number` | Indicate the running platform |
| windowPixelResolution: `Size` | Indicate the real pixel resolution of the whole game window |

**Methods**

| Signature | Description |
| --- | --- |
| dump() → `any` | Dump system informations |
| isObjectValid(obj: `any`) → `boolean` | Check whether an object is valid, it will return true if the object exists |
| now() → `number` | Get the number of milliseconds elapsed since 1 January 1970 00:00:00 UTC. |
| openURL(url: `string`) → `any` | Open a url in browser |

## Global Functions

| Signature | Description |
| --- | --- |
| cc._formatString() → `any` | — |
| cc._initDebugSetting(mode: `number`) → `any` | Init Debug setting. |
| cc._logToWebPage() → `any` | — |
| cc.assert() → `any` | — |
| cc.create3DContext() → `any` | — |
| cc.each(obj: `object \| array`, iterator: `function`, context?: `object`) → `any` | Iterate over an object or an array, executing a function for each matched element. |
| cc.error() → `any` | — |
| cc.extend(target: `object`) → `object` | Copy all of the properties in source objects to target object and return the target object. |
| cc.formatStr() → `string` | A string tool to construct a string with format string. |
| cc.game.canvas.oncontextmenu() → `any` | — |
| cc.inherits(childCtor: `Function`, parentCtor: `Function`) → `any` | Another way to subclass: Using Google Closure. |
| cc.initEngine() → `any` | — |
| cc.isArray(obj: `*`) → `boolean` | Check the obj whether is array or not |
| cc.isCrossOrigin(url: `string`) → `boolean` | Check the url whether cross origin |
| cc.isFunction(obj: `*`) → `boolean` | Check the obj whether is function or not |
| cc.isNumber(obj: `*`) → `boolean` | Check the obj whether is number or not |
| cc.isObject(obj: `*`) → `boolean` | Check the obj whether is object or not |
| cc.isString(obj: `*`) → `boolean` | Check the obj whether is string or not |
| cc.isUndefined(obj: `*`) → `boolean` | Check the obj whether is undefined or not |
| cc.log() → `any` | — |
| cc.warn() → `any` | — |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc` | `any` | The main namespace of cocos2d.js, all engine core classes, functions, properties and constants are defined in this namespace |
| `cc._canvas` | `HTMLCanvasElement` | Main canvas of game engine |
| `cc._drawingUtil` | `cc.DrawingPrimitive` | drawing primitive of game engine |
| `cc._engineLoaded` | `boolean` | — |
| `cc._fpsImage` | `string` | — |
| `cc._loaderImage` | `string` | — |
| `cc._loadingImage` | `string` | — |
| `cc._LogInfos` | `any` | — |
| `cc._renderContext` | `CanvasRenderingContext2D \| WebGLRenderingContext` | main Canvas 2D/3D Context of game engine |
| `cc._supportRender` | `boolean` | — |
| `cc.container` | `HTMLDivElement` | The element contains the game canvas |
| `cc.director` | `cc.Director` | — |
| `cc.glExt` | `any` | — |
| `cc.loader` | `cc.Loader` | Singleton instance of cc.Loader. |
| `cc.view` | `cc.EGLView` | cc.view is the shared view object. |
| `cc.winSize` | `cc.Size` | cc.winSize is the alias object for the size of the current game window. |
