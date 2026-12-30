# 输入框 EditBox

源码目录：`src/extensions/editbox/` · 类 2 个 · 函数 3 个 · 常量/变量 17 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.EditBox](#cceditbox) | `cc.Node` | cc.EditBox is a brief Class for edit box. |
| [cc.EditBoxDelegate](#cceditboxdelegate) | `cc.Class` | — |

## `cc.EditBox`

cc.EditBox is a brief Class for edit box.

> 继承自 `cc.Node` · 定义于 `src/extensions/editbox/CCEditBox.js`

**构造函数**：new cc.EditBox()

**属性**

| 签名 | 说明 |
| --- | --- |
| delegate: `any` | Delegate of edit box |
| font: `string` | Config font of edit box |
| fontColor: `cc.Color` | Config font color of edit box |
| fontName: `string` | Config font name of edit box |
| fontSize: `number` | Config font size of edit box |
| inputFlag: `number` | Input flag of edit box, one of the EditBoxInputFlag constants. e.g.cc.EDITBOX_INPUT_FLAG_PASSWORD |
| inputMode: `number` | Input mode of the edit box. Value should be one of the EditBoxInputMode constants. |
| maxLength: `string` | Max length of the content string |
| placeHolder: `string` | Place holder of edit box |
| placeHolderFont: `string` | Config font of place holder |
| placeHolderFontColor: `cc.Color` | Config font color of place holder |
| placeHolderFontName: `string` | Config font name of place holder |
| placeHolderFontSize: `number` | Config font size of place holder |
| placeholder: `string` | — |
| placeholderFont: `any` | — |
| placeholderFontColor: `any` | — |
| placeholderFontName: `any` | — |
| placeholderFontSize: `any` | — |
| returnType: `number` | Return type of edit box, value should be one of the KeyboardReturnType constants. |
| string: `string` | Content string of edit box |

**方法**

| 签名 | 说明 |
| --- | --- |
| cleanup() → `any` | — |
| createDomElementIfNeeded() → `any` | — |
| ctor(size?: `any`, normal9SpriteBg?: `any`, press9SpriteBg?: `any`, disabled9SpriteBg?: `any`) → `any` | constructor of cc.EditBox |
| getBackgroundSprite() → `any` | — |
| getMaxLength() → `number` | Gets the maximum input length of the edit box. |
| getPlaceHolder() → `string` | Gets the text in the edit box that acts as a placeholder when an |
| getString() → `string` | Gets the input string of the edit box. |
| getTabIndex() → `any` | — |
| initWithBackgroundColor(size: `cc.Size`, bgColor: `cc.color`) → `any` | — |
| initWithSizeAndBackgroundSprite(size: `cc.Size`, normal9SpriteBg: `cc.Color \| cc.Scale9Sprite`) → `any` | Init edit box with specified size. |
| isFocused() → `any` | — |
| setContentSize(width?: `any`, height?: `any`) → `any` | — |
| setDelegate(delegate: `cc.EditBoxDelegate`) → `any` | Sets the delegate for edit box. |
| setFocus() → `any` | — |
| setFont(fontName: `string`, fontSize: `number`) → `any` | Sets the font. |
| setFontColor(color: `cc.Color`) → `any` | Sets the font color of the widget's text. |
| setFontName(fontName: `string`) → `any` | Sets fontName |
| setFontSize(fontSize: `number`) → `any` | Sets fontSize |
| setInputFlag(inputFlag: `number`) → `any` | Sets the input flags that are to be applied to the edit box. |
| setInputMode(inputMode: `number`) → `any` | Sets the input mode of the edit box. |
| setLineHeight(lineHeight: `any`) → `any` | — |
| setMaxLength(maxLength: `number`) → `any` | Sets the maximum input length of the edit box. |
| setPlaceHolder(text: `string`) → `any` | Sets a text in the edit box that acts as a placeholder when an edit box is empty. |
| setPlaceholderFont(fontName: `string`, fontSize: `number`) → `any` | Sets the placeholder's font. |
| setPlaceholderFontColor(color: `cc.Color`) → `any` | Sets the font color of the placeholder text when the edit box is empty. |
| setPlaceholderFontName(fontName: `string`) → `any` | Sets the placeholder's fontName. |
| setPlaceholderFontSize(fontSize: `number`) → `any` | Sets the placeholder's fontSize. |
| setReturnType(returnType: `number`) → `any` | Sets the return type that are to be applied to the edit box. |
| setString(text: `string`) → `any` | Sets the text entered in the edit box. |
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
| editBoxEditingDidBegin(sender: `cc.EditBox`) → `any` | This method is called when an edit box gains focus after keyboard is shown. |
| editBoxEditingDidEnd(sender: `cc.EditBox`) → `any` | This method is called when an edit box loses focus after keyboard is hidden. |
| editBoxReturn(sender: `cc.EditBox`) → `any` | This method is called when the return button was pressed. |
| editBoxTextChanged(sender: `cc.EditBox`, text: `string`) → `any` | This method is called when the edit box text was changed. |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.EditBox.CanvasRenderCmd() → `any`` | — |
| `cc.EditBox.WebGLRenderCmd() → `any`` | — |
| `cc.EditBox.create(size: `cc.Size`, normal9SpriteBg: `cc.Scale9Sprite`, press9SpriteBg?: `cc.Scale9Sprite`, disabled9SpriteBg?: `cc.Scale9Sprite`) → `cc.EditBox`` | create a edit box with size and background-color or **已弃用**：since v3.0, please use new cc.EditBox(size, normal9SpriteBg, press9SpriteBg, disabled9SpriteBg) instead |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.EDITBOX_INPUT_FLAG_INITIAL_CAPS_ALL_CHARACTERS` | `number` | Capitalize all characters automatically. |
| `cc.EDITBOX_INPUT_FLAG_INITIAL_CAPS_SENTENCE` | `number` | This flag is a hint to the implementation that during text editing, |
| `cc.EDITBOX_INPUT_FLAG_INITIAL_CAPS_WORD` | `number` | This flag is a hint to the implementation that during text editing, |
| `cc.EDITBOX_INPUT_FLAG_PASSWORD` | `number` | Indicates that the text entered is confidential data that should be |
| `cc.EDITBOX_INPUT_FLAG_SENSITIVE` | `number` | Indicates that the text entered is sensitive data that the |
| `cc.EDITBOX_INPUT_MODE_ANY` | `number` | The EditBoxInputMode defines the type of text that the user is allowed \* to enter. |
| `cc.EDITBOX_INPUT_MODE_DECIMAL` | `number` | The user is allowed to enter a real number value. |
| `cc.EDITBOX_INPUT_MODE_EMAILADDR` | `number` | The user is allowed to enter an e-mail address. |
| `cc.EDITBOX_INPUT_MODE_NUMERIC` | `number` | The user is allowed to enter an integer value. |
| `cc.EDITBOX_INPUT_MODE_PHONENUMBER` | `number` | The user is allowed to enter a phone number. |
| `cc.EDITBOX_INPUT_MODE_SINGLELINE` | `number` | The user is allowed to enter any text, except for line breaks. |
| `cc.EDITBOX_INPUT_MODE_URL` | `number` | The user is allowed to enter a URL. |
| `cc.KEYBOARD_RETURNTYPE_DEFAULT` | `number` | — |
| `cc.KEYBOARD_RETURNTYPE_DONE` | `number` | — |
| `cc.KEYBOARD_RETURNTYPE_GO` | `number` | — |
| `cc.KEYBOARD_RETURNTYPE_SEARCH` | `number` | — |
| `cc.KEYBOARD_RETURNTYPE_SEND` | `number` | — |
