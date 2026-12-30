# Text Input

Source: `src/cocos2d/text-input/` · classes 6 · functions 2 · constants / vars 0

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.IMEDelegate](#ccimedelegate) | `cc.Class` | Input method editor delegate. |
| [cc.imeDispatcher](#ccimedispatcher) | `—` | — |
| [cc.IMEDispatcher](#ccimedispatcher) | `—` | cc.imeDispatcher is a singleton object which manage input message dispatching. |
| [cc.IMEDispatcher.Impl](#ccimedispatcherimpl) | `cc.Class` | Create the cc.IMEDispatcher.Imp Object. |
| [cc.TextFieldDelegate](#cctextfielddelegate) | `cc.Class` | Text field delegate |
| [cc.TextFieldTTF](#cctextfieldttf) | `cc.LabelTTF` | A simple text input field with TTF font. |

## `cc.IMEDelegate`

Input method editor delegate.

> Inherits from `cc.Class` · Defined in `src/cocos2d/text-input/CCIMEDispatcher.js`

**Constructor**:new cc.IMEDelegate()

**Methods**

| Signature | Description |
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

## `cc.imeDispatcher`

> Defined in `src/cocos2d/text-input/CCIMEDispatcher.js`

**Constructor**:new cc.imeDispatcher()

**Methods**

| Signature | Description |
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

## `cc.IMEDispatcher`

cc.imeDispatcher is a singleton object which manage input message dispatching.

> Defined in `src/cocos2d/text-input/CCIMEDispatcher.js`

**Constructor**:new cc.IMEDispatcher()

**Methods**

| Signature | Description |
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

> Inherits from `cc.Class` · Defined in `src/cocos2d/text-input/CCIMEDispatcher.js`

**Constructor**:new cc.IMEDispatcher.Impl()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| findDelegate(delegate: `cc.IMEDelegate`) → `number \| Null` | Find delegate |

## `cc.TextFieldDelegate`

Text field delegate

> Inherits from `cc.Class` · Defined in `src/cocos2d/text-input/CCTextFieldTTF.js`

**Constructor**:new cc.TextFieldDelegate()

**Methods**

| Signature | Description |
| --- | --- |
| onDraw(sender: `cc.TextFieldTTF`) → `boolean` | If doesn't want draw sender as default, return true. |
| onTextFieldAttachWithIME(sender: `cc.TextFieldTTF`) → `boolean` | If the sender doesn't want to attach with IME, return true; |
| onTextFieldDeleteBackward(sender: `cc.TextFieldTTF`, delText: `string`, len: `number`) → `boolean` | If the sender doesn't want to delete the delText, return true; |
| onTextFieldDetachWithIME(sender: `cc.TextFieldTTF`) → `boolean` | If the sender doesn't want to detach with IME, return true; |
| onTextFieldInsertText(sender: `cc.TextFieldTTF`, text: `string`, len: `number`) → `boolean` | If the sender doesn't want to insert the text, return true; |

## `cc.TextFieldTTF`

A simple text input field with TTF font.

> Inherits from `cc.LabelTTF` · Defined in `src/cocos2d/text-input/CCTextFieldTTF.js`

**Constructor**:new cc.TextFieldTTF(placeholder: `string`, dimensions: `cc.Size`, alignment: `number`, fontName: `string`, fontSize: `number`)

**Properties**

| Signature | Description |
| --- | --- |
| charCount: `number` | Characators count |
| colorSpaceHolder: `cc.Color` | — |
| delegate: `cc.Node` | Delegate |
| placeHolder: `string` | Place holder for the field |

**Methods**

| Signature | Description |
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

## Global Functions

| Signature | Description |
| --- | --- |
| cc.IMEKeyboardNotificationInfo(begin: `cc.Rect`, end: `cc.Rect`, duration: `number`) → `any` | IME Keyboard Notification Info structure |
| cc.TextFieldTTF.create(placeholder: `string`, dimensions: `cc.Size`, alignment: `number`, fontName: `string`, fontSize: `number`) → `cc.TextFieldTTF \| Null` | Please use new TextFieldTTF instead. **Deprecated**:since v3.0 Please use new TextFieldTTF instead. |
