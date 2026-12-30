# 输入框 EditBox

源码目录：`src/extensions/editbox/` · 类 2 · 函数 3 · 常量/变量 17

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.EditBox](#cceditbox) | `cc.Node` | cc.EditBox 是一个简单的编辑框类。 |
| [cc.EditBoxDelegate](#cceditboxdelegate) | `cc.Class` | — |

## `cc.EditBox`

cc.EditBox 是一个简单的编辑框类。

> 继承自 `cc.Node` · 定义于 `src/extensions/editbox/CCEditBox.js`

**构造函数**：new cc.EditBox()

**属性**

| 签名 | 说明 |
| --- | --- |
| delegate: `any` | 编辑框的委托 |
| font: `string` | 配置编辑框字体 |
| fontColor: `cc.Color` | 配置编辑框的字体颜色 |
| fontName: `string` | 配置编辑框的字体名称 |
| fontSize: `number` | 配置编辑框的字体大小 |
| inputFlag: `number` | 编辑框的输入标志，EditBoxInputFlag 常量之一。例如 cc.EDITBOX_INPUT_FLAG_PASSWORD |
| inputMode: `number` | 编辑框的输入模式。值应该是 EditBoxInputMode 常量之一。 |
| maxLength: `string` | 内容字符串的最大长度 |
| placeholder: `string` | — |
| placeHolder: `string` | 编辑框占位符 |
| placeholderFont: `any` | — |
| placeHolderFont: `string` | 配置占位符的字体 |
| placeholderFontColor: `any` | — |
| placeHolderFontColor: `cc.Color` | 配置占位符的字体颜色 |
| placeholderFontName: `any` | — |
| placeHolderFontName: `string` | 配置占位符的字体名称 |
| placeholderFontSize: `any` | — |
| placeHolderFontSize: `number` | 配置占位符的字体大小 |
| returnType: `number` | 编辑框的返回类型，值应为 KeyboardReturnType 常量之一。 |
| string: `string` | 编辑框内容字符串 |

**方法**

| 签名 | 说明 |
| --- | --- |
| cleanup() → `any` | — |
| createDomElementIfNeeded() → `any` | — |
| ctor(size?: `any`, normal9SpriteBg?: `any`, press9SpriteBg?: `any`, disabled9SpriteBg?: `any`) → `any` | cc.EditBox 的构造函数 |
| getBackgroundSprite() → `any` | — |
| getMaxLength() → `number` | 获取编辑框的最大输入长度。 |
| getPlaceHolder() → `string` | 获取编辑框中的文本，该文本充当占位符 |
| getString() → `string` | 获取编辑框的输入字符串。 |
| getTabIndex() → `any` | — |
| initWithBackgroundColor(size: `cc.Size`, bgColor: `cc.color`) → `any` | — |
| initWithSizeAndBackgroundSprite(size: `cc.Size`, normal9SpriteBg: `cc.Color \| cc.Scale9Sprite`) → `any` | 初始化具有指定大小的编辑框。 |
| isFocused() → `any` | — |
| setContentSize(width?: `any`, height?: `any`) → `any` | — |
| setDelegate(delegate: `cc.EditBoxDelegate`) → `any` | 设置编辑框的委托。 |
| setFocus() → `any` | — |
| setFont(fontName: `string`, fontSize: `number`) → `any` | 设置字体。 |
| setFontColor(color: `cc.Color`) → `any` | 设置小部件文本的字体颜色。 |
| setFontName(fontName: `string`) → `any` | 设置字体名称 |
| setFontSize(fontSize: `number`) → `any` | 设置字体大小 |
| setInputFlag(inputFlag: `number`) → `any` | 设置要应用于编辑框的输入标志。 |
| setInputMode(inputMode: `number`) → `any` | 设置编辑框的输入模式。 |
| setLineHeight(lineHeight: `any`) → `any` | — |
| setMaxLength(maxLength: `number`) → `any` | 设置编辑框的最大输入长度。 |
| setPlaceHolder(text: `string`) → `any` | 在编辑框中设置文本，当编辑框为空时，该文本充当占位符。 |
| setPlaceholderFont(fontName: `string`, fontSize: `number`) → `any` | 设置占位符的字体。 |
| setPlaceholderFontColor(color: `cc.Color`) → `any` | 设置编辑框为空时占位符文本的字体颜色。 |
| setPlaceholderFontName(fontName: `string`) → `any` | 设置占位符的字体名称。 |
| setPlaceholderFontSize(fontSize: `number`) → `any` | 设置占位符的字体大小。 |
| setReturnType(returnType: `number`) → `any` | 设置要应用于编辑框的返回类型。 |
| setString(text: `string`) → `any` | 设置在编辑框中输入的文本。 |
| setTabIndex(index: `any`) → `any` | — |
| setTouchEnabled(enable: `any`) → `any` | — |
| setVisible(visible?: `any`) → `any` | — |
| stayOnTop(flag: `any`) → `any` | — |

## `cc.EditBoxDelegate`

> 继承自 `cc.Class` · 定义于 `src/extensions/editbox/CCEditBox.js`

**构造函数**：new cc.EditBoxDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| editBoxEditingDidBegin(sender: `cc.EditBox`) → `any` | 当显示键盘后编辑框获得焦点时调用此方法。 |
| editBoxEditingDidEnd(sender: `cc.EditBox`) → `any` | 当键盘隐藏后编辑框失去焦点时调用此方法。 |
| editBoxReturn(sender: `cc.EditBox`) → `any` | 当按下返回按钮时调用此方法。 |
| editBoxTextChanged(sender: `cc.EditBox`, text: `string`) → `any` | 当编辑框文本更改时调用此方法。 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.EditBox.CanvasRenderCmd() → `any` | — |
| cc.EditBox.create(size: `cc.Size`, normal9SpriteBg: `cc.Scale9Sprite`, press9SpriteBg?: `cc.Scale9Sprite`, disabled9SpriteBg?: `cc.Scale9Sprite`) → `cc.EditBox` | 创建一个具有大小和背景颜色的编辑框或 **已弃用**：从 v3.0 开始，请使用 new cc.EditBox(size, normal9SpriteBg, press9SpriteBg,disabled9SpriteBg) 代替 |
| cc.EditBox.WebGLRenderCmd() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.EDITBOX_INPUT_FLAG_INITIAL_CAPS_ALL_CHARACTERS` | `number` | 自动将所有字符大写。 |
| `cc.EDITBOX_INPUT_FLAG_INITIAL_CAPS_SENTENCE` | `number` | 该标志是在文本编辑期间实现的提示， |
| `cc.EDITBOX_INPUT_FLAG_INITIAL_CAPS_WORD` | `number` | 该标志是在文本编辑期间实现的提示， |
| `cc.EDITBOX_INPUT_FLAG_PASSWORD` | `number` | 表示输入的文本是机密数据，应 |
| `cc.EDITBOX_INPUT_FLAG_SENSITIVE` | `number` | 表明输入的文本是敏感数据， |
| `cc.EDITBOX_INPUT_MODE_ANY` | `number` | EditBoxInputMode 定义允许用户输入的文本类型。 |
| `cc.EDITBOX_INPUT_MODE_DECIMAL` | `number` | 允许用户输入实数值。 |
| `cc.EDITBOX_INPUT_MODE_EMAILADDR` | `number` | 允许用户输入电子邮件地址。 |
| `cc.EDITBOX_INPUT_MODE_NUMERIC` | `number` | 允许用户输入整数值。 |
| `cc.EDITBOX_INPUT_MODE_PHONENUMBER` | `number` | 允许用户输入电话号码。 |
| `cc.EDITBOX_INPUT_MODE_SINGLELINE` | `number` | 允许用户输入除换行符之外的任何文本。 |
| `cc.EDITBOX_INPUT_MODE_URL` | `number` | 允许用户输入 URL。 |
| `cc.KEYBOARD_RETURNTYPE_DEFAULT` | `number` | — |
| `cc.KEYBOARD_RETURNTYPE_DONE` | `number` | — |
| `cc.KEYBOARD_RETURNTYPE_GO` | `number` | — |
| `cc.KEYBOARD_RETURNTYPE_SEARCH` | `number` | — |
| `cc.KEYBOARD_RETURNTYPE_SEND` | `number` | — |
