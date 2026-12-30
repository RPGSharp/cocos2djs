# Runtime Loader

Source: `src/extensions/runtime/` · classes 2 · functions 13 · constants / vars 11

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.Dialog](#ccdialog) | `cc.Layer` | — |
| [cc.LoaderLayer](#ccloaderlayer) | `cc.Layer` | — |

## `cc.Dialog`

> Inherits from `cc.Layer` · Defined in `src/extensions/runtime/CCLoaderLayer.js`

**Constructor**:new cc.Dialog()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(config?: `any`) → `any` | — |
| initView() → `any` | — |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| setConfig(config: `any`) → `any` | — |

## `cc.LoaderLayer`

> Inherits from `cc.Layer` · Defined in `src/extensions/runtime/CCLoaderLayer.js`

**Constructor**:new cc.LoaderLayer()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(config?: `any`) → `any` | — |
| getLogoSprite() → `any` | — |
| getProgressBar() → `any` | — |
| getTipsLabel() → `any` | — |
| getTitleSprite() → `any` | — |
| initView() → `any` | — |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| setTipsString(str: `any`) → `any` | — |
| updateGroup(groupname: `any`, callback: `any`, target: `any`) → `any` | — |

## Global Functions

| Signature | Description |
| --- | --- |
| cc._NetworkErrorDialog() → `any` | — |
| cc._NetworkErrorDialog._setConfig() → `any` | — |
| cc._NetworkErrorDialog._show() → `any` | — |
| cc.Dialog._clearDialog() → `any` | — |
| cc.Dialog._initData() → `any` | — |
| cc.Dialog.setConfig() → `any` | — |
| cc.Dialog.setUseDefaultSource() → `any` | — |
| cc.Dialog.show() → `any` | — |
| cc.LoaderLayer._initData() → `any` | — |
| cc.LoaderLayer.preload() → `any` | — |
| cc.LoaderLayer.setConfig() → `any` | — |
| cc.LoaderLayer.setUseDefaultSource() → `any` | — |
| cc.runtime.setOption() → `any` | — |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc._NetworkErrorDialog._config` | `any` | — |
| `cc.Dialog._defaultConfig` | `any` | — |
| `cc.Dialog._dialog` | `cc.Dialog` | — |
| `cc.Dialog._useDefaultSource` | `boolean` | — |
| `cc.LoaderLayer._config` | `any` | — |
| `cc.LoaderLayer._isDefaultProgress` | `boolean` | — |
| `cc.LoaderLayer._useDefaultSource` | `boolean` | — |
| `cc.LoaderLayer.groups` | `any` | — |
| `cc.network` | `{} \| * \| cc.network` | network status constants used by the loader layer |
| `cc.network.preloadstatus` | `any` | — |
| `cc.network.type` | `any` | — |
