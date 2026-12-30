# EditBox

Source: `src/extensions/editbox/` · classes 2 · functions 3 · constants / vars 17

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.EditBox](#cceditbox) | `cc.Node` | cc.EditBox is a brief Class for edit box. |
| [cc.EditBoxDelegate](#cceditboxdelegate) | `cc.Class` | — |

## `cc.EditBox`

cc.EditBox is a brief Class for edit box.

> Inherits from `cc.Node` · Defined in `src/extensions/editbox/CCEditBox.js`

**Constructor**:new cc.EditBox()

**Properties**

| Signature | Description |
| --- | --- |
| delegate: `any` | Delegate of edit box |
| font: `string` | Config font of edit box |
| fontColor: `cc.Color` | Config font color of edit box |
| fontName: `string` | Config font name of edit box |
| fontSize: `number` | Config font size of edit box |
| inputFlag: `number` | Input flag of edit box, one of the EditBoxInputFlag constants. e.g.cc.EDITBOX_INPUT_FLAG_PASSWORD |
| inputMode: `number` | Input mode of the edit box. Value should be one of the EditBoxInputMode constants. |
| maxLength: `string` | Max length of the content string |
| placeholder: `string` | — |
| placeHolder: `string` | Place holder of edit box |
| placeholderFont: `any` | — |
| placeHolderFont: `string` | Config font of place holder |
| placeholderFontColor: `any` | — |
| placeHolderFontColor: `cc.Color` | Config font color of place holder |
| placeholderFontName: `any` | — |
| placeHolderFontName: `string` | Config font name of place holder |
| placeholderFontSize: `any` | — |
| placeHolderFontSize: `number` | Config font size of place holder |
| returnType: `number` | Return type of edit box, value should be one of the KeyboardReturnType constants. |
| string: `string` | Content string of edit box |

**Methods**

| Signature | Description |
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

> Inherits from `cc.Class` · Defined in `src/extensions/editbox/CCEditBox.js`

**Constructor**:new cc.EditBoxDelegate()

**Methods**

| Signature | Description |
| --- | --- |
| editBoxEditingDidBegin(sender: `cc.EditBox`) → `any` | This method is called when an edit box gains focus after keyboard is shown. |
| editBoxEditingDidEnd(sender: `cc.EditBox`) → `any` | This method is called when an edit box loses focus after keyboard is hidden. |
| editBoxReturn(sender: `cc.EditBox`) → `any` | This method is called when the return button was pressed. |
| editBoxTextChanged(sender: `cc.EditBox`, text: `string`) → `any` | This method is called when the edit box text was changed. |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.EditBox.CanvasRenderCmd() → `any` | — |
| cc.EditBox.create(size: `cc.Size`, normal9SpriteBg: `cc.Scale9Sprite`, press9SpriteBg?: `cc.Scale9Sprite`, disabled9SpriteBg?: `cc.Scale9Sprite`) → `cc.EditBox` | create a edit box with size and background-color or **Deprecated**:since v3.0, please use new cc.EditBox(size, normal9SpriteBg, press9SpriteBg, disabled9SpriteBg) instead |
| cc.EditBox.WebGLRenderCmd() → `any` | — |

## Constants & Variables

| Name | Type | Description |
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
