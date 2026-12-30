# Labels

Source: `src/cocos2d/labels/` · classes 2 · functions 6 · constants / vars 1

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.LabelAtlas](#cclabelatlas) | `cc.LabelBMFont` | using image file to print text label on the screen, might be a bit slower than cc.Label, similar to cc.LabelBMFont |
| [cc.LabelBMFont](#cclabelbmfont) | `cc.SpriteBatchNode` | cc.LabelBMFont is a subclass of cc.SpriteBatchNode. |

## `cc.LabelAtlas`

using image file to print text label on the screen, might be a bit slower than cc.Label, similar to cc.LabelBMFont

> Inherits from `cc.LabelBMFont` · Defined in `src/cocos2d/labels/CCLabelAtlas.js`

**Constructor**:new cc.LabelAtlas(strText: `string`, charMapFile: `string`, itemWidth?: `number`, itemHeight?: `number`, startCharMap?: `string`)

**Properties**

| Signature | Description |
| --- | --- |
| string: `string` | Content string of label |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(strText?: `any`, charMapFile?: `any`, itemWidth?: `any`, itemHeight?: `any`, startCharMap?: `any`) → `any` | — |
| initWithString(strText?: `any`, charMapFile?: `any`, itemWidth?: `any`, itemHeight?: `any`, startCharMap?: `any`) → `any` | — |
| setFntFile() → `any` | — |
| updateAtlasValues() → `any` | Atlas generation. |

## `cc.LabelBMFont`

cc.LabelBMFont is a subclass of cc.SpriteBatchNode.

> Inherits from `cc.SpriteBatchNode` · Defined in `src/cocos2d/labels/CCLabelBMFont.js`

**Constructor**:new cc.LabelBMFont(str: `string`, fntFile: `string`, width?: `number`, alignment?: `number`, imageOffset?: `cc.Point`)

**Properties**

| Signature | Description |
| --- | --- |
| boundingWidth: `number` | Width of the bounding box of label, the real content width is limited by boundingWidth |
| string: `string` | Content string of label |
| textAlign: `number` | Horizontal Alignment of label, cc.TEXT_ALIGNMENT_LEFT\|cc.TEXT_ALIGNMENT_CENTER\|cc.TEXT_ALIGNMENT_RIGHT |

**Methods**

| Signature | Description |
| --- | --- |
| addLoadedEventListener(callback: `Function`, target: `any`) → `any` | add texture loaded event listener. **Deprecated**:since 3.1, please use addEventListener instead |
| createFontChars() → `any` | updates the font chars based on the string to render |
| ctor(str?: `any`, fntFile?: `any`, width?: `any`, alignment?: `any`, imageOffset?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getFntFile() → `string` | Return the fnt file path. |
| getString() → `string` | Gets the text of this label |
| init() → `any` | Initialization of the node, please do not call this function by yourself, you should pass the parameters to constructor to initialize it . |
| initWithString(str: `string`, fntFile: `string`, width?: `number`, alignment?: `number`, imageOffset?: `cc.Point`) → `boolean` | init a bitmap font atlas with an initial string and the FNT file |
| isOpacityModifyRGB() → `boolean` | Conforms to cc.RGBAProtocol protocol. |
| setAlignment(alignment: `number`) → `any` | Set text alignment. |
| setAnchorPoint(point: `cc.Point \| number`, y?: `number`) → `any` | Set the AnchorPoint of the labelBMFont. |
| setBoundingWidth(width: `number`) → `any` | Set the bounding width. |
| setCString(label: `any`) → `any` | Set the text. **Deprecated**:since v3.0 please use .setString |
| setFntFile(fntFile: `string`) → `any` | set fnt file path. |
| setLineBreakWithoutSpace(breakWithoutSpace: `boolean`) → `any` | Set the param to change English word warp according to whether the space. |
| setOpacityModifyRGB(opacityModifyRGB: `boolean`) → `any` | Set whether to support cc.RGBAProtocol protocol |
| setScale(scale: `number`, scaleY?: `number`) → `any` | Set scale. |
| setScaleX(scaleX: `number`) → `any` | Set scale of x. |
| setScaleY(scaleY: `number`) → `any` | Set scale of x. |
| setString(newString: `string`, needUpdateLabel: `boolean \| null`) → `any` | Set the text |
| setTexture(texture?: `any`) → `any` | — |
| textureLoaded() → `boolean` | return texture is loaded |
| updateLabel() → `any` | Update Label. |
| updateString(fromUpdate: `boolean`) → `any` | Update String. |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.LabelAtlas.CanvasRenderCmd() → `any` | — |
| cc.LabelAtlas.create(strText: `string`, charMapFile: `string`, itemWidth?: `number`, itemHeight?: `number`, startCharMap?: `string`) → `cc.LabelAtlas` | **Deprecated**:since v3.0 please use new cc.LabelAtlas |
| cc.LabelAtlas.WebGLRenderCmd() → `any` | — |
| cc.LabelBMFont.CanvasRenderCmd() → `any` | — |
| cc.LabelBMFont.create(str: `string`, fntFile: `string`, width?: `number`, alignment?: `number`, imageOffset?: `cc.Point`) → `cc.LabelBMFont \| Null` | creates a bitmap font atlas with an initial string and the FNT file **Deprecated**:since v3.0 please use new cc.LabelBMFont |
| cc.LabelBMFont.WebGLRenderCmd() → `any` | — |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.FntFrameCache` | `any` | — |
