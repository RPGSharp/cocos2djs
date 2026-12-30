# 文本标签 Labels

源码目录：`src/cocos2d/labels/` · 类 2 · 函数 6 · 常量/变量 1

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.LabelAtlas](#cclabelatlas) | `cc.LabelBMFont` | 使用图像文件在屏幕上打印文本标签，可能比 cc.Label 慢一点，类似于 cc.LabelBMFont |
| [cc.LabelBMFont](#cclabelbmfont) | `cc.SpriteBatchNode` | cc.LabelBMFont 是 cc.SpriteBatchNode 的子类。 |

## `cc.LabelAtlas`

使用图像文件在屏幕上打印文本标签，可能比 cc.Label 慢一点，类似于 cc.LabelBMFont

> 继承自 `cc.LabelBMFont` · 定义于 `src/cocos2d/labels/CCLabelAtlas.js`

**构造函数**：new cc.LabelAtlas(strText: `string`, charMapFile: `string`, itemWidth?: `number`, itemHeight?: `number`, startCharMap?: `string`)

**属性**

| 签名 | 说明 |
| --- | --- |
| string: `string` | 标签内容字符串 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(strText?: `any`, charMapFile?: `any`, itemWidth?: `any`, itemHeight?: `any`, startCharMap?: `any`) → `any` | — |
| initWithString(strText?: `any`, charMapFile?: `any`, itemWidth?: `any`, itemHeight?: `any`, startCharMap?: `any`) → `any` | — |
| setFntFile() → `any` | — |
| updateAtlasValues() → `any` | 阿特拉斯一代。 |

## `cc.LabelBMFont`

cc.LabelBMFont 是 cc.SpriteBatchNode 的子类。

> 继承自 `cc.SpriteBatchNode` · 定义于 `src/cocos2d/labels/CCLabelBMFont.js`

**构造函数**：new cc.LabelBMFont(str: `string`, fntFile: `string`, width?: `number`, alignment?: `number`, imageOffset?: `cc.Point`)

**属性**

| 签名 | 说明 |
| --- | --- |
| boundingWidth: `number` | 标签边框的宽度，实际内容宽度受boundingWidth限制 |
| string: `string` | 标签内容字符串 |
| textAlign: `number` | 标签水平对齐方式，cc.TEXT_ALIGNMENT_LEFT\|cc.TEXT_ALIGNMENT_CENTER\|cc.TEXT_ALIGNMENT_RIGHT |

**方法**

| 签名 | 说明 |
| --- | --- |
| addLoadedEventListener(callback: `Function`, target: `any`) → `any` | 添加纹理加载事件侦听器。 **已弃用**：从3.1开始，请使用addEventListener代替 |
| createFontChars() → `any` | 根据要渲染的字符串更新字体字符 |
| ctor(str?: `any`, fntFile?: `any`, width?: `any`, alignment?: `any`, imageOffset?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getFntFile() → `string` | 返回 fnt 文件路径。 |
| getString() → `string` | 获取该标签的文本 |
| init() → `any` | 节点的初始化，请勿自行调用该函数，应将参数传递给构造函数进行初始化。 |
| initWithString(str: `string`, fntFile: `string`, width?: `number`, alignment?: `number`, imageOffset?: `cc.Point`) → `boolean` | 使用初始字符串和 FNT 文件初始化位图字体图集 |
| isOpacityModifyRGB() → `boolean` | 符合cc.RGBAProtocol协议。 |
| setAlignment(alignment: `number`) → `any` | 设置文本对齐方式。 |
| setAnchorPoint(point: `cc.Point \| number`, y?: `number`) → `any` | 设置 labelBMFont 的 AnchorPoint。 |
| setBoundingWidth(width: `number`) → `any` | 设置边界宽度。 |
| setCString(label: `any`) → `any` | 设置文本。 **已弃用**：从 v3.0 开始请使用 .setString |
| setFntFile(fntFile: `string`) → `any` | 设置 fnt 文件路径。 |
| setLineBreakWithoutSpace(breakWithoutSpace: `boolean`) → `any` | 设置参数根据是否有空格改变英文单词变形。 |
| setOpacityModifyRGB(opacityModifyRGB: `boolean`) → `any` | 设置是否支持cc.RGBAProtocol协议 |
| setScale(scale: `number`, scaleY?: `number`) → `any` | 设置比例。 |
| setScaleX(scaleX: `number`) → `any` | 设置 x 的比例。 |
| setScaleY(scaleY: `number`) → `any` | 设置 x 的比例。 |
| setString(newString: `string`, needUpdateLabel: `boolean \| null`) → `any` | 设置文本 |
| setTexture(texture?: `any`) → `any` | — |
| textureLoaded() → `boolean` | 返回纹理已加载 |
| updateLabel() → `any` | 更新标签。 |
| updateString(fromUpdate: `boolean`) → `any` | 更新字符串。 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.LabelAtlas.CanvasRenderCmd() → `any` | — |
| cc.LabelAtlas.create(strText: `string`, charMapFile: `string`, itemWidth?: `number`, itemHeight?: `number`, startCharMap?: `string`) → `cc.LabelAtlas` | **已弃用**：从 v3.0 开始请使用新的 cc.LabelAtlas |
| cc.LabelAtlas.WebGLRenderCmd() → `any` | — |
| cc.LabelBMFont.CanvasRenderCmd() → `any` | — |
| cc.LabelBMFont.create(str: `string`, fntFile: `string`, width?: `number`, alignment?: `number`, imageOffset?: `cc.Point`) → `cc.LabelBMFont \| Null` | 使用初始字符串和 FNT 文件创建位图字体图集 **已弃用**：自 v3.0 起请使用新的 cc.LabelBMFont |
| cc.LabelBMFont.WebGLRenderCmd() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.FntFrameCache` | `any` | — |
