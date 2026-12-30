# 压缩 Compression

源码目录：`src/cocos2d/compression/` · 类 1 个 · 函数 11 个 · 常量/变量 11 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.Codec.GZip](#cccodecgzip) | `—` | — |

## `cc.Codec.GZip`

> 定义于 `src/cocos2d/compression/gzip.js`

**构造函数**：new cc.Codec.GZip()

**方法**

| 签名 | 说明 |
| --- | --- |
| CreateTree(currentTree: `any`, numval: `any`, lengths: `any`, show: `any`) → `any` | — |
| DecodeValue(currentTree: `any`) → `any` | — |
| DeflateLoop() → `any` | — |
| IsPat() → `any` | — |
| Rec() → `any` | — |
| addBuffer(a: `any`) → `any` | — |
| byteAlign() → `any` | — |
| flushBuffer() → `any` | — |
| gunzip() → `any[]` | gunzip |
| nextFile() → `any` | — |
| readBit() → `any` | — |
| readBits(a: `any`) → `any` | — |
| readByte() → `any` | — |
| skipdir() → `any` | — |
| unzipFile(name: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.Codec.Base64.decode(input: `string`) → `string`` | — |
| `cc.Codec.Base64.decodeAsArray(input: `string`, bytes: `number`) → `any[]`` | — |
| `cc.Codec.GZip(data: `any[] \| string`) → `any`` | See cc.Codec.GZip.gunzip. |
| `cc.Codec.GZip.HufNode() → `any`` | — |
| `cc.Codec.GZip.gunzip(The: `string`) → `string`` | Unzips the gzipped data of the 'data' argument. |
| `cc.StringToArray(input: `string`) → `any[]`` | string to array |
| `cc.uint8ArrayToUint32Array() → `any`` | — |
| `cc.unzip(input: `any[]`) → `string`` | Unpack a gzipped byte array |
| `cc.unzipAsArray(input: `any[]`, bytes: `number`) → `any[]`` | Unpack a gzipped byte array |
| `cc.unzipBase64(input: `string`) → `string`` | Unpack a gzipped byte string encoded as base64 |
| `cc.unzipBase64AsArray(input: `string`, bytes: `number`) → `any[]`` | Unpack a gzipped byte string encoded as base64 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.Codec` | `any` | mixin cc.Codec |
| `cc.Codec.Base64` | `any` | mixin cc.Codec.Base64 |
| `cc.Codec.Base64._keyStr` | `string` | — |
| `cc.Codec.GZip.LITERALS` | `number` | — |
| `cc.Codec.GZip.NAMEMAX` | `number` | — |
| `cc.Codec.GZip.bitReverse` | `any[]` | — |
| `cc.Codec.GZip.border` | `any[]` | — |
| `cc.Codec.GZip.cpdext` | `any[]` | — |
| `cc.Codec.GZip.cpdist` | `any[]` | — |
| `cc.Codec.GZip.cplens` | `any[]` | — |
| `cc.Codec.GZip.cplext` | `any[]` | — |
