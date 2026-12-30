# 引导与加载

源码目录：`src/` · 类 7 · 函数 21 · 常量/变量 16

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc](#cc) | `—` | — |
| [cc.async](#ccasync) | `—` | — |
| [cc.AsyncPool](#ccasyncpool) | `—` | Async Pool 类，cc.async 的助手 |
| [cc.game](#ccgame) | `—` | 启动游戏的对象。 |
| [cc.Loader](#ccloader) | `—` | — |
| [cc.path](#ccpath) | `—` | — |
| [cc.sys](#ccsys) | `—` | — |

## `cc`

> 定义于 `src/CCBoot.js`

**属性**

| 签名 | 说明 |
| --- | --- |
| Loader: `any` | 资源加载管理。由 CCBoot.js 作为单例创建 |

## `cc.async`

> 定义于 `src/CCBoot.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| map(tasks: `any[] \| any`, iterator: `function \| any`, callback?: `function`, target?: `any`) → `cc.AsyncPool` | 通过迭代器执行任务。 |
| mapLimit(tasks: `any[] \| any`, limit: `number`, iterator: `function`, cb: `function`, target?: `any`) → `any` | 按迭代器限制执行任务。 |
| parallel(tasks: `any[] \| any`, cb: `function`, target?: `any`) → `cc.AsyncPool` | 并行执行任务。 |
| series(tasks: `any[] \| any`, cb?: `function`, target?: `any`) → `cc.AsyncPool` | 做任务系列。 |
| waterfall(tasks: `any[] \| any`, cb: `function`, target?: `any`) → `cc.AsyncPool` | 做瀑布任务。 |

## `cc.AsyncPool`

Async Pool 类，cc.async 的助手

> 定义于 `src/CCBoot.js`

**构造函数**：new cc.AsyncPool(srcObj: `any \| any[]`, limit: `number`, iterator: `function`, onEnd: `function`, target: `object`)

## `cc.game`

启动游戏的对象。

> 定义于 `src/CCBoot.js`

**属性**

| 签名 | 说明 |
| --- | --- |
| canvas: `any` | 游戏的画布，等于cc._canvas |
| config: `any` | 游戏配置 |
| CONFIG_KEY: `any` | 在project.json 中找到的键。 |
| container: `any` | 游戏画布的容器，相当于cc.container |
| EVENT_HIDE: `string` | 隐藏游戏时触发的事件。 |
| EVENT_RENDERER_INITED: `string` | 渲染器完成初始化时触发的事件。 |
| EVENT_RESIZE: `string` | 调整游戏大小时触发的事件。 |
| EVENT_SHOW: `string` | 显示游戏时触发的事件。 |
| frame: `any` | 游戏画布的外框，cc.container的父级 |
| onStart: `Function \| null` | 引擎脚本加载完成后的回调。 |
| onStop: `Function \| null` | 游戏退出时回调。 |
| RENDER_TYPE_CANVAS: `number` | @常量{数字} |
| RENDER_TYPE_OPENGL: `number` | @常量{数字} |
| RENDER_TYPE_WEBGL: `number` | @常量{数字} |

**方法**

| 签名 | 说明 |
| --- | --- |
| end() → `any` | 游戏结束，会关闭游戏窗口 |
| isPaused() → `any` | 检查游戏是否暂停。 |
| pause() → `any` | 暂停游戏。 |
| prepare(cb: `any`) → `any` | 准备比赛。 |
| restart() → `any` | 重新开始游戏。 |
| resume() → `any` | 从暂停状态恢复游戏。 |
| run(config?: `any \| Function`, onStart?: `onStart`) → `any` | 使用配置对象和 onStart 函数运行游戏。 |
| setFrameRate(frameRate: `any`) → `any` | 设置游戏的帧率。 |
| step() → `any` | 逐帧运行游戏。 |

**静态属性**

| 签名 | 说明 |
| --- | --- |
| DEBUG_MODE_ERROR: `number` | 调试模式：控制台出错。 |
| DEBUG_MODE_ERROR_FOR_WEB_PAGE: `number` | 调试模式：网页错误。 |
| DEBUG_MODE_INFO: `number` | 调试模式：信息、警告、控制台错误。 |
| DEBUG_MODE_INFO_FOR_WEB_PAGE: `number` | 调试模式：信息、警告、网页错误。 |
| DEBUG_MODE_NONE: `number` | 调试模式：无调试。 {@静态} |
| DEBUG_MODE_WARN: `number` | 调试模式：警告，控制台错误。 |
| DEBUG_MODE_WARN_FOR_WEB_PAGE: `number` | 调试模式：警告，网页错误。 |

## `cc.Loader`

> 定义于 `src/CCBoot.js`

**构造函数**：new cc.Loader()

**属性**

| 签名 | 说明 |
| --- | --- |
| audioPath: `string` | 音频资源根路径 |
| cache: `any` | 缓存加载的数据。 |
| resPath: `string` | 资源的根路径。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| getRes(url: `any`) → `*` | 通过url获取资源数据。 |
| getUrl(basePath: `string`, url?: `string`) → `*` | 使用 basePath 获取 url。 |
| getXMLHttpRequest() → `XMLHttpRequest` | 获取 XMLHttpRequest。 |
| isLoading(url: `any`) → `any` | — |
| load(resources: `string`, option?: `function`, loadCallback?: `function \| any`) → `cc.AsyncPool` | 加载资源然后调用回调。 |
| loadAliases(url: `string`, callback?: `Function`) → `any` | — |
| loadCsb(url: `any`, cb: `any`) → `any` | — |
| loadImg(url: `!string`, option?: `object`, callback: `function`, img: `any`) → `Image` | 加载单个图像。 |
| loadJs(baseDir?: `string`, jsList: `array`, cb?: `function`) → `*` | 加载js文件。 |
| loadJson(url: `string`, cb?: `function`) → `any` | 将单个资源加载为 json。 |
| loadJsWithImg(baseDir?: `string`, jsList: `array`, cb?: `function`) → `any` | 加载js宽度加载图像。 |
| loadTxt(url: `string`, cb?: `function`) → `any` | 将单个资源加载为 txt。 |
| register(extNames: `string`, loader: `function`) → `any` | 将资源加载器注册到 loader 中。 |
| release(url: `any`) → `any` | 通过url释放资源的缓存。 |
| releaseAll() → `any` | 所有资源的资源缓存。 |

## `cc.path`

> 定义于 `src/CCBoot.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| basename(pathStr: `string`, extname?: `string`) → `*` | 获取文件路径的文件名。 |
| changeBasename(pathStr: `string`, basename: `string`, isSameExt?: `boolean`) → `string` | 更改文件路径的文件名。 |
| changeExtname(pathStr: `string`, extname?: `string`) → `string` | 更改文件路径的扩展名。 |
| dirname(pathStr: `string`) → `*` | 获取文件路径的目录名。 |
| extname(pathStr: `string`) → `*` | 获取路径的扩展名。 |
| join() → `string` | 连接字符串成为路径。 |
| mainFileName(fileName: `string`) → `string` | 获取文件名的主名称 |

## `cc.sys`

> 定义于 `src/CCBoot.js`

**属性**

| 签名 | 说明 |
| --- | --- |
| browserType: `string` | 指示正在运行的浏览器类型 |
| browserVersion: `string` | 指示正在运行的浏览器版本 |
| capabilities: `any` | 当前平台的能力 |
| DESKTOP_BROWSER: `number` | — |
| isMobile: `boolean` | 指示系统是否为移动系统 |
| isNative: `boolean` | 是本土的吗？在纯网络引擎中始终为 false。 |
| language: `string` | 指示当前运行系统的语言 |
| LANGUAGE_ARABIC: `number` | 阿拉伯语语言代码 |
| LANGUAGE_CHINESE: `number` | 中文语言代码 |
| LANGUAGE_DUTCH: `number` | 西班牙语代码 |
| LANGUAGE_ENGLISH: `number` | 英语语言代码 |
| LANGUAGE_FRENCH: `number` | 法语代码 |
| LANGUAGE_GERMAN: `number` | 德语语言代码 |
| LANGUAGE_HUNGARIAN: `number` | 匈牙利语语言代码 |
| LANGUAGE_ITALIAN: `number` | 意大利语代码 |
| LANGUAGE_JAPANESE: `number` | 日语语言代码 |
| LANGUAGE_KOREAN: `number` | 韩语语言代码 |
| LANGUAGE_NORWEGIAN: `number` | 挪威语语言代码 |
| LANGUAGE_POLISH: `number` | 波兰语语言代码 |
| LANGUAGE_PORTUGUESE: `number` | 葡萄牙语语言代码 |
| LANGUAGE_RUSSIAN: `number` | 俄语代码 |
| LANGUAGE_SPANISH: `number` | 西班牙语代码 |
| LANGUAGE_UNKNOWN: `number` | 未知的语言代码 |
| localStorage: `any` | cc.sys.localStorage 是本地存储组件。 |
| MOBILE_BROWSER: `number` | — |
| os: `string` | 指示正在运行的操作系统名称 |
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
| osMainVersion: `number` | 表示运行的os主版本号 |
| osVersion: `string` | 指示运行的操作系统版本字符串 |
| platform: `number` | 指明运行平台 |
| windowPixelResolution: `Size` | 表示整个游戏窗口的真实像素分辨率 |

**方法**

| 签名 | 说明 |
| --- | --- |
| dump() → `any` | 转储系统信息 |
| isObjectValid(obj: `any`) → `boolean` | 检查对象是否有效，如果对象存在则返回true |
| now() → `number` | 获取自 1970 年 1 月 1 日 00:00:00 UTC 以来经过的毫秒数。 |
| openURL(url: `string`) → `any` | 在浏览器中打开一个网址 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc._formatString() → `any` | — |
| cc._initDebugSetting(mode: `number`) → `any` | 初始化调试设置。 |
| cc._logToWebPage() → `any` | — |
| cc.assert() → `any` | — |
| cc.create3DContext() → `any` | — |
| cc.each(obj: `object \| array`, iterator: `function`, context?: `object`) → `any` | 迭代对象或数组，为每个匹配的元素执行一个函数。 |
| cc.error() → `any` | — |
| cc.extend(target: `object`) → `object` | 将源对象中的所有属性复制到目标对象并返回目标对象。 |
| cc.formatStr() → `string` | 一个字符串工具，用于构造具有格式字符串的字符串。 |
| cc.game.canvas.oncontextmenu() → `any` | — |
| cc.inherits(childCtor: `Function`, parentCtor: `Function`) → `any` | 另一种子类化方法：使用 Google Closure。 |
| cc.initEngine() → `any` | — |
| cc.isArray(obj: `*`) → `boolean` | 检查obj是否为数组 |
| cc.isCrossOrigin(url: `string`) → `boolean` | 检查url是否跨域 |
| cc.isFunction(obj: `*`) → `boolean` | 检查 obj 是否为函数 |
| cc.isNumber(obj: `*`) → `boolean` | 检查obj是否为数字 |
| cc.isObject(obj: `*`) → `boolean` | 检查 obj 是否为对象 |
| cc.isString(obj: `*`) → `boolean` | 检查 obj 是否为字符串 |
| cc.isUndefined(obj: `*`) → `boolean` | 检查 obj 是否未定义 |
| cc.log() → `any` | — |
| cc.warn() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc` | `any` | cocos2d.js的主命名空间，所有引擎核心类、函数、属性和常量都定义在这个命名空间中 |
| `cc._canvas` | `HTMLCanvasElement` | 游戏引擎主画布 |
| `cc._drawingUtil` | `cc.DrawingPrimitive` | 游戏引擎的绘制原语 |
| `cc._engineLoaded` | `boolean` | — |
| `cc._fpsImage` | `string` | — |
| `cc._loaderImage` | `string` | — |
| `cc._loadingImage` | `string` | — |
| `cc._LogInfos` | `any` | — |
| `cc._renderContext` | `CanvasRenderingContext2D \| WebGLRenderingContext` | 游戏引擎的主 Canvas 2D/3D 上下文 |
| `cc._supportRender` | `boolean` | — |
| `cc.container` | `HTMLDivElement` | 该元素包含游戏画布 |
| `cc.director` | `cc.Director` | — |
| `cc.glExt` | `any` | — |
| `cc.loader` | `cc.Loader` | cc.Loader 的单例实例。 |
| `cc.view` | `cc.EGLView` | cc.view 是共享视图对象。 |
| `cc.winSize` | `cc.Size` | cc.winSize 是当前游戏窗口大小的别名对象。 |
