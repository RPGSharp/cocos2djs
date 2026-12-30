# UI 组件 CCUI

源码目录：`src/extensions/ccui/` · 类 42 · 函数 44 · 常量/变量 202

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.ProtectedNode](#ccprotectednode) | `cc.Node` | 继承自 cc.Node 的类，用于在其他列表中保存一些受保护的子节点。 |
| [ccui._FocusNavigationController](#ccui_focusnavigationcontroller) | `—` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| [ccui._TextFieldRenderer](#ccui_textfieldrenderer) | `cc.TextFieldTTF` | — |
| [ccui.Button](#ccuibutton) | `ccui.Widget` | Cocos UI 的按钮控件。 |
| [ccui.CheckBox](#ccuicheckbox) | `ccui.Widget` | Cocos UI 的 CheckBox 控件。 |
| [ccui.HBox](#ccuihbox) | `ccui.Layout` | Cocos UI 的水平盒子。它的布局类型是ccui.Layout.LINEAR_HORIZONTAL。 |
| [ccui.helper](#ccuihelper) | `—` | ccui.helper 是单例对象，它是 Helper 对象，包含一些用于搜索小部件的功能 |
| [ccui.ImageView](#ccuiimageview) | `ccui.Widget` | Cocos GUI的ImageView控件 |
| [ccui.LabelBMFont](#ccuilabelbmfont) | `ccui.Widget` | Cocos UI 的 TextBMFont 控件，由 LabelBMFont 渲染。 |
| [ccui.Layout](#ccuilayout) | `ccui.Widget` | ccui.Layout是ccui.PageView和ccui.ScrollView的基类，它通过布局管理器进行布局 |
| [ccui.LayoutComponent](#ccuilayoutcomponent) | `cc.Component` | — |
| [ccui.LayoutParameter](#ccuilayoutparameter) | `ccui.Class` | 布局参数包含边距和布局参数类型。它用于 ccui.LayoutManager。 |
| [ccui.LayoutParameter.create](#ccuilayoutparametercreate) | `—` | 分配并初始化 LayoutParameter。 |
| [ccui.linearHorizontalLayoutManager](#ccuilinearhorizontallayoutmanager) | `—` | ccui.linearHorizontalLayoutManager 是一个单例对象，它是 ccui.Layout 的线性水平布局管理器 |
| [ccui.LinearLayoutParameter](#ccuilinearlayoutparameter) | `ccui.LayoutParameter` | Layout参数的线性。它的参数类型是ccui.LayoutParameter.LINEAR。 |
| [ccui.LinearLayoutParameter.create](#ccuilinearlayoutparametercreate) | `—` | 分配并初始化 LayoutParameter。 |
| [ccui.linearVerticalLayoutManager](#ccuilinearverticallayoutmanager) | `—` | ccui.linearVerticalLayoutManager 是一个单例对象，它是 ccui.Layout 的线性垂直布局管理器。 |
| [ccui.ListView](#ccuilistview) | `ccui.ScrollView` | Cocos UI 的列表视图控件。 |
| [ccui.LoadingBar](#ccuiloadingbar) | `ccui.Widget` | Cocos UI 的 LoadingBar 控件。 |
| [ccui.Margin](#ccuimargin) | `ccui.Class` | ccui.Margin 的基类 |
| [ccui.PageView](#ccuipageview) | `ccui.ListView` | Cocos UI 的 PageView 控件。 |
| [ccui.PageViewIndicator](#ccuipageviewindicator) | `ccui.ProtectedNode` | Cocos UI 的 PageViewIndicator 控件 |
| [ccui.RelativeBox](#ccuirelativebox) | `ccui.Layout` | Cocos UI 布局的相对框。它的布局类型是ccui.Layout.RELATIVE。 |
| [ccui.relativeLayoutManager](#ccuirelativelayoutmanager) | `—` | ccui.relativeLayoutManager 是单例对象，它是 ccui.Layout 的相对布局管理器，它有一个 _doLayout 函数来进行布局。 |
| [ccui.RelativeLayoutParameter](#ccuirelativelayoutparameter) | `ccui.LayoutParameter` | 布局参数的相对值。其布局参数类型为ccui.LayoutParameter.RELATIVE。 |
| [ccui.RichElement](#ccuirichelement) | `ccui.Class` | ccui.RichElement 是 RichElementText、RichElementImage 等的基类。它具有 type、tag、color 和 opacity 属性。 |
| [ccui.RichElementCustomNode](#ccuirichelementcustomnode) | `ccui.RichElement` | RichText 的自定义节点元素。 |
| [ccui.RichElementImage](#ccuirichelementimage) | `ccui.RichElement` | 图像元素为RichText，它具有filePath、textureRect、textureType属性。 |
| [ccui.RichElementText](#ccuirichelementtext) | `ccui.RichElement` | 文本元素为RichText，它有text、fontName、fontSize属性。 |
| [ccui.RichText](#ccuirichtext) | `ccui.Widget` | Cocos UI 的富文本控件。它接收文本、图像和自定义节点作为其子节点来显示。 |
| [ccui.Scale9Sprite](#ccuiscale9sprite) | `cc.Node` | — |
| [ccui.ScrollView](#ccuiscrollview) | `ccui.Layout` | Cocos UI 的 ScrollView 控件 |
| [ccui.ScrollViewBar](#ccuiscrollviewbar) | `ccui.ProtectedNode` | Cocos UI 的 ScrollViewBar 控件 |
| [ccui.Slider](#ccuislider) | `ccui.Widget` | Cocos UI 的 Slider 控件。 |
| [ccui.Text](#ccuitext) | `ccui.Widget` | Cocos UI 的文本控件。 |
| [ccui.TextAtlas](#ccuitextatlas) | `ccui.Widget` | Cocos UI 的文本图集控件。 |
| [ccui.TextBMFont](#ccuitextbmfont) | `—` | — |
| [ccui.TextField](#ccuitextfield) | `ccui.Widget` | — |
| [ccui.VBox](#ccuivbox) | `ccui.Layout` | Cocos UI 的垂直盒子。它的布局类型是ccui.Layout.LINEAR_VERTICAL。 |
| [ccui.VideoPlayer](#ccuivideoplayer) | `ccui.Widget` | — |
| [ccui.WebView](#ccuiwebview) | `ccui.Widget` | — |
| [ccui.Widget](#ccuiwidget) | `ccui.ProtectedNode` | ccui控件和布局的基类 |

## `cc.ProtectedNode`

继承自 cc.Node 的类，用于在其他列表中保存一些受保护的子节点。

> 继承自 `cc.Node` · 定义于 `src/extensions/ccui/base-classes/CCProtectedNode.js`

**构造函数**：new cc.ProtectedNode()

**方法**

| 签名 | 说明 |
| --- | --- |
| addProtectedChild(child: `cc.Node`, localZOrder?: `number`, tag?: `number`) → `any` | — |
| ctor() → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| getProtectedChildByTag(tag: `number`) → `cc.Node` | 从容器中获取带有标签的子项 |
| removeAllProtectedChildren() → `any` | 通过清理从容器中移除所有子项。 |
| removeAllProtectedChildrenWithCleanup(cleanup?: `boolean`) → `any` | 从容器中删除所有子级，并根据清理参数对所有正在运行的动作进行清理。 |
| removeProtectedChild(child: `cc.Node`, cleanup?: `boolean`) → `any` | 从容器中取出一个孩子。它还将根据清理参数清理所有正在运行的动作。 |
| removeProtectedChildByTag(tag: `number`, cleanup?: `boolean`) → `any` | 通过标记值从容器中删除子项。 |
| reorderProtectedChild(child: `cc.Node`, localZOrder: `number`) → `any` | 根据新的 z 值对子项重新排序。 |
| sortAllProtectedChildren() → `any` | — |
| visit(parent?: `any`) → `any` | — |

## `ccui._FocusNavigationController`

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

> 定义于 `src/extensions/ccui/base-classes/UIWidget.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| enableFocusNavigation(flag: `any`) → `any` | — |

## `ccui._TextFieldRenderer`

> 继承自 `cc.TextFieldTTF` · 定义于 `src/extensions/ccui/uiwidgets/UITextField.js`

**构造函数**：new ccui._TextFieldRenderer()

**方法**

| 签名 | 说明 |
| --- | --- |
| closeIME() → `any` | — |
| ctor() → `any` | — |
| deleteBackward() → `any` | — |
| getAttachWithIME() → `any` | — |
| getCharCount() → `any` | — |
| getDeleteBackward() → `any` | — |
| getDetachWithIME() → `any` | — |
| getInsertText() → `any` | — |
| getMaxLength() → `any` | — |
| insertText(text?: `any`, len?: `any`) → `any` | — |
| isMaxLengthEnabled() → `any` | — |
| isPasswordEnabled() → `any` | — |
| onDraw(sender: `any`) → `any` | — |
| onEnter() → `any` | — |
| onTextFieldAttachWithIME(sender: `any`) → `any` | — |
| onTextFieldDeleteBackward(sender: `any`, delText: `any`, nLen: `any`) → `any` | — |
| onTextFieldDetachWithIME(sender: `any`) → `any` | — |
| onTextFieldInsertText(sender: `any`, text: `any`, len: `any`) → `any` | — |
| openIME() → `any` | — |
| setAttachWithIME(attach: `any`) → `any` | — |
| setDeleteBackward(deleteBackward: `any`) → `any` | — |
| setDetachWithIME(detach: `any`) → `any` | — |
| setInsertText(insert: `any`) → `any` | — |
| setMaxLength(length: `any`) → `any` | — |
| setMaxLengthEnabled(enable: `any`) → `any` | — |
| setPasswordEnabled(enable: `any`) → `any` | — |
| setPasswordStyleText(styleText: `any`) → `any` | — |
| setPasswordText(text: `any`) → `any` | — |

## `ccui.Button`

Cocos UI 的按钮控件。

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UIButton.js`

**构造函数**：new ccui.Button()

**属性**

| 签名 | 说明 |
| --- | --- |
| pressedActionEnabled: `boolean` | 指示按钮点击时是否有缩放效果 |
| titleColor: `cc.Color` | 按钮标题的内容字符串字体颜色 |
| titleFont: `string` | 按钮标题的内容字符串字体 |
| titleFontColor: `cc.Color` | — |
| titleFontName: `string` | 按钮标题的内容字符串字体名称 |
| titleFontSize: `number` | 按钮标题的内容字符串字体大小 |
| titleText: `string` | 按钮标题的内容字符串 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(normalImage?: `any`, selectedImage?: `any`, disableImage?: `any`, texType?: `any`) → `any` | 分配并初始化一个 UIButton。 |
| getCapInsetsDisabledRenderer() → `cc.Rect` | 返回禁用渲染器九宫格边距。 |
| getCapInsetsNormalRenderer() → `cc.Rect` | 返回正常的渲染器九宫格边距。 |
| getCapInsetsPressedRenderer() → `cc.Rect` | 返回按下的渲染器九宫格边距。 |
| getDescription() → `string` | 返回小部件的“类名”。 |
| getNormalTextureSize() → `cc.Size` | 返回纹理大小的标准化 |
| getTitleColor() → `cc.Color` | 返回 ccui.Button 的标题颜色 |
| getTitleFontName() → `string` | 获取 ccui.Button 的标题 fontName。 |
| getTitleFontSize() → `number` | 返回 ccui.Button 的标题 fontSize。 |
| getTitleRenderer() → `cc.LabelTTF` | 获取标题渲染器。 |
| getTitleText() → `string` | 返回 ccui.Button 的标题文本 |
| getVirtualRenderer() → `any` | 获取widget的虚拟渲染器。 |
| getVirtualRendererSize() → `any` | 返回渲染器大小。 |
| getZoomScale() → `number` | 返回缩放比例 |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | 设置是否忽略小部件大小 |
| isScale9Enabled() → `boolean` | 返回按钮是否使用scale9渲染器。 |
| loadTextureDisabled(disabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载按钮的暗状态纹理。 |
| loadTextureNormal(normal: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载按钮的正常状态纹理。 |
| loadTexturePressed(selected: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载按钮的选定状态纹理。 |
| loadTextures(normal: `string`, selected: `string`, disabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载按钮的纹理。 |
| setCapInsets(capInsets: `cc.Rect`) → `any` | 如果按钮使用scale9渲染器，则设置按钮的capinsets。 |
| setCapInsetsDisabledRenderer(capInsets: `cc.Rect`) → `any` | 如果按钮使用scale9渲染器，则设置按钮的capinsets。 |
| setCapInsetsNormalRenderer(capInsets: `cc.Rect`) → `any` | 如果按钮使用scale9渲染器，则设置按钮的capinsets。 |
| setCapInsetsPressedRenderer(capInsets: `cc.Rect`) → `any` | 如果按钮使用scale9渲染器，则设置按钮的capinsets。 |
| setPressedActionEnabled(enabled: `boolean`) → `any` | 更改按钮是否可以单击缩放效果。 |
| setScale9Enabled(able: `boolean`) → `any` | 设置按钮是否使用scale9渲染器。 |
| setTitleColor(color: `cc.Color`) → `any` | 将标题颜色设置为 ccui.Button。 |
| setTitleFontName(fontName: `string`) → `any` | 将标题 fontName 设置为 ccui.Button。 |
| setTitleFontSize(size: `cc.Size`) → `any` | 将标题 fontSize 设置为 ccui.Button |
| setTitleText(text: `string`) → `any` | 将标题文本设置为 ccui.Button |
| setZoomScale(scale: `any`) → `any` | 当用户按下按钮时，按钮将缩放到一定比例。 |

## `ccui.CheckBox`

Cocos UI 的 CheckBox 控件。

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UICheckBox.js`

**构造函数**：new ccui.CheckBox()

**属性**

| 签名 | 说明 |
| --- | --- |
| selected: `boolean` | 指示复选框是否已被选中 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addEventListener(selector: `Function`, target?: `any`) → `any` | 添加当复选框被选中或取消选中时将调用的回调函数。 |
| addEventListenerCheckBox(selector: `Function`, target?: `any`) → `any` | 将事件侦听器添加到 ccui.CheckBox。当复选框被选中或取消选中时它会被调用。 **已弃用**：从 v3.0 开始，请使用 addEventListener 代替。 |
| ctor(backGround?: `any`, backGroundSelected?: `any`, cross?: `any`, backGroundDisabled?: `any`, frontCrossDisabled?: `any`, texType?: `any`) → `any` | 分配并初始化一个 UICheckBox。 |
| getDescription() → `string` | 返回小部件的“类名”。 |
| getSelectedState() → `any` | **已弃用**：从 v3.1 开始，请使用 isSelected。 |
| getVirtualRenderer() → `any` | 重写小部件的“getVirtualRenderer”方法。 |
| getVirtualRendererSize() → `any` | 返回渲染器的内容大小。 |
| getZoomScale() → `any` | — |
| isSelected() → `boolean` | 返回 ccui.CheckBox 的选定状态。 |
| loadTextureBackGround(backGround: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载复选框的背景纹理。 |
| loadTextureBackGroundDisabled(backGroundDisabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载复选框背景纹理的禁用状态。 |
| loadTextureBackGroundSelected(backGroundSelected: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载复选框背景纹理的选定状态。 |
| loadTextureFrontCross(cross: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载复选框的十字纹理。 |
| loadTextureFrontCrossDisabled(frontCrossDisabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载复选框的 frontCrossDisabled 纹理。 |
| loadTextures(backGround: `string`, backGroundSelected: `string`, cross: `string`, backGroundDisabled: `string`, frontCrossDisabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载复选框的纹理。 |
| setSelected(selected: `boolean`) → `any` | 将选中状态设置为 ccui.CheckBox |
| setSelectedState(selected: `any`) → `any` | **已弃用**：从 v3.1 开始，请使用 setSelected。 |
| setZoomScale(scale: `any`) → `any` | — |

## `ccui.HBox`

Cocos UI 的水平盒子。它的布局类型是ccui.Layout.LINEAR_HORIZONTAL。

> 继承自 `ccui.Layout` · 定义于 `src/extensions/ccui/layouts/UIHBox.js`

**构造函数**：new ccui.HBox()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(size?: `any`) → `any` | ccui.HBox的构造函数 |

## `ccui.helper`

ccui.helper 是单例对象，它是 Helper 对象，包含一些用于搜索小部件的功能

> 定义于 `src/extensions/ccui/system/UIHelper.js`

## `ccui.ImageView`

Cocos GUI的ImageView控件

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UIImageView.js`

**构造函数**：new ccui.ImageView()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(imageFileName?: `any`, texType?: `any`) → `any` | 分配并初始化一个 ccui.ImageView。 |
| getCapInsets() → `cc.Rect` | 返回 ccui.ImageView 的九宫格边距。 |
| getDescription() → `string` | 返回 ccui.ImageView 的“类名”。 |
| getVirtualRenderer() → `any` | 返回ccui.ImageView的渲染器 |
| getVirtualRendererSize() → `any` | 返回图像的纹理大小。 |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | 忽略 imageView 的自定义大小， true 表示 imageView 将忽略它的自定义大小，使用渲染器的内容大小，否则 false 。 |
| isScale9Enabled() → `boolean` | 返回 ImageView 是否使用scale9渲染器。 |
| loadTexture(fileName: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载按钮的纹理。 |
| setCapInsets(capInsets: `cc.Rect`) → `any` | 如果按钮使用scale9渲染器，则设置按钮的capinsets。 |
| setContentSize(contentSize: `cc.Size \| number`, height?: `number`) → `any` | 设置ccui.Widget的_customSize，如果ignoreSize为true，则内容大小为其渲染器的contentSize，否则内容大小为参数。 |
| setScale9Enabled(able: `boolean`) → `any` | 设置按钮是否使用scale9渲染器。 |
| setTextureRect(rect: `cc.Rect`) → `any` | 设置纹理矩形 |

## `ccui.LabelBMFont`

Cocos UI 的 TextBMFont 控件，由 LabelBMFont 渲染。

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UITextBMFont.js`

**构造函数**：new ccui.LabelBMFont()

**属性**

| 签名 | 说明 |
| --- | --- |
| string: `string` | 标签的内容字符串 |

## `ccui.Layout`

ccui.Layout是ccui.PageView和ccui.ScrollView的基类，它通过布局管理器进行布局

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/layouts/UILayout.js`

**构造函数**：new ccui.Layout()

**属性**

| 签名 | 说明 |
| --- | --- |
| clippingEnabled: `boolean` | 指示是否启用剪辑 |
| clippingType: `ccui.Layout.CLIPPING_STENCIL \| ccui.Layout.CLIPPING_SCISSOR` | — |
| layoutType: `ccui.Layout.ABSOLUTE \| ccui.Layout.LINEAR_VERTICAL \| ccui.Layout.LINEAR_HORIZONTAL \| ccui.Layout.RELATIVE` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(widget: `ccui.Widget`, zOrder?: `number`, tag?: `number \| string`) → `any` | 将小部件添加到容器中。 |
| ctor() → `any` | 分配并初始化 UILayout。 |
| findNextFocusedWidget(direction?: `any`, current?: `any`) → `any` | 当小部件位于布局中时，您可以调用此方法来获取指定方向内的下一个焦点小部件。 |
| forceDoLayout() → `any` | 强制刷新小部件布局 |
| getBackGroundColor() → `cc.Color` | 如果颜色类型为 Layout.COLOR_SOLID，则获取 ccui.Layout 的背景颜色。 |
| getBackGroundColorOpacity() → `number` | 获取 ccui.Layout 的背景不透明度值。 |
| getBackGroundColorType() → `ccui.Layout.BG_COLOR_NONE \| ccui.Layout.BG_COLOR_SOLID \| ccui.Layout.BG_COLOR_GRADIENT` | 获取ccui.Layout的背景颜色类型。 |
| getBackGroundColorVector() → `cc.Point` | 如果颜色类型为 Layout.COLOR_GRADIENT，则获取 ccui.Layout 的背景颜色向量 |
| getBackGroundEndColor() → `cc.Color` | 获取ccui.Layout的背景结束颜色 |
| getBackGroundImageCapInsets() → `cc.Rect` | 获取ccui.Layout的背景图片capinsets。 |
| getBackGroundImageColor() → `cc.Color` | 获取背景图像颜色 |
| getBackGroundImageOpacity() → `number` | 获取背景图像的不透明度 |
| getBackGroundImageTextureSize() → `cc.Size` | 获取背景图像纹理大小。 |
| getBackGroundStartColor() → `cc.Color` | 获取ccui.Layout的背景起始颜色 |
| getClippingType() → `ccui.Layout.CLIPPING_STENCIL \| ccui.Layout.CLIPPING_SCISSOR` | 获取ccui.Layout的裁剪类型 |
| getDescription() → `string` | 返回小部件的“类名”。 |
| getLayoutType() → `null` | 获取 ccui.Layout 的 LayoutType。 |
| isBackGroundImageScale9Enabled() → `boolean` | 获取背景图像是否使用scale9渲染器。 |
| isClippingEnabled() → `boolean` | 获取布局是否启用裁剪。 |
| isLoopFocus() → `boolean` | 获取是否启用焦点循环 |
| isPassFocusToChild() → `boolean` | 返回布局是否将焦点传递给其子级。默认值为 true |
| onEnter() → `any` | 调用其父级的onEnter，如果clippingStencil 不为空，则调用其clippingStencil 的onEnter。 |
| onExit() → `any` | 调用其父级的 onExit，如果 ClippingStencil 不为 null，则调用其 ClippingStencil 的 onExit。 |
| onPassFocusToChild(direction: `number`, current: `ccui.Widget`) → `any` | 指定用户定义的函子来决定布局的哪个子部件应该获得焦点 |
| removeAllChildren(cleanup: `boolean`) → `any` | 通过清理从容器中删除所有子级，并将布局脏标志设置为 true。 |
| removeAllChildrenWithCleanup(cleanup: `boolean`) → `any` | 从容器中删除所有子项，根据清理参数对所有正在运行的动作进行清理， |
| removeBackGroundImage() → `any` | 删除ccui.Layout的背景图片。 |
| removeChild(widget: `ccui.Widget`, cleanup?: `boolean`) → `any` | 从 ccui.Layout 中删除子部件，并将布局脏标志设置为 true。 |
| requestDoLayout() → `any` | 请求刷新小部件布局，它将在访问调用时进行布局 |
| setBackGroundColor(color: `cc.Color`, endColor?: `cc.Color`) → `any` | 如果颜色类型为 Layout.COLOR_SOLID，则设置布局的背景颜色 |
| setBackGroundColorOpacity(opacity: `number`) → `any` | 将背景不透明度设置为 ccui.Layout。 |
| setBackGroundColorType(type: `ccui.Layout.BG_COLOR_NONE \| ccui.Layout.BG_COLOR_SOLID \| ccui.Layout.BG_COLOR_GRADIENT`) → `any` | 设置 ccui.Layout 的颜色类型。 |
| setBackGroundColorVector(vector: `cc.Point`) → `any` | 如果颜色类型为 Layout.COLOR_GRADIENT，则设置布局的背景颜色矢量 |
| setBackGroundImage(fileName: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 设置布局的背景图像 |
| setBackGroundImageCapInsets(capInsets: `cc.Rect`) → `any` | 如果背景图像是scale9渲染，则设置布局的背景图像CapInsets。 |
| setBackGroundImageColor(color: `cc.Color`) → `any` | 设置背景图像颜色 |
| setBackGroundImageOpacity(opacity: `number`) → `any` | 设置背景图像不透明度 |
| setBackGroundImageScale9Enabled(able: `boolean`) → `any` | 使用scale9渲染器设置背景图像。 |
| setClippingEnabled(able: `boolean`) → `any` | 更改布局是否可以剪辑其内容和 locChild。 |
| setClippingType(type: `ccui.Layout.CLIPPING_STENCIL \| ccui.Layout.CLIPPING_SCISSOR`) → `any` | 将剪辑类型设置为 ccui.Layout |
| setLayoutType(type: `ccui.Layout.ABSOLUTE \| ccui.Layout.LINEAR_VERTICAL \| ccui.Layout.LINEAR_HORIZONTAL \| ccui.Layout.RELATIVE`) → `any` | 将LayoutType设置为ccui.Layout，LayoutManager将按布局类型进行布局。 |
| setLoopFocus(loop: `boolean`) → `any` | 如果布局是循环聚焦的，这意味着焦点移动将在布局内部 |
| setPassFocusToChild(pass: `pass`) → `any` | 指定布局是否将其焦点传递给其子布局 |
| visit(parent?: `cc.Node`) → `any` | — |

## `ccui.LayoutComponent`

> 继承自 `cc.Component` · 定义于 `src/extensions/ccui/layouts/UILayoutComponent.js`

**构造函数**：new ccui.LayoutComponent()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getAnchorPosition() → `any` | — |
| getBottomMargin() → `any` | — |
| getHorizontalEdge() → `any` | — |
| getLeftMargin() → `any` | — |
| getPercentContentSize() → `any` | — |
| getPercentHeight() → `any` | — |
| getPercentWidth() → `any` | — |
| getPosition() → `any` | — |
| getPositionPercentX() → `any` | — |
| getPositionPercentY() → `any` | — |
| getRightMargin() → `any` | — |
| getSize() → `any` | — |
| getSizeHeight() → `any` | — |
| getSizeWidth() → `any` | — |
| getTopMargin() → `any` | — |
| getUsingPercentContentSize() → `any` | — |
| getVerticalEdge() → `any` | — |
| init() → `any` | — |
| isPercentHeightEnabled() → `any` | — |
| isPercentWidthEnabled() → `any` | — |
| isPositionPercentXEnabled() → `any` | — |
| isPositionPercentYEnabled() → `any` | — |
| isStretchHeightEnabled() → `any` | — |
| isStretchWidthEnabled() → `any` | — |
| refreshLayout() → `any` | — |
| SetActiveEnable(enable: `any`) → `any` | — |
| setActiveEnabled(enable: `any`) → `any` | — |
| setAnchorPosition(point: `any`, y: `any`) → `any` | — |
| setBottomMargin(margin: `any`) → `any` | — |
| setHorizontalEdge(hEdge: `any`) → `any` | — |
| setLeftMargin(margin: `any`) → `any` | — |
| setPercentContentSize(percent: `any`) → `any` | — |
| setPercentHeight(percentHeight: `any`) → `any` | — |
| setPercentHeightEnabled(isUsed: `any`) → `any` | — |
| setPercentOnlyEnabled(enable: `any`) → `any` | — |
| setPercentWidth(percentWidth: `any`) → `any` | — |
| setPercentWidthEnabled(isUsed: `any`) → `any` | — |
| setPosition(position: `any`, y: `any`) → `any` | — |
| setPositionPercentX(percentMargin: `any`) → `any` | — |
| setPositionPercentXEnabled(isUsed: `any`) → `any` | — |
| setPositionPercentY(percentMargin: `any`) → `any` | — |
| setPositionPercentYEnabled(isUsed: `any`) → `any` | — |
| setRightMargin(margin: `any`) → `any` | — |
| setSize(size: `any`) → `any` | — |
| setSizeHeight(height: `any`) → `any` | — |
| setSizeWidth(width: `any`) → `any` | — |
| setStretchHeightEnabled(isUsed: `any`) → `any` | — |
| setStretchWidthEnabled(isUsed: `any`) → `any` | — |
| setTopMargin(margin: `any`) → `any` | — |
| setUsingPercentContentSize(isUsed: `any`) → `any` | — |
| setVerticalEdge(vEdge: `any`) → `any` | — |

## `ccui.LayoutParameter`

布局参数包含边距和布局参数类型。它用于 ccui.LayoutManager。

> 继承自 `ccui.Class` · 定义于 `src/extensions/ccui/layouts/UILayoutParameter.js`

**构造函数**：new ccui.LayoutParameter()

**方法**

| 签名 | 说明 |
| --- | --- |
| clone() → `ccui.LayoutParameter` | 从自身克隆 ccui.LayoutParameter 对象。 |
| ctor() → `any` | ccui.LayoutParameter 的构造函数。 |
| getLayoutType() → `number` | 获取布局参数的布局参数类型。 |
| getMargin() → `ccui.Margin` | 获取布局参数的边距。 |
| setMargin(margin: `ccui.Margin`) → `any` | 将边距设置为 LayoutParameter。 |

## `ccui.LayoutParameter.create`

分配并初始化 LayoutParameter。

> 定义于 `src/extensions/ccui/layouts/UILayoutParameter.js`

## `ccui.linearHorizontalLayoutManager`

ccui.linearHorizontalLayoutManager 是一个单例对象，它是 ccui.Layout 的线性水平布局管理器

> 定义于 `src/extensions/ccui/layouts/UILayoutManager.js`

## `ccui.LinearLayoutParameter`

Layout参数的线性。它的参数类型是ccui.LayoutParameter.LINEAR。

> 继承自 `ccui.LayoutParameter` · 定义于 `src/extensions/ccui/layouts/UILayoutParameter.js`

**构造函数**：new ccui.LinearLayoutParameter()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccui.LinearLayoutParameter的构造函数。 |
| getGravity() → `number` | 获取LayoutParameter的LinearGravity。 |
| setGravity(gravity: `number`) → `any` | 将 LinearGravity 设置为 LayoutParameter。 |

## `ccui.LinearLayoutParameter.create`

分配并初始化 LayoutParameter。

> 定义于 `src/extensions/ccui/layouts/UILayoutParameter.js`

## `ccui.linearVerticalLayoutManager`

ccui.linearVerticalLayoutManager 是一个单例对象，它是 ccui.Layout 的线性垂直布局管理器。

> 定义于 `src/extensions/ccui/layouts/UILayoutManager.js`

## `ccui.ListView`

Cocos UI 的列表视图控件。

> 继承自 `ccui.ScrollView` · 定义于 `src/extensions/ccui/uiwidgets/scroll-widget/UIListView.js`

**构造函数**：new ccui.ListView()

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(widget?: `any`, zOrder?: `any`, tag?: `any`) → `any` | 将子项添加到 ListView |
| addEventListener(selector: `Function`) → `any` | 添加ListView事件触发的回调函数 |
| addEventListenerListView(selector: `Function`, target?: `any`) → `any` | 向 ccui.ListView 添加事件侦听器。 **已弃用**：从 v3.0 开始，请使用 addEventListener 代替。 |
| ctor() → `any` | 分配并初始化 UIListView。 |
| doLayout() → `any` | 为Editor提供了一个公共的_doLayout函数。它调用 _doLayout。 |
| getBottommostItemInCurrentView() → `?ccui.Widget` | 查询水平列表中最上面的一项 |
| getCenterItemInCurrentView() → `?ccui.Widget` | 查询中心项目 |
| getClosestItemToPosition(targetPosition: `cc.Point`, itemAnchorPoint: `cc.Point`) → `?ccui.Widget` | 查询距离内容器中特定位置最近的项目。 |
| getClosestItemToPositionInCurrentView(positionRatioInView: `cc.Point`, itemAnchorPoint: `cc.Point`) → `?ccui.Widget` | 查询当前视图中距离特定位置最近的项目。 |
| getCurSelectedIndex() → `number` | 返回当前选定的索引 |
| getDescription() → `string` | 返回 ccui.ListView 的“类名”。 |
| getIndex(item: `ccui.Widget`) → `number` | 返回项目的索引。 |
| getItem(index: `number`) → `ccui.Widget` | 返回索引与参数相同的项目。 |
| getItems() → `any[]` | 返回项目容器。 |
| getItemsMargin() → `number` | 返回每个项目之间的边距。 |
| getLeftmostItemInCurrentView() → `?ccui.Widget` | 查询水平列表最左边的项 |
| getMagneticAllowedOutOfBoundary() → `boolean` | 查询是否允许磁越界。 |
| getMagneticType() → `number` | 获取ListView的磁性类型。 |
| getRightmostItemInCurrentView() → `?ccui.Widget` | 查询水平列表中最右边的项目 |
| getTopmostItemInCurrentView() → `?ccui.Widget` | 查询水平列表中最上面的一项 |
| insertCustomItem(item: `ccui.Widget`, index: `number`) → `any` | 将自定义项目推回到 ccui.ListView 中。 |
| insertDefaultItem(index: `number`) → `any` | 将默认项目（由克隆模型创建）插入到 ListView 中。 |
| interceptTouchEvent(eventType?: `any`, sender?: `any`, touch?: `any`) → `any` | 拦截触摸事件，处理其子级的触摸事件。 |
| jumpToBottom() → `any` | — |
| jumpToBottomLeft() → `any` | — |
| jumpToBottomRight() → `any` | — |
| jumpToItem(itemIndex: `number`, positionRatioInView: `cc.Point`, itemAnchorPoint: `cc.Point`) → `any` | 跳转到特定项目 |
| jumpToLeft() → `any` | — |
| jumpToPercentBothDirection(percent?: `any`) → `any` | — |
| jumpToPercentHorizontal(percent?: `any`) → `any` | — |
| jumpToPercentVertical(percent?: `any`) → `any` | — |
| jumpToRight() → `any` | — |
| jumpToTop() → `any` | — |
| jumpToTopLeft() → `any` | — |
| jumpToTopRight() → `any` | — |
| pushBackCustomItem(item: `ccui.Widget`) → `any` | 将自定义项目推回到 ListView 中。 |
| pushBackDefaultItem() → `any` | 将默认项目（由克隆模型创建）推回到 ListView 中。 |
| refreshView() → `any` | 刷新列表视图。 **已弃用**：使用方法forceDoLayout()代替 |
| removeAllChildren() → `any` | 从 ccui.ListView 中删除所有子级。 |
| removeAllChildrenWithCleanup(cleanup: `boolean`) → `any` | 从 ccui.ListView 中删除所有子项，并根据清理参数清理所有正在运行的动作。 |
| removeAllItems() → `any` | 从 ccui.ListView 中删除所有项目。 |
| removeChild(widget?: `any`, cleanup?: `any`) → `any` | 从 ListView 中删除子项 |
| removeItem(index: `number`) → `any` | 删除索引与参数相同的项目。 |
| removeLastItem() → `any` | 删除 ccui.ListView 的最后一项。 |
| requestDoLayout() → `any` | — |
| requestRefreshView() → `any` | 请求刷新列表视图。 **已弃用**：使用方法 requestDoLayout() 代替 |
| scrollToItem(itemIndex: `number`, positionRatioInView: `cc.Point`, itemAnchorPoint: `cc.Point`, timeInSec?: `number`) → `any` | 滚动到特定项目 |
| setDirection(dir: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH`) → `any` | 更改 ccui.ListView 的滚动方向。 |
| setGravity(gravity: `ccui.ListView.GRAVITY_LEFT \| ccui.ListView.GRAVITY_RIGHT \| ccui.ListView.GRAVITY_CENTER_HORIZONTAL \| ccui.ListView.GRAVITY_BOTTOM \| ccui.ListView.GRAVITY_CENTER_VERTICAL`) → `any` | 更改 ListView 的重力。 |
| setItemModel(model: `ccui.Widget`) → `any` | 设置 ListView 的项目模型。将克隆一个模型以添加默认项目。 |
| setItemsMargin(margin: `number`) → `any` | 更改每个项目之间的边距。 |
| setMagneticAllowedOutOfBoundary(magneticAllowedOutOfBoundary: `boolean`) → `any` | 设置允许超出边界的磁性。 |
| setMagneticType(magneticType: `ccui.ListView.MAGNETIC_NONE \| ccui.ListView.MAGNETIC_CENTER,ccui.ListView.MAGNETIC_BOTH_END \| ccui.ListView.MAGNETIC_LEFT \| ccui.ListView.MAGNETIC_RIGHT \| ccui.ListView.MAGNETIC_TOP \| ccui.ListView.MAGNETIC_BOTTOM`) → `any` | 设置ListView的磁性类型。 |

## `ccui.LoadingBar`

Cocos UI 的 LoadingBar 控件。

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UILoadingBar.js`

**构造函数**：new ccui.LoadingBar()

**属性**

| 签名 | 说明 |
| --- | --- |
| direction: `ccui.LoadingBar.TYPE_LEFT \| ccui.LoadingBar.TYPE_RIGHT` | LoadingBar的进度方向 |
| percent: `number` | 当前loading进度条 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(textureName?: `any`, percentage?: `any`) → `any` | 分配并初始化一个 UILoadingBar。 |
| getCapInsets() → `cc.Rect` | 返回loadingBar 的九宫格边距。 |
| getDescription() → `string` | 返回小部件的“类名”。 |
| getDirection() → `ccui.LoadingBar.TYPE_LEFT \| ccui.LoadingBar.TYPE_RIGHT` | 返回LoadingBar的进度方向。 |
| getPercent() → `number` | 返回LoadingBar的进度方向。 |
| getVirtualRenderer() → `any` | 返回 ccui.LoadingBar 的渲染器 |
| getVirtualRendererSize() → `cc.Size \| *` | 返回渲染器的纹理大小。 |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | 忽略LoadingBar的自定义大小，如果ignore为true，则LoadingBar将忽略它的自定义大小，使用渲染器的内容大小，否则为false。 |
| isScale9Enabled() → `boolean` | 返回 LoadingBar 是否使用scale9渲染器。 |
| loadTexture(texture: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 为 LoadingBar 加载纹理。 |
| setCapInsets(capInsets: `cc.Rect`) → `any` | 如果 LoadingBar 使用scale9渲染器，则为LoadingBar设置capinsets。 |
| setContentSize(contentSize?: `any`, height?: `any`) → `any` | 设置 ccui.LoadingBar 的 contentSize |
| setDirection(dir: `ccui.LoadingBar.TYPE_LEFT \| ccui.LoadingBar.TYPE_RIGHT`) → `any` | 更改 LoadingBar 的进度方向。 |
| setPercent(percent: `number`) → `any` | loadBar当前进度 |
| setScale9Enabled(enabled: `boolean`) → `any` | 设置LoadingBar是否使用scale9渲染器。 |

## `ccui.Margin`

ccui.Margin 的基类

> 继承自 `ccui.Class` · 定义于 `src/extensions/ccui/layouts/UILayoutParameter.js`

**构造函数**：new ccui.Margin()

**属性**

| 签名 | 说明 |
| --- | --- |
| bottom: `number` | 边距底部 |
| left: `number` | 页边距左侧 |
| right: `number` | 边距右侧 |
| top: `number` | 边距顶部 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(margin: `number \| ccui.Margin`, top?: `number`, right?: `number`, bottom?: `number`) → `any` | ccui.Margin 的构造函数。 |
| equals(target: `ccui.Margin`) → `boolean` | 检查目标是否等于其自身。 |
| setMargin(l: `number`, t: `number`, r: `number`, b: `number`) → `any` | 设置边距边界 |

## `ccui.PageView`

Cocos UI 的 PageView 控件。

> 继承自 `ccui.ListView` · 定义于 `src/extensions/ccui/uiwidgets/scroll-widget/UIPageView.js`

**构造函数**：new ccui.PageView()

**方法**

| 签名 | 说明 |
| --- | --- |
| addEventListener(selector?: `any`) → `any` | — |
| addEventListenerPageView(selector: `Function`, target?: `any`) → `any` | 向 ccui.PageView 添加事件侦听器。 **已弃用**：从 v3.0 开始，请使用 addEventListener 代替。 |
| addPage(page: `ccui.Widget`) → `any` | 将页面插入 PageView 的末尾。 |
| addWidgetToPage(widget: `ccui.Widget`, pageIdx: `number`, forceCreate: `boolean`) → `any` | 将小部件添加到 PageView 页面。 **已弃用**：从 v3.9 开始，请使用 'insertPage(Widget\* page, int idx)' 代替。 |
| ctor() → `any` | 分配并初始化 UIPageView。 |
| getCurPageIndex() → `number` | 返回当前页面索引 **已弃用**：从 v3.9 开始，此功能已被弃用。请改用“getCurrentPageIndex()”。 |
| getCurrentPageIndex() → `number` | 返回当前页面索引 |
| getCustomScrollThreshold() → `any` | 返回用户定义的滚动页阈值。 **已弃用**：从 v3.9 开始，此方法始终返回 0。 |
| getDescription() → `string` | 返回 ccui.PageView 的“类名”。 |
| getIndicatorEnabled() → `boolean` | 查询页面指示灯状态。 |
| getIndicatorIndexNodesColor() → `cc.Color` | 获取页面指示器索引节点的颜色。 |
| getIndicatorIndexNodesScale() → `number` | 获取页面指示器索引节点的比例。 |
| getIndicatorPosition() → `cc.Point` | 获取页面指示器的位置。 |
| getIndicatorPositionAsAnchorPoint() → `cc.Point` | 获取页面指示器的位置作为锚点。 |
| getIndicatorSelectedIndexColor() → `cc.Color` | 获取页面指示器所选索引的颜色。 |
| getIndicatorSpaceBetweenIndexNodes() → `number` | 获取页面指示器索引节点之间的空间。 |
| getPage(index: `number`) → `ccui.Layout` | 按索引从 PageView 返回页面 |
| getPages() → `any[]` | 返回PageView的所有页面 |
| insertPage(page: `ccui.Widget`, idx: `number`) → `any` | 将页面插入到 PageView 的给定索引处。 |
| isUsingCustomScrollThreshold() → `any` | 查询我们是否使用用户定义的滚动页面阈值 **已弃用**：从 v3.9 开始，此方法始终返回 false。 |
| removeAllPages() → `any` | 从 PageView 中删除所有页面 |
| removePage(page: `ccui.Widget`) → `any` | 从 PageView 中删除页面。 |
| removePageAtIndex(index: `number`) → `any` | 删除 PageView 索引处的页面。 |
| scrollToItem(idx?: `any`) → `any` | 将 PageView 滚动到索引。 |
| scrollToPage(idx: `number`) → `any` | 将 PageView 滚动到索引。 |
| setCurPageIndex(index: `number`) → `any` | 跳转到具有给定索引的页面而不滚动。 **已弃用**：从 v3.9 开始，此功能已被弃用。请改用“setCurrentPageIndex()”。 |
| setCurrentPageIndex(index: `number`) → `any` | 跳转到具有给定索引的页面而不滚动。 |
| setCustomScrollThreshold(threshold: `any`) → `any` | 设置页面视图的自定义滚动阈值。如果不指定该值，则当页面视图宽度达到一半时，pageView 将滚动。 **已弃用**：从v3.9开始，这个方法就没有效果了。 |
| setDirection(direction: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH`) → `any` | 更改 ccui.PageView 的滚动方向。 |
| setIndicatorEnabled(enabled: `boolean`) → `any` | 启用切换页面指示器。 |
| setIndicatorIndexNodesColor(color: `cc.Color`) → `any` | 设置页面指示器索引节点的颜色。 |
| setIndicatorIndexNodesScale(indexNodesScale: `number`) → `any` | 设置页面指示器索引节点的比例。 |
| setIndicatorIndexNodesTexture(texName: `string`, texType?: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 设置指标索引节点的纹理 |
| setIndicatorPosition(position: `cc.Point`) → `any` | 设置页面指示器在页面视图中的位置。 |
| setIndicatorPositionAsAnchorPoint(positionAsAnchorPoint: `cc.Point`) → `any` | 使用锚点设置页面指示器的位置。 |
| setIndicatorSelectedIndexColor(color: `cc.Color`) → `any` | 设置页面指示器所选索引的颜色。 |
| setIndicatorSpaceBetweenIndexNodes(spaceBetweenIndexNodes: `number`) → `any` | 设置页面指示器索引节点之间的空间。 |
| setUsingCustomScrollThreshold(flag: `any`) → `any` | 设置是否使用用户定义的滚动页面阈值。如果将其设置为 false，则默认滚动阈值为 pageView.width / 2。 **已弃用**：从v3.9开始，这个方法就没有效果了。 |

## `ccui.PageViewIndicator`

Cocos UI 的 PageViewIndicator 控件

> 继承自 `ccui.ProtectedNode` · 定义于 `src/extensions/ccui/uiwidgets/scroll-widget/UIPageViewIndicator.js`

**构造函数**：new ccui.PageViewIndicator()

**属性**

| 签名 | 说明 |
| --- | --- |
| spaceBetweenIndexNodes: `number` | PageViewIndicator 中索引节点之间的空间 |

**方法**

| 签名 | 说明 |
| --- | --- |
| clear() → `any` | 删除所有索引节点。 |
| ctor() → `any` | 分配并初始化 PageViewIndicator。 |
| getIndexNodesColor() → `cc.Color` | 获取索引节点的颜色 |
| getIndexNodesScale() → `number` | 获取索引节点的规模 |
| getSelectedIndexColor() → `cc.Color` | 获取选定索引节点的颜色 |
| getSpaceBetweenIndexNodes() → `number` | 获取索引节点之间的空间。 |
| indicate(index: `number`) → `any` | 通过索引表示节点 |
| reset(numberOfTotalPages: `number`) → `any` | 用新页数重置指示器。 |
| setDirection(direction: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH`) → `any` | 设置指示器的方向 |
| setIndexNodesColor(indexNodesColor: `cc.Color`) → `any` | 设置索引节点的颜色 |
| setIndexNodesScale(indexNodesScale: `number`) → `any` | 设置索引节点的比例 |
| setIndexNodesTexture(texName: `string`, texType?: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 设置索引节点的纹理 |
| setSelectedIndexColor(color: `cc.Color`) → `any` | 设置选定索引节点的颜色 |
| setSpaceBetweenIndexNodes(spaceBetweenIndexNodes: `number`) → `any` | 设置索引节点之间的空间。 |

## `ccui.RelativeBox`

Cocos UI 布局的相对框。它的布局类型是ccui.Layout.RELATIVE。

> 继承自 `ccui.Layout` · 定义于 `src/extensions/ccui/layouts/UIRelativeBox.js`

**构造函数**：new ccui.RelativeBox()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(size?: `any`) → `any` | ccui.RelativeBox的构造函数 |

## `ccui.relativeLayoutManager`

ccui.relativeLayoutManager 是单例对象，它是 ccui.Layout 的相对布局管理器，它有一个 _doLayout 函数来进行布局。

> 定义于 `src/extensions/ccui/layouts/UILayoutManager.js`

## `ccui.RelativeLayoutParameter`

布局参数的相对值。其布局参数类型为ccui.LayoutParameter.RELATIVE。

> 继承自 `ccui.LayoutParameter` · 定义于 `src/extensions/ccui/layouts/UILayoutParameter.js`

**构造函数**：new ccui.RelativeLayoutParameter()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | ccui.RelativeLayoutParameter的构造函数 |
| getAlign() → `number` | 获取LayoutParameter 的RelativeAlign 参数。 |
| getRelativeName() → `string` | 获取 LayoutParameter 的相对布局中的名称。 |
| getRelativeToWidgetName() → `string` | 获取LayoutParameter的key。名为此的女巫小部件是相对的。 |
| setAlign(align: `number`) → `any` | 设置LayoutParameter 的RelativeAlign 参数。 |
| setRelativeName(name: `string`) → `any` | 在相对布局中为 LayoutParameter 设置名称。 |
| setRelativeToWidgetName(name: `string`) → `any` | 设置 LayoutParameter 的键。名为此的女巫小部件是相对的。 |

## `ccui.RichElement`

ccui.RichElement 是 RichElementText、RichElementImage 等的基类。它具有 type、tag、color 和 opacity 属性。

> 继承自 `ccui.Class` · 定义于 `src/extensions/ccui/uiwidgets/UIRichText.js`

**构造函数**：new ccui.RichElement()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(tag: `any`, color: `any`, opacity: `any`) → `any` | ccui.RichElement 的构造函数 |

## `ccui.RichElementCustomNode`

RichText 的自定义节点元素。

> 继承自 `ccui.RichElement` · 定义于 `src/extensions/ccui/uiwidgets/UIRichText.js`

**构造函数**：new ccui.RichElementCustomNode()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(tag?: `any`, color?: `any`, opacity?: `any`, customNode?: `any`) → `any` | ccui.RichElementCustomNode 的构造函数 |

## `ccui.RichElementImage`

图像元素为RichText，它具有filePath、textureRect、textureType属性。

> 继承自 `ccui.RichElement` · 定义于 `src/extensions/ccui/uiwidgets/UIRichText.js`

**构造函数**：new ccui.RichElementImage()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(tag?: `any`, color?: `any`, opacity?: `any`, filePath?: `any`) → `any` | ccui.RichElementImage 的构造函数 |

## `ccui.RichElementText`

文本元素为RichText，它有text、fontName、fontSize属性。

> 继承自 `ccui.RichElement` · 定义于 `src/extensions/ccui/uiwidgets/UIRichText.js`

**构造函数**：new ccui.RichElementText()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(tag?: `any`, colorOrFontDef?: `any`, opacity?: `any`, text?: `any`, fontName?: `any`, fontSize?: `any`) → `any` | 使用 FontDefinition 的用法示例： |

## `ccui.RichText`

Cocos UI 的富文本控件。它接收文本、图像和自定义节点作为其子节点来显示。

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UIRichText.js`

**构造函数**：new ccui.RichText()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | 创建富文本 |
| formatRenderers() → `any` | 设置 RichText 渲染器的格式。 |
| formatText() → `any` | 设置 RichText 内容的格式。 |
| getContentSize() → `cc.Size` | 获取ccui.RichText的内容大小 |
| getDescription() → `string` | 返回 ccui.RichText 的类名。 |
| getVirtualRendererSize() → `any` | 返回渲染器容器的内容大小。 |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | 忽略richText的自定义大小，如果ignore为true，则richText将忽略它的自定义大小，使用渲染器的内容大小，否则为false。 |
| insertElement(element: `ccui.RichElement`, index: `number`) → `any` | 插入一个元素 |
| pushBackElement(element: `ccui.RichElement`) → `any` | 推送一个元素 |
| removeElement(element: `ccui.RichElement`) → `any` | 删除元素 |
| setAnchorPoint(pt: `cc.Point`) → `any` | 设置锚点 |
| setCascadeOpacityEnabled(value: `boolean`) → `any` | 允许子渲染器受到 ccui.RichText 不透明度的影响 |
| setContentSize(contentSize?: `any`, height?: `any`) → `any` | — |
| setLineBreakOnSpace(value: `any`) → `any` | 这允许 RichText 布局仅像拉丁文本格式一样在空格上换行 |
| setTextHorizontalAlignment(value: `number`) → `any` | 设置控件的渲染器水平流对齐 |
| setTextVerticalAlignment(value: `number`) → `any` | 设置控件的渲染器垂直流对齐 |
| setVerticalSpace(space: `number`) → `any` | 设置垂直空间 |

## `ccui.Scale9Sprite`

> 继承自 `cc.Node` · 定义于 `src/extensions/ccui/base-classes/UIScale9Sprite.js`

**构造函数**：new ccui.Scale9Sprite()

**属性**

| 签名 | 说明 |
| --- | --- |
| capInsets: `cc.Rect` | 9 片精灵的九宫格边距 |
| insetBottom: `number` | 9 切片精灵的底部插图 |
| insetLeft: `number` | 9 切片精灵的左插图 |
| insetRight: `number` | 9 切片精灵的右插图 |
| insetTop: `number` | 9 片精灵的顶部插图 |
| preferredSize: `cc.Size` | 9 片精灵的首选尺寸 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addLoadedEventListener(callback: `Function`, target?: `any`) → `any` | 添加纹理加载事件侦听器。 **已弃用**：从3.1开始，请使用addEventListener代替 |
| ctor(file?: `any`, rectOrCapInsets?: `any`, capInsets?: `any`) → `any` | 构造函数。 |
| getBlendFunc() → `A` | 返回当前正在使用的混合函数。 |
| getCapInsets() → `any` | — |
| getContentSize() → `any` | — |
| getInsetBottom() → `bottom` | 获取9片精灵的下边框，结果在修剪之前指定。 |
| getInsetLeft() → `left` | 获取9片精灵的左边框，结果在修剪前指定。 |
| getInsetRight() → `right` | 获取9片精灵的右边框，结果在修剪之前指定。 |
| getInsetTop() → `top` | 获取9片精灵的上边框，结果在修剪之前指定。 |
| getOriginalSize() → `cc.Size` | 原始精灵的大小。 |
| getPreferredSize() → `any` | — |
| getRenderingType() → `@see` | 获取渲染类型，可以是简单的或切片的 |
| getState() → `@see` | 查询当前亮状态。 |
| init() → `any` | 初始化 ccui.Scale9Sprite。 |
| initWithBatchNode(batchNode: `cc.SpriteBatchNode`, rect: `cc.Rect`, rotated: `boolean`, capInsets?: `cc.Rect`) → `boolean` | 使用 SpriteBatchNode 初始化 9 切片精灵。 |
| initWithFile(file: `any`, rect: `any`, capInsets: `any`) → `any` | — |
| initWithSpriteFrame(spriteFrame: `spriteFrameOrSFName`, capInsets: `any`) → `any` | 使用精灵帧初始化 9 切片精灵 |
| initWithSpriteFrameName(spriteFrameName: `any`, capInsets: `any`) → `any` | — |
| isFlippedX() → `boolean` | 返回指示小部件是否水平翻转的标志。 |
| isFlippedY() → `boolean` | 返回指示小部件是否垂直翻转的标志。 |
| isOpacityModifyRGB() → `any` | — |
| loaded() → `any` | — |
| resizableSpriteWithCapInsets(capInsets: `cc.Rect`) → `ccui.Scale9Sprite` | 创建并返回具有指定九宫格边距的新精灵对象。 |
| setBlendFunc(blendFunc: `blendFunc`, dst: `any`) → `any` | 设置源混合功能。 |
| setCapInsets(capInsets: `any`) → `any` | — |
| setContentSize(width?: `any`, height?: `any`) → `any` | — |
| setFlippedX(flippedX: `boolean`) → `any` | 设置小部件是否应水平翻转。 |
| setFlippedY(flippedY: `boolean`) → `any` | 设置小部件是否应垂直翻转。 |
| setInsetBottom(insetBottom: `insetBottom`) → `any` | 更改9片精灵的下边框，应在修剪前指定。 |
| setInsetLeft(insetLeft: `insetLeft`) → `any` | 改变9片精灵的左边框，需要在修剪前指定。 |
| setInsetRight(insetRight: `insetRight`) → `any` | 改变9片精灵的右边框，需要在修剪前指定。 |
| setInsetTop(insetTop: `insetTop`) → `any` | 更改9片精灵的上边框，应在修剪前指定。 |
| setOpacityModifyRGB(value?: `any`) → `any` | — |
| setPreferredSize(preferredSize: `any`) → `any` | — |
| setRenderingType(type: `any`) → `@see` | 更改渲染类型，可以是简单的或切片的 |
| setScale9Enabled(enabled: `boolean`) → `any` | 启用或禁用 9 切片渲染。 |
| setSpriteFrame(spriteFrame: `spriteFrameOrSFFileName`) → `any` | 更改9片精灵的精灵帧 |
| setState(state: `state`) → `any` | 改变9片精灵的状态。 |
| setTexture(texture: `textureOrTextureFile`, rect: `any`) → `any` | 更改9片精灵的纹理文件 |
| textureLoaded() → `any` | — |
| updateWithBatchNode(batchNode: `any`, originalRect: `any`, rotated: `any`, capInsets: `any`) → `any` | — |
| updateWithSprite(sprite: `cc.Sprite`, spriteRect: `cc.Rect`, spriteFrameRotated: `boolean`, offset: `cc.Point`, originalSize: `cc.Size`, capInsets: `cc.Rect`) → `boolean` | 使用现有精灵更新 9 切片精灵。 |

## `ccui.ScrollView`

Cocos UI 的 ScrollView 控件

> 继承自 `ccui.Layout` · 定义于 `src/extensions/ccui/uiwidgets/scroll-widget/UIScrollView.js`

**构造函数**：new ccui.ScrollView()

**属性**

| 签名 | 说明 |
| --- | --- |
| bounceEnabled: `boolean` | 指示是否启用弹跳 |
| direction: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH` | 滚动视图的滚动方向 |
| inertiaScrollEnabled: `boolean` | 指示是否启用惯性滚动 |
| innerHeight: `number` | 滚动视图的内容器高度 |
| innerWidth: `number` | 滚动视图的内容器宽度 |
| touchTotalTimeThreshold: `number` | 触摸总时间阈值 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(widget?: `any`, zOrder?: `any`, tag?: `any`) → `any` | 将子项添加到 ccui.ScrollView。 |
| addEventListener(selector: `Function`) → `any` | 添加ScrollView事件触发的回调函数 |
| addEventListenerScrollView(selector: `Function`, target?: `any`) → `any` | 添加ScrollView事件触发的回调函数 **已弃用**：从 v3.0 开始，请使用 addEventListener 代替。 |
| addNode(node: `cc.Node`, zOrder: `number`, tag: `number`) → `any` | 为scrollView添加节点 **已弃用**：从 v3.0 开始，请使用 addChild 代替。 |
| ctor() → `any` | 分配并初始化 UIScrollView。 |
| findNextFocusedWidget(direction?: `any`, current?: `any`) → `any` | 当小部件位于布局中时，您可以调用此方法来获取指定方向内的下一个焦点小部件。 |
| getChildByName(name: `string`) → `ccui.Widget` | 从给定名称的容器中获取子项 |
| getChildByTag(tag: `number`) → `ccui.Widget` | 从给定标签的容器中获取子级 |
| getChildren() → `any[]` | 返回内部容器的子级 |
| getChildrenCount() → `number` | 获取内部容器的子级数 |
| getDescription() → `string` | 返回 ccui.ScrollView 的“类名”。 |
| getDirection() → `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH` | 返回 ScrollView 的滚动方向。 |
| getInnerContainer() → `ccui.Layout` | 获取ScrollView的内部容器。内部容器是 ScrollView 子级的容器。 |
| getInnerContainerPosition() → `The` | 获取内容器位置 |
| getInnerContainerSize() → `cc.Size` | 返回 ScrollView 的内部容器大小。 |
| getLayoutType() → `any` | 返回 ccui.ScrollView 的布局类型。 |
| getNodeByTag(tag: `number`) → `cc.Node` | 按标签返回节点 **已弃用**：从 v3.0 开始，请改用 getChildByTag。 |
| getNodes() → `any[]` | 返回内部容器的所有节点 **已弃用**：从 v3.0 开始，请改用 getChildren。 |
| getScrollBarAutoHideTime() → `number` | 获取滚动条自动隐藏时间 |
| getScrollBarColor() → `cc.Color` | 获取滚动条的颜色 |
| getScrollBarOpacity() → `number` | 获取滚动条的不透明度 |
| getScrollBarPositionFromCornerForHorizontal() → `cc.Point` | 从右上角获取水平滚动条的位置。 |
| getScrollBarPositionFromCornerForVertical() → `cc.Point` | 从右上角获取垂直滚动条的位置。 |
| getScrollBarWidth() → `number` | 获取滚动条的宽度 |
| getTouchTotalTimeThreshold() → `number` | 获取触摸总时间阈值 |
| interceptTouchEvent(event?: `any`, sender?: `any`, touch?: `any`) → `any` | 拦截触摸事件，处理其子级的触摸事件。 |
| isBounceEnabled() → `boolean` | 返回是否启用反弹 |
| isInertiaScrollEnabled() → `boolean` | 返回是否启用惯性滚动 |
| isScrollBarAutoHideEnabled() → `boolean` | 查询滚动条自动隐藏状态 |
| isScrollBarEnabled() → `boolean` | 查询滚动条状态。 |
| jumpToBottom() → `any` | 将内部容器移动到 ScrollView 的底部边界。 |
| jumpToBottomLeft() → `any` | 将内部容器移动到 ScrollView 的底部和左边界。 |
| jumpToBottomRight() → `any` | 将内部容器移动到 ScrollView 的底部和右边界。 |
| jumpToLeft() → `any` | 将内部容器移动到 ScrollView 的左边界。 |
| jumpToPercentBothDirection(percent: `cc.Point`) → `any` | 将内部容器移动到 ScrollView 的两个 _direction 百分比位置。 |
| jumpToPercentHorizontal(percent: `number`) → `any` | 将内部容器移动到 ScrollView 的水平百分比位置。 |
| jumpToPercentVertical(percent: `number`) → `any` | 将内部容器移动到 ScrollView 的垂直百分比位置。 |
| jumpToRight() → `any` | 将内部容器移动到 ScrollView 的右边界。 |
| jumpToTop() → `any` | 将内部容器移动到 ScrollView 的顶部边界。 |
| jumpToTopLeft() → `any` | 将内部容器移动到 ScrollView 的顶部和左侧边界。 |
| jumpToTopRight() → `any` | 将内部容器移动到 ScrollView 的顶部和右边界。 |
| onEnter() → `any` | 调用父类的onEnter并安排更新函数。 |
| onExit() → `any` | — |
| onTouchBegan(touch: `cc.Touch`, event: `cc.Event`) → `boolean` | ccui.ScrollView 的触摸开始事件回调处理程序。 |
| onTouchCancelled(touch?: `any`, event?: `any`) → `any` | ccui.ScrollView的触摸取消事件回调。 |
| onTouchEnded(touch?: `any`, event?: `any`) → `any` | ccui.ScrollView 的触摸结束事件回调处理程序。 |
| onTouchMoved(touch: `cc.Touch`, event: `cc.Event`) → `any` | ccui.ScrollView 的触摸移动事件回调处理程序。 |
| removeAllChildren() → `any` | 删除所有子项。 |
| removeAllChildrenWithCleanup(cleanup: `boolean`) → `any` | 删除所有子项。 |
| removeAllNodes() → `any` | 从 ccui.ScrollView 中删除所有节点。 **已弃用**：从 v3.0 开始，请改用removeAllChildren。 |
| removeChild(child: `ccui.Widget`, cleanup: `boolean`) → `boolean` | 删除小部件子项 |
| removeNode(node?: `any`) → `any` | 从 ccui.ScrollView 中删除一个节点。 **已弃用**：从v3.0开始，请使用removeChild代替。 |
| removeNodeByTag(tag?: `any`) → `any` | 通过标签删除节点 **已弃用**：从 v3.0 开始，请改用removeChildByTag。 |
| scrollToBottom(time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的底部边界。 |
| scrollToBottomLeft(time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的底部和左边界。 |
| scrollToBottomRight(time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的底部和右边界。 |
| scrollToLeft(time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的左边界。 |
| scrollToPercentBothDirection(percent: `cc.Point`, time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的两个 _direction 百分比位置。 |
| scrollToPercentHorizontal(percent: `number`, time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的水平百分比位置。 |
| scrollToPercentVertical(percent: `number`, time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的垂直百分比位置。 |
| scrollToRight(time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的右边界。 |
| scrollToTop(time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的顶部边界。 |
| scrollToTopLeft(time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的顶部和左侧边界。 |
| scrollToTopRight(time: `number`, attenuated: `boolean`) → `any` | 将内部容器滚动到 ScrollView 的顶部和右边界。 |
| setBounceEnabled(enabled: `boolean`) → `any` | 设置启用弹跳 |
| setDirection(dir: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH`) → `any` | 更改 ScrollView 的滚动方向。 |
| setInertiaScrollEnabled(enabled: `boolean`) → `any` | 设置惯性滚动启用 |
| setInnerContainerPosition(position: `cc.Point`) → `any` | 设置内容器位置 |
| setInnerContainerSize(size: `cc.Size`) → `any` | 更改 ScrollView 的内部容器大小。 |
| setLayoutType(type: `ccui.Layout.ABSOLUTE \| ccui.Layout.LINEAR_VERTICAL \| ccui.Layout.LINEAR_HORIZONTAL \| ccui.Layout.RELATIVE`) → `any` | 设置 ccui.ScrollView 的 LayoutType。 |
| setScrollBarAutoHideEnabled(autoHideEnabled: `boolean`) → `any` | 设置滚动条自动隐藏状态 |
| setScrollBarAutoHideTime(autoHideTime: `number`) → `any` | 设置滚动条自动隐藏时间 |
| setScrollBarColor(color: `cc.Color`) → `any` | 设置滚动条的颜色 |
| setScrollBarEnabled(enabled: `boolean`) → `any` | 启用切换滚动条。 |
| setScrollBarOpacity(opacity: `number`) → `any` | 设置滚动条的不透明度 |
| setScrollBarPositionFromCorner(positionFromCorner: `cc.Point`) → `any` | 从左下角（水平）和右上角（垂直）设置滚动条位置。 |
| setScrollBarPositionFromCornerForHorizontal(positionFromCorner: `cc.Point`) → `any` | 设置从左下角开始的水平滚动条位置。 |
| setScrollBarPositionFromCornerForVertical(positionFromCorner: `cc.Point`) → `any` | 设置从右上角开始的垂直滚动条位置。 |
| setScrollBarWidth(width: `number`) → `any` | 设置滚动条的宽度 |
| setTouchTotalTimeThreshold(touchTotalTimeThreshold: `number`) → `any` | 设置触摸总时间阈值 |
| stopAutoScroll() → `any` | 立即停止由任何“scrollTo\*”成员函数启动的内部容器滚动 |
| update(dt: `number`) → `any` | 更新回调处理程序。 |
| updateChildren() → `any` | — |
| visit(parent?: `any`) → `any` | — |

## `ccui.ScrollViewBar`

Cocos UI 的 ScrollViewBar 控件

> 继承自 `ccui.ProtectedNode` · 定义于 `src/extensions/ccui/uiwidgets/scroll-widget/UIScrollViewBar.js`

**构造函数**：new ccui.ScrollViewBar()

**属性**

| 签名 | 说明 |
| --- | --- |
| autoHideEnabled: `boolean` | 滚动视图栏中启用自动隐藏 |
| autoHideTime: `number` | 滚动视图栏自动隐藏时间 |
| opacity: `number` | 滚动视图栏的不透明度 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(parent: `ccui.ScrollView`, direction: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_BOTH`) → `any` | 分配并初始化 UIScrollViewBar。 |
| getOpacity() → `number` | 获取滚动条不透明度 |
| getPositionFromCorner() → `cc.Point` | 从左下角（水平）或右上角（垂直）获取滚动条位置。 |
| getWidth() → `number` | 获取滚动条的宽度 |
| init() → `boolean` | 初始化 ccui.ScrollViewBar。请不要自己调用该函数，您应该将参数传递给构造函数来初始化它。 |
| isAutoHideEnabled() → `boolean` | 查询滚动条自动隐藏状态 |
| onEnter() → `any` | — |
| onScrolled(outOfBoundary: `cc.Point`) → `any` | — |
| onTouchBegan() → `any` | 当触摸开始时，这由父 ScrollView 调用。不要直接调用这个。 |
| onTouchEnded() → `any` | 当触摸结束时，父 ScrollView 会调用此方法。不要直接调用这个。 |
| setAutoHideEnabled(autoHideEnabled: `boolean`) → `any` | 设置滚动条自动隐藏状态 |
| setOpacity(opacity: `number`) → `any` | 设置滚动条不透明度 |
| setPositionFromCorner(positionFromCorner: `cc.Point`) → `any` | 从左下角（水平）或右上角（垂直）设置滚动条位置。 |
| setWidth(width: `number`) → `any` | 设置滚动条的宽度 |
| update(dt: `any`) → `any` | — |

## `ccui.Slider`

Cocos UI 的 Slider 控件。

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UISlider.js`

**构造函数**：new ccui.Slider()

**属性**

| 签名 | 说明 |
| --- | --- |
| percent: `number` | 当前loading进度条 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addEventListener(selector: `Function`, target?: `any`) → `any` | 添加回调 |
| addEventListenerSlider(selector: `Function`, target?: `any`) → `any` | 添加事件监听器 **已弃用**：从 v3.0 开始，请使用 addEventListener 代替。 |
| ctor(barTextureName?: `any`, normalBallTextureName?: `any`, resType?: `any`) → `any` | 分配并初始化一个 UISlider。 |
| getCapInsetsBarRenderer() → `cc.Rect` | 返回滑块的九宫格边距。 |
| getCapInsetsProgressBarRenderer() → `cc.Rect` | 返回滑块的 ProgressBar 的九宫格边距。 |
| getDescription() → `string` | 返回 ccui.LoadingBar 的“类名”。 |
| getPercent() → `number` | 获取滑块的进度方向。 |
| getSlidBallDisabledRenderer() → `any` | — |
| getSlidBallNormalRenderer() → `any` | — |
| getSlidBallPressedRenderer() → `any` | — |
| getSlidBallRenderer() → `any` | — |
| getVirtualRenderer() → `any` | 返回条形渲染器。 |
| getVirtualRendererSize() → `any` | 返回条形渲染器的内容大小。 |
| getZoomScale() → `any` | — |
| hitTest(pt: `cc.Point`) → `boolean` | 测试该点是否位于loadingBar的边界框中。 |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | 覆盖小部件的“ignoreContentAdaptWithSize”方法。 |
| isScale9Enabled() → `boolean` | 返回滑块是否使用scale9渲染器。 |
| loadBarTexture(fileName: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载滑块的纹理。 |
| loadProgressBarTexture(fileName: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载滑块进度条的暗状态纹理。 |
| loadSlidBallTextureDisabled(disabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载滑块的暗状态纹理。 |
| loadSlidBallTextureNormal(normal: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载滑块的正常状态纹理。 |
| loadSlidBallTexturePressed(pressed: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载滑块球的选定状态纹理。 |
| loadSlidBallTextures(normal: `string`, pressed: `string`, disabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | 加载滑块的纹理。 |
| onTouchBegan(touch?: `any`, event?: `any`) → `any` | — |
| onTouchCancelled(touch?: `any`, event?: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch?: `any`, event?: `any`) → `any` | — |
| setCapInsetProgressBarRenderer(capInsets: `cc.Rect`) → `any` | 如果滑块使用scale9渲染器，则设置滑块的ProgressBar的capinsets。 |
| setCapInsets(capInsets: `cc.Rect`) → `any` | 如果滑块使用scale9渲染器，则设置滑块的capinsets。 |
| setCapInsetsBarRenderer(capInsets: `cc.Rect`) → `any` | 如果滑块使用的是scale9渲染器，则为滑块的渲染器设置capinsets。 |
| setPercent(percent: `number`) → `any` | 更改滑块的进度方向。 |
| setScale9Enabled(able: `boolean`) → `any` | 设置滑块是否使用scale9渲染器。 |
| setZoomScale(scale: `any`) → `any` | — |

## `ccui.Text`

Cocos UI 的文本控件。

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UIText.js`

**构造函数**：new ccui.Text()

**属性**

| 签名 | 说明 |
| --- | --- |
| boundingHeight: `number` | 标签边框区域的高度，实际内容高度受boundingHeight限制 |
| boundingWidth: `number` | 标签边框区域的宽度，实际内容宽度受boundingWidth限制 |
| font: `string` | 带有样式字符串的标签字体：例如“18 像素 Verdana” |
| fontName: `string` | 标签字体名称 |
| fontSize: `number` | 标签字体大小 |
| string: `string` | 标签的内容字符串 |
| stringLength: `number` | 标签的内容字符串长度 |
| textAlign: `number` | 标签水平对齐方式，cc.TEXT_ALIGNMENT_LEFT\|cc.TEXT_ALIGNMENT_CENTER\|cc.TEXT_ALIGNMENT_RIGHT |
| touchScaleEnabled: `boolean` | 指示触摸时标签是否会缩放 |
| verticalAlign: `number` | 标签垂直对齐：cc.VERTICAL_TEXT_ALIGNMENT_TOP\|cc.VERTICAL_TEXT_ALIGNMENT_CENTER\|cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(textContent?: `any`, fontName?: `any`, fontSize?: `any`) → `any` | 分配并初始化 UILabel。 |
| disableEffect() → `any` | 禁用渲染器的效果。 |
| enableGlow(glowColor: `any`) → `any` | 启用发光颜色 |
| enableOutline(outlineColor: `cc.Color`, outlineSize: `cc.Size`) → `any` | 启用轮廓样式并设置轮廓的颜色和大小。 |
| enableShadow(shadowColor: `cc.Color`, offset: `cc.Size`, blurRadius: `number`) → `any` | 启用阴影样式并设置颜色、偏移和模糊半径样式。 |
| getAutoRenderSize() → `any` | — |
| getDescription() → `string` | 返回 ccui.Text 的“类名”。 |
| getFontName() → `string` | 返回 ccui.Text 的字体名称。 |
| getFontSize() → `number` | 返回 ccui.Text 的字体大小 |
| getString() → `string` | 获取 ccui.Text 的字符串值。 |
| getStringLength() → `number` | 获取ccui.Text的字符串长度。 |
| getStringValue() → `string` | 获取 ccui.Text 的字符串值。 **已弃用**：从 v3.0 开始，请使用 getString 代替。 |
| getTextAreaSize() → `cc.Size` | 返回渲染器的尺寸。 |
| getTextColor() → `any` | — |
| getTextHorizontalAlignment() → `TEXT_ALIGNMENT_LEFT \| TEXT_ALIGNMENT_CENTER \| TEXT_ALIGNMENT_RIGHT` | 返回标签的水平对齐方式 |
| getTextVerticalAlignment() → `VERTICAL_TEXT_ALIGNMENT_TOP \| VERTICAL_TEXT_ALIGNMENT_CENTER \| VERTICAL_TEXT_ALIGNMENT_BOTTOM` | 获取文本垂直对齐方式。 |
| getType() → `null` | 返回 ccui.Text 的类型。 |
| getVirtualRenderer() → `any` | 返回 ccui.Text 的渲染器。 |
| getVirtualRendererSize() → `any` | 返回渲染器的内容大小。 |
| isTouchScaleChangeEnabled() → `boolean` | 获取标签启用的触摸刻度。 |
| setColor(color: `any`) → `any` | — |
| setFontName(name: `any`) → `string` | 设置字体名称 |
| setFontSize(size: `number`) → `any` | 设置字体大小 |
| setString(text: `string`) → `any` | 更改 ccui.Text 的值。 |
| setText(text: `string`) → `any` | 更改 ccui.Text 的值。 **已弃用**：从 v3.0 开始，请使用 setString() 代替。 |
| setTextAreaSize(size: `cc.Size`) → `any` | 设置文本区域大小 |
| setTextColor(color: `any`) → `any` | — |
| setTextHorizontalAlignment(alignment: `cc.TEXT_ALIGNMENT_LEFT \| cc.TEXT_ALIGNMENT_CENTER \| cc.TEXT_ALIGNMENT_RIGHT`) → `any` | 设置 cc.LabelTTF 的水平对齐方式 |
| setTextVerticalAlignment(alignment: `cc.VERTICAL_TEXT_ALIGNMENT_TOP \| cc.VERTICAL_TEXT_ALIGNMENT_CENTER \| cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM`) → `any` | 设置标签的垂直对齐方式 |
| setTouchScaleChangeEnabled(enable: `boolean`) → `any` | 设置标签启用的触摸比例。 |

## `ccui.TextAtlas`

Cocos UI 的文本图集控件。

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UITextAtlas.js`

**构造函数**：new ccui.TextAtlas()

**属性**

| 签名 | 说明 |
| --- | --- |
| string: `string` | 标签的内容字符串 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(stringValue?: `any`, charMapFile?: `any`, itemWidth?: `any`, itemHeight?: `any`, startCharMap?: `any`) → `any` | 分配并初始化 UILabelAtlas。 |
| getDescription() → `string` | 返回 ccui.TextAtlas 的“类名”。 |
| getString() → `string` | 获取 ui 文本图集的字符串值。 |
| getStringLength() → `* \| number \| long` | 返回字符串的长度。 |
| getStringValue() → `string` | 获取文本图集的字符串值。 **已弃用**：从 v3.0 开始，请使用 getString 代替。 |
| getVirtualRenderer() → `any` | 返回 ccui.TextAtlas 的渲染器。 |
| getVirtualRendererSize() → `any` | 返回渲染器的内容大小 |
| setProperty(stringValue: `string`, charMapFile: `string`, itemWidth: `number`, itemHeight: `number`, startCharMap: `string`) → `any` | 使用字符串、字符映射文件（图集）、每个元素的宽度和高度以及图集的起始字符来初始化 UILabelAtlas |
| setString(value: `string`) → `any` | 设置 ui 文本图集的字符串值。 |
| setStringValue(value: `string`) → `any` | 设置文本图集的字符串值。 **已弃用**：从 v3.0 开始，请使用 setString 代替。 |

## `ccui.TextBMFont`

> 定义于 `src/extensions/ccui/uiwidgets/UITextBMFont.js`

**构造函数**：new ccui.TextBMFont()

**属性**

| 签名 | 说明 |
| --- | --- |
| string: `string` | — |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(text: `string`, filename: `string`) → `any` | 分配并初始化 TextBMFont。 |
| getDescription() → `string` | 返回 ccui.TextBMFont 的“类名”。 |
| getString() → `string` | 返回 TextBMFont 的字符串值。 |
| getStringLength() → `number` | 返回 TextBMFont 字符串的长度。 |
| getVirtualRenderer() → `cc.Node` | 返回 TextBMFont 的渲染器 |
| getVirtualRendererSize() → `cc.Size` | 返回 TextBMFont 的内容大小 |
| setFntFile(fileName: `string`) → `any` | 使用初始字符串和 FNT 文件初始化位图字体图集 |
| setString(value: `string`) → `any` | 设置 TextBMFont 的字符串值 |
| setText(value: `string`) → `any` | 设置 TextBMFont 的字符串值 **已弃用**：从 v3.0 开始，请使用 setString 代替。 |

## `ccui.TextField`

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UITextField.js`

**构造函数**：new ccui.TextField()

**属性**

| 签名 | 说明 |
| --- | --- |
| font: `string` | 带有样式字符串的文本字段字体：例如“18 像素 Verdana” |
| fontName: `string` | 文本字段字体名称 |
| fontSize: `number` | 文本字段字体大小 |
| maxLength: `number` | 文本字段的最大长度 |
| maxLengthEnabled: `boolean` | 指示是否启用最大长度限制 |
| passwordEnabled: `boolean` | 指示文本字段是否用于输入密码 |
| placeHolder: `string` | 文本字段的占位符 |
| string: `string` | 标签的内容字符串 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addEventListener(selector?: `any`, target: `Function`) → `any` | 添加事件监听器回调。 |
| addEventListenerTextField(selector?: `any`, target: `Function`) → `any` | 向 cuci.TextField 添加事件侦听器。 **已弃用**：从 v3.0 开始，请使用 addEventListener 代替。 |
| attachWithIME() → `boolean` | 打开键盘并接收输入文本。 |
| ctor(placeholder?: `any`, fontName?: `any`, fontSize?: `any`) → `any` | 分配并初始化 UITextField。 |
| didNotSelectSelf() → `any` | 使用 IME 分离 |
| getAttachWithIME() → `boolean` | 返回是否附加IME。 |
| getAutoRenderSize() → `any` | — |
| getDeleteBackward() → `boolean` | 返回 ccui.TextField 的向后删除。 |
| getDescription() → `string` | 返回 ccui.TextField 的“类名”。 |
| getDetachWithIME() → `boolean` | 返回是否与 IME 分离。 |
| getFontName() → `string` | 返回 ccui.TextField 的字体名称。 |
| getFontSize() → `number` | 获取 ccui.TextField 的字体大小。 |
| getInsertText() → `string` | 返回 ccui.TextField 的 insertText 字符串。 |
| getMaxLength() → `number` | 返回 ccui.TextField 的最大长度。 |
| getPasswordStyleText() → `string` | 返回密码样式字符。 |
| getPlaceHolder() → `string` | 返回占位符字符串。 |
| getPlaceHolderColor() → `cc.Color` | 返回 ccui.TextField 占位符的颜色。 |
| getString() → `string` | 返回 ccui.TextField 的字符串值。 |
| getStringLength() → `number` | 返回 ccui.TextField 的长度。 |
| getStringValue() → `string` | 返回文本字段字符串值 **已弃用**：从 v3.0 开始，请使用 getString 代替。 |
| getTouchSize() → `cc.Size` | 返回 ccui.TextField 的触摸大小。 |
| getVirtualRenderer() → `any` | 返回 ccui.TextField 的渲染器。 |
| getVirtualRendererSize() → `any` | 返回 ccui.TextField 的内容大小。 |
| hitTest(pt: `cc.Point`) → `boolean` | 检查点是否在 ccui.TextField 的空间中 |
| isMaxLengthEnabled() → `boolean` | 返回是否打开字符串长度限制。 |
| isPasswordEnabled() → `boolean` | 返回是否将设置字符串作为密码字符打开。 |
| onEnter() → `any` | 调用父类的onEnter并安排更新函数。 |
| onTouchBegan(touchPoint?: `any`, unusedEvent?: `any`) → `any` | 触摸开始事件回调处理程序。 |
| setAttachWithIME(attach: `boolean`) → `any` | 设置与 IME 的连接。 |
| setDeleteBackward(deleteBackward: `boolean`) → `any` | 设置 ccui.TextField 的向后删除。 |
| setDetachWithIME(detach: `boolean`) → `any` | 设置与 IME 分离。 |
| setFontName(name: `string`) → `any` | 设置 ccui.TextField 的字体名称 |
| setFontSize(size: `number`) → `any` | 设置 ccui.TextField 的字体大小。 |
| setInsertText(insertText: `string`) → `any` | 将 insertText 字符串设置为 ccui.TextField。 |
| setMaxLength(length: `number`) → `any` | 设置 ccui.TextField 的最大长度。只有开启字符串长度限制时才有效。 |
| setMaxLengthEnabled(enable: `boolean`) → `any` | 设置是否对 ccui.TextField 打开字符串长度限制。 |
| setPasswordEnabled(enable: `boolean`) → `any` | 设置是否将设置字符串作为密码字符打开。 |
| setPasswordStyleText(styleText: `any`) → `any` | 设置密码样式字符，只有当开启设置字符串作为密码字符时才有效。 |
| setPlaceHolder(value: `string`) → `any` | 设置占位符字符串。 |
| setPlaceHolderColor(color: `any`) → `any` | 将占位符颜色设置为 ccui.TextField。 |
| setString(text: `string`) → `any` | 更改文本字段的字符串值。 |
| setText(text: `string`) → `any` | 更改文本字段的字符串值。 **已弃用**：从 v3.0 开始，请使用 setString 代替。 |
| setTextAreaSize(size: `cc.Size`) → `any` | 将文本区域大小设置为 ccui.TextField。 |
| setTextColor(textColor: `any`) → `any` | 将文本颜色设置为 ccui.TextField |
| setTextHorizontalAlignment(alignment: `any`) → `any` | 设置 ccui.TextField 的文本水平对齐方式。 |
| setTextVerticalAlignment(alignment: `any`) → `any` | 设置 ccui.TextField 的文本垂直对齐方式。 |
| setTouchAreaEnabled(enable: `any`) → `any` | 设置是否使用触摸区域。 |
| setTouchSize(size: `cc.Size`) → `any` | 设置 ccui.TextField 的触摸大小。 |
| update(dt: `any`) → `any` | — |

## `ccui.VBox`

Cocos UI 的垂直盒子。它的布局类型是ccui.Layout.LINEAR_VERTICAL。

> 继承自 `ccui.Layout` · 定义于 `src/extensions/ccui/layouts/UIVBox.js`

**构造函数**：new ccui.VBox()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(size?: `any`) → `any` | ccui.VBox的构造函数 |
| initWithSize(size: `cc.Size`) → `boolean` | 用大小初始化 VBox。 |

## `ccui.VideoPlayer`

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UIVideoPlayer.js`

**构造函数**：new ccui.VideoPlayer()

**属性**

| 签名 | 说明 |
| --- | --- |
| path: `string` | 视频路径 |

**方法**

| 签名 | 说明 |
| --- | --- |
| cleanup() → `any` | — |
| ctor(path?: `any`) → `any` | — |
| getURL() → `string` | 获取视频路径 |
| isFullScreenEnabled() → `any` | 判断是否已经全屏 |
| isKeepAspectRatioEnabled() → `any` | — |
| isPlaying() → `boolean` | 视频是否正在播放 |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| onPlayEvent() → `any` | 触发播放事件 |
| pause() → `any` | 暂停视频 |
| play() → `any` | 播放视频 |
| removeEventListener(event: `ccui.VideoPlayer.EventType`) → `any` | 删除事件 |
| resume() → `any` | 恢复视频 |
| seekTo(sec: `number`) → `any` | 跳转到指定时间点 |
| setContentSize(w?: `any`, h?: `any`) → `any` | — |
| setEventListener(event: `ccui.VideoPlayer.EventType`, callback: `Function`) → `any` | 绑定事件 |
| setFullScreenEnabled(enable: `boolean`) → `any` | 设置是否全屏 |
| setKeepAspectRatioEnabled(enable: `any`) → `any` | 是否保持纵横比 |
| setURL(address: `string`) → `any` | 设置视频地址 |
| stop() → `any` | 停止视频 |
| visit() → `any` | — |

## `ccui.WebView`

> 继承自 `ccui.Widget` · 定义于 `src/extensions/ccui/uiwidgets/UIWebView.js`

**构造函数**：new ccui.WebView()

**属性**

| 签名 | 说明 |
| --- | --- |
| path: `string` | 要在 Web 视图中显示的 url |

**方法**

| 签名 | 说明 |
| --- | --- |
| canGoBack() → `any` | 判断是否返回 |
| canGoForward() → `any` | 判断是否继续前进 |
| cleanup() → `any` | 删除节点 |
| ctor(path?: `any`) → `any` | — |
| evaluateJS(str: `string`) → `any` | 在webview内执行一段js字符串 |
| goBack() → `any` | 回去 |
| goForward() → `any` | 前进 |
| loadData(data: `any`, MIMEType: `any`, encoding: `any`, baseURL: `any`) → `any` | — |
| loadHTMLString(string: `any`, baseURL: `any`) → `any` | — |
| loadURL(url: `string`) → `any` | 加载网址 |
| reload() → `any` | 重新加载WebView |
| removeEventListener(event: `ccui.WebView.EventType`) → `any` | 删除事件 |
| setContentSize(w?: `any`, h?: `any`) → `any` | 设置内容大小 |
| setEventListener(event: `ccui.WebView.EventType`, callback: `Function`) → `any` | 绑定事件 |
| setJavascriptInterfaceScheme(scheme: `any`) → `any` | — |
| setScalesPageToFit() → `any` | 规模有限 |
| stopLoading() → `any` | 停止加载 |
| visit() → `any` | — |

## `ccui.Widget`

ccui控件和布局的基类

> 继承自 `ccui.ProtectedNode` · 定义于 `src/extensions/ccui/base-classes/UIWidget.js`

**构造函数**：new ccui.Widget()

**属性**

| 签名 | 说明 |
| --- | --- |
| actionTag: `number` | 小部件的动作标签 |
| bright: `boolean` | 指示widget是否亮 |
| enabled: `boolean` | 指示小部件是否启用 |
| focused: `boolean` | 指示小部件是否获得焦点 |
| heightPercent: `number` | 身高占父母身高的百分比 |
| name: `string` | 小部件的名称 |
| onFocusChanged: `any` | — |
| onNextFocusedWidget: `any` | 使用此功能手动指定每个方向的下一个焦点小部件 |
| opacity: `number` | — |
| sizeType: `ccui.Widget.SIZE_ABSOLUTE \| ccui.Widget.SIZE_PERCENT` | 小部件的大小类型 |
| touchEnabled: `boolean` | 指示是否启用触摸事件 |
| updateEnabled: `boolean` | 指示是否计划更新功能 |
| widgetParent: `ccui.Widget` | 当它是一个小部件时也是直接父级，否则等于 null |
| widgetType: `ccui.Widget.TYPE_WIDGET \| ccui.Widget.TYPE_CONTAINER` | 小部件的类型 |
| widthPercent: `number` | 宽度占父宽度的百分比 |
| xPercent: `number` | 以宽度百分比表示的位置 x |
| yPercent: `number` | 以高度百分比表示 y 的位置 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addCCSEventListener(callback: `function`) → `any` | 为小部件设置事件处理程序以使用 cocostudio 编辑器和框架 |
| addClickEventListener(callback: `any`) → `any` | — |
| addNode(node: `cc.Node`, zOrder: `number`, tag: `number`) → `any` | 为widget添加一个节点（该功能在-x中被删除） **已弃用**：从 v3.0 开始，请使用 addChild 代替。 |
| addTouchEventListener(selector: `Function`, target: `any`) → `any` | 设置 ccui.Widget 的触摸事件目标/选择器 |
| checkChildInfo(handleState: `number`, sender: `ccui.Widget`, touchPoint: `cc.Point`) → `any` | 调用widget父级的checkChildInfo，其子类将覆盖它。 |
| clippingParentAreaContainPoint(pt: `cc.Point`) → `boolean` | 检查某个点是否位于父母区域。 **已弃用**：从 v3.0 开始，请使用 isClippingParentContainsPoint 代替。 |
| clone() → `ccui.Widget` | 克隆一个新的小部件。 |
| ctor() → `any` | 构造函数，重写它来扩展构造行为，记得在扩展的“ctor”函数中调用“this._super()”。 |
| didNotSelectSelf() → `any` | 小部件失去焦点时的回调函数。 |
| dispatchFocusEvent(widgetLostFocus: `ccui.Widget`, widgetGetFocus: `ccui.Widget`) → `any` | 通过 EventDispatcher 调度 EventFocus |
| findNextFocusedWidget(direction: `direction`, current: `current`) → `the` | — |
| getActionTag() → `any` | — |
| getBottomBoundary() → `number` | 获取此小部件的底部边界位置。 |
| getBottomInParent() → `number` | 获取此小部件的底部边界位置。 **已弃用**：从 v3.0 开始，请改用 getBottomBoundary。 |
| getCallbackName() → `string \| Null` | 获取小部件的回调名称 |
| getCallbackType() → `string \| null` | 获取widget的回调类型 |
| getCurrentFocusedWidget() → `any` | 无论您在哪个小部件对象上调用此方法，它都会返回您精确的一个聚焦小部件 |
| getCustomSize() → `cc.Size` | 获取 ccui.Widget 的自定义大小 |
| getDescription() → `string` | 返回小部件的“类名”。 |
| getLayoutParameter(type: `ccui.LayoutParameter.NONE \| ccui.LayoutParameter.LINEAR \| ccui.LayoutParameter.RELATIVE`) → `ccui.LayoutParameter` | 获取布局参数 |
| getLayoutSize() → `cc.Size` | 获取 ccui.Widget 的布局大小。 |
| getLeftBoundary() → `number` | 获取此小部件的左边界位置。 |
| getLeftInParent() → `number` | 获取此小部件的左边界位置。 **已弃用**：从 v3.0 开始，请改用 getLeftBoundary。 |
| getNodeByTag(tag: `number`) → `cc.Node` | 通过标签获取节点 **已弃用**：从 v3.0 开始，请改用 getChildByTag。 |
| getNodes() → `any[]` | 返回所有孩子。 **已弃用**：从 v3.0 开始，请改用 getChildren。 |
| getPositionPercent() → `cc.Point` | 获取小部件的百分比 (x,y) |
| getPositionType() → `number` | 获取widget的位置类型 |
| getRightBoundary() → `number` | 获取该小部件的右边界位置。 |
| getRightInParent() → `number` | 获取该小部件的右边界位置。 **已弃用**：从 v3.0 开始，请改用 getRightBoundary。 |
| getScale() → `any` | — |
| getScaleX() → `any` | — |
| getScaleY() → `any` | — |
| getSize() → `cc.Size` | 返回小部件的大小 **已弃用**：从 v3.0 开始，请改用 getContentSize。 |
| getSizePercent() → `cc.Point` | 返回 ccui.Widget 的大小百分比 |
| getSizeType() → `ccui.Widget.SIZE_ABSOLUTE \| ccui.Widget.SIZE_PERCENT` | 获取小部件的大小类型。 |
| getTopBoundary() → `number` | 获取此小部件的顶部边界位置。 |
| getTopInParent() → `number` | 获取此小部件的顶部边界位置。 **已弃用**：从 v3.0 开始，请改用 getTopBoundary。 |
| getTouchBeganPosition() → `cc.Point` | 获取触摸开始事件的位置。 |
| getTouchEndPos() → `cc.Point` | 当选择widget时，获取widget的触摸端点。 **已弃用**：从 v3.0 开始，请改用 getTouchEndPosition。 |
| getTouchEndPosition() → `cc.Point` | 获取触摸结束事件的位置 |
| getTouchMovePos() → `cc.Point` | 获取选择 widget 时 widget 的触摸移动点。 **已弃用**：从 v3.0 开始，请改用 getTouchMovePosition。 |
| getTouchMovePosition() → `cc.Point` | 获取触摸移动事件的位置 |
| getTouchStartPos() → `cc.Point` | 当选择小部件时，获取小部件的触摸开始点。 **已弃用**：从 v3.0 开始，请改用 getTouchBeganPosition。 |
| getVirtualRenderer() → `ccui.Widget` | 获取widget的虚拟渲染器。 |
| getVirtualRendererSize() → `any` | 获取小部件的内容大小。内容大小是小部件的纹理大小。 |
| getWidgetParent() → `ccui.Widget \| null` | 当它是一个小部件时也是直接父级，否则等于 null |
| getWidgetType() → `ccui.Widget.TYPE_WIDGET \| ccui.Widget.TYPE_CONTAINER` | 获取小部件类型 |
| getWorldPosition() → `cc.Point` | 获取 ccui.Widget 的世界位置。 |
| hitTest(pt: `cc.Point`) → `boolean` | 检查一个点是否在小部件的空间中 |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | 忽略小部件大小 |
| init() → `boolean` | 初始化小部件的状态。请不要自己调用该函数，您应该将参数传递给构造函数来初始化它。 |
| interceptTouchEvent(eventType: `number`, sender: `ccui.Widget`, touch: `cc.Touch`) → `any` | 将触摸事件发送到小部件的父级，其子类将覆盖它，例如ccui.ScrollView、ccui.PageView |
| isBright() → `boolean` | 确定小部件是否亮 |
| isClippingParentContainsPoint(pt: `cc.Point`) → `boolean` | 返回裁剪父控件是否包含点。 |
| isEnabled() → `boolean` | 确定小部件是否启用 |
| isFlippedX() → `boolean` | — |
| isFlippedY() → `boolean` | — |
| isFocused() → `boolean` | 确定小部件是否处于焦点状态 |
| isFocusEnabled() → `boolean` | 返回小部件是否可以接受焦点。 |
| isHighlighted() → `boolean` | 确定小部件是否突出显示 |
| isIgnoreContentAdaptWithSize() → `boolean` | 获取是否忽略内容尺寸（自定义尺寸） |
| isLayoutComponentEnabled() → `boolean` | 返回是否启用小部件的布局组件 |
| isPropagateTouchEvents() → `boolean` | 返回小部件是否将触摸事件传播到其父级 |
| isSwallowTouches() → `boolean` | 返回小部件是否正在吞咽触摸 |
| isTouchEnabled() → `boolean` | 返回触摸是否启用。 |
| isUnifySizeEnabled() → `boolean` | — |
| longClickEvent() → `any` | — |
| onEnter() → `any` | 调用 updateSizeAndPosition 及其父级的 onEnter |
| onExit() → `any` | 调用 unscheduleUpdate 及其父级的 onExit |
| onFocusChange(widgetLostFocus: `ccui.Widget`, widgetGetFocus: `ccui.Widget`) → `any` | 当焦点改变事件发生时调用此方法 |
| onTouchBegan(touch: `cc.Touch`, event: `cc.Event`) → `boolean` | — |
| onTouchCancelled(touchPoint: `cc.Point`) → `any` | 选择小部件时调用的回调函数，并在触摸时取消。 |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchLongClicked(touchPoint: `cc.Point`) → `any` | 选择小部件并长按触摸时调用的回调函数。 |
| onTouchMoved(touch: `cc.Touch`, event: `cc.Event`) → `any` | — |
| propagateTouchEvent(event: `any`, sender: `any`, touch: `any`) → `any` | — |
| removeAllNodes() → `any` | 删除所有节点 **已弃用**：从 v3.0 开始，请改用removeAllChildren。 |
| removeNode(node: `cc.Node`, cleanup: `boolean`) → `any` | 从 ccui.Widget 中删除一个节点 **已弃用**：从v3.0开始，请使用removeChild代替。 |
| removeNodeByTag(tag: `number`, cleanup?: `boolean`) → `any` | 通过标签删除节点 **已弃用**：从 v3.0 开始，请改用removeChildByTag。 |
| requestFocus() → `any` | 当小部件调用此方法时，它将立即获得焦点。 |
| setActionTag(tag: `any`) → `any` | — |
| setBright(bright: `boolean`) → `any` | 设置小部件是否亮。默认值为true，小部件默认为明亮 |
| setBrightStyle(style: `number`) → `any` | 设置ccui.Widget的明亮风格。 |
| setCallbackName(callbackName: `string`) → `any` | 将回调名称设置为小部件。 |
| setCallbackType(callbackType: `string`) → `any` | 将回调类型设置为小部件 |
| setContentSize(contentSize: `cc.Size \| number`, height?: `number`) → `any` | 设置ccui.Widget的_customSize，如果ignoreSize为true，则内容大小为其渲染器的contentSize，否则内容大小为参数。 |
| setEnabled(enabled: `boolean`) → `any` | — |
| setFlippedX(flipX: `boolean`) → `any` | 设置小部件是否应水平翻转。 |
| setFlippedY(flipY: `boolean`) → `any` | 设置小部件是否应垂直翻转。 |
| setFocused(focus: `boolean`) → `any` | 设置小部件是否处于焦点状态 |
| setFocusEnabled(enable: `boolean`) → `any` | 设置小部件是否可以接受焦点。 |
| setHighlighted(highlight: `highlight`) → `any` | 设置小部件是否突出显示。默认值为 false，小部件默认不突出显示 |
| setLayoutComponentEnabled(enable: `boolean`) → `any` | 是否启用widget的布局组件 |
| setLayoutParameter(parameter: `ccui.LayoutParameter`) → `any` | 获取widget的LayoutParameter。 |
| setPosition(pos: `cc.Point \| number`, posY?: `number`) → `any` | 更改小部件的位置 (x,y)。 |
| setPositionPercent(percent: `cc.Point`) → `any` | 更改小部件的位置 (x,y) |
| setPositionType(type: `number`) → `any` | 更改小部件的位置类型 |
| setPositionX(x: `any`) → `any` | — |
| setPositionY(y: `any`) → `any` | — |
| setPropagateTouchEvents(isPropagate: `boolean`) → `any` | 允许小部件触摸事件传播到其父级。设置 false 将禁用传播 |
| setScale(scaleX: `any`, scaleY: `any`) → `any` | — |
| setScaleX(scaleX: `any`) → `any` | — |
| setScaleY(scaleY: `any`) → `any` | — |
| setSize(size: `cc.Size`) → `any` | 更改小部件的大小 **已弃用**：从 v3.0 开始，请使用 setContentSize 代替。 |
| setSizePercent(percent: `cc.Point`) → `any` | 更改小部件的百分比大小的百分比 |
| setSizeType(type: `ccui.Widget.SIZE_ABSOLUTE \| ccui.Widget.SIZE_PERCENT`) → `any` | TEXTURE_RES_TYPE |
| setSwallowTouches(swallow: `boolean`) → `any` | 指定小部件是否吞咽触摸 |
| setTouchEnabled(enable: `boolean`) → `any` | 设置小部件是否启用触摸。默认值为 false，小部件默认禁用触摸 |
| setUnifySizeEnabled(enable: `boolean`) → `any` | — |
| updateSizeAndPosition(parentSize?: `cc.Size`) → `any` | 按大小类型更新其大小，按位置类型更新其位置。 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.ProtectedNode.CanvasRenderCmd() → `any` | — |
| cc.ProtectedNode.create() → `cc.ProtectedNode` | 创建一个 cc.ProtectedNode 对象； **已弃用**：从 v3.0 开始，请使用 new cc.ProtectedNode() 代替。 |
| cc.ProtectedNode.WebGLRenderCmd() → `any` | — |
| ccui._TextFieldRenderer.create() → `any` | — |
| ccui.Button.create(normalImage?: `string`, selectedImage?: `string`, disableImage?: `string`, texType?: `string`) → `ccui.Button` | 分配并初始化一个 UIButton。 **已弃用**：从 v3.0 开始，请使用 new ccui.Button() 代替。 |
| ccui.CheckBox.create(backGround?: `string`, backGroundSeleted?: `string`, cross?: `string`, backGroundDisabled?: `string`, frontCrossDisabled?: `string`, texType?: `number`) → `ccui.CheckBox` | 分配并初始化一个 UICheckBox。 **已弃用**：从 v3.0 开始，请使用 new ccui.CheckBox() 代替。 |
| ccui.getLayoutManager(type: `number`) → `ccui.linearVerticalLayoutManager \| ccui.linearHorizontalLayoutManager \| ccui.relativeLayoutManager \| null` | 通过 ccui.Layout 的布局类型获取布局管理器。 |
| ccui.HBox.create(size: `cc.Size`) → `ccui.HBox` | 创建一个 HBox 对象 **已弃用**：从 v3.0 开始，请使用 new ccui.HBox(size) 代替。 |
| ccui.ImageView.create(imageFileName: `string`, texType: `number`) → `ccui.ImageView` | 分配并初始化 UIImageView。 **已弃用**：从 v3.0 开始，请使用 new ccui.ImageView() 代替。 |
| ccui.Layout.CanvasRenderCmd() → `any` | — |
| ccui.Layout.CanvasRenderCmd._getSharedCache() → `any` | — |
| ccui.Layout.create() → `ccui.Layout` | 分配并初始化 UILayout。 **已弃用**：从 v3.0 开始，请使用 new ccui.Layout() 代替。 |
| ccui.Layout.WebGLRenderCmd() → `any` | — |
| ccui.LayoutComponent.bindLayoutComponent() → `any` | — |
| ccui.ListView.create() → `any` | 分配并初始化 UIListView。 **已弃用**：从 v3.0 开始，请使用 new ccui.ListView() 代替。 |
| ccui.LoadingBar.create(textureName: `string`, percentage: `number`) → `ccui.LoadingBar` | 分配并初始化 UILoadingBar。 **已弃用**：从 v3.0 开始，请使用 new ccui.LoadingBar() 代替。 |
| ccui.MarginZero() → `ccui.Margin` | 获取零边距对象 |
| ccui.PageView.create() → `ccui.PageView` | 分配并初始化 UIPageView。 **已弃用**：从 v3.0 开始，请使用 new ccui.PageView() 代替。 |
| ccui.RelativeBox.create(size: `cc.Size`) → `ccui.RelativeBox` | 创建一个相对框 **已弃用**：从 v3.0 开始，请使用 new ccui.RelativeBox(size) 代替。 |
| ccui.RelativeLayoutParameter.create() → `ccui.RelativeLayoutParameter` | 分配并初始化一个RelativeLayoutParameter。 **已弃用**：从 v3.0 开始，请使用 new ccui.RelativeLayoutParameter() 代替。 |
| ccui.RichElementCustomNode.create(tag: `number`, color: `number`, opacity: `number`, customNode: `cc.Node`) → `ccui.RichElementCustomNode` | 创建一个 richElementCustomNode **已弃用**：从 v3.0 开始，请使用 new ccui.RichElementCustomNode() 代替。 |
| ccui.RichElementImage.create(tag: `number`, color: `cc.Color`, opacity: `number`, filePath: `string`) → `ccui.RichElementImage` | 创建一个丰富的元素图像 **已弃用**：从 v3.0 开始，请使用 new ccui.RichElementImage() 代替。 |
| ccui.RichElementText.create(tag: `number`, color: `cc.Color`, opacity: `number`, text: `string`, fontName: `string`, fontSize: `number`) → `ccui.RichElementText` | 创建一个丰富的元素文本 **已弃用**：从 v3.0 开始，请使用 new ccui.RichElementText() 代替。 |
| ccui.RichText.create() → `RichText` | 创建富文本 **已弃用**：从 v3.0 开始，请使用 new ccui.RichText() 代替。 |
| ccui.Scale9Sprite.CanvasRenderCmd() → `any` | — |
| ccui.Scale9Sprite.create(file: `string \| cc.SpriteFrame`, rect: `cc.Rect`, capInsets: `cc.Rect`) → `ccui.Scale9Sprite` | 创建一个 9 切片精灵，带有纹理文件、分隔区域和 **已弃用**：从 v3.0 开始，请使用 new ccui.Scale9Sprite(file, rect, capInsets) 代替。 |
| ccui.Scale9Sprite.createWithSpriteFrame(spriteFrame: `cc.SpriteFrame`, capInsets: `cc.Rect`) → `ccui.Scale9Sprite` | 创建一个带有 Sprite 框架的 ccui.Scale9Sprite。 **已弃用**：从 v3.0 开始，请使用“new ccui.Scale9Sprite(spriteFrame, capInsets)”代替。 |
| ccui.Scale9Sprite.createWithSpriteFrameName(spriteFrameName: `string`, capInsets: `cc.Rect`) → `Scale9Sprite` | 创建一个带有 Sprite 帧名称的 ccui.Scale9Sprite **已弃用**：从 v3.0 开始，请使用“new ccui.Scale9Sprite(spriteFrameName, capInsets)”代替。 |
| ccui.Scale9Sprite.WebGLRenderCmd() → `any` | — |
| ccui.ScrollView.CanvasRenderCmd() → `any` | — |
| ccui.ScrollView.create() → `ccui.ScrollView` | 分配并初始化 UIScrollView。 **已弃用**：从 v3.0 开始，请使用 new ccui.ScrollView() 代替。 |
| ccui.ScrollView.WebGLRenderCmd() → `any` | — |
| ccui.Slider.create() → `ccui.Slider` | 分配并初始化一个 UISlider。 **已弃用**：从 v3.0 开始，请使用 new ccui.Slider() 代替。 |
| ccui.TextAtlas.create() → `ccui.TextAtlas` | 分配并初始化 UILabelAtlas。 **已弃用**：从 v3.0 开始，请使用 new ccui.TextAtlas() 代替。 |
| ccui.TextBMFont.create() → `ccui.TextBMFont` | 分配并初始化 UILabelBMFont。 **已弃用**：从 v3.0 开始，请使用 new ccui.TextBMFont() 代替。 |
| ccui.TextField.create(placeholder: `string`, fontName: `string`, fontSize: `number`) → `ccui.TextField` | 创建一个 ccui.TextField。 **已弃用**：从 v3.0 开始，请使用 new ccui.TextField() 代替。 |
| ccui.VBox.create(size: `cc.Size`) → `ccui.VBox` | 创建一个垂直框 |
| ccui.VideoPlayer.RenderCmd() → `any` | — |
| ccui.WebView.RenderCmd() → `any` | — |
| ccui.Widget.CanvasRenderCmd() → `any` | — |
| ccui.Widget.create() → `ccui.Widget` | 分配并初始化一个 UIWidget。 |
| ccui.Widget.enableDpadNavigation(enable: `boolean`) → `any` | 使用参数 true 调用此方法以启用 Android Dpad 焦点导航功能 |
| ccui.Widget.getCurrentFocusedWidget() → `null \| ccui.Widget` | 获取当前阶段的焦点小部件。 |
| ccui.Widget.WebGLRenderCmd() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.ProtectedNode.RenderCmd` | `any` | — |
| `ccui` | `any` | Cocos UI 的命名空间 |
| `ccui.__LAYOUT_COMPONENT_NAME` | `string` | — |
| `ccui.Button.DISABLED_RENDERER_ZORDER` | `number` | ccui.Button 的禁用渲染器的 zOrder 值。 |
| `ccui.Button.NORMAL_RENDERER_ZORDER` | `number` | ccui.Button 的普通渲染器的 zOrder 值。 |
| `ccui.Button.PRESSED_RENDERER_ZORDER` | `number` | 按下的渲染器的 zOrder 值 ccui.Button。 |
| `ccui.Button.SYSTEM` | `number` | — |
| `ccui.Button.TITLE_RENDERER_ZORDER` | `number` | ccui.Button 的标题渲染器的 zOrder 值。 |
| `ccui.Button.TTF` | `number` | — |
| `ccui.Button.ZOOM_ACTION_TIME_STEP` | `number` | ccui.Button 的缩放动作时间步长 |
| `ccui.CheckBox.BOX_DISABLED_RENDERER_ZORDER` | `number` | 禁用的背景渲染器的 zOrder |
| `ccui.CheckBox.BOX_RENDERER_ZORDER` | `number` | 普通背景渲染器的 zOrder |
| `ccui.CheckBox.BOX_SELECTED_RENDERER_ZORDER` | `number` | 所选背景渲染器的 zOrder |
| `ccui.CheckBox.EVENT_SELECTED` | `number` | ccui.CheckBox 事件的选中状态。 |
| `ccui.CheckBox.EVENT_UNSELECTED` | `number` | ccui.CheckBox 事件的未选中状态。 |
| `ccui.CheckBox.FRONT_CROSS_DISABLED_RENDERER_ZORDER` | `number` | 禁用的前端渲染器的 zOrder |
| `ccui.CheckBox.FRONT_CROSS_RENDERER_ZORDER` | `number` | 普通前端渲染器的 zOrder |
| `ccui.cocosGUIVersion` | `string` | Cocos UI 版本 |
| `ccui.ImageView.RENDERER_ZORDER` | `number` | ccui.ImageView 渲染器的 zOrder 值。 |
| `ccui.Label` | `any` | 分配并初始化 UILabel。 **已弃用**：从 v3.0 开始，请使用 new ccui.Text() 代替。 |
| `ccui.Layout.ABSOLUTE` | `number` | ccui.Layout 布局类型的绝对值。 |
| `ccui.Layout.BACKGROUND_IMAGE_ZORDER` | `number` | ccui.Layout 的图像背景的 zOrder 值。 |
| `ccui.Layout.BACKGROUND_RENDERER_ZORDER` | `number` | ccui.Layout 的颜色背景的 zOrder 值。 |
| `ccui.Layout.BG_COLOR_GRADIENT` | `number` | ccui.Layout的背景色类型的渐变，它会使用一个LayerGradient来绘制背景。 |
| `ccui.Layout.BG_COLOR_NONE` | `number` | ccui.Layout 的背景颜色类型 None |
| `ccui.Layout.BG_COLOR_SOLID` | `number` | ccui.Layout的背景颜色类型的实体，它将使用LayerColor来绘制背景。 |
| `ccui.Layout.CLIPPING_SCISSOR` | `number` | ccui.Layout的裁剪类型的剪刀。 |
| `ccui.Layout.CLIPPING_STENCIL` | `number` | ccui.Layout 的裁剪类型的模板。 |
| `ccui.Layout.LINEAR_HORIZONTAL` | `number` | ccui.Layout 布局类型的水平方向。 |
| `ccui.Layout.LINEAR_VERTICAL` | `number` | ccui.Layout 布局类型的垂直方向。 |
| `ccui.Layout.RELATIVE` | `number` | ccui.Layout 布局类型的相对值。 |
| `ccui.Layout.WebGLRenderCmd._layer` | `number` | — |
| `ccui.Layout.WebGLRenderCmd._visit_once` | `boolean` | — |
| `ccui.LayoutComponent_PositionType` | `any` | — |
| `ccui.LayoutComponent_ReferencePoint` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `ccui.LayoutComponent_SizeType` | `any` | — |
| `ccui.LayoutComponent.horizontalEdge` | `any` | — |
| `ccui.LayoutComponent.NAME` | `string` | — |
| `ccui.LayoutComponent.verticalEdge` | `any` | — |
| `ccui.LayoutParameter.LINEAR` | `number` | ccui.LayoutParameter 类型的线性。 |
| `ccui.LayoutParameter.NONE` | `number` | ccui.LayoutParameter 的类型为 none。 |
| `ccui.LayoutParameter.RELATIVE` | `number` | ccui.LayoutParameter 类型的相对值。 |
| `ccui.LINEAR_GRAVITY_BOTTOM` | `number` | — |
| `ccui.LINEAR_GRAVITY_CENTER_HORIZONTAL` | `number` | — |
| `ccui.LINEAR_GRAVITY_CENTER_VERTICAL` | `number` | — |
| `ccui.LINEAR_GRAVITY_LEFT` | `number` | — |
| `ccui.LINEAR_GRAVITY_NONE` | `number` | — |
| `ccui.LINEAR_GRAVITY_RIGHT` | `number` | — |
| `ccui.LINEAR_GRAVITY_TOP` | `number` | — |
| `ccui.LinearLayoutParameter.BOTTOM` | `number` | ccui.LinearLayoutParameter 的线性重力的底部。 |
| `ccui.LinearLayoutParameter.CENTER_HORIZONTAL` | `number` | ccui.LinearLayoutParameter 线性重力的水平中心。 |
| `ccui.LinearLayoutParameter.CENTER_VERTICAL` | `number` | ccui.LinearLayoutParameter 线性重力的垂直中心。 |
| `ccui.LinearLayoutParameter.LEFT` | `number` | ccui.LinearLayoutParameter 线性重力的左侧。 |
| `ccui.LinearLayoutParameter.NONE` | `number` | ccui.LinearLayoutParameter 的线性重力。 |
| `ccui.LinearLayoutParameter.RIGHT` | `number` | ccui.LinearLayoutParameter 线性重力的右侧。 |
| `ccui.LinearLayoutParameter.TOP` | `number` | ccui.LinearLayoutParameter 的线性重力的顶部。 |
| `ccui.ListView.EVENT_SELECTED_ITEM` | `number` | ccui.ListView事件的标记选择项。 |
| `ccui.ListView.GRAVITY_BOTTOM` | `number` | ccui.ListView重力的底部标志。 |
| `ccui.ListView.GRAVITY_CENTER_HORIZONTAL` | `number` | ccui.ListView 重力的中心水平标志。 |
| `ccui.ListView.GRAVITY_CENTER_VERTICAL` | `number` | ccui.ListView 重力的中心垂直标志。 |
| `ccui.ListView.GRAVITY_LEFT` | `number` | ccui.ListView重力的左标志。 |
| `ccui.ListView.GRAVITY_RIGHT` | `number` | ccui.ListView重力的右旗。 |
| `ccui.ListView.GRAVITY_TOP` | `number` | ccui.ListView重力的顶部标志。 |
| `ccui.ListView.MAGNETIC_BOTH_END` | `number` | ccui.ListView 磁性两端类型的标志。 |
| `ccui.ListView.MAGNETIC_BOTTOM` | `number` | ccui.ListView磁底类型的标志。 |
| `ccui.ListView.MAGNETIC_CENTER` | `number` | ccui.ListView的磁心类型标志。 |
| `ccui.ListView.MAGNETIC_LEFT` | `number` | ccui.ListView的磁左类型标志。 |
| `ccui.ListView.MAGNETIC_NONE` | `number` | ccui.ListView 的无磁性类型标志。 |
| `ccui.ListView.MAGNETIC_RIGHT` | `number` | ccui.ListView的磁力右侧类型标志。 |
| `ccui.ListView.MAGNETIC_TOP` | `number` | ccui.ListView的磁力顶部类型的标志。 |
| `ccui.ListView.ON_SELECTED_ITEM_END` | `number` | ccui.ListView 事件的标记所选项目结束。 |
| `ccui.ListView.ON_SELECTED_ITEM_START` | `number` | ccui.ListView 事件的标志所选项目开始。 |
| `ccui.LoadingBar.RENDERER_ZORDER` | `number` | ccui.LoadingBar 渲染器的 zOrder 值。 |
| `ccui.LoadingBar.TYPE_LEFT` | `number` | ccui.LoadingBar 的左方向。 |
| `ccui.LoadingBar.TYPE_RIGHT` | `number` | ccui.LoadingBar 的正确方向。 |
| `ccui.PageView.DIRECTION_LEFT` | `number` | ccui.PageView自动滚动方向的右标志。 |
| `ccui.PageView.DIRECTION_RIGHT` | `number` | ccui.PageView自动滚动方向的右标志。 |
| `ccui.PageView.EVENT_TURNING` | `number` | ccui.PageView事件的翻转标志。 |
| `ccui.PageView.TOUCH_DIR_LEFT` | `number` | ccui.PageView触摸方向的左标志。 |
| `ccui.PageView.TOUCH_DIR_RIGHT` | `number` | ccui.PageView触摸方向的右标志。 |
| `ccui.PageViewIndicator.CIRCLE_IMAGE` | `string` | — |
| `ccui.PageViewIndicator.CIRCLE_IMAGE_KEY` | `string` | — |
| `ccui.PageViewIndicator.SPACE_BETWEEN_INDEX_NODES_DEFAULT` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_ABOVE_CENTER` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_ABOVE_LEFT` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_ABOVE_RIGHT` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_BELOW_BOTTOM` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_BELOW_CENTER` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_BELOW_TOP` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_LEFT_BOTTOM` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_LEFT_CENTER` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_LEFT_TOP` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_RIGHT_BOTTOM` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_RIGHT_CENTER` | `number` | — |
| `ccui.RELATIVE_ALIGN_LOCATION_RIGHT_TOP` | `number` | — |
| `ccui.RELATIVE_ALIGN_NONE` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_BOTTOM_CENTER_HORIZONTAL` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_CENTER` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_LEFT_BOTTOM` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_LEFT_CENTER_VERTICAL` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_RIGHT_BOTTOM` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_RIGHT_CENTER_VERTICAL` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_TOP_CENTER_HORIZONTAL` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_TOP_LEFT` | `number` | — |
| `ccui.RELATIVE_ALIGN_PARENT_TOP_RIGHT` | `number` | — |
| `ccui.RelativeLayoutParameter.CENTER_IN_PARENT` | `number` | ccui.RelativeLayoutParameter 的相对对齐父级的中心。 |
| `ccui.RelativeLayoutParameter.LOCATION_ABOVE_CENTER` | `number` | ccui.RelativeLayoutParameter 相对对齐中心上方的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_ABOVE_LEFTALIGN` | `number` | ccui.RelativeLayoutParameter 相对对齐左对齐上方的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_ABOVE_RIGHTALIGN` | `number` | ccui.RelativeLayoutParameter 相对对齐的右对齐上方的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_BELOW_CENTER` | `number` | ccui.RelativeLayoutParameter 相对对齐中心下方的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_BELOW_LEFTALIGN` | `number` | ccui.RelativeLayoutParameter 相对对齐左对齐下方的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_BELOW_RIGHTALIGN` | `number` | ccui.RelativeLayoutParameter 相对对齐的右对齐下方的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_LEFT_OF_BOTTOMALIGN` | `number` | ccui.RelativeLayoutParameter 相对对齐底部对齐左侧的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_LEFT_OF_CENTER` | `number` | ccui.RelativeLayoutParameter 相对对齐中心左侧的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_LEFT_OF_TOPALIGN` | `number` | ccui.RelativeLayoutParameter 相对对齐的上对齐左侧位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_RIGHT_OF_BOTTOMALIGN` | `number` | ccui.RelativeLayoutParameter 相对对齐的下对齐位置右侧。 |
| `ccui.RelativeLayoutParameter.LOCATION_RIGHT_OF_CENTER` | `number` | ccui.RelativeLayoutParameter 相对对齐中心右侧的位置。 |
| `ccui.RelativeLayoutParameter.LOCATION_RIGHT_OF_TOPALIGN` | `number` | ccui.RelativeLayoutParameter 相对对齐的上对齐位置右侧。 |
| `ccui.RelativeLayoutParameter.NONE` | `number` | ccui.RelativeLayoutParameter 的无相对对齐。 |
| `ccui.RelativeLayoutParameter.PARENT_BOTTOM_CENTER_HORIZONTAL` | `number` | ccui.RelativeLayoutParameter 的相对对齐的父级底部中心水平。 |
| `ccui.RelativeLayoutParameter.PARENT_LEFT_BOTTOM` | `number` | ccui.RelativeLayoutParameter 的相对对齐父级的左下角。 |
| `ccui.RelativeLayoutParameter.PARENT_LEFT_CENTER_VERTICAL` | `number` | ccui.RelativeLayoutParameter 相对对齐的父级左中心垂直。 |
| `ccui.RelativeLayoutParameter.PARENT_RIGHT_BOTTOM` | `number` | ccui.RelativeLayoutParameter 的相对对齐父级的右下角。 |
| `ccui.RelativeLayoutParameter.PARENT_RIGHT_CENTER_VERTICAL` | `number` | ccui.RelativeLayoutParameter 相对对齐的父级右中心垂直。 |
| `ccui.RelativeLayoutParameter.PARENT_TOP_CENTER_HORIZONTAL` | `number` | ccui.RelativeLayoutParameter 的相对对齐父级的顶部中心水平。 |
| `ccui.RelativeLayoutParameter.PARENT_TOP_LEFT` | `number` | ccui.RelativeLayoutParameter 的相对对齐父级的左上角。 |
| `ccui.RelativeLayoutParameter.PARENT_TOP_RIGHT` | `number` | ccui.RelativeLayoutParameter 的父级右上角的相对对齐。 |
| `ccui.RichElement.CUSTOM` | `number` | 丰富元素的自定义类型。 |
| `ccui.RichElement.IMAGE` | `number` | 元素丰富的图像类型。 |
| `ccui.RichElement.TEXT` | `number` | 丰富元素的文本类型。 |
| `ccui.Scale9Sprite.POSITIONS_BOTTOM` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_BOTTOMRIGHT` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_CENTRE` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_LEFT` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_RIGHT` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_TOP` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_TOPLEFT` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_TOPRIGHT` | `number` | — |
| `ccui.Scale9Sprite.state` | `any` | — |
| `ccui.ScrollView.DIR_BOTH` | `number` | ccui.ScrollView 方向的两个标志。 |
| `ccui.ScrollView.DIR_HORIZONTAL` | `number` | ccui.ScrollView 方向的水平标志。 |
| `ccui.ScrollView.DIR_NONE` | `number` | ccui.ScrollView 方向的 none 标志。 |
| `ccui.ScrollView.DIR_VERTICAL` | `number` | ccui.ScrollView 方向的垂直标志。 |
| `ccui.ScrollView.EVENT_AUTOSCROLL_ENDED` | `number` | ccui.ScrollView 事件的标志自动滚动结束。 |
| `ccui.ScrollView.EVENT_BOUNCE_BOTTOM` | `number` | ccui.ScrollView 事件的标志反弹底部。 |
| `ccui.ScrollView.EVENT_BOUNCE_LEFT` | `number` | ccui.ScrollView 事件的标志向左反弹。 |
| `ccui.ScrollView.EVENT_BOUNCE_RIGHT` | `number` | 标志在 ccui.ScrollView 事件的右侧反弹。 |
| `ccui.ScrollView.EVENT_BOUNCE_TOP` | `number` | 标志在 ccui.ScrollView 事件的顶部反弹。 |
| `ccui.ScrollView.EVENT_CONTAINER_MOVED` | `number` | ccui.ScrollView 事件的标志容器已移动。 |
| `ccui.ScrollView.EVENT_SCROLL_TO_BOTTOM` | `number` | 该标志滚动到 ccui.ScrollView 事件的底部。 |
| `ccui.ScrollView.EVENT_SCROLL_TO_LEFT` | `number` | 该标志滚动到 ccui.ScrollView 事件的左侧。 |
| `ccui.ScrollView.EVENT_SCROLL_TO_RIGHT` | `number` | 该标志滚动到 ccui.ScrollView 事件的右侧。 |
| `ccui.ScrollView.EVENT_SCROLL_TO_TOP` | `number` | 该标志滚动到 ccui.ScrollView 事件的顶部。 |
| `ccui.ScrollView.EVENT_SCROLLING` | `number` | ccui.ScrollView事件的滚动标志。 |
| `ccui.ScrollView.MOVEDIR_BOTTOM` | `number` | — |
| `ccui.ScrollView.MOVEDIR_LEFT` | `number` | — |
| `ccui.ScrollView.MOVEDIR_RIGHT` | `number` | — |
| `ccui.ScrollView.MOVEDIR_TOP` | `number` | — |
| `ccui.ScrollViewBar.BODY_IMAGE_1_PIXEL_HEIGHT` | `string` | — |
| `ccui.ScrollViewBar.BODY_IMAGE_1_PIXEL_HEIGHT_KEY` | `string` | — |
| `ccui.ScrollViewBar.DEFAULT_AUTO_HIDE_TIME` | `number` | — |
| `ccui.ScrollViewBar.DEFAULT_MARGIN` | `number` | — |
| `ccui.ScrollViewBar.DEFAULT_SCROLLBAR_OPACITY` | `number` | — |
| `ccui.ScrollViewBar.HALF_CIRCLE_IMAGE` | `string` | — |
| `ccui.ScrollViewBar.HALF_CIRCLE_IMAGE_KEY` | `string` | — |
| `ccui.Slider.BALL_RENDERER_ZORDER` | `number` | ccui.Slider 球渲染器的 zOrder 值。 |
| `ccui.Slider.BASEBAR_RENDERER_ZORDER` | `number` | ccui.Slider 的基础条形渲染器的 zOrder 值。 |
| `ccui.Slider.EVENT_PERCENT_CHANGED` | `number` | ccui.Slider 的百分比变化事件标志。 |
| `ccui.Slider.PROGRESSBAR_RENDERER_ZORDER` | `number` | ccui.Slider 的进度条渲染器的 zOrder 值。 |
| `ccui.Text.RENDERER_ZORDER` | `number` | ccui.Text 渲染器的 zOrder 值。 |
| `ccui.Text.Type` | `any` | — |
| `ccui.TextAtlas.RENDERER_ZORDER` | `number` | ccui.TextAtlas 渲染器的 zOrder 值。 |
| `ccui.TextBMFont.RENDERER_ZORDER` | `number` | TextBMFont 渲染器的 zOrder 值。 |
| `ccui.TextField.EVENT_ATTACH_WITH_IME` | `number` | ccui.TextField 的 IME 事件标志附加 |
| `ccui.TextField.EVENT_DELETE_BACKWARD` | `number` | ccui.TextField 的删除向后事件标志 |
| `ccui.TextField.EVENT_DETACH_WITH_IME` | `number` | 与 ccui.TextField 的 IME 事件标志分离 |
| `ccui.TextField.EVENT_INSERT_TEXT` | `number` | ccui.TextField 的插入文本事件标志 |
| `ccui.TextField.RENDERER_ZORDER` | `number` | ccui.TextField 渲染器的 zOrder 值。 |
| `ccui.VideoPlayer.elements` | `any[]` | — |
| `ccui.VideoPlayer.EventType` | `{PLAYING: string, PAUSED: string, STOPPED: string, COMPLETED: string}` | VideoPlayer 支持的事件列表 |
| `ccui.VideoPlayer.pauseElements` | `any[]` | — |
| `ccui.WebView.EventType` | `{LOADING: string, LOADED: string, ERROR: string}` | WebView 支持的事件列表 |
| `ccui.Widget._focusNavigationController` | `ccui._FocusNavigationController` | — |
| `ccui.Widget.BRIGHT_STYLE_HIGH_LIGHT` | `number` | ccui.Widget的轻快明亮风格。 |
| `ccui.Widget.BRIGHT_STYLE_NONE` | `number` | ccui.Widget没有明亮的风格。 |
| `ccui.Widget.BRIGHT_STYLE_NORMAL` | `number` | ccui.Widget的正常明亮风格。 |
| `ccui.Widget.DOWN` | `number` | ccui.Widget 焦点方向向下 |
| `ccui.Widget.LEFT` | `number` | ccui.Widget 焦点方向左侧 |
| `ccui.Widget.LOCAL_TEXTURE` | `number` | 加载 ccui.Widget 的图像文件纹理类型。 |
| `ccui.Widget.PLIST_TEXTURE` | `number` | ccui.Widget 的精灵帧纹理类型加载。 |
| `ccui.Widget.POSITION_ABSOLUTE` | `number` | ccui.Widget 位置类型的绝对值。 |
| `ccui.Widget.POSITION_PERCENT` | `number` | ccui.Widget 位置类型的百分比。 |
| `ccui.Widget.RIGHT` | `number` | ccui.Widget 焦点方向右侧 |
| `ccui.Widget.SIZE_ABSOLUTE` | `number` | ccui.Widget 大小类型的绝对值。 |
| `ccui.Widget.SIZE_PERCENT` | `number` | ccui.Widget 大小类型的百分比。 |
| `ccui.Widget.TOUCH_BEGAN` | `number` | ccui.Widget的触摸事件的触摸开始类型 |
| `ccui.Widget.TOUCH_CANCELED` | `number` | ccui.Widget的触摸事件的触摸取消类型 |
| `ccui.Widget.TOUCH_ENDED` | `number` | ccui.Widget的触摸事件的触摸结束类型 |
| `ccui.Widget.TOUCH_MOVED` | `number` | ccui.Widget的触摸事件的触摸移动类型 |
| `ccui.Widget.TYPE_CONTAINER` | `number` | ccui 控件容器的类型代码。 |
| `ccui.Widget.TYPE_WIDGET` | `number` | ccui 控件的 Widget 的类型代码。 |
| `ccui.Widget.UP` | `number` | ccui.Widget 焦点方向向上 |
