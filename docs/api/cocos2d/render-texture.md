# 渲染纹理 Render Texture

源码目录：`src/cocos2d/render-texture/` · 类 1 个 · 函数 4 个 · 常量/变量 3 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.RenderTexture](#ccrendertexture) | `cc.Node` | cc.RenderTexture is a generic rendering target. To render things into it, |

## `cc.RenderTexture`

cc.RenderTexture is a generic rendering target. To render things into it,

> 继承自 `cc.Node` · 定义于 `src/cocos2d/render-texture/CCRenderTexture.js`

**构造函数**：new cc.RenderTexture()

**属性**

| 签名 | 说明 |
| --- | --- |
| autoDraw: `boolean` | Indicate auto draw mode activate or not. |
| clearColorVal: `cc.Color` | Clear color value, valid only when "autoDraw" is true. |
| clearDepthVal: `number` | Clear depth value. |
| clearFlags: `cc.Sprite` | Code for "auto" update. |
| clearStencilVal: `number` | Clear stencil value. |
| sprite: `cc.Sprite` | The sprite. |

**方法**

| 签名 | 说明 |
| --- | --- |
| begin() → `any` | starts grabbing |
| beginWithClear(r: `number`, g: `number`, b: `number`, a: `number`, depthValue?: `number`, stencilValue?: `number`) → `any` | starts rendering to the texture while clearing the texture first. |
| cleanup() → `any` | Clear RenderTexture. |
| clear(r: `number \| cc.Rect`, g: `number`, b: `number`, a: `number`) → `any` | clears the texture with a color |
| clearDepth(depthValue: `number`) → `any` | clears the texture with a specified depth value |
| clearRect(x: `number`, y: `number`, width: `number`, height: `number`) → `any` | clears the texture with rect. |
| clearStencil(stencilValue: `number`) → `any` | clears the texture with a specified stencil value |
| ctor(width?: `any`, height?: `any`, format?: `any`, depthStencilFormat?: `any`) → `any` | creates a RenderTexture object with width and height in Points and a pixel format, only RGB and RGBA formats are valid |
| end() → `any` | ends grabbing |
| getClearColor() → `cc.Color` | Clear color value. Valid only when "autoDraw" is true. |
| getClearDepth() → `number` | Value for clearDepth. Valid only when autoDraw is true. |
| getClearFlags() → `number` | Valid flags: GL_COLOR_BUFFER_BIT, GL_DEPTH_BUFFER_BIT, GL_STENCIL_BUFFER_BIT. They can be OR'ed. Valid when "autoDraw is YES. |
| getClearStencil() → `number` | Value for clear Stencil. Valid only when autoDraw is true |
| getSprite() → `cc.Sprite` | Gets the sprite |
| initWithWidthAndHeight(width: `number`, height: `number`, format?: `cc.IMAGE_FORMAT_JPEG \| cc.IMAGE_FORMAT_PNG \| cc.IMAGE_FORMAT_RAWDATA`, depthStencilFormat?: `number`) → `boolean` | Initializes the instance of cc.RenderTexture |
| isAutoDraw() → `boolean` | When enabled, it will render its children into the texture automatically. Disabled by default for compatibility reasons. |
| setAutoDraw(autoDraw: `any`) → `boolean` | When enabled, it will render its children into the texture automatically. Disabled by default for compatibility reasons. |
| setClearColor(clearColor: `cc.Color`) → `any` | Set the clear color value. Valid only when "autoDraw" is true. |
| setClearDepth(clearDepth: `number`) → `any` | Set value for clearDepth. Valid only when autoDraw is true. |
| setClearFlags(clearFlags: `number`) → `any` | Set the clearFlags |
| setClearStencil(clearStencil: `any`) → `number` | Set value for clear Stencil. Valid only when autoDraw is true |
| setSprite(sprite: `cc.Sprite`) → `any` | Set the sprite |
| setVirtualViewport(rtBegin: `cc.Point`, fullRect: `cc.Rect`, fullViewport: `cc.Rect`) → `any` | Used for grab part of screen to a texture. |
| visit(parent?: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.NextPOT(x: `number`) → `number`` | — |
| `cc.RenderTexture.CanvasRenderCmd() → `any`` | — |
| `cc.RenderTexture.WebGLRenderCmd() → `any`` | — |
| `cc.RenderTexture.create(width: `number`, height: `number`, format: `cc.IMAGE_FORMAT_JPEG \| cc.IMAGE_FORMAT_PNG \| cc.IMAGE_FORMAT_RAWDATA`, depthStencilFormat: `number`) → `cc.RenderTexture`` | creates a RenderTexture object with width and height in Points and a pixel format, only RGB and RGBA formats are valid **已弃用**：since v3.0 please use new cc.RenderTexture() instead. |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.IMAGE_FORMAT_JPEG` | `number` | enum for jpg |
| `cc.IMAGE_FORMAT_PNG` | `number` | enum for png |
| `cc.IMAGE_FORMAT_RAWDATA` | `number` | enum for raw |
