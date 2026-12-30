# 瓦片地图 Tilemap

源码目录：`src/cocos2d/tilemap/` · 类 8 · 函数 13 · 常量/变量 24

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.BinaryStreamReader](#ccbinarystreamreader) | `—` | 二进制流读取器 |
| [cc.ImageTGA](#ccimagetga) | `—` | TGA格式 |
| [cc.TMXLayer](#cctmxlayer) | `cc.SpriteBatchNode` | cc.TMXLayer 代表 TMX 层。 |
| [cc.TMXLayerInfo](#cctmxlayerinfo) | `cc.Class` | cc.TMXLayerInfo 包含有关图层的信息，例如： |
| [cc.TMXMapInfo](#cctmxmapinfo) | `cc.saxParser` | cc.TMXMapInfo 包含有关地图的信息，例如： |
| [cc.TMXObjectGroup](#cctmxobjectgroup) | `cc.Class` | cc.TMXObjectGroup 表示 TMX 对象组。 |
| [cc.TMXTiledMap](#cctmxtiledmap) | `cc.Node` | cc.TMXTiledMap 知道如何解析和渲染 TMX 地图。 |
| [cc.TMXTilesetInfo](#cctmxtilesetinfo) | `cc.Class` | cc.TMXTilesetInfo 包含有关图块集的信息，例如： |

## `cc.BinaryStreamReader`

二进制流读取器

> 定义于 `src/cocos2d/tilemap/CCTGAlib.js`

**构造函数**：new cc.BinaryStreamReader()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(binaryData: `any`) → `any` | cc.BinaryStreamReader 的构造函数。 |
| getBinaryData() → `any` | 获取二进制数据。 |
| getOffset() → `any` | — |
| readByte() → `any` | — |
| readData(start: `any`, end: `any`) → `any` | — |
| readInteger() → `any` | — |
| readShort() → `any` | — |
| readSingle() → `any` | — |
| readUnsignedInteger() → `any` | — |
| readUnsignedShort() → `any` | — |
| setBinaryData(binaryData: `any`) → `any` | 设置二进制数据。 |
| setOffset(offset: `any`) → `any` | — |

## `cc.ImageTGA`

TGA格式

> 定义于 `src/cocos2d/tilemap/CCTGAlib.js`

**构造函数**：new cc.ImageTGA(status: `number`, type: `number`, pixelDepth: `number`, width: `number`, height: `number`, imageData: `any[]`, flipped: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| flipped: `any` | — |
| height: `any` | — |
| imageData: `any` | — |
| pixelDepth: `any` | — |
| status: `any` | — |
| type: `any` | — |
| width: `any` | — |

## `cc.TMXLayer`

cc.TMXLayer 代表 TMX 层。

> 继承自 `cc.SpriteBatchNode` · 定义于 `src/cocos2d/tilemap/CCTMXLayer.js`

**构造函数**：new cc.TMXLayer()

**属性**

| 签名 | 说明 |
| --- | --- |
| layerHeight: `number` | 层高 |
| layerName: `string` | 图层名称 |
| layerOrientation: `number` | 层方向 |
| layerWidth: `number` | 层的宽度 |
| properties: `any[]` | 来自图层的属性。可以使用图块地图编辑器添加它们 |
| tileHeight: `number` | 瓷砖的高度 |
| tiles: `any[]` | 图层瓷砖 |
| tileset: `cc.TMXTilesetInfo` | 图层的图块集 |
| tileWidth: `number` | 瓷砖的宽度 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child: `any`, localZOrder: `any`, tag: `any`) → `any` | — |
| ctor(tilesetInfo?: `any`, layerInfo?: `any`, mapInfo?: `any`) → `any` | 创建一个带有图块集信息、图层信息和地图信息的 cc.TMXLayer |
| getLayerName() → `string` | 获取图层名称 |
| getLayerOrientation() → `number` | 图层方向，与地图方向相同 |
| getLayerSize() → `cc.Size` | 获取图层大小。 |
| getMapTileSize() → `cc.Size` | 地图图块的大小（可能与图块的大小不同） |
| getPositionAt(pos: `cc.Point \| number`, y?: `number`) → `cc.Point` | 返回给定图块坐标的像素位置 |
| getProperties() → `any[]` | 来自图层的属性。可以使用 Tiled 添加它们 |
| getProperty(propertyName: `string`) → `*` | 返回特定属性名称的值 |
| getTileAt(pos: `cc.Point \| number`, y?: `number`) → `cc.Sprite` | 返回给定图块坐标处的图块 (cc.Sprite)。 |
| getTileFlagsAt(pos: `cc.Point \| number`, y?: `number`) → `number` | 唇形瓷砖可以动态改变 |
| getTileGIDAt(pos: `cc.Point \| number`, y?: `number`) → `number` | 返回给定图块坐标处的图块 gid。 |
| getTiles() → `any[]` | 指向图块地图的指针 |
| getTileset() → `cc.TMXTilesetInfo` | 图层的切片集信息 |
| initWithTilesetInfo(tilesetInfo: `cc.TMXTilesetInfo`, layerInfo: `cc.TMXLayerInfo`, mapInfo: `cc.TMXMapInfo`) → `boolean` | 使用图块信息、图层信息和地图信息初始化 cc.TMXLayer |
| releaseMap() → `any` | 从内存中释放包含图块位置的地图。 |
| removeChild(child?: `any`, cleanup?: `any`) → `any` | — |
| removeTileAt(pos: `cc.Point \| number`, y?: `number`) → `any` | 删除给定图块坐标处的图块 |
| setLayerName(layerName: `string`) → `any` | 设置图层名称 |
| setLayerOrientation(Var: `number`) → `any` | 图层方向，与地图方向相同 |
| setLayerSize(Var: `cc.Size`) → `any` | 设置图层大小 |
| setMapTileSize(Var: `cc.Size`) → `any` | 设置地图图块大小。 |
| setProperties(Var: `any[]`) → `any` | 来自图层的属性。可以使用 Tiled 添加它们 |
| setTileGID(gid: `number`, posOrX: `cc.Point \| number`, flagsOrY: `number`, flags?: `number`) → `any` | 设置给定图块坐标处的图块 gid（gid = 图块全局 id）。 |
| setTiles(Var: `any[]`) → `any` | 指向图块地图的指针 |
| setTileset(Var: `cc.TMXTilesetInfo`) → `any` | 图层的切片集信息 |

## `cc.TMXLayerInfo`

cc.TMXLayerInfo 包含有关图层的信息，例如：

> 继承自 `cc.Class` · 定义于 `src/cocos2d/tilemap/CCTMXXMLParser.js`

**构造函数**：new cc.TMXLayerInfo()

**属性**

| 签名 | 说明 |
| --- | --- |
| properties: `any[]` | 图层信息的属性。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getProperties() → `any[]` | 获取属性。 |
| setProperties(value: `object`) → `any` | 设置属性。 |

## `cc.TMXMapInfo`

cc.TMXMapInfo 包含有关地图的信息，例如：

> 继承自 `cc.saxParser` · 定义于 `src/cocos2d/tilemap/CCTMXXMLParser.js`

**构造函数**：new cc.TMXMapInfo(tmxFile: `string`, resourcePath: `string`)

**属性**

| 签名 | 说明 |
| --- | --- |
| currentString: `string` | 从字符流存储的当前字符串。 |
| layerAttrs: `any` | 图层属性。 |
| mapHeight: `number` | 地图的高度 |
| mapWidth: `number` | 地图的宽度 |
| orientation: `number` | 地图方向。 |
| parentElement: `any` | 父元素。 |
| parentGID: `number` | 父级 GID。 |
| properties: `any[]` | 地图信息的属性。 |
| storingCharacters: `boolean` | 正在读取存储字符流。 |
| tileHeight: `number` | 瓷砖的高度 |
| tileWidth: `number` | 瓷砖的宽度 |
| tmxFileName: `string` | TMX 文件名。 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(tmxFile?: `any`, resourcePath?: `any`) → `any` | 使用 tmx 文件或内容字符串创建 TMX 格式 |
| getCurrentString() → `string` | 获取当前字符串 |
| getLayerAttribs() → `any` | 图层属性 |
| getLayers() → `any[]` | 层数 |
| getMapSize() → `cc.Size` | 地图宽度和高度 |
| getObjectGroups() → `any[]` | 对象组 |
| getOrientation() → `number` | 获取地图方向。 |
| getParentElement() → `any` | 父元素 |
| getParentGID() → `number` | 父GID |
| getProperties() → `any[]` | 属性 |
| getStoringCharacters() → `boolean` | 正在读取存储字符流 |
| getTileProperties() → `object` | 获取图块属性。 |
| getTilesets() → `any[]` | 瓷砖集 |
| getTileSize() → `cc.Size` | 瓷砖宽度和高度 |
| getTMXFileName() → `string` | 获取 tmxFileName |
| initWithTMXFile(tmxFile: `string`) → `Element` | 使用 tmx 文件初始化 TMX 格式 |
| initWithXML(tmxString: `string`, resourcePath: `string`) → `boolean` | 使用 XML 字符串和 TMX 资源路径初始化 TMX 格式 |
| parseXMLFile(tmxFile: `string`, isXmlString?: `boolean`) → `Element` | 初始化 XML 文件的解析，可以是 tmx（地图）文件或 tsx（图块集）文件 |
| parseXMLString(xmlString: `string`) → `boolean` | 初始化 XML 字符串的解析，可以是 tmx (Map) 字符串或 tsx (Tileset) 字符串 |
| setCurrentString(currentString: `string`) → `any` | 设置当前字符串 |
| setLayerAttribs(value: `any`) → `any` | 图层属性 |
| setLayers(value: `cc.TMXLayerInfo`) → `any` | 层数 |
| setMapSize(value: `cc.Size`) → `any` | 地图宽度和高度 |
| setObjectGroups(value: `cc.TMXObjectGroup`) → `any` | 对象组 |
| setOrientation(value: `number`) → `any` | 设置地图方向。 |
| setParentElement(value: `any`) → `any` | 父元素 |
| setParentGID(value: `number`) → `any` | 父GID |
| setProperties(value: `object`) → `any` | 属性 |
| setStoringCharacters(value: `boolean`) → `any` | 正在读取存储字符流 |
| setTileProperties(tileProperties: `object`) → `any` | 设置图块属性。 |
| setTilesets(value: `cc.TMXTilesetInfo`) → `any` | 瓷砖集 |
| setTileSize(value: `cc.Size`) → `any` | 瓷砖宽度和高度 |
| setTMXFileName(fileName: `string`) → `any` | 设置 tmxFileName |

## `cc.TMXObjectGroup`

cc.TMXObjectGroup 表示 TMX 对象组。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/tilemap/CCTMXObjectGroup.js`

**构造函数**：new cc.TMXObjectGroup()

**属性**

| 签名 | 说明 |
| --- | --- |
| groupName: `string` | 团体名称 |
| properties: `any[]` | 来自组的属性。可以使用图块地图编辑器添加它们 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | cc.TMXObjectGroup 的构造函数。 |
| getGroupName() → `string` | 获取组名称。 |
| getObject(objectName: `string`) → `object \| Null` | 返回特定对象名称的字典。 |
| getObjects() → `any[]` | 获取对象。 |
| getPositionOffset() → `cc.Point` | 子对象的偏移位置 |
| getProperties() → `any[]` | 存储在字典中的属性列表 |
| objectNamed(objectName: `string`) → `object \| Null` | 返回特定对象名称的字典。 **已弃用**：从 v3.4 开始请使用 .getObject |
| propertyNamed(propertyName: `string`) → `object` | 返回特定属性名称的值 |
| setGroupName(groupName: `string`) → `any` | 设置群组名称 |
| setObjects(objects: `object`) → `any` | 设置对象。 |
| setPositionOffset(offset: `cc.Point`) → `any` | 子对象的偏移位置 |
| setProperties(Var: `object`) → `any` | 存储在字典中的属性列表 |

## `cc.TMXTiledMap`

cc.TMXTiledMap 知道如何解析和渲染 TMX 地图。

> 继承自 `cc.Node` · 定义于 `src/cocos2d/tilemap/CCTMXTiledMap.js`

**构造函数**：new cc.TMXTiledMap(tmxFile: `string`, resourcePath: `string`)

**属性**

| 签名 | 说明 |
| --- | --- |
| mapHeight: `number` | 地图的高度 |
| mapOrientation: `number` | 地图方向 |
| mapWidth: `number` | 地图的宽度 |
| objectGroups: `any[]` | 地图的对象组 |
| properties: `any[]` | 地图上的属性。可以使用图块地图编辑器添加它们 |
| tileHeight: `number` | 瓷砖的高度 |
| tileWidth: `number` | 瓷砖的宽度 |

**方法**

| 签名 | 说明 |
| --- | --- |
| allLayers() → `any[]` | 返回所有层数组。 |
| ctor(tmxFile?: `any`, resourcePath?: `any`) → `any` | 使用 TMX 文件或内容字符串创建 TMX 平铺地图。 |
| getLayer(layerName: `string`) → `cc.TMXLayer` | 返回特定层的TMXLayer |
| getMapOrientation() → `number` | 地图方向 |
| getMapSize() → `cc.Size` | 获取地图大小。 |
| getObjectGroup(groupName: `string`) → `cc.TMXObjectGroup` | 返回特定组的 TMXObjectGroup |
| getObjectGroups() → `any[]` | 对象组 |
| getProperties() → `object` | 获取属性 |
| getPropertiesForGID(GID: `number`) → `object` | 返回图块 GID 的属性字典 |
| getProperty(propertyName: `string`) → `string` | 返回特定属性名称的值 |
| getTileSize() → `cc.Size` | 获取图块大小。 |
| initWithTMXFile(tmxFile: `string`) → `boolean` | 使用 tmxFile 初始化 cc.TMXTiledMap 的实例 |
| initWithXML(tmxString: `string`, resourcePath: `string`) → `boolean` | 使用 tmxString 初始化 cc.TMXTiledMap 的实例 |
| propertiesForGID(GID: `number`) → `object` | 返回图块 GID 的属性字典 |
| setMapOrientation(Var: `number`) → `any` | 地图方向 |
| setMapSize(Var: `cc.Size`) → `any` | 设置地图大小。 |
| setObjectGroups(Var: `any[]`) → `any` | 对象组 |
| setProperties(Var: `object`) → `any` | 设置属性 |
| setTileSize(Var: `cc.Size`) → `any` | 设置图块大小 |

## `cc.TMXTilesetInfo`

cc.TMXTilesetInfo 包含有关图块集的信息，例如：

> 继承自 `cc.Class` · 定义于 `src/cocos2d/tilemap/CCTMXXMLParser.js`

**构造函数**：new cc.TMXTilesetInfo()

**属性**

| 签名 | 说明 |
| --- | --- |
| firstGid: `number` | 第一格 |
| imageSize: `cc.Size \| null` | 图像的大小（以像素为单位） |
| margin: `number` | 保证金 |
| name: `string` | 图块集名称 |
| sourceImage: `string` | 包含图块的文件名（应该是精灵表/纹理图集） |
| spacing: `number` | 间距 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| rectForGID(gid: `number`, result: `any`) → `cc.Rect` | 返回矩形 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.__getSubArray() → `any` | — |
| cc.__setDataToArray() → `any` | — |
| cc.tgaDestroy(psInfo: `cc.ImageTGA`) → `any` | 释放用于图像的内存 |
| cc.tgaFlipImage(psInfo: `cc.ImageTGA`) → `any` | ImageTGA 翻转 |
| cc.tgaLoadHeader(buffer: `any[]`, bufSize: `number`, psInfo: `cc.ImageTGA`) → `boolean` | 从流中加载图像头字段。我们只保留那些重要的！ |
| cc.tgaLoadImageData(buffer: `any[]`, bufSize: `number`, psInfo: `cc.ImageTGA`) → `boolean` | 加载图像像素。您不应该直接调用此函数。 |
| cc.tgaLoadRLEImageData() → `boolean` | 加载RLE图像数据 |
| cc.tgaRGBtogreyscale(psInfo: `cc.ImageTGA`) → `any` | 将 RGB 转换为灰度 |
| cc.TMXLayer.CanvasRenderCmd() → `any` | — |
| cc.TMXLayer.create(tilesetInfo: `cc.TMXTilesetInfo`, layerInfo: `cc.TMXLayerInfo`, mapInfo: `cc.TMXMapInfo`) → `cc.TMXLayer \| Null` | 创建一个带有图块集信息、图层信息和地图信息的 cc.TMXLayer **已弃用**：从 v3.0 开始，请使用 new cc.TMXLayer(tilesetInfo, layerInfo, mapInfo) 代替。 |
| cc.TMXLayer.WebGLRenderCmd() → `any` | — |
| cc.TMXMapInfo.create(tmxFile: `string`, resourcePath: `string`) → `cc.TMXMapInfo` | 使用 tmx 文件或内容字符串创建 TMX 格式 **已弃用**：从 v3.0 开始，请使用 new cc.TMXMapInfo(tmxFile, resourcePath) 代替。 |
| cc.TMXTiledMap.create(tmxFile: `string`, resourcePath: `string`) → `cc.TMXTiledMap \| undefined` | 使用 TMX 文件或内容字符串创建 TMX 平铺地图。 **已弃用**：从 v3.0 开始，请使用 new cc.TMXTiledMap(tmxFile,resourcePath) 代替。 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.TGA_ERROR_COMPRESSED_FILE` | `number` | — |
| `cc.TGA_ERROR_FILE_OPEN` | `number` | — |
| `cc.TGA_ERROR_INDEXED_COLOR` | `number` | — |
| `cc.TGA_ERROR_MEMORY` | `number` | — |
| `cc.TGA_ERROR_READING_FILE` | `number` | — |
| `cc.TGA_OK` | `number` | — |
| `cc.TMX_ORIENTATION_HEX` | `number` | 六边形方向 |
| `cc.TMX_ORIENTATION_ISO` | `number` | 等距方向 |
| `cc.TMX_ORIENTATION_ORTHO` | `number` | 正交方向 |
| `cc.TMX_PROPERTY_LAYER` | `number` | — |
| `cc.TMX_PROPERTY_MAP` | `number` | — |
| `cc.TMX_PROPERTY_NONE` | `number` | — |
| `cc.TMX_PROPERTY_OBJECT` | `number` | — |
| `cc.TMX_PROPERTY_OBJECTGROUP` | `number` | — |
| `cc.TMX_PROPERTY_TILE` | `number` | — |
| `cc.TMX_TILE_DIAGONAL_FLAG` | `number` | — |
| `cc.TMX_TILE_FLIPPED_ALL` | `number` | — |
| `cc.TMX_TILE_FLIPPED_MASK` | `number` | — |
| `cc.TMX_TILE_HORIZONTAL_FLAG` | `number` | — |
| `cc.TMX_TILE_VERTICAL_FLAG` | `number` | — |
| `cc.TMXLayerInfo.ATTRIB_BASE64` | `number` | — |
| `cc.TMXLayerInfo.ATTRIB_GZIP` | `number` | — |
| `cc.TMXLayerInfo.ATTRIB_NONE` | `number` | — |
| `cc.TMXLayerInfo.ATTRIB_ZLIB` | `number` | — |
