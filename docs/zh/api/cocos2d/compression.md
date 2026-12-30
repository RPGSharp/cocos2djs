# 压缩 Compression

源码目录：`src/cocos2d/compression/` · 类 1 · 函数 11 · 常量/变量 11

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
| addBuffer(a: `any`) → `any` | — |
| byteAlign() → `any` | — |
| CreateTree(currentTree: `any`, numval: `any`, lengths: `any`, show: `any`) → `any` | — |
| DecodeValue(currentTree: `any`) → `any` | — |
| DeflateLoop() → `any` | — |
| flushBuffer() → `any` | — |
| gunzip() → `any[]` | 枪拉链 |
| IsPat() → `any` | — |
| nextFile() → `any` | — |
| readBit() → `any` | — |
| readBits(a: `any`) → `any` | — |
| readByte() → `any` | — |
| Rec() → `any` | — |
| skipdir() → `any` | — |
| unzipFile(name: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.Codec.Base64.decode(input: `string`) → `string` | — |
| cc.Codec.Base64.decodeAsArray(input: `string`, bytes: `number`) → `any[]` | — |
| cc.Codec.GZip(data: `any[] \| string`) → `any` | 请参阅 cc.Codec.GZip.gunzip。 |
| cc.Codec.GZip.gunzip(The: `string`) → `string` | 解压缩“data”参数的 gzip 数据。 |
| cc.Codec.GZip.HufNode() → `any` | — |
| cc.StringToArray(input: `string`) → `any[]` | 字符串到数组 |
| cc.uint8ArrayToUint32Array() → `any` | — |
| cc.unzip(input: `any[]`) → `string` | 解压 gzip 字节数组 |
| cc.unzipAsArray(input: `any[]`, bytes: `number`) → `any[]` | 解压 gzip 字节数组 |
| cc.unzipBase64(input: `string`) → `string` | 解压编码为 base64 的 gzip 字节字符串 |
| cc.unzipBase64AsArray(input: `string`, bytes: `number`) → `any[]` | 解压编码为 base64 的 gzip 字节字符串 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.Codec` | `any` | mixin cc.Codec |
| `cc.Codec.Base64` | `any` | mixin cc.Codec.Base64 |
| `cc.Codec.Base64._keyStr` | `string` | — |
| `cc.Codec.GZip.bitReverse` | `any[]` | — |
| `cc.Codec.GZip.border` | `any[]` | — |
| `cc.Codec.GZip.cpdext` | `any[]` | — |
| `cc.Codec.GZip.cpdist` | `any[]` | — |
| `cc.Codec.GZip.cplens` | `any[]` | — |
| `cc.Codec.GZip.cplext` | `any[]` | — |
| `cc.Codec.GZip.LITERALS` | `number` | — |
| `cc.Codec.GZip.NAMEMAX` | `number` | — |
