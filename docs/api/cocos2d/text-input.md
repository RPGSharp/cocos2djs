# 文本输入 Text Input

源码目录：`src/cocos2d/text-input/` · 类 6 个 · 函数 2 个 · 常量/变量 0 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.IMEDelegate](#ccimedelegate) | `cc.Class` | Input method editor delegate. |
| [cc.IMEDispatcher](#ccimedispatcher) | `—` | cc.imeDispatcher is a singleton object which manage input message dispatching. |
| [cc.IMEDispatcher.Impl](#ccimedispatcherimpl) | `cc.Class` | Create the cc.IMEDispatcher.Imp Object. |
| [cc.TextFieldDelegate](#cctextfielddelegate) | `cc.Class` | Text field delegate |
| [cc.TextFieldTTF](#cctextfieldttf) | `cc.LabelTTF` | A simple text input field with TTF font. |
| [cc.imeDispatcher](#ccimedispatcher) | `—` | — |

## `cc.IMEDelegate`

Input method editor delegate.

> 继承自 `cc.Class` · 定义于 `src/cocos2d/text-input/CCIMEDispatcher.js`

**构造函数**：new cc.IMEDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| attachWithIME() → `boolean` | Remove delegate |
| canAttachWithIME() → `boolean` | Decide the delegate instance is ready for receive ime message or not. |
| canDetachWithIME() → `boolean` | Decide the delegate instance can stop receive ime message or not. |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| deleteBackward() → `any` | Called by CCIMEDispatcher when user clicked the backward key. |
| detachWithIME() → `boolean` | Detach with IME |
| didAttachWithIME() → `any` | When the delegate detach with IME, this method call by CCIMEDispatcher. |
| didDetachWithIME() → `any` | When the delegate detach with IME, this method call by CCIMEDispatcher. |
| getContentText() → `string` | Called by CCIMEDispatcher for get text which delegate already has. |
| insertText(text: `any`, len: `any`) → `any` | Called by CCIMEDispatcher when some text input from IME. |
| keyboardDidHide(info: `any`) → `any` | — |
| keyboardDidShow(info: `any`) → `any` | — |
| keyboardWillHide(info: `any`) → `any` | — |
| keyboardWillShow(info: `any`) → `any` | — |
| removeDelegate() → `any` | Remove delegate |

## `cc.IMEDispatcher`

cc.imeDispatcher is a singleton object which manage input message dispatching.

> 定义于 `src/cocos2d/text-input/CCIMEDispatcher.js`

**构造函数**：new cc.IMEDispatcher()

**方法**

| 签名 | 说明 |
| --- | --- |
| addDelegate(delegate: `any`) → `any` | — |
| attachDelegateWithIME(delegate: `any`) → `any` | — |
| ctor() → `any` | — |
| detachDelegateWithIME(delegate: `any`) → `any` | — |
| dispatchDeleteBackward() → `any` | — |
| dispatchInsertText(text: `any`, len: `any`) → `any` | — |
| dispatchKeyboardDidHide(info: `any`) → `any` | — |
| dispatchKeyboardDidShow(info: `any`) → `any` | — |
| dispatchKeyboardWillHide(info: `any`) → `any` | — |
| dispatchKeyboardWillShow(info: `any`) → `any` | — |
| getContentText() → `any` | — |
| init() → `any` | — |
| processKeycode(keyCode: `any`) → `any` | — |
| removeDelegate(delegate: `any`) → `any` | — |

## `cc.IMEDispatcher.Impl`

Create the cc.IMEDispatcher.Imp Object.

> 继承自 `cc.Class` · 定义于 `src/cocos2d/text-input/CCIMEDispatcher.js`

**构造函数**：new cc.IMEDispatcher.Impl()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| findDelegate(delegate: `cc.IMEDelegate`) → `number \| Null` | Find delegate |

## `cc.TextFieldDelegate`

Text field delegate

> 继承自 `cc.Class` · 定义于 `src/cocos2d/text-input/CCTextFieldTTF.js`

**构造函数**：new cc.TextFieldDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| onDraw(sender: `cc.TextFieldTTF`) → `boolean` | If doesn't want draw sender as default, return true. |
| onTextFieldAttachWithIME(sender: `cc.TextFieldTTF`) → `boolean` | If the sender doesn't want to attach with IME, return true; |
| onTextFieldDeleteBackward(sender: `cc.TextFieldTTF`, delText: `string`, len: `number`) → `boolean` | If the sender doesn't want to delete the delText, return true; |
| onTextFieldDetachWithIME(sender: `cc.TextFieldTTF`) → `boolean` | If the sender doesn't want to detach with IME, return true; |
| onTextFieldInsertText(sender: `cc.TextFieldTTF`, text: `string`, len: `number`) → `boolean` | If the sender doesn't want to insert the text, return true; |

## `cc.TextFieldTTF`

A simple text input field with TTF font.

> 继承自 `cc.LabelTTF` · 定义于 `src/cocos2d/text-input/CCTextFieldTTF.js`

**构造函数**：new cc.TextFieldTTF(placeholder: `string`, dimensions: `cc.Size`, alignment: `number`, fontName: `string`, fontSize: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| charCount: `number` | Characators count |
| colorSpaceHolder: `cc.Color` | — |
| delegate: `cc.Node` | Delegate |
| placeHolder: `string` | Place holder for the field |

**方法**

| 签名 | 说明 |
| --- | --- |
| attachWithIME() → `boolean` | Open keyboard and receive input text. |
| canAttachWithIME() → `boolean` | Return whether to allow attach with IME. |
| canDetachWithIME() → `boolean` | Return whether to allow detach with IME. |
| ctor(placeholder?: `any`, dimensions?: `any`, alignment?: `any`, fontName?: `any`, fontSize?: `any`) → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| deleteBackward() → `any` | Delete backward |
| detachWithIME() → `boolean` | End text input and close keyboard. |
| didAttachWithIME() → `any` | When the delegate detach with IME, this method call by CCIMEDispatcher. |
| didDetachWithIME() → `any` | When the delegate detach with IME, this method call by CCIMEDispatcher. |
| draw(ctx: `CanvasRenderingContext2D \| WebGLRenderingContext`) → `any` | Render function using the canvas 2d context or WebGL context, internal usage only, please do not call this function. |
| getCharCount() → `number` | Gets the char count. |
| getColorSpaceHolder() → `cc.Color` | Returns the color of space holder. |
| getContentText() → `string` | Gets the input text. |
| getDelegate() → `cc.Node` | Gets the delegate. |
| getPlaceHolder() → `string` | Gets the place holder. |
| getString() → `string` | Gets the string |
| getTipMessage() → `string` | Gets the input tip message to show on mobile browser. (mobile Web only) |
| initWithPlaceHolder(placeholder: `string`, dimensions: `cc.Size`, alignment: `number`, fontName: `string`, fontSize: `number`) → `boolean` | Initializes the cc.TextFieldTTF with a font name, alignment, dimension and font size |
| insertText(text: `string`, len: `number`) → `any` | Append the text. |
| keyboardDidHide(info: `any`) → `any` | — |
| keyboardDidShow(info: `any`) → `any` | — |
| keyboardWillHide(info: `any`) → `any` | — |
| keyboardWillShow(info: `any`) → `any` | — |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| removeDelegate() → `any` | Remove delegate |
| setColorSpaceHolder(value: `cc.Color`) → `any` | Sets the color of space holder. |
| setDelegate(value: `cc.Node`) → `any` | Set the delegate. |
| setPlaceHolder(text: `string`) → `any` | Set the place holder. |
| setString(text: `string`) → `any` | Input text property |
| setTextColor(textColor: `cc.Color`) → `any` | Sets the color of cc.TextFieldTTF's text. |
| setTipMessage(tipMessage: `string`) → `any` | Sets the input tip message to show on mobile browser. (mobile Web only) |

## `cc.imeDispatcher`

> 定义于 `src/cocos2d/text-input/CCIMEDispatcher.js`

**构造函数**：new cc.imeDispatcher()

**方法**

| 签名 | 说明 |
| --- | --- |
| addDelegate(delegate: `cc.IMEDelegate`) → `any` | Add delegate to concern ime msg |
| attachDelegateWithIME(delegate: `cc.IMEDelegate`) → `boolean` | Attach the pDeleate with ime. |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| detachDelegateWithIME(delegate: `cc.IMEDelegate`) → `boolean` | Detach the pDeleate with ime. |
| dispatchDeleteBackward() → `any` | Dispatch the delete backward operation |
| dispatchInsertText(text: `string`, len: `number`) → `any` | Dispatch the input text from ime |
| dispatchKeyboardDidHide(info: `cc.IMEKeyboardNotificationInfo`) → `any` | Dispatch keyboard notification |
| dispatchKeyboardDidShow(info: `cc.IMEKeyboardNotificationInfo`) → `any` | Dispatch keyboard notification |
| dispatchKeyboardWillHide(info: `cc.IMEKeyboardNotificationInfo`) → `any` | Dispatch keyboard notification |
| dispatchKeyboardWillShow(info: `cc.IMEKeyboardNotificationInfo`) → `any` | Dispatch keyboard notification |
| getContentText() → `string` | Get the content text, which current CCIMEDelegate which attached with IME has. |
| init() → `any` | — |
| processKeycode(keyCode: `number`) → `any` | Process keydown's keycode |
| removeDelegate(delegate: `cc.IMEDelegate`) → `any` | Remove the delegate from the delegates who concern ime msg |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.IMEKeyboardNotificationInfo(begin: `cc.Rect`, end: `cc.Rect`, duration: `number`) → `any`` | IME Keyboard Notification Info structure |
| `cc.TextFieldTTF.create(placeholder: `string`, dimensions: `cc.Size`, alignment: `number`, fontName: `string`, fontSize: `number`) → `cc.TextFieldTTF \| Null`` | Please use new TextFieldTTF instead. **已弃用**：since v3.0 Please use new TextFieldTTF instead. |
