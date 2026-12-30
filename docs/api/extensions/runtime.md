# 运行时加载 Runtime

源码目录：`src/extensions/runtime/` · 类 2 个 · 函数 13 个 · 常量/变量 11 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.Dialog](#ccdialog) | `cc.Layer` | — |
| [cc.LoaderLayer](#ccloaderlayer) | `cc.Layer` | — |

## `cc.Dialog`

> 继承自 `cc.Layer` · 定义于 `src/extensions/runtime/CCLoaderLayer.js`

**构造函数**：new cc.Dialog()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(config?: `any`) → `any` | — |
| initView() → `any` | — |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| setConfig(config: `any`) → `any` | — |

## `cc.LoaderLayer`

> 继承自 `cc.Layer` · 定义于 `src/extensions/runtime/CCLoaderLayer.js`

**构造函数**：new cc.LoaderLayer()

**方法**

| 签名 | 说明 |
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

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.Dialog._clearDialog() → `any`` | — |
| `cc.Dialog._initData() → `any`` | — |
| `cc.Dialog.setConfig() → `any`` | — |
| `cc.Dialog.setUseDefaultSource() → `any`` | — |
| `cc.Dialog.show() → `any`` | — |
| `cc.LoaderLayer._initData() → `any`` | — |
| `cc.LoaderLayer.preload() → `any`` | — |
| `cc.LoaderLayer.setConfig() → `any`` | — |
| `cc.LoaderLayer.setUseDefaultSource() → `any`` | — |
| `cc._NetworkErrorDialog() → `any`` | — |
| `cc._NetworkErrorDialog._setConfig() → `any`` | — |
| `cc._NetworkErrorDialog._show() → `any`` | — |
| `cc.runtime.setOption() → `any`` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.Dialog._defaultConfig` | `any` | — |
| `cc.Dialog._dialog` | `cc.Dialog` | — |
| `cc.Dialog._useDefaultSource` | `boolean` | — |
| `cc.LoaderLayer._config` | `any` | — |
| `cc.LoaderLayer._isDefaultProgress` | `boolean` | — |
| `cc.LoaderLayer._useDefaultSource` | `boolean` | — |
| `cc.LoaderLayer.groups` | `any` | — |
| `cc._NetworkErrorDialog._config` | `any` | — |
| `cc.network` | `{} \| * \| cc.network` | network status constants used by the loader layer |
| `cc.network.preloadstatus` | `any` | — |
| `cc.network.type` | `any` | — |
