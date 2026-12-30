# CCUI Widgets

Source: `src/extensions/ccui/` · classes 42 · functions 44 · constants / vars 202

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.ProtectedNode](#ccprotectednode) | `cc.Node` | A class inhert from cc.Node, use for saving some protected children in other list. |
| [ccui._FocusNavigationController](#ccui_focusnavigationcontroller) | `—` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| [ccui._TextFieldRenderer](#ccui_textfieldrenderer) | `cc.TextFieldTTF` | — |
| [ccui.Button](#ccuibutton) | `ccui.Widget` | The button controls of Cocos UI. |
| [ccui.CheckBox](#ccuicheckbox) | `ccui.Widget` | The CheckBox control of Cocos UI. |
| [ccui.HBox](#ccuihbox) | `ccui.Layout` | The horizontal box of Cocos UI. Its layout type is ccui.Layout.LINEAR_HORIZONTAL. |
| [ccui.helper](#ccuihelper) | `—` | ccui.helper is the singleton object which is the Helper object contains some functions for seek widget |
| [ccui.ImageView](#ccuiimageview) | `ccui.Widget` | The ImageView control of Cocos GUI |
| [ccui.LabelBMFont](#ccuilabelbmfont) | `ccui.Widget` | The TextBMFont control of Cocos UI, it rendered by LabelBMFont. |
| [ccui.Layout](#ccuilayout) | `ccui.Widget` | ccui.Layout is the base class of ccui.PageView and ccui.ScrollView, it does layout by layout manager |
| [ccui.LayoutComponent](#ccuilayoutcomponent) | `cc.Component` | — |
| [ccui.LayoutParameter](#ccuilayoutparameter) | `ccui.Class` | Layout parameter contains a margin and layout parameter type. It uses for ccui.LayoutManager. |
| [ccui.LayoutParameter.create](#ccuilayoutparametercreate) | `—` | allocates and initializes a LayoutParameter. |
| [ccui.linearHorizontalLayoutManager](#ccuilinearhorizontallayoutmanager) | `—` | ccui.linearHorizontalLayoutManager is a singleton object which is the linear horizontal layout manager for ccui.Layout |
| [ccui.LinearLayoutParameter](#ccuilinearlayoutparameter) | `ccui.LayoutParameter` | The linear of Layout parameter. its parameter type is ccui.LayoutParameter.LINEAR. |
| [ccui.LinearLayoutParameter.create](#ccuilinearlayoutparametercreate) | `—` | allocates and initializes a LayoutParameter. |
| [ccui.linearVerticalLayoutManager](#ccuilinearverticallayoutmanager) | `—` | ccui.linearVerticalLayoutManager is a singleton object which is the linear vertical layout manager for ccui.Layout. |
| [ccui.ListView](#ccuilistview) | `ccui.ScrollView` | The list view control of Cocos UI. |
| [ccui.LoadingBar](#ccuiloadingbar) | `ccui.Widget` | The LoadingBar control of Cocos UI. |
| [ccui.Margin](#ccuimargin) | `ccui.Class` | Base class for ccui.Margin |
| [ccui.PageView](#ccuipageview) | `ccui.ListView` | The PageView control of Cocos UI. |
| [ccui.PageViewIndicator](#ccuipageviewindicator) | `ccui.ProtectedNode` | The PageViewIndicator control of Cocos UI |
| [ccui.RelativeBox](#ccuirelativebox) | `ccui.Layout` | The Relative box for Cocos UI layout. Its layout type is ccui.Layout.RELATIVE. |
| [ccui.relativeLayoutManager](#ccuirelativelayoutmanager) | `—` | ccui.relativeLayoutManager is the singleton object which is the relative layout manager for ccui.Layout, it has a _doLayout function to do layout. |
| [ccui.RelativeLayoutParameter](#ccuirelativelayoutparameter) | `ccui.LayoutParameter` | The relative of layout parameter. Its layout parameter type is ccui.LayoutParameter.RELATIVE. |
| [ccui.RichElement](#ccuirichelement) | `ccui.Class` | ccui.RichElement is the base class of RichElementText, RichElementImage etc. It has type, tag, color and opacity attributes. |
| [ccui.RichElementCustomNode](#ccuirichelementcustomnode) | `ccui.RichElement` | The custom node element for RichText. |
| [ccui.RichElementImage](#ccuirichelementimage) | `ccui.RichElement` | The image element for RichText, it has filePath, textureRect, textureType attributes. |
| [ccui.RichElementText](#ccuirichelementtext) | `ccui.RichElement` | The text element for RichText, it has text, fontName, fontSize attributes. |
| [ccui.RichText](#ccuirichtext) | `ccui.Widget` | The rich text control of Cocos UI. It receives text, image, and custom node as its children to display. |
| [ccui.Scale9Sprite](#ccuiscale9sprite) | `cc.Node` | — |
| [ccui.ScrollView](#ccuiscrollview) | `ccui.Layout` | The ScrollView control of Cocos UI |
| [ccui.ScrollViewBar](#ccuiscrollviewbar) | `ccui.ProtectedNode` | The ScrollViewBar control of Cocos UI |
| [ccui.Slider](#ccuislider) | `ccui.Widget` | The Slider control of Cocos UI. |
| [ccui.Text](#ccuitext) | `ccui.Widget` | The text control of Cocos UI. |
| [ccui.TextAtlas](#ccuitextatlas) | `ccui.Widget` | The text atlas control of Cocos UI. |
| [ccui.TextBMFont](#ccuitextbmfont) | `—` | — |
| [ccui.TextField](#ccuitextfield) | `ccui.Widget` | — |
| [ccui.VBox](#ccuivbox) | `ccui.Layout` | The vertical box of Cocos UI. Its layout type is ccui.Layout.LINEAR_VERTICAL. |
| [ccui.VideoPlayer](#ccuivideoplayer) | `ccui.Widget` | — |
| [ccui.WebView](#ccuiwebview) | `ccui.Widget` | — |
| [ccui.Widget](#ccuiwidget) | `ccui.ProtectedNode` | The base class for ccui controls and layout |

## `cc.ProtectedNode`

A class inhert from cc.Node, use for saving some protected children in other list.

> Inherits from `cc.Node` · Defined in `src/extensions/ccui/base-classes/CCProtectedNode.js`

**Constructor**:new cc.ProtectedNode()

**Methods**

| Signature | Description |
| --- | --- |
| addProtectedChild(child: `cc.Node`, localZOrder?: `number`, tag?: `number`) → `any` | — |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| getProtectedChildByTag(tag: `number`) → `cc.Node` | Gets a child from the container with its tag |
| removeAllProtectedChildren() → `any` | Removes all children from the container with a cleanup. |
| removeAllProtectedChildrenWithCleanup(cleanup?: `boolean`) → `any` | Removes all children from the container, and do a cleanup to all running actions depending on the cleanup parameter. |
| removeProtectedChild(child: `cc.Node`, cleanup?: `boolean`) → `any` | Removes a child from the container. It will also cleanup all running actions depending on the cleanup parameter. |
| removeProtectedChildByTag(tag: `number`, cleanup?: `boolean`) → `any` | Removes a child from the container by tag value. |
| reorderProtectedChild(child: `cc.Node`, localZOrder: `number`) → `any` | Reorders a child according to a new z value. |
| sortAllProtectedChildren() → `any` | — |
| visit(parent?: `any`) → `any` | — |

## `ccui._FocusNavigationController`

\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*

> Defined in `src/extensions/ccui/base-classes/UIWidget.js`

**Methods**

| Signature | Description |
| --- | --- |
| enableFocusNavigation(flag: `any`) → `any` | — |

## `ccui._TextFieldRenderer`

> Inherits from `cc.TextFieldTTF` · Defined in `src/extensions/ccui/uiwidgets/UITextField.js`

**Constructor**:new ccui._TextFieldRenderer()

**Methods**

| Signature | Description |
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

The button controls of Cocos UI.

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UIButton.js`

**Constructor**:new ccui.Button()

**Properties**

| Signature | Description |
| --- | --- |
| pressedActionEnabled: `boolean` | Indicate whether button has zoom effect when clicked |
| titleColor: `cc.Color` | The content string font color of the button title |
| titleFont: `string` | The content string font of the button title |
| titleFontColor: `cc.Color` | — |
| titleFontName: `string` | The content string font name of the button title |
| titleFontSize: `number` | The content string font size of the button title |
| titleText: `string` | The content string of the button title |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(normalImage?: `any`, selectedImage?: `any`, disableImage?: `any`, texType?: `any`) → `any` | Allocates and initializes a UIButton. |
| getCapInsetsDisabledRenderer() → `cc.Rect` | Returns disable renderer cap insets. |
| getCapInsetsNormalRenderer() → `cc.Rect` | Returns normal renderer cap insets. |
| getCapInsetsPressedRenderer() → `cc.Rect` | Returns pressed renderer cap insets. |
| getDescription() → `string` | Returns the "class name" of widget. |
| getNormalTextureSize() → `cc.Size` | Returns the normalize of texture size |
| getTitleColor() → `cc.Color` | Returns title color of ccui.Button |
| getTitleFontName() → `string` | Gets title fontName of ccui.Button. |
| getTitleFontSize() → `number` | Returns title fontSize of ccui.Button. |
| getTitleRenderer() → `cc.LabelTTF` | Get the title renderer. |
| getTitleText() → `string` | Returns title text of ccui.Button |
| getVirtualRenderer() → `any` | Gets the Virtual Renderer of widget. |
| getVirtualRendererSize() → `any` | Returns the renderer size. |
| getZoomScale() → `number` | Returns a zoom scale |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | Sets whether ignore the widget size |
| isScale9Enabled() → `boolean` | Returns button is using scale9 renderer or not. |
| loadTextureDisabled(disabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Load dark state texture for button. |
| loadTextureNormal(normal: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Load normal state texture for button. |
| loadTexturePressed(selected: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Load selected state texture for button. |
| loadTextures(normal: `string`, selected: `string`, disabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Load textures for button. |
| setCapInsets(capInsets: `cc.Rect`) → `any` | Sets capinsets for button, if button is using scale9 renderer. |
| setCapInsetsDisabledRenderer(capInsets: `cc.Rect`) → `any` | Sets capinsets for button, if button is using scale9 renderer. |
| setCapInsetsNormalRenderer(capInsets: `cc.Rect`) → `any` | Sets capinsets for button, if button is using scale9 renderer. |
| setCapInsetsPressedRenderer(capInsets: `cc.Rect`) → `any` | Sets capinsets for button, if button is using scale9 renderer. |
| setPressedActionEnabled(enabled: `boolean`) → `any` | Changes if button can be clicked zoom effect. |
| setScale9Enabled(able: `boolean`) → `any` | Sets if button is using scale9 renderer. |
| setTitleColor(color: `cc.Color`) → `any` | Sets title color to ccui.Button. |
| setTitleFontName(fontName: `string`) → `any` | Sets title fontName to ccui.Button. |
| setTitleFontSize(size: `cc.Size`) → `any` | Sets title fontSize to ccui.Button |
| setTitleText(text: `string`) → `any` | Sets title text to ccui.Button |
| setZoomScale(scale: `any`) → `any` | When user pressed the button, the button will zoom to a scale. |

## `ccui.CheckBox`

The CheckBox control of Cocos UI.

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UICheckBox.js`

**Constructor**:new ccui.CheckBox()

**Properties**

| Signature | Description |
| --- | --- |
| selected: `boolean` | Indicate whether the check box has been selected |

**Methods**

| Signature | Description |
| --- | --- |
| addEventListener(selector: `Function`, target?: `any`) → `any` | add a call back function would called when checkbox is selected or unselected. |
| addEventListenerCheckBox(selector: `Function`, target?: `any`) → `any` | add event listener to ccui.CheckBox. it would called when checkbox is selected or unselected. **Deprecated**:since v3.0, please use addEventListener instead. |
| ctor(backGround?: `any`, backGroundSelected?: `any`, cross?: `any`, backGroundDisabled?: `any`, frontCrossDisabled?: `any`, texType?: `any`) → `any` | allocates and initializes a UICheckBox. |
| getDescription() → `string` | Returns the "class name" of widget. |
| getSelectedState() → `any` | **Deprecated**:since v3.1, please use isSelected. |
| getVirtualRenderer() → `any` | override "getVirtualRenderer" method of widget. |
| getVirtualRendererSize() → `any` | Returns the content size of Renderer. |
| getZoomScale() → `any` | — |
| isSelected() → `boolean` | Returns the selected state of ccui.CheckBox. |
| loadTextureBackGround(backGround: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads background texture for checkbox. |
| loadTextureBackGroundDisabled(backGroundDisabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads disabled state of backGround texture for checkbox. |
| loadTextureBackGroundSelected(backGroundSelected: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads selected state of background texture for checkbox. |
| loadTextureFrontCross(cross: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads cross texture for checkbox. |
| loadTextureFrontCrossDisabled(frontCrossDisabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads frontCrossDisabled texture for checkbox. |
| loadTextures(backGround: `string`, backGroundSelected: `string`, cross: `string`, backGroundDisabled: `string`, frontCrossDisabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads textures for checkbox. |
| setSelected(selected: `boolean`) → `any` | Sets the selected state to ccui.CheckBox |
| setSelectedState(selected: `any`) → `any` | **Deprecated**:since v3.1, please use setSelected. |
| setZoomScale(scale: `any`) → `any` | — |

## `ccui.HBox`

The horizontal box of Cocos UI. Its layout type is ccui.Layout.LINEAR_HORIZONTAL.

> Inherits from `ccui.Layout` · Defined in `src/extensions/ccui/layouts/UIHBox.js`

**Constructor**:new ccui.HBox()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(size?: `any`) → `any` | The constructor of ccui.HBox |

## `ccui.helper`

ccui.helper is the singleton object which is the Helper object contains some functions for seek widget

> Defined in `src/extensions/ccui/system/UIHelper.js`

## `ccui.ImageView`

The ImageView control of Cocos GUI

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UIImageView.js`

**Constructor**:new ccui.ImageView()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(imageFileName?: `any`, texType?: `any`) → `any` | allocates and initializes a ccui.ImageView. |
| getCapInsets() → `cc.Rect` | Returns cap insets of ccui.ImageView. |
| getDescription() → `string` | Returns the "class name" of ccui.ImageView. |
| getVirtualRenderer() → `any` | Returns the renderer of ccui.ImageView |
| getVirtualRendererSize() → `any` | Returns the image's texture size. |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | Ignore the imageView's custom size, true that imageView will ignore it's custom size, use renderer's content size, false otherwise. |
| isScale9Enabled() → `boolean` | Returns ImageView is using scale9 renderer or not. |
| loadTexture(fileName: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads textures for button. |
| setCapInsets(capInsets: `cc.Rect`) → `any` | Sets capinsets for button, if button is using scale9 renderer. |
| setContentSize(contentSize: `cc.Size \| number`, height?: `number`) → `any` | Sets _customSize of ccui.Widget, if ignoreSize is true, the content size is its renderer's contentSize, otherwise the content size is parameter. |
| setScale9Enabled(able: `boolean`) → `any` | Sets if button is using scale9 renderer. |
| setTextureRect(rect: `cc.Rect`) → `any` | Sets texture rect |

## `ccui.LabelBMFont`

The TextBMFont control of Cocos UI, it rendered by LabelBMFont.

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UITextBMFont.js`

**Constructor**:new ccui.LabelBMFont()

**Properties**

| Signature | Description |
| --- | --- |
| string: `string` | Content string of the label |

## `ccui.Layout`

ccui.Layout is the base class of ccui.PageView and ccui.ScrollView, it does layout by layout manager

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/layouts/UILayout.js`

**Constructor**:new ccui.Layout()

**Properties**

| Signature | Description |
| --- | --- |
| clippingEnabled: `boolean` | Indicate whether clipping is enabled |
| clippingType: `ccui.Layout.CLIPPING_STENCIL \| ccui.Layout.CLIPPING_SCISSOR` | — |
| layoutType: `ccui.Layout.ABSOLUTE \| ccui.Layout.LINEAR_VERTICAL \| ccui.Layout.LINEAR_HORIZONTAL \| ccui.Layout.RELATIVE` | — |

**Methods**

| Signature | Description |
| --- | --- |
| addChild(widget: `ccui.Widget`, zOrder?: `number`, tag?: `number \| string`) → `any` | Adds a widget to the container. |
| ctor() → `any` | Allocates and initializes an UILayout. |
| findNextFocusedWidget(direction?: `any`, current?: `any`) → `any` | When a widget is in a layout, you could call this method to get the next focused widget within a specified direction. |
| forceDoLayout() → `any` | force refresh widget layout |
| getBackGroundColor() → `cc.Color` | Gets background color of ccui.Layout, if color type is Layout.COLOR_SOLID. |
| getBackGroundColorOpacity() → `number` | Get background opacity value of ccui.Layout. |
| getBackGroundColorType() → `ccui.Layout.BG_COLOR_NONE \| ccui.Layout.BG_COLOR_SOLID \| ccui.Layout.BG_COLOR_GRADIENT` | Get background color type of ccui.Layout. |
| getBackGroundColorVector() → `cc.Point` | Gets background color vector of ccui.Layout, if color type is Layout.COLOR_GRADIENT |
| getBackGroundEndColor() → `cc.Color` | Gets background end color of ccui.Layout |
| getBackGroundImageCapInsets() → `cc.Rect` | Gets background image capinsets of ccui.Layout. |
| getBackGroundImageColor() → `cc.Color` | Gets backGround image color |
| getBackGroundImageOpacity() → `number` | Gets backGround image opacity |
| getBackGroundImageTextureSize() → `cc.Size` | Gets background image texture size. |
| getBackGroundStartColor() → `cc.Color` | Gets background start color of ccui.Layout |
| getClippingType() → `ccui.Layout.CLIPPING_STENCIL \| ccui.Layout.CLIPPING_SCISSOR` | Gets clipping type of ccui.Layout |
| getDescription() → `string` | Returns the "class name" of widget. |
| getLayoutType() → `null` | Gets LayoutType of ccui.Layout. |
| isBackGroundImageScale9Enabled() → `boolean` | Get whether background image is use scale9 renderer. |
| isClippingEnabled() → `boolean` | Gets if layout is clipping enabled. |
| isLoopFocus() → `boolean` | Gets whether enable focus loop |
| isPassFocusToChild() → `boolean` | Returns whether the layout will pass the focus to its children or not. The default value is true |
| onEnter() → `any` | Calls its parent's onEnter, and calls its clippingStencil's onEnter if clippingStencil isn't null. |
| onExit() → `any` | Calls its parent's onExit, and calls its clippingStencil's onExit if clippingStencil isn't null. |
| onPassFocusToChild(direction: `number`, current: `ccui.Widget`) → `any` | To specify a user-defined functor to decide which child widget of the layout should get focused |
| removeAllChildren(cleanup: `boolean`) → `any` | Removes all children from the container with a cleanup, and sets the layout dirty flag to true. |
| removeAllChildrenWithCleanup(cleanup: `boolean`) → `any` | Removes all children from the container, do a cleanup to all running actions depending on the cleanup parameter, |
| removeBackGroundImage() → `any` | Remove the background image of ccui.Layout. |
| removeChild(widget: `ccui.Widget`, cleanup?: `boolean`) → `any` | Removes child widget from ccui.Layout, and sets the layout dirty flag to true. |
| requestDoLayout() → `any` | request to refresh widget layout, it will do layout at visit calls |
| setBackGroundColor(color: `cc.Color`, endColor?: `cc.Color`) → `any` | Sets background color for layout, if color type is Layout.COLOR_SOLID |
| setBackGroundColorOpacity(opacity: `number`) → `any` | Sets background opacity to ccui.Layout. |
| setBackGroundColorType(type: `ccui.Layout.BG_COLOR_NONE \| ccui.Layout.BG_COLOR_SOLID \| ccui.Layout.BG_COLOR_GRADIENT`) → `any` | Sets Color Type for ccui.Layout. |
| setBackGroundColorVector(vector: `cc.Point`) → `any` | Sets background color vector for layout, if color type is Layout.COLOR_GRADIENT |
| setBackGroundImage(fileName: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Sets a background image for layout |
| setBackGroundImageCapInsets(capInsets: `cc.Rect`) → `any` | Sets a background image CapInsets for layout, if the background image is a scale9 render. |
| setBackGroundImageColor(color: `cc.Color`) → `any` | Sets backGround image color |
| setBackGroundImageOpacity(opacity: `number`) → `any` | Sets backGround image Opacity |
| setBackGroundImageScale9Enabled(able: `boolean`) → `any` | Sets background image use scale9 renderer. |
| setClippingEnabled(able: `boolean`) → `any` | Changes if layout can clip it's content and locChild. |
| setClippingType(type: `ccui.Layout.CLIPPING_STENCIL \| ccui.Layout.CLIPPING_SCISSOR`) → `any` | Sets clipping type to ccui.Layout |
| setLayoutType(type: `ccui.Layout.ABSOLUTE \| ccui.Layout.LINEAR_VERTICAL \| ccui.Layout.LINEAR_HORIZONTAL \| ccui.Layout.RELATIVE`) → `any` | Sets LayoutType to ccui.Layout, LayoutManager will do layout by layout type.. |
| setLoopFocus(loop: `boolean`) → `any` | If a layout is loop focused which means that the focus movement will be inside the layout |
| setPassFocusToChild(pass: `pass`) → `any` | Specifies whether the layout pass its focus to its child |
| visit(parent?: `cc.Node`) → `any` | — |

## `ccui.LayoutComponent`

> Inherits from `cc.Component` · Defined in `src/extensions/ccui/layouts/UILayoutComponent.js`

**Constructor**:new ccui.LayoutComponent()

**Methods**

| Signature | Description |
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

Layout parameter contains a margin and layout parameter type. It uses for ccui.LayoutManager.

> Inherits from `ccui.Class` · Defined in `src/extensions/ccui/layouts/UILayoutParameter.js`

**Constructor**:new ccui.LayoutParameter()

**Methods**

| Signature | Description |
| --- | --- |
| clone() → `ccui.LayoutParameter` | Clones a ccui.LayoutParameter object from itself. |
| ctor() → `any` | The constructor of ccui.LayoutParameter. |
| getLayoutType() → `number` | Gets LayoutParameterType of LayoutParameter. |
| getMargin() → `ccui.Margin` | Gets Margin of LayoutParameter. |
| setMargin(margin: `ccui.Margin`) → `any` | Sets Margin to LayoutParameter. |

## `ccui.LayoutParameter.create`

allocates and initializes a LayoutParameter.

> Defined in `src/extensions/ccui/layouts/UILayoutParameter.js`

## `ccui.linearHorizontalLayoutManager`

ccui.linearHorizontalLayoutManager is a singleton object which is the linear horizontal layout manager for ccui.Layout

> Defined in `src/extensions/ccui/layouts/UILayoutManager.js`

## `ccui.LinearLayoutParameter`

The linear of Layout parameter. its parameter type is ccui.LayoutParameter.LINEAR.

> Inherits from `ccui.LayoutParameter` · Defined in `src/extensions/ccui/layouts/UILayoutParameter.js`

**Constructor**:new ccui.LinearLayoutParameter()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The constructor of ccui.LinearLayoutParameter. |
| getGravity() → `number` | Gets LinearGravity of LayoutParameter. |
| setGravity(gravity: `number`) → `any` | Sets LinearGravity to LayoutParameter. |

## `ccui.LinearLayoutParameter.create`

allocates and initializes a LayoutParameter.

> Defined in `src/extensions/ccui/layouts/UILayoutParameter.js`

## `ccui.linearVerticalLayoutManager`

ccui.linearVerticalLayoutManager is a singleton object which is the linear vertical layout manager for ccui.Layout.

> Defined in `src/extensions/ccui/layouts/UILayoutManager.js`

## `ccui.ListView`

The list view control of Cocos UI.

> Inherits from `ccui.ScrollView` · Defined in `src/extensions/ccui/uiwidgets/scroll-widget/UIListView.js`

**Constructor**:new ccui.ListView()

**Methods**

| Signature | Description |
| --- | --- |
| addChild(widget?: `any`, zOrder?: `any`, tag?: `any`) → `any` | add child to ListView |
| addEventListener(selector: `Function`) → `any` | Adds callback function called ListView event triggered |
| addEventListenerListView(selector: `Function`, target?: `any`) → `any` | Adds event listener to ccui.ListView. **Deprecated**:since v3.0, please use addEventListener instead. |
| ctor() → `any` | allocates and initializes a UIListView. |
| doLayout() → `any` | provides a public _doLayout function for Editor. it calls _doLayout. |
| getBottommostItemInCurrentView() → `?ccui.Widget` | Query the topmost item in horizontal list |
| getCenterItemInCurrentView() → `?ccui.Widget` | Query the center item |
| getClosestItemToPosition(targetPosition: `cc.Point`, itemAnchorPoint: `cc.Point`) → `?ccui.Widget` | Query the closest item to a specific position in inner container. |
| getClosestItemToPositionInCurrentView(positionRatioInView: `cc.Point`, itemAnchorPoint: `cc.Point`) → `?ccui.Widget` | Query the closest item to a specific position in current view. |
| getCurSelectedIndex() → `number` | Returns current selected index |
| getDescription() → `string` | Returns the "class name" of ccui.ListView. |
| getIndex(item: `ccui.Widget`) → `number` | Returns the index of item. |
| getItem(index: `number`) → `ccui.Widget` | Returns a item whose index is same as the parameter. |
| getItems() → `any[]` | Returns the item container. |
| getItemsMargin() → `number` | Returns the margin between each item. |
| getLeftmostItemInCurrentView() → `?ccui.Widget` | Query the leftmost item in horizontal list |
| getMagneticAllowedOutOfBoundary() → `boolean` | Query whether the magnetic out of boundary is allowed. |
| getMagneticType() → `number` | Get magnetic type of ListView. |
| getRightmostItemInCurrentView() → `?ccui.Widget` | Query the rightmost item in horizontal list |
| getTopmostItemInCurrentView() → `?ccui.Widget` | Query the topmost item in horizontal list |
| insertCustomItem(item: `ccui.Widget`, index: `number`) → `any` | Push back custom item into ccui.ListView. |
| insertDefaultItem(index: `number`) → `any` | Insert a default item(create by a cloned model) into ListView. |
| interceptTouchEvent(eventType?: `any`, sender?: `any`, touch?: `any`) → `any` | Intercept touch event, handle its child's touch event. |
| jumpToBottom() → `any` | — |
| jumpToBottomLeft() → `any` | — |
| jumpToBottomRight() → `any` | — |
| jumpToItem(itemIndex: `number`, positionRatioInView: `cc.Point`, itemAnchorPoint: `cc.Point`) → `any` | Jump to specific item |
| jumpToLeft() → `any` | — |
| jumpToPercentBothDirection(percent?: `any`) → `any` | — |
| jumpToPercentHorizontal(percent?: `any`) → `any` | — |
| jumpToPercentVertical(percent?: `any`) → `any` | — |
| jumpToRight() → `any` | — |
| jumpToTop() → `any` | — |
| jumpToTopLeft() → `any` | — |
| jumpToTopRight() → `any` | — |
| pushBackCustomItem(item: `ccui.Widget`) → `any` | Push back custom item into ListView. |
| pushBackDefaultItem() → `any` | Push back a default item(create by a cloned model) into ListView. |
| refreshView() → `any` | Refreshes list view. **Deprecated**:Use method forceDoLayout() instead |
| removeAllChildren() → `any` | Removes all children from ccui.ListView. |
| removeAllChildrenWithCleanup(cleanup: `boolean`) → `any` | Removes all children from ccui.ListView and do a cleanup all running actions depending on the cleanup parameter. |
| removeAllItems() → `any` | Removes all items from ccui.ListView. |
| removeChild(widget?: `any`, cleanup?: `any`) → `any` | remove child from ListView |
| removeItem(index: `number`) → `any` | Removes a item whose index is same as the parameter. |
| removeLastItem() → `any` | Removes the last item of ccui.ListView. |
| requestDoLayout() → `any` | — |
| requestRefreshView() → `any` | Requests refresh list view. **Deprecated**:Use method requestDoLayout() instead |
| scrollToItem(itemIndex: `number`, positionRatioInView: `cc.Point`, itemAnchorPoint: `cc.Point`, timeInSec?: `number`) → `any` | Scroll to specific item |
| setDirection(dir: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH`) → `any` | Changes scroll direction of ccui.ListView. |
| setGravity(gravity: `ccui.ListView.GRAVITY_LEFT \| ccui.ListView.GRAVITY_RIGHT \| ccui.ListView.GRAVITY_CENTER_HORIZONTAL \| ccui.ListView.GRAVITY_BOTTOM \| ccui.ListView.GRAVITY_CENTER_VERTICAL`) → `any` | Changes the gravity of ListView. |
| setItemModel(model: `ccui.Widget`) → `any` | Sets a item model for ListView. A model will be cloned for adding default item. |
| setItemsMargin(margin: `number`) → `any` | Changes the margin between each item. |
| setMagneticAllowedOutOfBoundary(magneticAllowedOutOfBoundary: `boolean`) → `any` | Set magnetic allowed out of boundary. |
| setMagneticType(magneticType: `ccui.ListView.MAGNETIC_NONE \| ccui.ListView.MAGNETIC_CENTER,ccui.ListView.MAGNETIC_BOTH_END \| ccui.ListView.MAGNETIC_LEFT \| ccui.ListView.MAGNETIC_RIGHT \| ccui.ListView.MAGNETIC_TOP \| ccui.ListView.MAGNETIC_BOTTOM`) → `any` | Set magnetic type of ListView. |

## `ccui.LoadingBar`

The LoadingBar control of Cocos UI.

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UILoadingBar.js`

**Constructor**:new ccui.LoadingBar()

**Properties**

| Signature | Description |
| --- | --- |
| direction: `ccui.LoadingBar.TYPE_LEFT \| ccui.LoadingBar.TYPE_RIGHT` | The progress direction of loadingbar |
| percent: `number` | The current progress of loadingbar |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(textureName?: `any`, percentage?: `any`) → `any` | allocates and initializes a UILoadingBar. |
| getCapInsets() → `cc.Rect` | Returns cap insets for loadingBar. |
| getDescription() → `string` | Returns the "class name" of widget. |
| getDirection() → `ccui.LoadingBar.TYPE_LEFT \| ccui.LoadingBar.TYPE_RIGHT` | Returns the progress direction of LoadingBar. |
| getPercent() → `number` | Returns the progress direction of LoadingBar. |
| getVirtualRenderer() → `any` | Returns the renderer of ccui.LoadingBar |
| getVirtualRendererSize() → `cc.Size \| *` | Returns the texture size of renderer. |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | Ignore the LoadingBar's custom size, if ignore is true that LoadingBar will ignore it's custom size, use renderer's content size, false otherwise. |
| isScale9Enabled() → `boolean` | Returns LoadingBar is using scale9 renderer or not.. |
| loadTexture(texture: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads texture for LoadingBar. |
| setCapInsets(capInsets: `cc.Rect`) → `any` | Sets capinsets for LoadingBar, if LoadingBar is using scale9 renderer. |
| setContentSize(contentSize?: `any`, height?: `any`) → `any` | Sets the contentSize of ccui.LoadingBar |
| setDirection(dir: `ccui.LoadingBar.TYPE_LEFT \| ccui.LoadingBar.TYPE_RIGHT`) → `any` | Changes the progress direction of LoadingBar. |
| setPercent(percent: `number`) → `any` | The current progress of loadingBar |
| setScale9Enabled(enabled: `boolean`) → `any` | Sets if LoadingBar is using scale9 renderer. |

## `ccui.Margin`

Base class for ccui.Margin

> Inherits from `ccui.Class` · Defined in `src/extensions/ccui/layouts/UILayoutParameter.js`

**Constructor**:new ccui.Margin()

**Properties**

| Signature | Description |
| --- | --- |
| bottom: `number` | bottom of margin |
| left: `number` | Left of margin |
| right: `number` | right of margin |
| top: `number` | Top of margin |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(margin: `number \| ccui.Margin`, top?: `number`, right?: `number`, bottom?: `number`) → `any` | Constructor of ccui.Margin. |
| equals(target: `ccui.Margin`) → `boolean` | Checks target whether equals itself. |
| setMargin(l: `number`, t: `number`, r: `number`, b: `number`) → `any` | Sets boundary of margin |

## `ccui.PageView`

The PageView control of Cocos UI.

> Inherits from `ccui.ListView` · Defined in `src/extensions/ccui/uiwidgets/scroll-widget/UIPageView.js`

**Constructor**:new ccui.PageView()

**Methods**

| Signature | Description |
| --- | --- |
| addEventListener(selector?: `any`) → `any` | — |
| addEventListenerPageView(selector: `Function`, target?: `any`) → `any` | Adds event listener to ccui.PageView. **Deprecated**:since v3.0, please use addEventListener instead. |
| addPage(page: `ccui.Widget`) → `any` | Insert a page into the end of PageView. |
| addWidgetToPage(widget: `ccui.Widget`, pageIdx: `number`, forceCreate: `boolean`) → `any` | Add a widget to a page of PageView. **Deprecated**:since v3.9, please use 'insertPage(Widget\* page, int idx)' instead. |
| ctor() → `any` | Allocates and initializes a UIPageView. |
| getCurPageIndex() → `number` | Returns current page index **Deprecated**:since v3.9, this is deprecated. Use `getCurrentPageIndex()` instead. |
| getCurrentPageIndex() → `number` | Returns current page index |
| getCustomScrollThreshold() → `any` | Returns user defined scroll page threshold. **Deprecated**:Since v3.9, this method always returns 0. |
| getDescription() → `string` | Returns the "class name" of ccui.PageView. |
| getIndicatorEnabled() → `boolean` | Query page indicator state. |
| getIndicatorIndexNodesColor() → `cc.Color` | Get the color of page indicator's index nodes. |
| getIndicatorIndexNodesScale() → `number` | Get the scale of page indicator's index nodes. |
| getIndicatorPosition() → `cc.Point` | Get the page indicator's position. |
| getIndicatorPositionAsAnchorPoint() → `cc.Point` | Get the page indicator's position as anchor point. |
| getIndicatorSelectedIndexColor() → `cc.Color` | Get the color of page indicator's selected index. |
| getIndicatorSpaceBetweenIndexNodes() → `number` | Get the space between page indicator's index nodes. |
| getPage(index: `number`) → `ccui.Layout` | Returns a page from PageView by index |
| getPages() → `any[]` | Returns all pages of PageView |
| insertPage(page: `ccui.Widget`, idx: `number`) → `any` | Insert a page into PageView at a given index. |
| isUsingCustomScrollThreshold() → `any` | Queries whether we are using user defined scroll page threshold or not **Deprecated**:Since v3.9, this method always returns false. |
| removeAllPages() → `any` | Removes all pages from PageView |
| removePage(page: `ccui.Widget`) → `any` | Removes a page from PageView. |
| removePageAtIndex(index: `number`) → `any` | Removes a page at index of PageView. |
| scrollToItem(idx?: `any`) → `any` | scroll PageView to index. |
| scrollToPage(idx: `number`) → `any` | scroll PageView to index. |
| setCurPageIndex(index: `number`) → `any` | Jump to a page with a given index without scrolling. **Deprecated**:since v3.9, this is deprecated. Use `setCurrentPageIndex()` instead. |
| setCurrentPageIndex(index: `number`) → `any` | Jump to a page with a given index without scrolling. |
| setCustomScrollThreshold(threshold: `any`) → `any` | Set custom scroll threshold to page view. If you don't specify the value, the pageView will scroll when half page view width reached. **Deprecated**:Since v3.9, this method has no effect. |
| setDirection(direction: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH`) → `any` | Changes scroll direction of ccui.PageView. |
| setIndicatorEnabled(enabled: `boolean`) → `any` | Toggle page indicator enabled. |
| setIndicatorIndexNodesColor(color: `cc.Color`) → `any` | Set color of page indicator's index nodes. |
| setIndicatorIndexNodesScale(indexNodesScale: `number`) → `any` | Set scale of page indicator's index nodes. |
| setIndicatorIndexNodesTexture(texName: `string`, texType?: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Sets texture of indicator index nodes |
| setIndicatorPosition(position: `cc.Point`) → `any` | Set the page indicator's position in page view. |
| setIndicatorPositionAsAnchorPoint(positionAsAnchorPoint: `cc.Point`) → `any` | Set the page indicator's position using anchor point. |
| setIndicatorSelectedIndexColor(color: `cc.Color`) → `any` | Set color of page indicator's selected index. |
| setIndicatorSpaceBetweenIndexNodes(spaceBetweenIndexNodes: `number`) → `any` | Set space between page indicator's index nodes. |
| setUsingCustomScrollThreshold(flag: `any`) → `any` | Set using user defined scroll page threshold or not. If you set it to false, then the default scroll threshold is pageView.width / 2. **Deprecated**:Since v3.9, this method has no effect. |

## `ccui.PageViewIndicator`

The PageViewIndicator control of Cocos UI

> Inherits from `ccui.ProtectedNode` · Defined in `src/extensions/ccui/uiwidgets/scroll-widget/UIPageViewIndicator.js`

**Constructor**:new ccui.PageViewIndicator()

**Properties**

| Signature | Description |
| --- | --- |
| spaceBetweenIndexNodes: `number` | Space between index nodes in PageViewIndicator |

**Methods**

| Signature | Description |
| --- | --- |
| clear() → `any` | Removes all index nodes. |
| ctor() → `any` | Allocates and initializes a PageViewIndicator. |
| getIndexNodesColor() → `cc.Color` | Gets color of index nodes |
| getIndexNodesScale() → `number` | Gets scale of index nodes |
| getSelectedIndexColor() → `cc.Color` | Gets color of selected index node |
| getSpaceBetweenIndexNodes() → `number` | Gets space between index nodes. |
| indicate(index: `number`) → `any` | Indicates node by index |
| reset(numberOfTotalPages: `number`) → `any` | resets indicator with new page count. |
| setDirection(direction: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH`) → `any` | Sets direction of indicator |
| setIndexNodesColor(indexNodesColor: `cc.Color`) → `any` | Sets color of index nodes |
| setIndexNodesScale(indexNodesScale: `number`) → `any` | Sets scale of index nodes |
| setIndexNodesTexture(texName: `string`, texType?: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Sets texture of index nodes |
| setSelectedIndexColor(color: `cc.Color`) → `any` | Sets color of selected index node |
| setSpaceBetweenIndexNodes(spaceBetweenIndexNodes: `number`) → `any` | Sets space between index nodes. |

## `ccui.RelativeBox`

The Relative box for Cocos UI layout. Its layout type is ccui.Layout.RELATIVE.

> Inherits from `ccui.Layout` · Defined in `src/extensions/ccui/layouts/UIRelativeBox.js`

**Constructor**:new ccui.RelativeBox()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(size?: `any`) → `any` | The constructor of ccui.RelativeBox |

## `ccui.relativeLayoutManager`

ccui.relativeLayoutManager is the singleton object which is the relative layout manager for ccui.Layout, it has a _doLayout function to do layout.

> Defined in `src/extensions/ccui/layouts/UILayoutManager.js`

## `ccui.RelativeLayoutParameter`

The relative of layout parameter. Its layout parameter type is ccui.LayoutParameter.RELATIVE.

> Inherits from `ccui.LayoutParameter` · Defined in `src/extensions/ccui/layouts/UILayoutParameter.js`

**Constructor**:new ccui.RelativeLayoutParameter()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | The constructor of ccui.RelativeLayoutParameter |
| getAlign() → `number` | Gets RelativeAlign parameter for LayoutParameter. |
| getRelativeName() → `string` | Gets a name in Relative Layout of LayoutParameter. |
| getRelativeToWidgetName() → `string` | Gets the key of LayoutParameter. Witch widget named this is relative to. |
| setAlign(align: `number`) → `any` | Sets RelativeAlign parameter for LayoutParameter. |
| setRelativeName(name: `string`) → `any` | Sets a name in Relative Layout for LayoutParameter. |
| setRelativeToWidgetName(name: `string`) → `any` | Sets a key for LayoutParameter. Witch widget named this is relative to. |

## `ccui.RichElement`

ccui.RichElement is the base class of RichElementText, RichElementImage etc. It has type, tag, color and opacity attributes.

> Inherits from `ccui.Class` · Defined in `src/extensions/ccui/uiwidgets/UIRichText.js`

**Constructor**:new ccui.RichElement()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(tag: `any`, color: `any`, opacity: `any`) → `any` | Constructor of ccui.RichElement |

## `ccui.RichElementCustomNode`

The custom node element for RichText.

> Inherits from `ccui.RichElement` · Defined in `src/extensions/ccui/uiwidgets/UIRichText.js`

**Constructor**:new ccui.RichElementCustomNode()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(tag?: `any`, color?: `any`, opacity?: `any`, customNode?: `any`) → `any` | Constructor of ccui.RichElementCustomNode |

## `ccui.RichElementImage`

The image element for RichText, it has filePath, textureRect, textureType attributes.

> Inherits from `ccui.RichElement` · Defined in `src/extensions/ccui/uiwidgets/UIRichText.js`

**Constructor**:new ccui.RichElementImage()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(tag?: `any`, color?: `any`, opacity?: `any`, filePath?: `any`) → `any` | Constructor of ccui.RichElementImage |

## `ccui.RichElementText`

The text element for RichText, it has text, fontName, fontSize attributes.

> Inherits from `ccui.RichElement` · Defined in `src/extensions/ccui/uiwidgets/UIRichText.js`

**Constructor**:new ccui.RichElementText()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(tag?: `any`, colorOrFontDef?: `any`, opacity?: `any`, text?: `any`, fontName?: `any`, fontSize?: `any`) → `any` | Usage Example using FontDefinition: |

## `ccui.RichText`

The rich text control of Cocos UI. It receives text, image, and custom node as its children to display.

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UIRichText.js`

**Constructor**:new ccui.RichText()

**Methods**

| Signature | Description |
| --- | --- |
| ctor() → `any` | create a rich text |
| formatRenderers() → `any` | Formats richText's renderer. |
| formatText() → `any` | Formats the richText's content. |
| getContentSize() → `cc.Size` | Gets the content size of ccui.RichText |
| getDescription() → `string` | Returns the class name of ccui.RichText. |
| getVirtualRendererSize() → `any` | Returns the renderer container's content size. |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | Ignore the richText's custom size, If ignore is true that richText will ignore it's custom size, use renderer's content size, false otherwise. |
| insertElement(element: `ccui.RichElement`, index: `number`) → `any` | Insert a element |
| pushBackElement(element: `ccui.RichElement`) → `any` | Push a element |
| removeElement(element: `ccui.RichElement`) → `any` | Remove element |
| setAnchorPoint(pt: `cc.Point`) → `any` | Sets anchor point |
| setCascadeOpacityEnabled(value: `boolean`) → `any` | Allow child renderer to be affected by ccui.RichText's opacity |
| setContentSize(contentSize?: `any`, height?: `any`) → `any` | — |
| setLineBreakOnSpace(value: `any`) → `any` | This allow the RichText layout to break line on space only like in Latin text format |
| setTextHorizontalAlignment(value: `number`) → `any` | Set the renderer horizontal flow alignment for the Control |
| setTextVerticalAlignment(value: `number`) → `any` | Set the renderer vertical flow alignment for the Control |
| setVerticalSpace(space: `number`) → `any` | Sets vertical space |

## `ccui.Scale9Sprite`

> Inherits from `cc.Node` · Defined in `src/extensions/ccui/base-classes/UIScale9Sprite.js`

**Constructor**:new ccui.Scale9Sprite()

**Properties**

| Signature | Description |
| --- | --- |
| capInsets: `cc.Rect` | The cap insets of the 9-slice sprite |
| insetBottom: `number` | The bottom inset of the 9-slice sprite |
| insetLeft: `number` | The left inset of the 9-slice sprite |
| insetRight: `number` | The right inset of the 9-slice sprite |
| insetTop: `number` | The top inset of the 9-slice sprite |
| preferredSize: `cc.Size` | The preferred size of the 9-slice sprite |

**Methods**

| Signature | Description |
| --- | --- |
| addLoadedEventListener(callback: `Function`, target?: `any`) → `any` | Add a texture loaded event listener. **Deprecated**:since 3.1, please use addEventListener instead |
| ctor(file?: `any`, rectOrCapInsets?: `any`, capInsets?: `any`) → `any` | Constructor function. |
| getBlendFunc() → `A` | Returns the blending function that is currently being used. |
| getCapInsets() → `any` | — |
| getContentSize() → `any` | — |
| getInsetBottom() → `bottom` | get the bottom border of 9 slice sprite, the result is specified before trimmed. |
| getInsetLeft() → `left` | get the left border of 9 slice sprite, the result is specified before trimmed. |
| getInsetRight() → `right` | get the right border of 9 slice sprite, the result is specified before trimmed. |
| getInsetTop() → `top` | get the top border of 9 slice sprite, the result is specified before trimmed. |
| getOriginalSize() → `cc.Size` | Original sprite's size. |
| getPreferredSize() → `any` | — |
| getRenderingType() → `@see` | get the rendering type, could be simple or slice |
| getState() → `@see` | Query the current bright state. |
| init() → `any` | Initializes a ccui.Scale9Sprite. |
| initWithBatchNode(batchNode: `cc.SpriteBatchNode`, rect: `cc.Rect`, rotated: `boolean`, capInsets?: `cc.Rect`) → `boolean` | Initializes a 9-slice sprite with a SpriteBatchNode. |
| initWithFile(file: `any`, rect: `any`, capInsets: `any`) → `any` | — |
| initWithSpriteFrame(spriteFrame: `spriteFrameOrSFName`, capInsets: `any`) → `any` | Initializes a 9-slice sprite with an sprite frame |
| initWithSpriteFrameName(spriteFrameName: `any`, capInsets: `any`) → `any` | — |
| isFlippedX() → `boolean` | Returns the flag which indicates whether the widget is flipped horizontally or not. |
| isFlippedY() → `boolean` | Returns the flag which indicates whether the widget is flipped vertically or not. |
| isOpacityModifyRGB() → `any` | — |
| loaded() → `any` | — |
| resizableSpriteWithCapInsets(capInsets: `cc.Rect`) → `ccui.Scale9Sprite` | Creates and returns a new sprite object with the specified cap insets. |
| setBlendFunc(blendFunc: `blendFunc`, dst: `any`) → `any` | Sets the source blending function. |
| setCapInsets(capInsets: `any`) → `any` | — |
| setContentSize(width?: `any`, height?: `any`) → `any` | — |
| setFlippedX(flippedX: `boolean`) → `any` | Sets whether the widget should be flipped horizontally or not. |
| setFlippedY(flippedY: `boolean`) → `any` | Sets whether the widget should be flipped vertically or not. |
| setInsetBottom(insetBottom: `insetBottom`) → `any` | change the bottom border of 9 slice sprite, it should be specified before trimmed. |
| setInsetLeft(insetLeft: `insetLeft`) → `any` | change the left border of 9 slice sprite, it should be specified before trimmed. |
| setInsetRight(insetRight: `insetRight`) → `any` | change the right border of 9 slice sprite, it should be specified before trimmed. |
| setInsetTop(insetTop: `insetTop`) → `any` | change the top border of 9 slice sprite, it should be specified before trimmed. |
| setOpacityModifyRGB(value?: `any`) → `any` | — |
| setPreferredSize(preferredSize: `any`) → `any` | — |
| setRenderingType(type: `any`) → `@see` | change the rendering type, could be simple or slice |
| setScale9Enabled(enabled: `boolean`) → `any` | Enables or disables 9-slice rendering. |
| setSpriteFrame(spriteFrame: `spriteFrameOrSFFileName`) → `any` | Change the sprite frame of 9 slice sprite |
| setState(state: `state`) → `any` | Change the state of 9-slice sprite. |
| setTexture(texture: `textureOrTextureFile`, rect: `any`) → `any` | Change the texture file of 9 slice sprite |
| textureLoaded() → `any` | — |
| updateWithBatchNode(batchNode: `any`, originalRect: `any`, rotated: `any`, capInsets: `any`) → `any` | — |
| updateWithSprite(sprite: `cc.Sprite`, spriteRect: `cc.Rect`, spriteFrameRotated: `boolean`, offset: `cc.Point`, originalSize: `cc.Size`, capInsets: `cc.Rect`) → `boolean` | Updates the 9-slice sprite with an existing sprite. |

## `ccui.ScrollView`

The ScrollView control of Cocos UI

> Inherits from `ccui.Layout` · Defined in `src/extensions/ccui/uiwidgets/scroll-widget/UIScrollView.js`

**Constructor**:new ccui.ScrollView()

**Properties**

| Signature | Description |
| --- | --- |
| bounceEnabled: `boolean` | Indicate whether bounce is enabled |
| direction: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH` | Scroll direction of the scroll view |
| inertiaScrollEnabled: `boolean` | Indicate whether inertiaScroll is enabled |
| innerHeight: `number` | Inner container height of the scroll view |
| innerWidth: `number` | Inner container width of the scroll view |
| touchTotalTimeThreshold: `number` | Touch total time threshold |

**Methods**

| Signature | Description |
| --- | --- |
| addChild(widget?: `any`, zOrder?: `any`, tag?: `any`) → `any` | Add child to ccui.ScrollView. |
| addEventListener(selector: `Function`) → `any` | Adds callback function called ScrollView event triggered |
| addEventListenerScrollView(selector: `Function`, target?: `any`) → `any` | Adds callback function called ScrollView event triggered **Deprecated**:since v3.0, please use addEventListener instead. |
| addNode(node: `cc.Node`, zOrder: `number`, tag: `number`) → `any` | Add node for scrollView **Deprecated**:since v3.0, please use addChild instead. |
| ctor() → `any` | Allocates and initializes a UIScrollView. |
| findNextFocusedWidget(direction?: `any`, current?: `any`) → `any` | When a widget is in a layout, you could call this method to get the next focused widget within a specified _direction. |
| getChildByName(name: `string`) → `ccui.Widget` | Gets a child from the container given its name |
| getChildByTag(tag: `number`) → `ccui.Widget` | Gets a child from the container given its tag |
| getChildren() → `any[]` | Returns inner container's children |
| getChildrenCount() → `number` | Gets the count of inner container's children |
| getDescription() → `string` | Returns the "class name" of ccui.ScrollView. |
| getDirection() → `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH` | Returns scroll direction of ScrollView. |
| getInnerContainer() → `ccui.Layout` | Gets inner container of ScrollView. Inner container is the container of ScrollView's children. |
| getInnerContainerPosition() → `The` | Get inner container position |
| getInnerContainerSize() → `cc.Size` | Returns inner container size of ScrollView. |
| getLayoutType() → `any` | Returns the layout type of ccui.ScrollView. |
| getNodeByTag(tag: `number`) → `cc.Node` | Returns a node by tag **Deprecated**:since v3.0, please use getChildByTag instead. |
| getNodes() → `any[]` | Returns all nodes of inner container **Deprecated**:since v3.0, please use getChildren instead. |
| getScrollBarAutoHideTime() → `number` | Get the scroll bar's auto hide time |
| getScrollBarColor() → `cc.Color` | Get the scroll bar's color |
| getScrollBarOpacity() → `number` | Get the scroll bar's opacity |
| getScrollBarPositionFromCornerForHorizontal() → `cc.Point` | Get the horizontal scroll bar's position from right-top corner. |
| getScrollBarPositionFromCornerForVertical() → `cc.Point` | Get the vertical scroll bar's position from right-top corner. |
| getScrollBarWidth() → `number` | Get the scroll bar's width |
| getTouchTotalTimeThreshold() → `number` | Get the touch total time threshold |
| interceptTouchEvent(event?: `any`, sender?: `any`, touch?: `any`) → `any` | Intercept touch event, handle its child's touch event. |
| isBounceEnabled() → `boolean` | Returns whether bounce is enabled |
| isInertiaScrollEnabled() → `boolean` | Returns whether inertiaScroll is enabled |
| isScrollBarAutoHideEnabled() → `boolean` | Query scroll bar auto hide state |
| isScrollBarEnabled() → `boolean` | Query scroll bar state. |
| jumpToBottom() → `any` | Move inner container to bottom boundary of ScrollView. |
| jumpToBottomLeft() → `any` | Move inner container to bottom and left boundary of ScrollView. |
| jumpToBottomRight() → `any` | Move inner container to bottom and right boundary of ScrollView. |
| jumpToLeft() → `any` | Move inner container to left boundary of ScrollView. |
| jumpToPercentBothDirection(percent: `cc.Point`) → `any` | Move inner container to both _direction percent position of ScrollView. |
| jumpToPercentHorizontal(percent: `number`) → `any` | Move inner container to horizontal percent position of ScrollView. |
| jumpToPercentVertical(percent: `number`) → `any` | Move inner container to vertical percent position of ScrollView. |
| jumpToRight() → `any` | Move inner container to right boundary of ScrollView. |
| jumpToTop() → `any` | Move inner container to top boundary of ScrollView. |
| jumpToTopLeft() → `any` | Move inner container to top and left boundary of ScrollView. |
| jumpToTopRight() → `any` | Move inner container to top and right boundary of ScrollView. |
| onEnter() → `any` | Calls the parent class' onEnter and schedules update function. |
| onExit() → `any` | — |
| onTouchBegan(touch: `cc.Touch`, event: `cc.Event`) → `boolean` | The touch began event callback handler of ccui.ScrollView. |
| onTouchCancelled(touch?: `any`, event?: `any`) → `any` | The touch canceled event callback of ccui.ScrollView. |
| onTouchEnded(touch?: `any`, event?: `any`) → `any` | The touch ended event callback handler of ccui.ScrollView. |
| onTouchMoved(touch: `cc.Touch`, event: `cc.Event`) → `any` | The touch moved event callback handler of ccui.ScrollView. |
| removeAllChildren() → `any` | Removes all children. |
| removeAllChildrenWithCleanup(cleanup: `boolean`) → `any` | Removes all children. |
| removeAllNodes() → `any` | Remove all node from ccui.ScrollView. **Deprecated**:since v3.0, please use removeAllChildren instead. |
| removeChild(child: `ccui.Widget`, cleanup: `boolean`) → `boolean` | Removes widget child |
| removeNode(node?: `any`) → `any` | Removes a node from ccui.ScrollView. **Deprecated**:since v3.0, please use removeChild instead. |
| removeNodeByTag(tag?: `any`) → `any` | Removes a node by tag **Deprecated**:since v3.0, please use removeChildByTag instead. |
| scrollToBottom(time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to bottom boundary of ScrollView. |
| scrollToBottomLeft(time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to bottom and left boundary of ScrollView. |
| scrollToBottomRight(time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to bottom and right boundary of ScrollView. |
| scrollToLeft(time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to left boundary of ScrollView. |
| scrollToPercentBothDirection(percent: `cc.Point`, time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to both _direction percent position of ScrollView. |
| scrollToPercentHorizontal(percent: `number`, time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to horizontal percent position of ScrollView. |
| scrollToPercentVertical(percent: `number`, time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to vertical percent position of ScrollView. |
| scrollToRight(time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to right boundary of ScrollView. |
| scrollToTop(time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to top boundary of ScrollView. |
| scrollToTopLeft(time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to top and left boundary of ScrollView. |
| scrollToTopRight(time: `number`, attenuated: `boolean`) → `any` | Scroll inner container to top and right boundary of ScrollView. |
| setBounceEnabled(enabled: `boolean`) → `any` | Sets bounce enabled |
| setDirection(dir: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_BOTH`) → `any` | Changes scroll _direction of ScrollView. |
| setInertiaScrollEnabled(enabled: `boolean`) → `any` | Sets inertiaScroll enabled |
| setInnerContainerPosition(position: `cc.Point`) → `any` | Set inner container position |
| setInnerContainerSize(size: `cc.Size`) → `any` | Changes inner container size of ScrollView. |
| setLayoutType(type: `ccui.Layout.ABSOLUTE \| ccui.Layout.LINEAR_VERTICAL \| ccui.Layout.LINEAR_HORIZONTAL \| ccui.Layout.RELATIVE`) → `any` | Sets LayoutType of ccui.ScrollView. |
| setScrollBarAutoHideEnabled(autoHideEnabled: `boolean`) → `any` | Set scroll bar auto hide state |
| setScrollBarAutoHideTime(autoHideTime: `number`) → `any` | Set scroll bar auto hide time |
| setScrollBarColor(color: `cc.Color`) → `any` | Set the scroll bar's color |
| setScrollBarEnabled(enabled: `boolean`) → `any` | Toggle scroll bar enabled. |
| setScrollBarOpacity(opacity: `number`) → `any` | Set the scroll bar's opacity |
| setScrollBarPositionFromCorner(positionFromCorner: `cc.Point`) → `any` | Set the scroll bar positions from the left-bottom corner (horizontal) and right-top corner (vertical). |
| setScrollBarPositionFromCornerForHorizontal(positionFromCorner: `cc.Point`) → `any` | Set the horizontal scroll bar position from left-bottom corner. |
| setScrollBarPositionFromCornerForVertical(positionFromCorner: `cc.Point`) → `any` | Set the vertical scroll bar position from right-top corner. |
| setScrollBarWidth(width: `number`) → `any` | Set the scroll bar's width |
| setTouchTotalTimeThreshold(touchTotalTimeThreshold: `number`) → `any` | Set the touch total time threshold |
| stopAutoScroll() → `any` | Immediately stops inner container scroll initiated by any of the "scrollTo\*" member functions |
| update(dt: `number`) → `any` | The update callback handler. |
| updateChildren() → `any` | — |
| visit(parent?: `any`) → `any` | — |

## `ccui.ScrollViewBar`

The ScrollViewBar control of Cocos UI

> Inherits from `ccui.ProtectedNode` · Defined in `src/extensions/ccui/uiwidgets/scroll-widget/UIScrollViewBar.js`

**Constructor**:new ccui.ScrollViewBar()

**Properties**

| Signature | Description |
| --- | --- |
| autoHideEnabled: `boolean` | Auto hide is enabled in the scroll view bar |
| autoHideTime: `number` | Auto hide time of the scroll view bar |
| opacity: `number` | Opacity of the scroll view bar |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(parent: `ccui.ScrollView`, direction: `ccui.ScrollView.DIR_NONE \| ccui.ScrollView.DIR_HORIZONTAL \| ccui.ScrollView.DIR_VERTICAL \| ccui.ScrollView.DIR_BOTH`) → `any` | Allocates and initializes a UIScrollViewBar. |
| getOpacity() → `number` | Get scroll bar opacity |
| getPositionFromCorner() → `cc.Point` | Get the scroll bar position from the left-bottom corner (horizontal) or right-top corner (vertical). |
| getWidth() → `number` | Get the scroll bar's width |
| init() → `boolean` | Initializes a ccui.ScrollViewBar. Please do not call this function by yourself, you should pass the parameters to constructor to initialize it. |
| isAutoHideEnabled() → `boolean` | Query scroll bar auto hide state |
| onEnter() → `any` | — |
| onScrolled(outOfBoundary: `cc.Point`) → `any` | — |
| onTouchBegan() → `any` | This is called by parent ScrollView when a touch is began. Don't call this directly. |
| onTouchEnded() → `any` | This is called by parent ScrollView when a touch is ended. Don't call this directly. |
| setAutoHideEnabled(autoHideEnabled: `boolean`) → `any` | Set scroll bar auto hide state |
| setOpacity(opacity: `number`) → `any` | Set scroll bar opacity |
| setPositionFromCorner(positionFromCorner: `cc.Point`) → `any` | Set the scroll bar position from the left-bottom corner (horizontal) or right-top corner (vertical). |
| setWidth(width: `number`) → `any` | Set the scroll bar's width |
| update(dt: `any`) → `any` | — |

## `ccui.Slider`

The Slider control of Cocos UI.

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UISlider.js`

**Constructor**:new ccui.Slider()

**Properties**

| Signature | Description |
| --- | --- |
| percent: `number` | The current progress of loadingbar |

**Methods**

| Signature | Description |
| --- | --- |
| addEventListener(selector: `Function`, target?: `any`) → `any` | Adds a callback |
| addEventListenerSlider(selector: `Function`, target?: `any`) → `any` | add event listener **Deprecated**:since v3.0, please use addEventListener instead. |
| ctor(barTextureName?: `any`, normalBallTextureName?: `any`, resType?: `any`) → `any` | allocates and initializes a UISlider. |
| getCapInsetsBarRenderer() → `cc.Rect` | Returns cap insets for slider. |
| getCapInsetsProgressBarRenderer() → `cc.Rect` | Returns cap insets of ProgressBar for slider. |
| getDescription() → `string` | Returns the "class name" of ccui.LoadingBar. |
| getPercent() → `number` | Gets the progress direction of slider. |
| getSlidBallDisabledRenderer() → `any` | — |
| getSlidBallNormalRenderer() → `any` | — |
| getSlidBallPressedRenderer() → `any` | — |
| getSlidBallRenderer() → `any` | — |
| getVirtualRenderer() → `any` | Returns the bar renderer. |
| getVirtualRendererSize() → `any` | Returns the content size of bar renderer. |
| getZoomScale() → `any` | — |
| hitTest(pt: `cc.Point`) → `boolean` | test the point whether location in loadingBar's bounding box. |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | override "ignoreContentAdaptWithSize" method of widget. |
| isScale9Enabled() → `boolean` | Returns slider is using scale9 renderer or not. |
| loadBarTexture(fileName: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads texture for slider bar. |
| loadProgressBarTexture(fileName: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads dark state texture for slider progress bar. |
| loadSlidBallTextureDisabled(disabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Load dark state texture for slider ball. |
| loadSlidBallTextureNormal(normal: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads normal state texture for slider ball. |
| loadSlidBallTexturePressed(pressed: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads selected state texture for slider ball. |
| loadSlidBallTextures(normal: `string`, pressed: `string`, disabled: `string`, texType: `ccui.Widget.LOCAL_TEXTURE \| ccui.Widget.PLIST_TEXTURE`) → `any` | Loads textures for slider ball. |
| onTouchBegan(touch?: `any`, event?: `any`) → `any` | — |
| onTouchCancelled(touch?: `any`, event?: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch?: `any`, event?: `any`) → `any` | — |
| setCapInsetProgressBarRenderer(capInsets: `cc.Rect`) → `any` | Sets capinsets of ProgressBar for slider, if slider is using scale9 renderer. |
| setCapInsets(capInsets: `cc.Rect`) → `any` | Sets capinsets for slider, if slider is using scale9 renderer. |
| setCapInsetsBarRenderer(capInsets: `cc.Rect`) → `any` | Sets capinsets for slider's renderer, if slider is using scale9 renderer. |
| setPercent(percent: `number`) → `any` | Changes the progress direction of slider. |
| setScale9Enabled(able: `boolean`) → `any` | Sets if slider is using scale9 renderer. |
| setZoomScale(scale: `any`) → `any` | — |

## `ccui.Text`

The text control of Cocos UI.

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UIText.js`

**Constructor**:new ccui.Text()

**Properties**

| Signature | Description |
| --- | --- |
| boundingHeight: `number` | Height of the bounding area of label, the real content height is limited by boundingHeight |
| boundingWidth: `number` | Width of the bounding area of label, the real content width is limited by boundingWidth |
| font: `string` | The label font with a style string: e.g. "18px Verdana" |
| fontName: `string` | The label font name |
| fontSize: `number` | The label font size |
| string: `string` | The content string of the label |
| stringLength: `number` | The content string length of the label |
| textAlign: `number` | Horizontal Alignment of label, cc.TEXT_ALIGNMENT_LEFT\|cc.TEXT_ALIGNMENT_CENTER\|cc.TEXT_ALIGNMENT_RIGHT |
| touchScaleEnabled: `boolean` | Indicate whether the label will scale when touching |
| verticalAlign: `number` | Vertical Alignment of label: cc.VERTICAL_TEXT_ALIGNMENT_TOP\|cc.VERTICAL_TEXT_ALIGNMENT_CENTER\|cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(textContent?: `any`, fontName?: `any`, fontSize?: `any`) → `any` | allocates and initializes a UILabel. |
| disableEffect() → `any` | Disables renderer's effect. |
| enableGlow(glowColor: `any`) → `any` | Enables glow color |
| enableOutline(outlineColor: `cc.Color`, outlineSize: `cc.Size`) → `any` | Enables outline style and sets outline's color and size. |
| enableShadow(shadowColor: `cc.Color`, offset: `cc.Size`, blurRadius: `number`) → `any` | Enables shadow style and sets color, offset and blur radius styles. |
| getAutoRenderSize() → `any` | — |
| getDescription() → `string` | Returns the "class name" of ccui.Text. |
| getFontName() → `string` | Returns font name of ccui.Text. |
| getFontSize() → `number` | Returns font Size of ccui.Text |
| getString() → `string` | Gets the string value of ccui.Text. |
| getStringLength() → `number` | Gets the string length of ccui.Text. |
| getStringValue() → `string` | Gets the string value of ccui.Text. **Deprecated**:since v3.0, please use getString instead. |
| getTextAreaSize() → `cc.Size` | Returns renderer's dimension. |
| getTextColor() → `any` | — |
| getTextHorizontalAlignment() → `TEXT_ALIGNMENT_LEFT \| TEXT_ALIGNMENT_CENTER \| TEXT_ALIGNMENT_RIGHT` | Returns Horizontal Alignment of label |
| getTextVerticalAlignment() → `VERTICAL_TEXT_ALIGNMENT_TOP \| VERTICAL_TEXT_ALIGNMENT_CENTER \| VERTICAL_TEXT_ALIGNMENT_BOTTOM` | Gets text vertical alignment. |
| getType() → `null` | Returns the type of ccui.Text. |
| getVirtualRenderer() → `any` | Returns the renderer of ccui.Text. |
| getVirtualRendererSize() → `any` | Returns the renderer's content size. |
| isTouchScaleChangeEnabled() → `boolean` | Gets the touch scale enabled of label. |
| setColor(color: `any`) → `any` | — |
| setFontName(name: `any`) → `string` | Sets font name |
| setFontSize(size: `number`) → `any` | Sets fontSize |
| setString(text: `string`) → `any` | Changes the value of ccui.Text. |
| setText(text: `string`) → `any` | Changes the value of ccui.Text. **Deprecated**:since v3.0, please use setString() instead. |
| setTextAreaSize(size: `cc.Size`) → `any` | Sets text Area Size |
| setTextColor(color: `any`) → `any` | — |
| setTextHorizontalAlignment(alignment: `cc.TEXT_ALIGNMENT_LEFT \| cc.TEXT_ALIGNMENT_CENTER \| cc.TEXT_ALIGNMENT_RIGHT`) → `any` | Sets Horizontal Alignment of cc.LabelTTF |
| setTextVerticalAlignment(alignment: `cc.VERTICAL_TEXT_ALIGNMENT_TOP \| cc.VERTICAL_TEXT_ALIGNMENT_CENTER \| cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM`) → `any` | Sets Vertical Alignment of label |
| setTouchScaleChangeEnabled(enable: `boolean`) → `any` | Sets the touch scale enabled of label. |

## `ccui.TextAtlas`

The text atlas control of Cocos UI.

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UITextAtlas.js`

**Constructor**:new ccui.TextAtlas()

**Properties**

| Signature | Description |
| --- | --- |
| string: `string` | Content string of the label |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(stringValue?: `any`, charMapFile?: `any`, itemWidth?: `any`, itemHeight?: `any`, startCharMap?: `any`) → `any` | Allocates and initializes a UILabelAtlas. |
| getDescription() → `string` | Returns the "class name" of ccui.TextAtlas. |
| getString() → `string` | get string value for ui text atlas. |
| getStringLength() → `* \| number \| long` | Returns the length of string. |
| getStringValue() → `string` | get string value for text atlas. **Deprecated**:since v3.0, please use getString instead. |
| getVirtualRenderer() → `any` | Returns the renderer of ccui.TextAtlas. |
| getVirtualRendererSize() → `any` | Returns the renderer's content size |
| setProperty(stringValue: `string`, charMapFile: `string`, itemWidth: `number`, itemHeight: `number`, startCharMap: `string`) → `any` | initializes the UILabelAtlas with a string, a char map file(the atlas), the width and height of each element and the starting char of the atlas |
| setString(value: `string`) → `any` | Sets string value for ui text atlas. |
| setStringValue(value: `string`) → `any` | Sets string value for text atlas. **Deprecated**:since v3.0, please use setString instead. |

## `ccui.TextBMFont`

> Defined in `src/extensions/ccui/uiwidgets/UITextBMFont.js`

**Constructor**:new ccui.TextBMFont()

**Properties**

| Signature | Description |
| --- | --- |
| string: `string` | — |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(text: `string`, filename: `string`) → `any` | Allocates and initializes a TextBMFont. |
| getDescription() → `string` | Returns the "class name" of ccui.TextBMFont. |
| getString() → `string` | Returns string value for TextBMFont. |
| getStringLength() → `number` | Returns the length of TextBMFont's string. |
| getVirtualRenderer() → `cc.Node` | Returns the renderer of TextBMFont |
| getVirtualRendererSize() → `cc.Size` | Returns TextBMFont's content size |
| setFntFile(fileName: `string`) → `any` | Initializes a bitmap font atlas with an initial string and the FNT file |
| setString(value: `string`) → `any` | Sets string value for TextBMFont |
| setText(value: `string`) → `any` | Sets string value for TextBMFont **Deprecated**:since v3.0, please use setString instead. |

## `ccui.TextField`

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UITextField.js`

**Constructor**:new ccui.TextField()

**Properties**

| Signature | Description |
| --- | --- |
| font: `string` | The text field font with a style string: e.g. "18px Verdana" |
| fontName: `string` | The text field font name |
| fontSize: `number` | The text field font size |
| maxLength: `number` | The max length of the text field |
| maxLengthEnabled: `boolean` | Indicate whether max length limit is enabled |
| passwordEnabled: `boolean` | Indicate whether the text field is for entering password |
| placeHolder: `string` | The place holder of the text field |
| string: `string` | The content string of the label |

**Methods**

| Signature | Description |
| --- | --- |
| addEventListener(selector?: `any`, target: `Function`) → `any` | Adds event listener callback. |
| addEventListenerTextField(selector?: `any`, target: `Function`) → `any` | Adds event listener to cuci.TextField. **Deprecated**:since v3.0, please use addEventListener instead. |
| attachWithIME() → `boolean` | Open keyboard and receive input text. |
| ctor(placeholder?: `any`, fontName?: `any`, fontSize?: `any`) → `any` | allocates and initializes a UITextField. |
| didNotSelectSelf() → `any` | detach with IME |
| getAttachWithIME() → `boolean` | Returns whether attach with IME. |
| getAutoRenderSize() → `any` | — |
| getDeleteBackward() → `boolean` | Returns the delete backward of ccui.TextField. |
| getDescription() → `string` | Returns the "class name" of ccui.TextField. |
| getDetachWithIME() → `boolean` | Returns whether detach with IME. |
| getFontName() → `string` | Returns font name of ccui.TextField. |
| getFontSize() → `number` | Gets font size of ccui.TextField. |
| getInsertText() → `string` | Returns insertText string of ccui.TextField. |
| getMaxLength() → `number` | Returns the max length of ccui.TextField. |
| getPasswordStyleText() → `string` | Returns the password style character. |
| getPlaceHolder() → `string` | Returns the placeholder string. |
| getPlaceHolderColor() → `cc.Color` | Returns the color of ccui.TextField's place holder. |
| getString() → `string` | Returns string value of ccui.TextField. |
| getStringLength() → `number` | Returns the length of ccui.TextField. |
| getStringValue() → `string` | Returns textField string value **Deprecated**:since v3.0, please use getString instead. |
| getTouchSize() → `cc.Size` | Returns touch size of ccui.TextField. |
| getVirtualRenderer() → `any` | Returns the renderer of ccui.TextField. |
| getVirtualRendererSize() → `any` | Returns the ccui.TextField's content size. |
| hitTest(pt: `cc.Point`) → `boolean` | Checks a point if is in ccui.TextField's space |
| isMaxLengthEnabled() → `boolean` | Returns Whether to open string length limit. |
| isPasswordEnabled() → `boolean` | Returns whether to open setting string as password character. |
| onEnter() → `any` | Calls parent class' onEnter and schedules update function. |
| onTouchBegan(touchPoint?: `any`, unusedEvent?: `any`) → `any` | The touch began event callback handler. |
| setAttachWithIME(attach: `boolean`) → `any` | Sets attach with IME. |
| setDeleteBackward(deleteBackward: `boolean`) → `any` | Sets the delete backward of ccui.TextField. |
| setDetachWithIME(detach: `boolean`) → `any` | Sets detach with IME. |
| setFontName(name: `string`) → `any` | Sets font name for ccui.TextField |
| setFontSize(size: `number`) → `any` | Sets font size for ccui.TextField. |
| setInsertText(insertText: `string`) → `any` | Sets insertText string to ccui.TextField. |
| setMaxLength(length: `number`) → `any` | Sets the max length of ccui.TextField. Only when you turn on the string length limit, it is valid. |
| setMaxLengthEnabled(enable: `boolean`) → `any` | Sets Whether to open string length limit for ccui.TextField. |
| setPasswordEnabled(enable: `boolean`) → `any` | Sets whether to open setting string as password character. |
| setPasswordStyleText(styleText: `any`) → `any` | Sets the password style character, Only when you turn on setting string as password character, it is valid. |
| setPlaceHolder(value: `string`) → `any` | Sets the placeholder string. |
| setPlaceHolderColor(color: `any`) → `any` | Sets the place holder color to ccui.TextField. |
| setString(text: `string`) → `any` | Changes the string value of textField. |
| setText(text: `string`) → `any` | Changes the string value of textField. **Deprecated**:since v3.0, please use setString instead. |
| setTextAreaSize(size: `cc.Size`) → `any` | Sets the text area size to ccui.TextField. |
| setTextColor(textColor: `any`) → `any` | Sets the text color to ccui.TextField |
| setTextHorizontalAlignment(alignment: `any`) → `any` | Sets the text horizontal alignment of ccui.TextField. |
| setTextVerticalAlignment(alignment: `any`) → `any` | Sets the text vertical alignment of ccui.TextField. |
| setTouchAreaEnabled(enable: `any`) → `any` | Sets whether use touch area. |
| setTouchSize(size: `cc.Size`) → `any` | Sets touch size of ccui.TextField. |
| update(dt: `any`) → `any` | — |

## `ccui.VBox`

The vertical box of Cocos UI. Its layout type is ccui.Layout.LINEAR_VERTICAL.

> Inherits from `ccui.Layout` · Defined in `src/extensions/ccui/layouts/UIVBox.js`

**Constructor**:new ccui.VBox()

**Methods**

| Signature | Description |
| --- | --- |
| ctor(size?: `any`) → `any` | The constructor of ccui.VBox |
| initWithSize(size: `cc.Size`) → `boolean` | Initializes a VBox with size. |

## `ccui.VideoPlayer`

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UIVideoPlayer.js`

**Constructor**:new ccui.VideoPlayer()

**Properties**

| Signature | Description |
| --- | --- |
| path: `string` | The video path |

**Methods**

| Signature | Description |
| --- | --- |
| cleanup() → `any` | — |
| ctor(path?: `any`) → `any` | — |
| getURL() → `string` | Get the video path |
| isFullScreenEnabled() → `any` | Determine whether already full screen |
| isKeepAspectRatioEnabled() → `any` | — |
| isPlaying() → `boolean` | Whether the video is playing |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| onPlayEvent() → `any` | Trigger playing events |
| pause() → `any` | Pause the video |
| play() → `any` | Play the video |
| removeEventListener(event: `ccui.VideoPlayer.EventType`) → `any` | Delete events |
| resume() → `any` | Resume the video |
| seekTo(sec: `number`) → `any` | Jump to the specified point in time |
| setContentSize(w?: `any`, h?: `any`) → `any` | — |
| setEventListener(event: `ccui.VideoPlayer.EventType`, callback: `Function`) → `any` | The binding event |
| setFullScreenEnabled(enable: `boolean`) → `any` | Set whether the full screen |
| setKeepAspectRatioEnabled(enable: `any`) → `any` | Whether to keep the aspect ratio |
| setURL(address: `string`) → `any` | Set the video address |
| stop() → `any` | Stop the video |
| visit() → `any` | — |

## `ccui.WebView`

> Inherits from `ccui.Widget` · Defined in `src/extensions/ccui/uiwidgets/UIWebView.js`

**Constructor**:new ccui.WebView()

**Properties**

| Signature | Description |
| --- | --- |
| path: `string` | The url to be shown in the web view |

**Methods**

| Signature | Description |
| --- | --- |
| canGoBack() → `any` | Determine whether to go back |
| canGoForward() → `any` | Determine whether to go forward |
| cleanup() → `any` | remove node |
| ctor(path?: `any`) → `any` | — |
| evaluateJS(str: `string`) → `any` | In the webview execution within a period of js string |
| goBack() → `any` | go back |
| goForward() → `any` | go forward |
| loadData(data: `any`, MIMEType: `any`, encoding: `any`, baseURL: `any`) → `any` | — |
| loadHTMLString(string: `any`, baseURL: `any`) → `any` | — |
| loadURL(url: `string`) → `any` | Load an URL |
| reload() → `any` | Reload the WebView |
| removeEventListener(event: `ccui.WebView.EventType`) → `any` | Delete events |
| setContentSize(w?: `any`, h?: `any`) → `any` | Set the contentSize |
| setEventListener(event: `ccui.WebView.EventType`, callback: `Function`) → `any` | The binding event |
| setJavascriptInterfaceScheme(scheme: `any`) → `any` | — |
| setScalesPageToFit() → `any` | Limited scale |
| stopLoading() → `any` | Stop loading |
| visit() → `any` | — |

## `ccui.Widget`

The base class for ccui controls and layout

> Inherits from `ccui.ProtectedNode` · Defined in `src/extensions/ccui/base-classes/UIWidget.js`

**Constructor**:new ccui.Widget()

**Properties**

| Signature | Description |
| --- | --- |
| actionTag: `number` | The action tag of the widget |
| bright: `boolean` | Indicate whether the widget is bright |
| enabled: `boolean` | Indicate whether the widget is enabled |
| focused: `boolean` | Indicate whether the widget is focused |
| heightPercent: `number` | Height in percentage of parent height |
| name: `string` | The name of the widget |
| onFocusChanged: `any` | — |
| onNextFocusedWidget: `any` | use this function to manually specify the next focused widget regards to each direction |
| opacity: `number` | — |
| sizeType: `ccui.Widget.SIZE_ABSOLUTE \| ccui.Widget.SIZE_PERCENT` | The size type of the widget |
| touchEnabled: `boolean` | Indicate whether touch events are enabled |
| updateEnabled: `boolean` | Indicate whether the update function is scheduled |
| widgetParent: `ccui.Widget` | The direct parent when it's a widget also, otherwise equals null |
| widgetType: `ccui.Widget.TYPE_WIDGET \| ccui.Widget.TYPE_CONTAINER` | The type of the widget |
| widthPercent: `number` | Width in percentage of parent width |
| xPercent: `number` | Position x in percentage of width |
| yPercent: `number` | Position y in percentage of height |

**Methods**

| Signature | Description |
| --- | --- |
| addCCSEventListener(callback: `function`) → `any` | Set a event handler to the widget in order to use cocostudio editor and framework |
| addClickEventListener(callback: `any`) → `any` | — |
| addNode(node: `cc.Node`, zOrder: `number`, tag: `number`) → `any` | Adds a node for widget (this function is deleted in -x) **Deprecated**:since v3.0, please use addChild instead. |
| addTouchEventListener(selector: `Function`, target: `any`) → `any` | Sets the touch event target/selector of the ccui.Widget |
| checkChildInfo(handleState: `number`, sender: `ccui.Widget`, touchPoint: `cc.Point`) → `any` | Calls the checkChildInfo of widget's parent, its subclass will override it. |
| clippingParentAreaContainPoint(pt: `cc.Point`) → `boolean` | Checks a point if in parent's area. **Deprecated**:since v3.0, please use isClippingParentContainsPoint instead. |
| clone() → `ccui.Widget` | Clones a new widget. |
| ctor() → `any` | Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| didNotSelectSelf() → `any` | A call back function when widget lost of focus. |
| dispatchFocusEvent(widgetLostFocus: `ccui.Widget`, widgetGetFocus: `ccui.Widget`) → `any` | Dispatch a EventFocus through a EventDispatcher |
| findNextFocusedWidget(direction: `direction`, current: `current`) → `the` | — |
| getActionTag() → `any` | — |
| getBottomBoundary() → `number` | Gets the bottom boundary position of this widget. |
| getBottomInParent() → `number` | Gets the bottom boundary position of this widget. **Deprecated**:since v3.0, please use getBottomBoundary instead. |
| getCallbackName() → `string \| Null` | Gets callback name of widget |
| getCallbackType() → `string \| null` | Gets callback type of widget |
| getCurrentFocusedWidget() → `any` | no matter what widget object you call this method on , it will return you the exact one focused widget |
| getCustomSize() → `cc.Size` | Get custom size of ccui.Widget |
| getDescription() → `string` | Returns the "class name" of widget. |
| getLayoutParameter(type: `ccui.LayoutParameter.NONE \| ccui.LayoutParameter.LINEAR \| ccui.LayoutParameter.RELATIVE`) → `ccui.LayoutParameter` | Gets layout parameter |
| getLayoutSize() → `cc.Size` | Gets layout size of ccui.Widget. |
| getLeftBoundary() → `number` | Gets the left boundary position of this widget. |
| getLeftInParent() → `number` | Gets the left boundary position of this widget. **Deprecated**:since v3.0, please use getLeftBoundary instead. |
| getNodeByTag(tag: `number`) → `cc.Node` | Gets node by tag **Deprecated**:since v3.0, please use getChildByTag instead. |
| getNodes() → `any[]` | Returns all children. **Deprecated**:since v3.0, please use getChildren instead. |
| getPositionPercent() → `cc.Point` | Gets the percent (x,y) of the widget |
| getPositionType() → `number` | Gets the position type of the widget |
| getRightBoundary() → `number` | Gets the right boundary position of this widget. |
| getRightInParent() → `number` | Gets the right boundary position of this widget. **Deprecated**:since v3.0, please use getRightBoundary instead. |
| getScale() → `any` | — |
| getScaleX() → `any` | — |
| getScaleY() → `any` | — |
| getSize() → `cc.Size` | Returns size of widget **Deprecated**:since v3.0, please use getContentSize instead. |
| getSizePercent() → `cc.Point` | Returns size percent of ccui.Widget |
| getSizeType() → `ccui.Widget.SIZE_ABSOLUTE \| ccui.Widget.SIZE_PERCENT` | Gets the size type of widget. |
| getTopBoundary() → `number` | Gets the top boundary position of this widget. |
| getTopInParent() → `number` | Gets the top boundary position of this widget. **Deprecated**:since v3.0, please use getTopBoundary instead. |
| getTouchBeganPosition() → `cc.Point` | Gets the position of touch began event. |
| getTouchEndPos() → `cc.Point` | Gets the touch end point of widget when widget is selected. **Deprecated**:since v3.0, please use getTouchEndPosition instead. |
| getTouchEndPosition() → `cc.Point` | Gets the position of touch end event |
| getTouchMovePos() → `cc.Point` | Gets the touch move point of widget when widget is selected. **Deprecated**:since v3.0, please use getTouchMovePosition instead. |
| getTouchMovePosition() → `cc.Point` | Gets the position of touch moved event |
| getTouchStartPos() → `cc.Point` | Gets the touch began point of widget when widget is selected. **Deprecated**:since v3.0, please use getTouchBeganPosition instead. |
| getVirtualRenderer() → `ccui.Widget` | Gets the Virtual Renderer of widget. |
| getVirtualRendererSize() → `any` | Gets the content size of widget. Content size is widget's texture size. |
| getWidgetParent() → `ccui.Widget \| null` | The direct parent when it's a widget also, otherwise equals null |
| getWidgetType() → `ccui.Widget.TYPE_WIDGET \| ccui.Widget.TYPE_CONTAINER` | get widget type |
| getWorldPosition() → `cc.Point` | Gets world position of ccui.Widget. |
| hitTest(pt: `cc.Point`) → `boolean` | Checks a point if is in widget's space |
| ignoreContentAdaptWithSize(ignore: `boolean`) → `any` | Ignore the widget size |
| init() → `boolean` | initializes state of widget. please do not call this function by yourself, you should pass the parameters to constructor to initialize it . |
| interceptTouchEvent(eventType: `number`, sender: `ccui.Widget`, touch: `cc.Touch`) → `any` | Sends the touch event to widget's parent, its subclass will override it, e.g. ccui.ScrollView, ccui.PageView |
| isBright() → `boolean` | Determines if the widget is bright |
| isClippingParentContainsPoint(pt: `cc.Point`) → `boolean` | returns whether clipping parent widget contains point. |
| isEnabled() → `boolean` | Determines if the widget is enabled |
| isFlippedX() → `boolean` | — |
| isFlippedY() → `boolean` | — |
| isFocused() → `boolean` | Determines if the widget is on focused |
| isFocusEnabled() → `boolean` | returns whether the widget could accept focus. |
| isHighlighted() → `boolean` | Determines if the widget is highlighted |
| isIgnoreContentAdaptWithSize() → `boolean` | Gets whether ignore the content size (custom size) |
| isLayoutComponentEnabled() → `boolean` | Returns whether enable layout component of a widget |
| isPropagateTouchEvents() → `boolean` | Return whether the widget is propagate touch events to its parents or not |
| isSwallowTouches() → `boolean` | Return whether the widget is swallowing touch or not |
| isTouchEnabled() → `boolean` | Returns whether or not touch is enabled. |
| isUnifySizeEnabled() → `boolean` | — |
| longClickEvent() → `any` | — |
| onEnter() → `any` | Calls updateSizeAndPosition and its parent's onEnter |
| onExit() → `any` | Calls unscheduleUpdate and its parent's onExit |
| onFocusChange(widgetLostFocus: `ccui.Widget`, widgetGetFocus: `ccui.Widget`) → `any` | This method is called when a focus change event happens |
| onTouchBegan(touch: `cc.Touch`, event: `cc.Event`) → `boolean` | — |
| onTouchCancelled(touchPoint: `cc.Point`) → `any` | A call back function called when widget is selected, and on touch canceled. |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchLongClicked(touchPoint: `cc.Point`) → `any` | A call back function called when widget is selected, and on touch long clicked. |
| onTouchMoved(touch: `cc.Touch`, event: `cc.Event`) → `any` | — |
| propagateTouchEvent(event: `any`, sender: `any`, touch: `any`) → `any` | — |
| removeAllNodes() → `any` | Removes all node **Deprecated**:since v3.0, please use removeAllChildren instead. |
| removeNode(node: `cc.Node`, cleanup: `boolean`) → `any` | Removes a node from ccui.Widget **Deprecated**:since v3.0, please use removeChild instead. |
| removeNodeByTag(tag: `number`, cleanup?: `boolean`) → `any` | Removes node by tag **Deprecated**:since v3.0, please use removeChildByTag instead. |
| requestFocus() → `any` | when a widget calls this method, it will get focus immediately. |
| setActionTag(tag: `any`) → `any` | — |
| setBright(bright: `boolean`) → `any` | Sets whether the widget is bright. The default value is true, a widget is default to bright |
| setBrightStyle(style: `number`) → `any` | To set the bright style of ccui.Widget. |
| setCallbackName(callbackName: `string`) → `any` | Sets callback name to widget. |
| setCallbackType(callbackType: `string`) → `any` | Sets callback type to widget |
| setContentSize(contentSize: `cc.Size \| number`, height?: `number`) → `any` | Sets _customSize of ccui.Widget, if ignoreSize is true, the content size is its renderer's contentSize, otherwise the content size is parameter. |
| setEnabled(enabled: `boolean`) → `any` | — |
| setFlippedX(flipX: `boolean`) → `any` | Sets whether the widget should be flipped horizontally or not. |
| setFlippedY(flipY: `boolean`) → `any` | Sets whether the widget should be flipped vertically or not. |
| setFocused(focus: `boolean`) → `any` | Sets whether the widget is on focused |
| setFocusEnabled(enable: `boolean`) → `any` | sets whether the widget could accept focus. |
| setHighlighted(highlight: `highlight`) → `any` | Sets whether the widget is highlighted. The default value is false, a widget is default to not highlighted |
| setLayoutComponentEnabled(enable: `boolean`) → `any` | Whether enable layout component of a widget |
| setLayoutParameter(parameter: `ccui.LayoutParameter`) → `any` | Gets LayoutParameter of widget. |
| setPosition(pos: `cc.Point \| number`, posY?: `number`) → `any` | Changes the position (x,y) of the widget . |
| setPositionPercent(percent: `cc.Point`) → `any` | Changes the position (x,y) of the widget |
| setPositionType(type: `number`) → `any` | Changes the position type of the widget |
| setPositionX(x: `any`) → `any` | — |
| setPositionY(y: `any`) → `any` | — |
| setPropagateTouchEvents(isPropagate: `boolean`) → `any` | Allow widget touch events to propagate to its parents. Set false will disable propagation |
| setScale(scaleX: `any`, scaleY: `any`) → `any` | — |
| setScaleX(scaleX: `any`) → `any` | — |
| setScaleY(scaleY: `any`) → `any` | — |
| setSize(size: `cc.Size`) → `any` | Changes the size that is widget's size **Deprecated**:since v3.0, please use setContentSize instead. |
| setSizePercent(percent: `cc.Point`) → `any` | Changes the percent that is widget's percent size |
| setSizeType(type: `ccui.Widget.SIZE_ABSOLUTE \| ccui.Widget.SIZE_PERCENT`) → `any` | TEXTURE_RES_TYPE |
| setSwallowTouches(swallow: `boolean`) → `any` | Specify widget to swallow touches or not |
| setTouchEnabled(enable: `boolean`) → `any` | Sets whether the widget is touch enabled. The default value is false, a widget is default to touch disabled |
| setUnifySizeEnabled(enable: `boolean`) → `any` | — |
| updateSizeAndPosition(parentSize?: `cc.Size`) → `any` | updates its size by size type and its position by position type. |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.ProtectedNode.CanvasRenderCmd() → `any` | — |
| cc.ProtectedNode.create() → `cc.ProtectedNode` | create a cc.ProtectedNode object; **Deprecated**:since v3.0, please use new cc.ProtectedNode() instead. |
| cc.ProtectedNode.WebGLRenderCmd() → `any` | — |
| ccui._TextFieldRenderer.create() → `any` | — |
| ccui.Button.create(normalImage?: `string`, selectedImage?: `string`, disableImage?: `string`, texType?: `string`) → `ccui.Button` | allocates and initializes a UIButton. **Deprecated**:since v3.0, please use new ccui.Button() instead. |
| ccui.CheckBox.create(backGround?: `string`, backGroundSeleted?: `string`, cross?: `string`, backGroundDisabled?: `string`, frontCrossDisabled?: `string`, texType?: `number`) → `ccui.CheckBox` | allocates and initializes a UICheckBox. **Deprecated**:since v3.0, please use new ccui.CheckBox() instead. |
| ccui.getLayoutManager(type: `number`) → `ccui.linearVerticalLayoutManager \| ccui.linearHorizontalLayoutManager \| ccui.relativeLayoutManager \| null` | Gets the layout manager by ccui.Layout's layout type. |
| ccui.HBox.create(size: `cc.Size`) → `ccui.HBox` | Creates a HBox object **Deprecated**:since v3.0, please use new ccui.HBox(size) instead. |
| ccui.ImageView.create(imageFileName: `string`, texType: `number`) → `ccui.ImageView` | Allocates and initializes a UIImageView. **Deprecated**:since v3.0, please use new ccui.ImageView() instead. |
| ccui.Layout.CanvasRenderCmd() → `any` | — |
| ccui.Layout.CanvasRenderCmd._getSharedCache() → `any` | — |
| ccui.Layout.create() → `ccui.Layout` | allocates and initializes a UILayout. **Deprecated**:since v3.0, please use new ccui.Layout() instead. |
| ccui.Layout.WebGLRenderCmd() → `any` | — |
| ccui.LayoutComponent.bindLayoutComponent() → `any` | — |
| ccui.ListView.create() → `any` | allocates and initializes a UIListView. **Deprecated**:since v3.0, please use new ccui.ListView() instead. |
| ccui.LoadingBar.create(textureName: `string`, percentage: `number`) → `ccui.LoadingBar` | Allocates and initializes a UILoadingBar. **Deprecated**:since v3.0, please use new ccui.LoadingBar() instead. |
| ccui.MarginZero() → `ccui.Margin` | Gets a zero margin object |
| ccui.PageView.create() → `ccui.PageView` | allocates and initializes a UIPageView. **Deprecated**:since v3.0, please use new ccui.PageView() instead. |
| ccui.RelativeBox.create(size: `cc.Size`) → `ccui.RelativeBox` | Creates a relative box **Deprecated**:since v3.0, please use new ccui.RelativeBox(size) instead. |
| ccui.RelativeLayoutParameter.create() → `ccui.RelativeLayoutParameter` | Allocates and initializes a RelativeLayoutParameter. **Deprecated**:since v3.0, please use new ccui.RelativeLayoutParameter() instead. |
| ccui.RichElementCustomNode.create(tag: `number`, color: `number`, opacity: `number`, customNode: `cc.Node`) → `ccui.RichElementCustomNode` | Create a richElementCustomNode **Deprecated**:since v3.0, please use new ccui.RichElementCustomNode() instead. |
| ccui.RichElementImage.create(tag: `number`, color: `cc.Color`, opacity: `number`, filePath: `string`) → `ccui.RichElementImage` | Create a richElementImage **Deprecated**:since v3.0, please use new ccui.RichElementImage() instead. |
| ccui.RichElementText.create(tag: `number`, color: `cc.Color`, opacity: `number`, text: `string`, fontName: `string`, fontSize: `number`) → `ccui.RichElementText` | Create a richElementText **Deprecated**:since v3.0, please use new ccui.RichElementText() instead. |
| ccui.RichText.create() → `RichText` | create a rich text **Deprecated**:since v3.0, please use new ccui.RichText() instead. |
| ccui.Scale9Sprite.CanvasRenderCmd() → `any` | — |
| ccui.Scale9Sprite.create(file: `string \| cc.SpriteFrame`, rect: `cc.Rect`, capInsets: `cc.Rect`) → `ccui.Scale9Sprite` | Creates a 9-slice sprite with a texture file, a delimitation zone and **Deprecated**:since v3.0, please use new ccui.Scale9Sprite(file, rect, capInsets) instead. |
| ccui.Scale9Sprite.createWithSpriteFrame(spriteFrame: `cc.SpriteFrame`, capInsets: `cc.Rect`) → `ccui.Scale9Sprite` | create a ccui.Scale9Sprite with Sprite frame. **Deprecated**:since v3.0, please use "new ccui.Scale9Sprite(spriteFrame, capInsets)" instead. |
| ccui.Scale9Sprite.createWithSpriteFrameName(spriteFrameName: `string`, capInsets: `cc.Rect`) → `Scale9Sprite` | create a ccui.Scale9Sprite with a Sprite frame name **Deprecated**:since v3.0, please use "new ccui.Scale9Sprite(spriteFrameName, capInsets)" instead. |
| ccui.Scale9Sprite.WebGLRenderCmd() → `any` | — |
| ccui.ScrollView.CanvasRenderCmd() → `any` | — |
| ccui.ScrollView.create() → `ccui.ScrollView` | allocates and initializes a UIScrollView. **Deprecated**:since v3.0, please use new ccui.ScrollView() instead. |
| ccui.ScrollView.WebGLRenderCmd() → `any` | — |
| ccui.Slider.create() → `ccui.Slider` | allocates and initializes a UISlider. **Deprecated**:since v3.0, please use new ccui.Slider() instead. |
| ccui.TextAtlas.create() → `ccui.TextAtlas` | allocates and initializes a UILabelAtlas. **Deprecated**:since v3.0, please use new ccui.TextAtlas() instead. |
| ccui.TextBMFont.create() → `ccui.TextBMFont` | allocates and initializes a UILabelBMFont. **Deprecated**:since v3.0, please use new ccui.TextBMFont() instead. |
| ccui.TextField.create(placeholder: `string`, fontName: `string`, fontSize: `number`) → `ccui.TextField` | Creates a ccui.TextField. **Deprecated**:since v3.0, please use new ccui.TextField() instead. |
| ccui.VBox.create(size: `cc.Size`) → `ccui.VBox` | Creates a VBox |
| ccui.VideoPlayer.RenderCmd() → `any` | — |
| ccui.WebView.RenderCmd() → `any` | — |
| ccui.Widget.CanvasRenderCmd() → `any` | — |
| ccui.Widget.create() → `ccui.Widget` | allocates and initializes a UIWidget. |
| ccui.Widget.enableDpadNavigation(enable: `boolean`) → `any` | call this method with parameter true to enable the Android Dpad focus navigation feature |
| ccui.Widget.getCurrentFocusedWidget() → `null \| ccui.Widget` | Gets the focused widget of current stage. |
| ccui.Widget.WebGLRenderCmd() → `any` | — |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.ProtectedNode.RenderCmd` | `any` | — |
| `ccui` | `any` | The namespace of Cocos UI |
| `ccui.__LAYOUT_COMPONENT_NAME` | `string` | — |
| `ccui.Button.DISABLED_RENDERER_ZORDER` | `number` | The disabled renderer's zOrder value of ccui.Button. |
| `ccui.Button.NORMAL_RENDERER_ZORDER` | `number` | The normal renderer's zOrder value of ccui.Button. |
| `ccui.Button.PRESSED_RENDERER_ZORDER` | `number` | The pressed renderer's zOrder value ccui.Button. |
| `ccui.Button.SYSTEM` | `number` | — |
| `ccui.Button.TITLE_RENDERER_ZORDER` | `number` | The title renderer's zOrder value of ccui.Button. |
| `ccui.Button.TTF` | `number` | — |
| `ccui.Button.ZOOM_ACTION_TIME_STEP` | `number` | the zoom action time step of ccui.Button |
| `ccui.CheckBox.BOX_DISABLED_RENDERER_ZORDER` | `number` | The disabled Background renderer's zOrder |
| `ccui.CheckBox.BOX_RENDERER_ZORDER` | `number` | The normal background renderer's zOrder |
| `ccui.CheckBox.BOX_SELECTED_RENDERER_ZORDER` | `number` | The selected Background renderer's zOrder |
| `ccui.CheckBox.EVENT_SELECTED` | `number` | The selected state of ccui.CheckBox's event. |
| `ccui.CheckBox.EVENT_UNSELECTED` | `number` | The unselected state of ccui.CheckBox's event. |
| `ccui.CheckBox.FRONT_CROSS_DISABLED_RENDERER_ZORDER` | `number` | The disabled front renderer's zOrder |
| `ccui.CheckBox.FRONT_CROSS_RENDERER_ZORDER` | `number` | The normal front renderer's zOrder |
| `ccui.cocosGUIVersion` | `string` | Cocos UI version |
| `ccui.ImageView.RENDERER_ZORDER` | `number` | The zOrder value of ccui.ImageView's renderer. |
| `ccui.Label` | `any` | allocates and initializes a UILabel. **Deprecated**:since v3.0, please use new ccui.Text() instead. |
| `ccui.Layout.ABSOLUTE` | `number` | The absolute of ccui.Layout's layout type. |
| `ccui.Layout.BACKGROUND_IMAGE_ZORDER` | `number` | The zOrder value of ccui.Layout's image background. |
| `ccui.Layout.BACKGROUND_RENDERER_ZORDER` | `number` | The zOrder value of ccui.Layout's color background. |
| `ccui.Layout.BG_COLOR_GRADIENT` | `number` | The gradient of ccui.Layout's background color type, it will use a LayerGradient to draw the background. |
| `ccui.Layout.BG_COLOR_NONE` | `number` | The None of ccui.Layout's background color type |
| `ccui.Layout.BG_COLOR_SOLID` | `number` | The solid of ccui.Layout's background color type, it will use a LayerColor to draw the background. |
| `ccui.Layout.CLIPPING_SCISSOR` | `number` | The scissor of ccui.Layout's clipping type. |
| `ccui.Layout.CLIPPING_STENCIL` | `number` | The stencil of ccui.Layout's clipping type. |
| `ccui.Layout.LINEAR_HORIZONTAL` | `number` | The horizontal of ccui.Layout's layout type. |
| `ccui.Layout.LINEAR_VERTICAL` | `number` | The vertical of ccui.Layout's layout type. |
| `ccui.Layout.RELATIVE` | `number` | The relative of ccui.Layout's layout type. |
| `ccui.Layout.WebGLRenderCmd._layer` | `number` | — |
| `ccui.Layout.WebGLRenderCmd._visit_once` | `boolean` | — |
| `ccui.LayoutComponent_PositionType` | `any` | — |
| `ccui.LayoutComponent_ReferencePoint` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `ccui.LayoutComponent_SizeType` | `any` | — |
| `ccui.LayoutComponent.horizontalEdge` | `any` | — |
| `ccui.LayoutComponent.NAME` | `string` | — |
| `ccui.LayoutComponent.verticalEdge` | `any` | — |
| `ccui.LayoutParameter.LINEAR` | `number` | The linear of ccui.LayoutParameter's type. |
| `ccui.LayoutParameter.NONE` | `number` | The none of ccui.LayoutParameter's type. |
| `ccui.LayoutParameter.RELATIVE` | `number` | The relative of ccui.LayoutParameter's type. |
| `ccui.LINEAR_GRAVITY_BOTTOM` | `number` | — |
| `ccui.LINEAR_GRAVITY_CENTER_HORIZONTAL` | `number` | — |
| `ccui.LINEAR_GRAVITY_CENTER_VERTICAL` | `number` | — |
| `ccui.LINEAR_GRAVITY_LEFT` | `number` | — |
| `ccui.LINEAR_GRAVITY_NONE` | `number` | — |
| `ccui.LINEAR_GRAVITY_RIGHT` | `number` | — |
| `ccui.LINEAR_GRAVITY_TOP` | `number` | — |
| `ccui.LinearLayoutParameter.BOTTOM` | `number` | The bottom of ccui.LinearLayoutParameter's linear gravity. |
| `ccui.LinearLayoutParameter.CENTER_HORIZONTAL` | `number` | The center horizontal of ccui.LinearLayoutParameter's linear gravity. |
| `ccui.LinearLayoutParameter.CENTER_VERTICAL` | `number` | The center vertical of ccui.LinearLayoutParameter's linear gravity. |
| `ccui.LinearLayoutParameter.LEFT` | `number` | The left of ccui.LinearLayoutParameter's linear gravity. |
| `ccui.LinearLayoutParameter.NONE` | `number` | The none of ccui.LinearLayoutParameter's linear gravity. |
| `ccui.LinearLayoutParameter.RIGHT` | `number` | The right of ccui.LinearLayoutParameter's linear gravity. |
| `ccui.LinearLayoutParameter.TOP` | `number` | The top of ccui.LinearLayoutParameter's linear gravity. |
| `ccui.ListView.EVENT_SELECTED_ITEM` | `number` | The flag selected item of ccui.ListView's event. |
| `ccui.ListView.GRAVITY_BOTTOM` | `number` | The bottom flag of ccui.ListView's gravity. |
| `ccui.ListView.GRAVITY_CENTER_HORIZONTAL` | `number` | The center horizontal flag of ccui.ListView's gravity. |
| `ccui.ListView.GRAVITY_CENTER_VERTICAL` | `number` | The center vertical flag of ccui.ListView's gravity. |
| `ccui.ListView.GRAVITY_LEFT` | `number` | The left flag of ccui.ListView's gravity. |
| `ccui.ListView.GRAVITY_RIGHT` | `number` | The right flag of ccui.ListView's gravity. |
| `ccui.ListView.GRAVITY_TOP` | `number` | The top flag of ccui.ListView's gravity. |
| `ccui.ListView.MAGNETIC_BOTH_END` | `number` | The flag of ccui.ListView's magnetic both end type. |
| `ccui.ListView.MAGNETIC_BOTTOM` | `number` | The flag of ccui.ListView's magnetic bottom type. |
| `ccui.ListView.MAGNETIC_CENTER` | `number` | The flag of ccui.ListView's magnetic center type. |
| `ccui.ListView.MAGNETIC_LEFT` | `number` | The flag of ccui.ListView's magnetic left type. |
| `ccui.ListView.MAGNETIC_NONE` | `number` | The flag of ccui.ListView's magnetic none type. |
| `ccui.ListView.MAGNETIC_RIGHT` | `number` | The flag of ccui.ListView's magnetic right type. |
| `ccui.ListView.MAGNETIC_TOP` | `number` | The flag of ccui.ListView's magnetic top type. |
| `ccui.ListView.ON_SELECTED_ITEM_END` | `number` | The flag selected item end of ccui.ListView's event. |
| `ccui.ListView.ON_SELECTED_ITEM_START` | `number` | The flag selected item start of ccui.ListView's event. |
| `ccui.LoadingBar.RENDERER_ZORDER` | `number` | The zOrder value of ccui.LoadingBar's renderer. |
| `ccui.LoadingBar.TYPE_LEFT` | `number` | The left direction of ccui.LoadingBar. |
| `ccui.LoadingBar.TYPE_RIGHT` | `number` | The right direction of ccui.LoadingBar. |
| `ccui.PageView.DIRECTION_LEFT` | `number` | The right flag of ccui.PageView's auto scroll direction. |
| `ccui.PageView.DIRECTION_RIGHT` | `number` | The right flag of ccui.PageView's auto scroll direction. |
| `ccui.PageView.EVENT_TURNING` | `number` | The turning flag of ccui.PageView's event. |
| `ccui.PageView.TOUCH_DIR_LEFT` | `number` | The left flag of ccui.PageView's touch direction. |
| `ccui.PageView.TOUCH_DIR_RIGHT` | `number` | The right flag of ccui.PageView's touch direction. |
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
| `ccui.RelativeLayoutParameter.CENTER_IN_PARENT` | `number` | The center in parent of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_ABOVE_CENTER` | `number` | The location above center of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_ABOVE_LEFTALIGN` | `number` | The location above left align of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_ABOVE_RIGHTALIGN` | `number` | The location above right align of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_BELOW_CENTER` | `number` | The location below center of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_BELOW_LEFTALIGN` | `number` | The location below left align of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_BELOW_RIGHTALIGN` | `number` | The location below right align of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_LEFT_OF_BOTTOMALIGN` | `number` | The location left of bottom align of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_LEFT_OF_CENTER` | `number` | The location left of center of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_LEFT_OF_TOPALIGN` | `number` | The location left of top align of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_RIGHT_OF_BOTTOMALIGN` | `number` | The location right of bottom align of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_RIGHT_OF_CENTER` | `number` | The location right of center of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.LOCATION_RIGHT_OF_TOPALIGN` | `number` | The location right of top align of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.NONE` | `number` | The none of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.PARENT_BOTTOM_CENTER_HORIZONTAL` | `number` | The parent's bottom center horizontal of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.PARENT_LEFT_BOTTOM` | `number` | The parent's left bottom of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.PARENT_LEFT_CENTER_VERTICAL` | `number` | The parent's left center vertical of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.PARENT_RIGHT_BOTTOM` | `number` | The parent's right bottom of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.PARENT_RIGHT_CENTER_VERTICAL` | `number` | The parent's right center vertical of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.PARENT_TOP_CENTER_HORIZONTAL` | `number` | The parent's top center horizontal of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.PARENT_TOP_LEFT` | `number` | The parent's top left of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RelativeLayoutParameter.PARENT_TOP_RIGHT` | `number` | The parent's top right of ccui.RelativeLayoutParameter's relative align. |
| `ccui.RichElement.CUSTOM` | `number` | The custom type of rich element. |
| `ccui.RichElement.IMAGE` | `number` | The image type of rich element. |
| `ccui.RichElement.TEXT` | `number` | The text type of rich element. |
| `ccui.Scale9Sprite.POSITIONS_BOTTOM` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_BOTTOMRIGHT` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_CENTRE` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_LEFT` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_RIGHT` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_TOP` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_TOPLEFT` | `number` | — |
| `ccui.Scale9Sprite.POSITIONS_TOPRIGHT` | `number` | — |
| `ccui.Scale9Sprite.state` | `any` | — |
| `ccui.ScrollView.DIR_BOTH` | `number` | The both flag of ccui.ScrollView's direction. |
| `ccui.ScrollView.DIR_HORIZONTAL` | `number` | The horizontal flag of ccui.ScrollView's direction. |
| `ccui.ScrollView.DIR_NONE` | `number` | The none flag of ccui.ScrollView's direction. |
| `ccui.ScrollView.DIR_VERTICAL` | `number` | The vertical flag of ccui.ScrollView's direction. |
| `ccui.ScrollView.EVENT_AUTOSCROLL_ENDED` | `number` | The flag autoscroll ended of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_BOUNCE_BOTTOM` | `number` | The flag bounce bottom of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_BOUNCE_LEFT` | `number` | The flag bounce left of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_BOUNCE_RIGHT` | `number` | The flag bounce right of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_BOUNCE_TOP` | `number` | The flag bounce top of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_CONTAINER_MOVED` | `number` | The flag container moved of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_SCROLL_TO_BOTTOM` | `number` | The flag scroll to bottom of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_SCROLL_TO_LEFT` | `number` | The flag scroll to left of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_SCROLL_TO_RIGHT` | `number` | The flag scroll to right of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_SCROLL_TO_TOP` | `number` | The flag scroll to top of ccui.ScrollView's event. |
| `ccui.ScrollView.EVENT_SCROLLING` | `number` | The scrolling flag of ccui.ScrollView's event. |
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
| `ccui.Slider.BALL_RENDERER_ZORDER` | `number` | The zOrder value of ccui.Slider's ball renderer. |
| `ccui.Slider.BASEBAR_RENDERER_ZORDER` | `number` | The zOrder value of ccui.Slider's base bar renderer. |
| `ccui.Slider.EVENT_PERCENT_CHANGED` | `number` | The percent change event flag of ccui.Slider. |
| `ccui.Slider.PROGRESSBAR_RENDERER_ZORDER` | `number` | The zOrder value of ccui.Slider's progress bar renderer. |
| `ccui.Text.RENDERER_ZORDER` | `number` | The zOrder value of ccui.Text's renderer. |
| `ccui.Text.Type` | `any` | — |
| `ccui.TextAtlas.RENDERER_ZORDER` | `number` | The zOrder value of ccui.TextAtlas's renderer. |
| `ccui.TextBMFont.RENDERER_ZORDER` | `number` | The zOrder value of TextBMFont's renderer. |
| `ccui.TextField.EVENT_ATTACH_WITH_IME` | `number` | The attach with IME event flag of ccui.TextField |
| `ccui.TextField.EVENT_DELETE_BACKWARD` | `number` | The delete backward event flag of ccui.TextField |
| `ccui.TextField.EVENT_DETACH_WITH_IME` | `number` | The detach with IME event flag of ccui.TextField |
| `ccui.TextField.EVENT_INSERT_TEXT` | `number` | The insert text event flag of ccui.TextField |
| `ccui.TextField.RENDERER_ZORDER` | `number` | The zOrder value of ccui.TextField's renderer. |
| `ccui.VideoPlayer.elements` | `any[]` | — |
| `ccui.VideoPlayer.EventType` | `{PLAYING: string, PAUSED: string, STOPPED: string, COMPLETED: string}` | The VideoPlayer support list of events |
| `ccui.VideoPlayer.pauseElements` | `any[]` | — |
| `ccui.WebView.EventType` | `{LOADING: string, LOADED: string, ERROR: string}` | The WebView support list of events |
| `ccui.Widget._focusNavigationController` | `ccui._FocusNavigationController` | — |
| `ccui.Widget.BRIGHT_STYLE_HIGH_LIGHT` | `number` | Light bright style of ccui.Widget. |
| `ccui.Widget.BRIGHT_STYLE_NONE` | `number` | None bright style of ccui.Widget. |
| `ccui.Widget.BRIGHT_STYLE_NORMAL` | `number` | Normal bright style of ccui.Widget. |
| `ccui.Widget.DOWN` | `number` | The down of Focus direction for ccui.Widget |
| `ccui.Widget.LEFT` | `number` | The left of Focus direction for ccui.Widget |
| `ccui.Widget.LOCAL_TEXTURE` | `number` | The image file texture type of ccui.Widget loads. |
| `ccui.Widget.PLIST_TEXTURE` | `number` | The sprite frame texture type of ccui.Widget loads. |
| `ccui.Widget.POSITION_ABSOLUTE` | `number` | The absolute of ccui.Widget's position type. |
| `ccui.Widget.POSITION_PERCENT` | `number` | The percent of ccui.Widget's position type. |
| `ccui.Widget.RIGHT` | `number` | The right of Focus direction for ccui.Widget |
| `ccui.Widget.SIZE_ABSOLUTE` | `number` | The absolute of ccui.Widget's size type. |
| `ccui.Widget.SIZE_PERCENT` | `number` | The percent of ccui.Widget's size type. |
| `ccui.Widget.TOUCH_BEGAN` | `number` | The touch began type of ccui.Widget's touch event |
| `ccui.Widget.TOUCH_CANCELED` | `number` | The touch canceled type of ccui.Widget's touch event |
| `ccui.Widget.TOUCH_ENDED` | `number` | The touch end type of ccui.Widget's touch event |
| `ccui.Widget.TOUCH_MOVED` | `number` | The touch moved type of ccui.Widget's touch event |
| `ccui.Widget.TYPE_CONTAINER` | `number` | The type code of Container for ccui controls. |
| `ccui.Widget.TYPE_WIDGET` | `number` | The type code of Widget for ccui controls. |
| `ccui.Widget.UP` | `number` | The up of Focus direction for ccui.Widget |
