# 文本输入 Text Input

源码目录：`src/cocos2d/text-input/` · 类 6 · 函数 2 · 常量/变量 0

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.IMEDelegate](#ccimedelegate) | `cc.Class` | 输入法编辑器委托。 |
| [cc.imeDispatcher](#ccimedispatcher) | `—` | — |
| [cc.IMEDispatcher](#ccimedispatcher) | `—` | cc.imeDispatcher 是一个管理输入消息调度的单例对象。 |
| [cc.IMEDispatcher.Impl](#ccimedispatcherimpl) | `cc.Class` | 创建 cc.IMEDispatcher.Imp 对象。 |
| [cc.TextFieldDelegate](#cctextfielddelegate) | `cc.Class` | 文本字段委托 |
| [cc.TextFieldTTF](#cctextfieldttf) | `cc.LabelTTF` | 一个带有 TTF 字体的简单文本输入字段。 |

## `cc.IMEDelegate`

输入法编辑器委托。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/text-input/CCIMEDispatcher.js`

**构造函数**：new cc.IMEDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| attachWithIME() → `boolean` | 删除委托 |
| canAttachWithIME() → `boolean` | 决定委托实例是否准备好接收 ime 消息。 |
| canDetachWithIME() → `boolean` | 决定委托实例是否可以停止接收 ime 消息。 |
| ctor() → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| deleteBackward() → `any` | 当用户单击后退键时由 CCIMEDispatcher 调用。 |
| detachWithIME() → `boolean` | 使用 IME 分离 |
| didAttachWithIME() → `any` | 当委托与 IME 分离时，此方法由 CCIMEDispatcher 调用。 |
| didDetachWithIME() → `any` | 当委托与 IME 分离时，此方法由 CCIMEDispatcher 调用。 |
| getContentText() → `string` | 由 CCIMEDispatcher 调用以获取委托已有的文本。 |
| insertText(text: `any`, len: `any`) → `any` | 当从 IME 输入一些文本时由 CCIMEDispatcher 调用。 |
| keyboardDidHide(info: `any`) → `any` | — |
| keyboardDidShow(info: `any`) → `any` | — |
| keyboardWillHide(info: `any`) → `any` | — |
| keyboardWillShow(info: `any`) → `any` | — |
| removeDelegate() → `any` | 删除委托 |

## `cc.imeDispatcher`

> 定义于 `src/cocos2d/text-input/CCIMEDispatcher.js`

**构造函数**：new cc.imeDispatcher()

**方法**

| 签名 | 说明 |
| --- | --- |
| addDelegate(delegate: `cc.IMEDelegate`) → `any` | 添加代表关注 ime 消息 |
| attachDelegateWithIME(delegate: `cc.IMEDelegate`) → `boolean` | 使用 ime 附加 pDeleate。 |
| ctor() → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| detachDelegateWithIME(delegate: `cc.IMEDelegate`) → `boolean` | 使用 ime 分离 pDeleate。 |
| dispatchDeleteBackward() → `any` | 调度向后删除事件 |
| dispatchInsertText(text: `string`, len: `number`) → `any` | 从 ime 发送输入文本 |
| dispatchKeyboardDidHide(info: `cc.IMEKeyboardNotificationInfo`) → `any` | 发送键盘通知 |
| dispatchKeyboardDidShow(info: `cc.IMEKeyboardNotificationInfo`) → `any` | 发送键盘通知 |
| dispatchKeyboardWillHide(info: `cc.IMEKeyboardNotificationInfo`) → `any` | 发送键盘通知 |
| dispatchKeyboardWillShow(info: `cc.IMEKeyboardNotificationInfo`) → `any` | 发送键盘通知 |
| getContentText() → `string` | 获取当前IME附带的CCIMEDelegate的内容文本。 |
| init() → `any` | — |
| processKeycode(keyCode: `number`) → `any` | 处理 keydown 的键码 |
| removeDelegate(delegate: `cc.IMEDelegate`) → `any` | 从关注 ime msg 的代表中删除该代表 |

## `cc.IMEDispatcher`

cc.imeDispatcher 是一个管理输入消息调度的单例对象。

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

创建 cc.IMEDispatcher.Imp 对象。

> 继承自 `cc.Class` · 定义于 `src/cocos2d/text-input/CCIMEDispatcher.js`

**构造函数**：new cc.IMEDispatcher.Impl()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| findDelegate(delegate: `cc.IMEDelegate`) → `number \| Null` | 寻找代表 |

## `cc.TextFieldDelegate`

文本字段委托

> 继承自 `cc.Class` · 定义于 `src/cocos2d/text-input/CCTextFieldTTF.js`

**构造函数**：new cc.TextFieldDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| onDraw(sender: `cc.TextFieldTTF`) → `boolean` | 如果不想将绘制发送者作为默认值，则返回 true。 |
| onTextFieldAttachWithIME(sender: `cc.TextFieldTTF`) → `boolean` | 如果发送者不想附加IME，则返回true； |
| onTextFieldDeleteBackward(sender: `cc.TextFieldTTF`, delText: `string`, len: `number`) → `boolean` | 如果发送者不想删除delText，则返回true； |
| onTextFieldDetachWithIME(sender: `cc.TextFieldTTF`) → `boolean` | 如果发送者不想与 IME 分离，则返回 true； |
| onTextFieldInsertText(sender: `cc.TextFieldTTF`, text: `string`, len: `number`) → `boolean` | 如果发送者不想插入文本，则返回true； |

## `cc.TextFieldTTF`

一个带有 TTF 字体的简单文本输入字段。

> 继承自 `cc.LabelTTF` · 定义于 `src/cocos2d/text-input/CCTextFieldTTF.js`

**构造函数**：new cc.TextFieldTTF(placeholder: `string`, dimensions: `cc.Size`, alignment: `number`, fontName: `string`, fontSize: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| charCount: `number` | 字符数 |
| colorSpaceHolder: `cc.Color` | — |
| delegate: `cc.Node` | 代表 |
| placeHolder: `string` | 字段的占位符 |

**方法**

| 签名 | 说明 |
| --- | --- |
| attachWithIME() → `boolean` | 打开键盘并接收输入文本。 |
| canAttachWithIME() → `boolean` | 返回是否允许使用 IME 附加。 |
| canDetachWithIME() → `boolean` | 返回是否允许与 IME 分离。 |
| ctor(placeholder?: `any`, dimensions?: `any`, alignment?: `any`, fontName?: `any`, fontSize?: `any`) → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| deleteBackward() → `any` | 向后删除 |
| detachWithIME() → `boolean` | 结束文本输入并关闭键盘。 |
| didAttachWithIME() → `any` | 当委托与 IME 分离时，此方法由 CCIMEDispatcher 调用。 |
| didDetachWithIME() → `any` | 当委托与 IME 分离时，此方法由 CCIMEDispatcher 调用。 |
| draw(ctx: `CanvasRenderingContext2D \| WebGLRenderingContext`) → `any` | 使用canvas 2d上下文或WebGL上下文的渲染函数，仅供内部使用，请不要调用此函数。 |
| getCharCount() → `number` | 获取字符数。 |
| getColorSpaceHolder() → `cc.Color` | 返回空间持有者的颜色。 |
| getContentText() → `string` | 获取输入文本。 |
| getDelegate() → `cc.Node` | 获得代表。 |
| getPlaceHolder() → `string` | 获取占位符。 |
| getString() → `string` | 获取字符串 |
| getTipMessage() → `string` | 获取在移动浏览器上显示的输入提示消息。 （仅限移动网络） |
| initWithPlaceHolder(placeholder: `string`, dimensions: `cc.Size`, alignment: `number`, fontName: `string`, fontSize: `number`) → `boolean` | 使用字体名称、对齐方式、尺寸和字体大小初始化 cc.TextFieldTTF |
| insertText(text: `string`, len: `number`) → `any` | 附加文本。 |
| keyboardDidHide(info: `any`) → `any` | — |
| keyboardDidShow(info: `any`) → `any` | — |
| keyboardWillHide(info: `any`) → `any` | — |
| keyboardWillShow(info: `any`) → `any` | — |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| removeDelegate() → `any` | 删除委托 |
| setColorSpaceHolder(value: `cc.Color`) → `any` | 设置空间支架的颜色。 |
| setDelegate(value: `cc.Node`) → `any` | 设置代表。 |
| setPlaceHolder(text: `string`) → `any` | 设置占位符。 |
| setString(text: `string`) → `any` | 输入文本属性 |
| setTextColor(textColor: `cc.Color`) → `any` | 设置 cc.TextFieldTTF 文本的颜色。 |
| setTipMessage(tipMessage: `string`) → `any` | 设置在移动浏览器上显示的输入提示消息。 （仅限移动网络） |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.IMEKeyboardNotificationInfo(begin: `cc.Rect`, end: `cc.Rect`, duration: `number`) → `any` | IME 键盘通知信息结构 |
| cc.TextFieldTTF.create(placeholder: `string`, dimensions: `cc.Size`, alignment: `number`, fontName: `string`, fontSize: `number`) → `cc.TextFieldTTF \| Null` | 请改用新的 TextFieldTTF。 **已弃用**：自 v3.0 起请使用新的 TextFieldTTF 代替。 |
