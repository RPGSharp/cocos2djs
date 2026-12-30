# Compression

Source: `src/cocos2d/compression/` · classes 1 · functions 11 · constants / vars 11

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.Codec.GZip](#cccodecgzip) | `—` | — |

## `cc.Codec.GZip`

> Defined in `src/cocos2d/compression/gzip.js`

**Constructor**:new cc.Codec.GZip()

**Methods**

| Signature | Description |
| --- | --- |
| addBuffer(a: `any`) → `any` | — |
| byteAlign() → `any` | — |
| CreateTree(currentTree: `any`, numval: `any`, lengths: `any`, show: `any`) → `any` | — |
| DecodeValue(currentTree: `any`) → `any` | — |
| DeflateLoop() → `any` | — |
| flushBuffer() → `any` | — |
| gunzip() → `any[]` | gunzip |
| IsPat() → `any` | — |
| nextFile() → `any` | — |
| readBit() → `any` | — |
| readBits(a: `any`) → `any` | — |
| readByte() → `any` | — |
| Rec() → `any` | — |
| skipdir() → `any` | — |
| unzipFile(name: `any`) → `any` | — |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.Codec.Base64.decode(input: `string`) → `string` | — |
| cc.Codec.Base64.decodeAsArray(input: `string`, bytes: `number`) → `any[]` | — |
| cc.Codec.GZip(data: `any[] \| string`) → `any` | See cc.Codec.GZip.gunzip. |
| cc.Codec.GZip.gunzip(The: `string`) → `string` | Unzips the gzipped data of the 'data' argument. |
| cc.Codec.GZip.HufNode() → `any` | — |
| cc.StringToArray(input: `string`) → `any[]` | string to array |
| cc.uint8ArrayToUint32Array() → `any` | — |
| cc.unzip(input: `any[]`) → `string` | Unpack a gzipped byte array |
| cc.unzipAsArray(input: `any[]`, bytes: `number`) → `any[]` | Unpack a gzipped byte array |
| cc.unzipBase64(input: `string`) → `string` | Unpack a gzipped byte string encoded as base64 |
| cc.unzipBase64AsArray(input: `string`, bytes: `number`) → `any[]` | Unpack a gzipped byte string encoded as base64 |

## Constants & Variables

| Name | Type | Description |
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
