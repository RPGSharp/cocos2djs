# 渲染纹理 Render Texture

源码目录：`src/cocos2d/render-texture/` · 类 1 · 函数 4 · 常量/变量 3

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.RenderTexture](#ccrendertexture) | `cc.Node` | cc.RenderTexture 是通用渲染目标。将事物渲染到其中， |

## `cc.RenderTexture`

cc.RenderTexture 是通用渲染目标。将事物渲染到其中，

> 继承自 `cc.Node` · 定义于 `src/cocos2d/render-texture/CCRenderTexture.js`

**构造函数**：new cc.RenderTexture()

**属性**

| 签名 | 说明 |
| --- | --- |
| autoDraw: `boolean` | 指示自动绘制模式是否激活。 |
| clearColorVal: `cc.Color` | 清除颜色值，仅当“autoDraw”为true时有效。 |
| clearDepthVal: `number` | 清晰的深度值。 |
| clearFlags: `cc.Sprite` | “自动”更新的代码。 |
| clearStencilVal: `number` | 清除模板值。 |
| sprite: `cc.Sprite` | 精灵。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| begin() → `any` | 开始抓住 |
| beginWithClear(r: `number`, g: `number`, b: `number`, a: `number`, depthValue?: `number`, stencilValue?: `number`) → `any` | 开始渲染纹理，同时首先清除纹理。 |
| cleanup() → `any` | 清除渲染纹理。 |
| clear(r: `number \| cc.Rect`, g: `number`, b: `number`, a: `number`) → `any` | 用颜色清除纹理 |
| clearDepth(depthValue: `number`) → `any` | 清除具有指定深度值的纹理 |
| clearRect(x: `number`, y: `number`, width: `number`, height: `number`) → `any` | 使用 rect 清除纹理。 |
| clearStencil(stencilValue: `number`) → `any` | 清除具有指定模板值的纹理 |
| ctor(width?: `any`, height?: `any`, format?: `any`, depthStencilFormat?: `any`) → `any` | 创建一个 RenderTexture 对象，其宽度和高度以 Points 为单位，像素格式，仅 RGB 和 RGBA 格式有效 |
| end() → `any` | 结束抢夺 |
| getClearColor() → `cc.Color` | 清晰的颜色值。仅当“autoDraw”为 true 时有效。 |
| getClearDepth() → `number` | 清除深度的值。仅当 autoDraw 为 true 时有效。 |
| getClearFlags() → `number` | 有效标志：GL_COLOR_BUFFER_BIT、GL_DEPTH_BUFFER_BIT、GL_STENCIL_BUFFER_BIT。它们可以进行“或”运算。当“autoDraw 为 YES”时有效。 |
| getClearStencil() → `number` | 清晰模板的价值。仅当 autoDraw 为 true 时有效 |
| getSprite() → `cc.Sprite` | 获取精灵 |
| initWithWidthAndHeight(width: `number`, height: `number`, format?: `cc.IMAGE_FORMAT_JPEG \| cc.IMAGE_FORMAT_PNG \| cc.IMAGE_FORMAT_RAWDATA`, depthStencilFormat?: `number`) → `boolean` | 初始化 cc.RenderTexture 的实例 |
| isAutoDraw() → `boolean` | 启用后，它将自动将其子级渲染到纹理中。出于兼容性原因默认禁用。 |
| setAutoDraw(autoDraw: `any`) → `boolean` | 启用后，它将自动将其子级渲染到纹理中。出于兼容性原因默认禁用。 |
| setClearColor(clearColor: `cc.Color`) → `any` | 设置清晰的颜色值。仅当“autoDraw”为 true 时有效。 |
| setClearDepth(clearDepth: `number`) → `any` | 设置清除深度的值。仅当 autoDraw 为 true 时有效。 |
| setClearFlags(clearFlags: `number`) → `any` | 设置清除标志 |
| setClearStencil(clearStencil: `any`) → `number` | 设置透明模板的值。仅当 autoDraw 为 true 时有效 |
| setSprite(sprite: `cc.Sprite`) → `any` | 设置精灵 |
| setVirtualViewport(rtBegin: `cc.Point`, fullRect: `cc.Rect`, fullViewport: `cc.Rect`) → `any` | 用于将屏幕的一部分抓取到纹理。 |
| visit(parent?: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.NextPOT(x: `number`) → `number` | — |
| cc.RenderTexture.CanvasRenderCmd() → `any` | — |
| cc.RenderTexture.create(width: `number`, height: `number`, format: `cc.IMAGE_FORMAT_JPEG \| cc.IMAGE_FORMAT_PNG \| cc.IMAGE_FORMAT_RAWDATA`, depthStencilFormat: `number`) → `cc.RenderTexture` | 创建一个 RenderTexture 对象，其宽度和高度以 Points 为单位，像素格式，仅 RGB 和 RGBA 格式有效 **已弃用**：从 v3.0 开始，请使用 new cc.RenderTexture() 代替。 |
| cc.RenderTexture.WebGLRenderCmd() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.IMAGE_FORMAT_JPEG` | `number` | jpg 的枚举 |
| `cc.IMAGE_FORMAT_PNG` | `number` | png 的枚举 |
| `cc.IMAGE_FORMAT_RAWDATA` | `number` | 原始枚举 |
