# Tilemap

Source: `src/cocos2d/tilemap/` · classes 8 · functions 13 · constants / vars 24

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.BinaryStreamReader](#ccbinarystreamreader) | `—` | Binary Stream Reader |
| [cc.ImageTGA](#ccimagetga) | `—` | TGA format |
| [cc.TMXLayer](#cctmxlayer) | `cc.SpriteBatchNode` | cc.TMXLayer represents the TMX layer. |
| [cc.TMXLayerInfo](#cctmxlayerinfo) | `cc.Class` | cc.TMXLayerInfo contains the information about the layers like: |
| [cc.TMXMapInfo](#cctmxmapinfo) | `cc.saxParser` | cc.TMXMapInfo contains the information about the map like: |
| [cc.TMXObjectGroup](#cctmxobjectgroup) | `cc.Class` | cc.TMXObjectGroup represents the TMX object group. |
| [cc.TMXTiledMap](#cctmxtiledmap) | `cc.Node` | cc.TMXTiledMap knows how to parse and render a TMX map. |
| [cc.TMXTilesetInfo](#cctmxtilesetinfo) | `cc.Class` | cc.TMXTilesetInfo contains the information about the tilesets like: |

## `cc.BinaryStreamReader`

Binary Stream Reader

> Defined in `src/cocos2d/tilemap/CCTGAlib.js`

**Constructor**:new cc.BinaryStreamReader()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(binaryData: `any`) → `any` | The cc.BinaryStreamReader's constructor. |
| getBinaryData() → `any` | Gets the binaryData. |
| getOffset() → `any` | — |
| readByte() → `any` | — |
| readData(start: `any`, end: `any`) → `any` | — |
| readInteger() → `any` | — |
| readShort() → `any` | — |
| readSingle() → `any` | — |
| readUnsignedInteger() → `any` | — |
| readUnsignedShort() → `any` | — |
| setBinaryData(binaryData: `any`) → `any` | Set the binaryData. |
| setOffset(offset: `any`) → `any` | — |

## `cc.ImageTGA`

TGA format

> Defined in `src/cocos2d/tilemap/CCTGAlib.js`

**Constructor**:new cc.ImageTGA(status: `number`, type: `number`, pixelDepth: `number`, width: `number`, height: `number`, imageData: `any[]`, flipped: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| flipped: `any` | — |
| height: `any` | — |
| imageData: `any` | — |
| pixelDepth: `any` | — |
| status: `any` | — |
| type: `any` | — |
| width: `any` | — |

## `cc.TMXLayer`

cc.TMXLayer represents the TMX layer.

> Inherits from `cc.SpriteBatchNode` · Defined in `src/cocos2d/tilemap/CCTMXLayer.js`

**Constructor**:new cc.TMXLayer()

**Properties**

| Signature | Description |
| --- | --- |
| layerHeight: `number` | Height of the layer |
| layerName: `string` | Name of the layer |
| layerOrientation: `number` | Layer orientation |
| layerWidth: `number` | Width of the layer |
| properties: `any[]` | Properties from the layer. They can be added using tilemap editors |
| tileHeight: `number` | Height of a tile |
| tiles: `any[]` | Tiles for layer |
| tileset: `cc.TMXTilesetInfo` | Tileset for layer |
| tileWidth: `number` | Width of a tile |

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child: `any`, localZOrder: `any`, tag: `any`) → `any` | — |
| ctor(tilesetInfo?: `any`, layerInfo?: `any`, mapInfo?: `any`) → `any` | Creates a cc.TMXLayer with an tile set info, a layer info and a map info |
| getLayerName() → `string` | Gets the layer name |
| getLayerOrientation() → `number` | Layer orientation, which is the same as the map orientation |
| getLayerSize() → `cc.Size` | Gets layer size. |
| getMapTileSize() → `cc.Size` | Size of the map's tile (could be different from the tile's size) |
| getPositionAt(pos: `cc.Point \| number`, y?: `number`) → `cc.Point` | Returns the position in pixels of a given tile coordinate |
| getProperties() → `any[]` | properties from the layer. They can be added using Tiled |
| getProperty(propertyName: `string`) → `*` | Return the value for the specific property name |
| getTileAt(pos: `cc.Point \| number`, y?: `number`) → `cc.Sprite` | Returns the tile (cc.Sprite) at a given a tile coordinate. |
| getTileFlagsAt(pos: `cc.Point \| number`, y?: `number`) → `number` | lipped tiles can be changed dynamically |
| getTileGIDAt(pos: `cc.Point \| number`, y?: `number`) → `number` | Returns the tile gid at a given tile coordinate. |
| getTiles() → `any[]` | Pointer to the map of tiles |
| getTileset() → `cc.TMXTilesetInfo` | Tile set information for the layer |
| initWithTilesetInfo(tilesetInfo: `cc.TMXTilesetInfo`, layerInfo: `cc.TMXLayerInfo`, mapInfo: `cc.TMXMapInfo`) → `boolean` | Initializes a cc.TMXLayer with a tileset info, a layer info and a map info |
| releaseMap() → `any` | Dealloc the map that contains the tile position from memory. |
| removeChild(child?: `any`, cleanup?: `any`) → `any` | — |
| removeTileAt(pos: `cc.Point \| number`, y?: `number`) → `any` | Removes a tile at given tile coordinate |
| setLayerName(layerName: `string`) → `any` | Set the layer name |
| setLayerOrientation(Var: `number`) → `any` | Layer orientation, which is the same as the map orientation |
| setLayerSize(Var: `cc.Size`) → `any` | Set layer size |
| setMapTileSize(Var: `cc.Size`) → `any` | Set the map tile size. |
| setProperties(Var: `any[]`) → `any` | properties from the layer. They can be added using Tiled |
| setTileGID(gid: `number`, posOrX: `cc.Point \| number`, flagsOrY: `number`, flags?: `number`) → `any` | Sets the tile gid (gid = tile global id) at a given tile coordinate. |
| setTiles(Var: `any[]`) → `any` | Pointer to the map of tiles |
| setTileset(Var: `cc.TMXTilesetInfo`) → `any` | Tile set information for the layer |

## `cc.TMXLayerInfo`

cc.TMXLayerInfo contains the information about the layers like:

> Inherits from `cc.Class` · Defined in `src/cocos2d/tilemap/CCTMXXMLParser.js`

**Constructor**:new cc.TMXLayerInfo()

**Properties**

| Signature | Description |
| --- | --- |
| properties: `any[]` | Properties of the layer info. |

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| getProperties() → `any[]` | Gets the Properties. |
| setProperties(value: `object`) → `any` | Set the Properties. |

## `cc.TMXMapInfo`

cc.TMXMapInfo contains the information about the map like:

> Inherits from `cc.saxParser` · Defined in `src/cocos2d/tilemap/CCTMXXMLParser.js`

**Constructor**:new cc.TMXMapInfo(tmxFile: `string`, resourcePath: `string`)

**Properties**

| Signature | Description |
| --- | --- |
| currentString: `string` | Current string stored from characters stream. |
| layerAttrs: `any` | Layer attributes. |
| mapHeight: `number` | Height of the map |
| mapWidth: `number` | Width of the map |
| orientation: `number` | Map orientation. |
| parentElement: `any` | Parent element. |
| parentGID: `number` | Parent GID. |
| properties: `any[]` | Properties of the map info. |
| storingCharacters: `boolean` | Is reading storing characters stream. |
| tileHeight: `number` | Height of a tile |
| tileWidth: `number` | Width of a tile |
| tmxFileName: `string` | TMX file name. |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(tmxFile?: `any`, resourcePath?: `any`) → `any` | Creates a TMX Format with a tmx file or content string |
| getCurrentString() → `string` | Gets the currentString |
| getLayerAttribs() → `any` | Layer attribute |
| getLayers() → `any[]` | Layers |
| getMapSize() → `cc.Size` | Map width & height |
| getObjectGroups() → `any[]` | ObjectGroups |
| getOrientation() → `number` | Gets Map orientation. |
| getParentElement() → `any` | parent element |
| getParentGID() → `number` | parent GID |
| getProperties() → `any[]` | Properties |
| getStoringCharacters() → `boolean` | Is reading storing characters stream |
| getTileProperties() → `object` | Gets the tile properties. |
| getTilesets() → `any[]` | tilesets |
| getTileSize() → `cc.Size` | Tiles width & height |
| getTMXFileName() → `string` | Gets the tmxFileName |
| initWithTMXFile(tmxFile: `string`) → `Element` | Initializes a TMX format with a tmx file |
| initWithXML(tmxString: `string`, resourcePath: `string`) → `boolean` | initializes a TMX format with an XML string and a TMX resource path |
| parseXMLFile(tmxFile: `string`, isXmlString?: `boolean`) → `Element` | Initalises parsing of an XML file, either a tmx (Map) file or tsx (Tileset) file |
| parseXMLString(xmlString: `string`) → `boolean` | initializes parsing of an XML string, either a tmx (Map) string or tsx (Tileset) string |
| setCurrentString(currentString: `string`) → `any` | Set the currentString |
| setLayerAttribs(value: `any`) → `any` | Layer attribute |
| setLayers(value: `cc.TMXLayerInfo`) → `any` | Layers |
| setMapSize(value: `cc.Size`) → `any` | Map width & height |
| setObjectGroups(value: `cc.TMXObjectGroup`) → `any` | ObjectGroups |
| setOrientation(value: `number`) → `any` | Set the Map orientation. |
| setParentElement(value: `any`) → `any` | parent element |
| setParentGID(value: `number`) → `any` | parent GID |
| setProperties(value: `object`) → `any` | Properties |
| setStoringCharacters(value: `boolean`) → `any` | Is reading storing characters stream |
| setTileProperties(tileProperties: `object`) → `any` | Set the tile properties. |
| setTilesets(value: `cc.TMXTilesetInfo`) → `any` | tilesets |
| setTileSize(value: `cc.Size`) → `any` | Tiles width & height |
| setTMXFileName(fileName: `string`) → `any` | Set the tmxFileName |

## `cc.TMXObjectGroup`

cc.TMXObjectGroup represents the TMX object group.

> Inherits from `cc.Class` · Defined in `src/cocos2d/tilemap/CCTMXObjectGroup.js`

**Constructor**:new cc.TMXObjectGroup()

**Properties**

| Signature | Description |
| --- | --- |
| groupName: `string` | Name of the group |
| properties: `any[]` | Properties from the group. They can be added using tilemap editors |

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The cc.TMXObjectGroup's constructor. |
| getGroupName() → `string` | Gets the Group name. |
| getObject(objectName: `string`) → `object \| Null` | Return the dictionary for the specific object name. |
| getObjects() → `any[]` | Gets the objects. |
| getPositionOffset() → `cc.Point` | Offset position of child objects |
| getProperties() → `any[]` | List of properties stored in a dictionary |
| objectNamed(objectName: `string`) → `object \| Null` | Return the dictionary for the specific object name. **Deprecated**:since v3.4 please use .getObject |
| propertyNamed(propertyName: `string`) → `object` | Return the value for the specific property name |
| setGroupName(groupName: `string`) → `any` | Set the Group name |
| setObjects(objects: `object`) → `any` | Set the objects. |
| setPositionOffset(offset: `cc.Point`) → `any` | Offset position of child objects |
| setProperties(Var: `object`) → `any` | List of properties stored in a dictionary |

## `cc.TMXTiledMap`

cc.TMXTiledMap knows how to parse and render a TMX map.

> Inherits from `cc.Node` · Defined in `src/cocos2d/tilemap/CCTMXTiledMap.js`

**Constructor**:new cc.TMXTiledMap(tmxFile: `string`, resourcePath: `string`)

**Properties**

| Signature | Description |
| --- | --- |
| mapHeight: `number` | Height of the map |
| mapOrientation: `number` | Map orientation |
| mapWidth: `number` | Width of the map |
| objectGroups: `any[]` | Object groups of the map |
| properties: `any[]` | Properties from the map. They can be added using tilemap editors |
| tileHeight: `number` | Height of a tile |
| tileWidth: `number` | Width of a tile |

**Methods**

| Signature | Description |
| --- | --- |
| allLayers() → `any[]` | Return All layers array. |
| ctor(tmxFile?: `any`, resourcePath?: `any`) → `any` | Creates a TMX Tiled Map with a TMX file or content string. |
| getLayer(layerName: `string`) → `cc.TMXLayer` | return the TMXLayer for the specific layer |
| getMapOrientation() → `number` | map orientation |
| getMapSize() → `cc.Size` | Gets the map size. |
| getObjectGroup(groupName: `string`) → `cc.TMXObjectGroup` | Return the TMXObjectGroup for the specific group |
| getObjectGroups() → `any[]` | object groups |
| getProperties() → `object` | Gets the properties |
| getPropertiesForGID(GID: `number`) → `object` | Return properties dictionary for tile GID |
| getProperty(propertyName: `string`) → `string` | Return the value for the specific property name |
| getTileSize() → `cc.Size` | Gets the tile size. |
| initWithTMXFile(tmxFile: `string`) → `boolean` | Initializes the instance of cc.TMXTiledMap with tmxFile |
| initWithXML(tmxString: `string`, resourcePath: `string`) → `boolean` | Initializes the instance of cc.TMXTiledMap with tmxString |
| propertiesForGID(GID: `number`) → `object` | Return properties dictionary for tile GID |
| setMapOrientation(Var: `number`) → `any` | map orientation |
| setMapSize(Var: `cc.Size`) → `any` | Set the map size. |
| setObjectGroups(Var: `any[]`) → `any` | object groups |
| setProperties(Var: `object`) → `any` | Set the properties |
| setTileSize(Var: `cc.Size`) → `any` | Set the tile size |

## `cc.TMXTilesetInfo`

cc.TMXTilesetInfo contains the information about the tilesets like:

> Inherits from `cc.Class` · Defined in `src/cocos2d/tilemap/CCTMXXMLParser.js`

**Constructor**:new cc.TMXTilesetInfo()

**Properties**

| Signature | Description |
| --- | --- |
| firstGid: `number` | First grid |
| imageSize: `cc.Size \| null` | Size in pixels of the image |
| margin: `number` | Margin |
| name: `string` | Tileset name |
| sourceImage: `string` | Filename containing the tiles (should be sprite sheet / texture atlas) |
| spacing: `number` | Spacing |

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | — |
| rectForGID(gid: `number`, result: `any`) → `cc.Rect` | Return rect |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.__getSubArray() → `any` | — |
| cc.__setDataToArray() → `any` | — |
| cc.tgaDestroy(psInfo: `cc.ImageTGA`) → `any` | releases the memory used for the image |
| cc.tgaFlipImage(psInfo: `cc.ImageTGA`) → `any` | ImageTGA Flip |
| cc.tgaLoadHeader(buffer: `any[]`, bufSize: `number`, psInfo: `cc.ImageTGA`) → `boolean` | load the image header field from stream. We only keep those that matter! |
| cc.tgaLoadImageData(buffer: `any[]`, bufSize: `number`, psInfo: `cc.ImageTGA`) → `boolean` | loads the image pixels. You shouldn't call this function directly. |
| cc.tgaLoadRLEImageData() → `boolean` | Load RLE image data |
| cc.tgaRGBtogreyscale(psInfo: `cc.ImageTGA`) → `any` | converts RGB to grayscale |
| cc.TMXLayer.CanvasRenderCmd() → `any` | — |
| cc.TMXLayer.create(tilesetInfo: `cc.TMXTilesetInfo`, layerInfo: `cc.TMXLayerInfo`, mapInfo: `cc.TMXMapInfo`) → `cc.TMXLayer \| Null` | Creates a cc.TMXLayer with an tile set info, a layer info and a map info **Deprecated**:since v3.0 please use new cc.TMXLayer(tilesetInfo, layerInfo, mapInfo) instead. |
| cc.TMXLayer.WebGLRenderCmd() → `any` | — |
| cc.TMXMapInfo.create(tmxFile: `string`, resourcePath: `string`) → `cc.TMXMapInfo` | Creates a TMX Format with a tmx file or content string **Deprecated**:since v3.0 please use new cc.TMXMapInfo(tmxFile, resourcePath) instead. |
| cc.TMXTiledMap.create(tmxFile: `string`, resourcePath: `string`) → `cc.TMXTiledMap \| undefined` | Creates a TMX Tiled Map with a TMX file or content string. **Deprecated**:since v3.0 please use new cc.TMXTiledMap(tmxFile,resourcePath) instead. |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.TGA_ERROR_COMPRESSED_FILE` | `number` | — |
| `cc.TGA_ERROR_FILE_OPEN` | `number` | — |
| `cc.TGA_ERROR_INDEXED_COLOR` | `number` | — |
| `cc.TGA_ERROR_MEMORY` | `number` | — |
| `cc.TGA_ERROR_READING_FILE` | `number` | — |
| `cc.TGA_OK` | `number` | — |
| `cc.TMX_ORIENTATION_HEX` | `number` | Hexagonal orientation |
| `cc.TMX_ORIENTATION_ISO` | `number` | Isometric orientation |
| `cc.TMX_ORIENTATION_ORTHO` | `number` | Orthogonal orientation |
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
