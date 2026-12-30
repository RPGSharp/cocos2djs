# 菜单 Menus

源码目录：`src/cocos2d/menus/` · 类 8 · 函数 12 · 常量/变量 7

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.Menu](#ccmenu) | `cc.Layer` | 特点和限制： |
| [cc.MenuItem](#ccmenuitem) | `cc.Node` | 子类 cc.MenuItem（或任何子类）以创建自定义 cc.MenuItem 对象。 |
| [cc.MenuItemAtlasFont](#ccmenuitematlasfont) | `cc.MenuItemLabel` | 使用 LabelAtlas 创建 MenuItemLabel 类的帮助程序类 |
| [cc.MenuItemFont](#ccmenuitemfont) | `cc.MenuItemLabel` | 创建带有标签的 CCMenuItemLabel 类的帮助程序类 |
| [cc.MenuItemImage](#ccmenuitemimage) | `cc.MenuItemSprite` | cc.MenuItemImage 接受图像作为项目。 |
| [cc.MenuItemLabel](#ccmenuitemlabel) | `cc.MenuItem` | 可以添加任何支持 cc.LabelProtocol 协议的 cc.Node。 |
| [cc.MenuItemSprite](#ccmenuitemsprite) | `cc.MenuItem` | CCMenuItemSprite 接受 CCNode 对象作为项目。 |
| [cc.MenuItemToggle](#ccmenuitemtoggle) | `cc.MenuItem` | 一个简单的容器类，可以“切换”其内部项目 |

## `cc.Menu`

特点和限制：

> 继承自 `cc.Layer` · 定义于 `src/cocos2d/menus/CCMenu.js`

**构造函数**：new cc.Menu(menuItems: `...cc.MenuItem \| null`)

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child?: `any`, zOrder?: `any`, tag?: `any`) → `any` | 为 cc.Menu 添加子项 |
| alignItemsHorizontally() → `any` | 使用默认填充水平对齐项目 |
| alignItemsHorizontallyWithPadding(padding: `number`) → `any` | 使用指定的填充水平对齐项目 |
| alignItemsInColumns(/*Multiple Arguments*/: `any`) → `any` | 对齐列中的项目 |
| alignItemsInRows(/*Multiple arguments*/: `any`) → `any` | 对齐行中的菜单项 |
| alignItemsVertically() → `any` | 使用默认内边距垂直对齐项目 |
| alignItemsVerticallyWithPadding(padding: `number`) → `any` | 使用指定的填充垂直对齐项目 |
| ctor(menuItems?: `any`) → `any` | cc.Menu 的构造函数重写它以扩展构造行为，记住在扩展的“ctor”函数中调用“this._super()”。 |
| initWithArray(arrayOfItems: `any[]`) → `boolean` | 使用 cc.MenuItem 对象数组初始化 cc.Menu |
| initWithItems(args: `any[]`) → `boolean` | 用它的项目初始化 cc.Menu |
| isEnabled() → `boolean` | 返回菜单是否会接收事件 |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| removeChild(child?: `any`, cleanup?: `any`) → `any` | 从 cc.Menu 中删除子项 |
| setEnabled(enabled: `boolean`) → `any` | 设置菜单是否接收事件 |
| updateAlign() → `any` | — |

## `cc.MenuItem`

子类 cc.MenuItem（或任何子类）以创建自定义 cc.MenuItem 对象。

> 继承自 `cc.Node` · 定义于 `src/cocos2d/menus/CCMenuItem.js`

**构造函数**：new cc.MenuItem(callback: `function \| string`, target: `cc.Node`)

**方法**

| 签名 | 说明 |
| --- | --- |
| activate() → `any` | 使用目标调用选择器 |
| ctor(callback?: `any`, target?: `any`) → `any` | cc.MenuItem 的构造函数 |
| initWithCallback(callback: `function \| string`, target: `cc.Node`) → `boolean` | 使用回调初始化 cc.MenuItem |
| isEnabled() → `boolean` | 返回MenuItem是否启用 |
| isSelected() → `boolean` | 返回MenuItem是否被选中 |
| rect() → `cc.Rect` | 返回 cc.MenuItem 的矩形值 |
| selected() → `any` | 设置 cc.MenuItem 选择与 setIsSelected(true) 相同 |
| setCallback(callback: `function \| string`, target: `cc.Node`) → `any` | 设置菜单项的回调 |
| setEnabled(enable: `boolean`) → `any` | 设置 MenuItem 的启用值 |
| setTarget(selector: `function \| string`, rec: `cc.Node`) → `any` | 设置菜单项的目标/选择器 **已弃用**：从 v3.0 开始 |
| unselected() → `any` | 将 cc.MenuItem 设置为未选中状态与 setIsSelected(false) 相同 |

## `cc.MenuItemAtlasFont`

使用 LabelAtlas 创建 MenuItemLabel 类的帮助程序类

> 继承自 `cc.MenuItemLabel` · 定义于 `src/cocos2d/menus/CCMenuItem.js`

**构造函数**：new cc.MenuItemAtlasFont(value: `string`, charMapFile: `string`, itemWidth: `number`, itemHeight: `number`, startCharMap: `string`, callback: `function \| string \| Null`, target: `cc.Node \| Null`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(value?: `any`, charMapFile?: `any`, itemWidth?: `any`, itemHeight?: `any`, startCharMap?: `any`, callback?: `any`, target?: `any`) → `any` | cc.MenuItemAtlasFont 的构造函数 |
| initWithString(value: `string`, charMapFile: `string`, itemWidth: `number`, itemHeight: `number`, startCharMap: `string`, callback: `function \| string \| Null`, target: `cc.Node \| Null`) → `boolean` | 使用字符串初始化 cc.MenuItemAtlasFont |

## `cc.MenuItemFont`

创建带有标签的 CCMenuItemLabel 类的帮助程序类

> 继承自 `cc.MenuItemLabel` · 定义于 `src/cocos2d/menus/CCMenuItem.js`

**构造函数**：new cc.MenuItemFont(value: `string`, callback: `function \| string`, target: `cc.Node`)

**属性**

| 签名 | 说明 |
| --- | --- |
| fontName: `string` | 字体项的字体名称 |
| fontSize: `number` | 字体项的字体大小 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(value?: `any`, callback?: `any`, target?: `any`) → `any` | cc.MenuItemFont 的构造函数 |
| getFontName() → `string` | 返回 cc.MenuItemFont 的字体名称 |
| getFontSize() → `number` | 返回 cc.MenuItemFont 的字体大小 |
| initWithString(value: `string`, callback: `function \| string`, target: `cc.Node`) → `boolean` | 使用字符串初始化 cc.MenuItemFont |
| setFontName(name: `string`) → `any` | 设置 cc.MenuItemFont 的字体名称 |
| setFontSize(s: `number`) → `any` | 设置 cc.MenuItemFont 的字体大小 |

## `cc.MenuItemImage`

cc.MenuItemImage 接受图像作为项目。

> 继承自 `cc.MenuItemSprite` · 定义于 `src/cocos2d/menus/CCMenuItem.js`

**构造函数**：new cc.MenuItemImage(normalImage: `string \| null`, selectedImage: `string \| null`, disabledImage: `string \| null`, callback: `function \| string \| null`, target: `cc.Node \| null`)

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(normalImage?: `any`, selectedImage?: `any`, three?: `any`, four?: `any`, five?: `any`) → `any` | cc.MenuItemImage 的构造函数 |
| initWithNormalImage(normalImage: `string \| null`, selectedImage: `string \| null`, disabledImage: `string \| null`, callback: `function \| string \| null`, target: `cc.Node \| null`) → `boolean` | 初始化 cc.MenuItemImage |
| setDisabledSpriteFrame(frame: `cc.SpriteFrame`) → `any` | 设置禁用图像的精灵帧 |
| setNormalSpriteFrame(frame: `cc.SpriteFrame`) → `any` | 设置普通图像的精灵帧 |
| setSelectedSpriteFrame(frame: `cc.SpriteFrame`) → `any` | 设置所选图像的精灵帧 |

## `cc.MenuItemLabel`

可以添加任何支持 cc.LabelProtocol 协议的 cc.Node。

> 继承自 `cc.MenuItem` · 定义于 `src/cocos2d/menus/CCMenuItem.js`

**构造函数**：new cc.MenuItemLabel(label: `cc.Node`, selector: `function \| string`, target: `cc.Node`)

**属性**

| 签名 | 说明 |
| --- | --- |
| disabledColor: `cc.Color` | 禁用时标签的颜色 |
| label: `cc.Node` | 标签项的标签 |
| string: `string` | 标签项的内容字符串 |

**方法**

| 签名 | 说明 |
| --- | --- |
| activate() → `any` | 激活菜单项 |
| ctor(label?: `any`, selector?: `any`, target?: `any`) → `any` | cc.MenuItemLabel 的构造函数 |
| getDisabledColor() → `cc.Color` | 返回此 cc.MenuItemLabel 的禁用颜色 |
| getLabel() → `cc.Node` | 返回 cc.MenuItemLabel 的标签 |
| getString() → `string` | 返回 cc.MenuItemLabel 的字符串 |
| initWithLabel(label: `cc.Node`, selector: `function \| string`, target: `cc.Node`) → `boolean` | 使用标签初始化 cc.MenuItemLabel |
| selected() → `any` | 选择菜单项（运行回调） |
| setDisabledColor(color: `cc.Color`) → `any` | 设置此 cc.MenuItemLabel 的禁用颜色 |
| setEnabled(enabled: `boolean`) → `any` | 将启用值设置为 cc.MenuItemLabel |
| setLabel(label: `cc.Node`) → `any` | 为 cc.MenuItemLabel 设置标签 |
| setString(label: `string`) → `any` | 设置 cc.MenuItemLabel 的字符串 |
| unselected() → `any` | 菜单项返回到未选择状态 |

## `cc.MenuItemSprite`

CCMenuItemSprite 接受 CCNode 对象作为项目。

> 继承自 `cc.MenuItem` · 定义于 `src/cocos2d/menus/CCMenuItem.js`

**构造函数**：new cc.MenuItemSprite(normalSprite: `Image \| Null`, selectedSprite: `Image \| Null`, three: `Image \| cc.Node \| Null`, four: `string \| function \| cc.Node \| Null`, five: `string \| function \| Null`)

**属性**

| 签名 | 说明 |
| --- | --- |
| disabledImage: `cc.Sprite` | 精灵处于禁用状态 |
| normalImage: `cc.Sprite` | 精灵正常状态 |
| selectedImage: `cc.Sprite` | 处于选定状态的精灵 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(normalSprite?: `any`, selectedSprite?: `any`, three?: `any`, four?: `any`, five?: `any`) → `any` | cc.MenuItemSprite 的构造函数 |
| getDisabledImage() → `cc.Sprite` | 返回 cc.MenuItemSprite 的禁用状态 |
| getNormalImage() → `cc.Sprite` | 返回正常状态图像(cc.Sprite) |
| getSelectedImage() → `cc.Sprite` | 返回 cc.MenuItemSprite 的选中状态图(cc.Sprite) |
| initWithNormalSprite(normalSprite: `cc.Node`, selectedSprite: `cc.Node`, disabledSprite: `cc.Node`, callback: `function \| string`, target: `cc.Node`) → `boolean` | 使用 cc.Sprite 初始化 cc.MenuItemSprite |
| selected() → `any` | 选择菜单项（运行回调） |
| setDisabledImage(disabledImage: `cc.Sprite`) → `any` | 设置禁用状态图(cc.Sprite) |
| setEnabled(bEnabled: `boolean`) → `any` | 设置 cc.MenuItemSprite 启用以接收触摸事件 |
| setNormalImage(normalImage: `cc.Sprite`) → `any` | 设置正常状态图片(cc.Sprite) |
| setSelectedImage(selectedImage: `cc.Sprite`) → `any` | 设置选定的状态图像(cc.Sprite) |
| unselected() → `any` | 菜单项返回到未选择状态 |

## `cc.MenuItemToggle`

一个简单的容器类，可以“切换”其内部项目

> 继承自 `cc.MenuItem` · 定义于 `src/cocos2d/menus/CCMenuItem.js`

**构造函数**：new cc.MenuItemToggle()

**属性**

| 签名 | 说明 |
| --- | --- |
| disabledColor: `cc.Color` | — |
| disabledImage: `cc.Sprite` | — |
| enabled: `boolean` | — |
| fontName: `string` | — |
| fontSize: `number` | — |
| label: `cc.Node` | — |
| normalImage: `cc.Sprite` | — |
| selectedImage: `cc.Sprite` | — |
| selectedIndex: `number` | 所选子项的索引 |
| string: `string` | — |
| subItems: `any[]` | 子项目 |

**方法**

| 签名 | 说明 |
| --- | --- |
| activate() → `any` | 激活菜单项 |
| addSubItem(item: `cc.MenuItem`) → `any` | 添加 cc.MenuItemToggle 的子项 |
| ctor(/*Multiple arguments follow*/?: `any`) → `any` | cc.MenuItemToggle 的构造函数 |
| getColor() → `cc.Color` | 返回 cc.MenuItemToggle 的颜色 |
| getOpacity() → `any` | 返回 cc.MenuItemToggle 的不透明度 |
| getSelectedIndex() → `number` | 返回选定的索引 |
| getSelectedItem() → `cc.MenuItem` | 返回所选项目。 |
| getSubItems() → `any[]` | 与获取children类似，返回sumItem数组。 |
| initWithItems(args: `...cc.MenuItem`, secondTolast: `function \| string`, last: `cc.Node`) → `boolean` | 使用项目初始化 cc.MenuItemToggle |
| onEnter() → `any` | \* |
| selected() → `any` | 选择菜单项（运行回调） |
| selectedItem() → `cc.MenuItem` | 返回所选项目（在 -x 中已弃用，请改用 getSelectedItem。） |
| setColor(color: `cc.Color`) → `any` | 设置 cc.MenuItemToggle 的颜色 |
| setEnabled(enabled: `boolean`) → `any` | 设置 cc.MenuItemToggle 的启用状态 |
| setOpacity(opacity: `number`) → `any` | 设置 cc.MenuItemToggle 的不透明度 |
| setSelectedIndex(SelectedIndex: `number`) → `any` | 设置 cc.MenuItemToggle 的选定索引 |
| setSubItems(subItems: `cc.MenuItem`) → `any` | 设置 cc.MenuItemToggle 的子项 |
| unselected() → `any` | 菜单项返回到未选择状态 |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.Menu.create(menuItems: `...cc.MenuItem \| null`) → `cc.Menu` | 创建一个新菜单 **已弃用**：从 v3.0 开始，请使用 new cc.Menu(menuitem1, menuitem2, menuitem3) 创建新菜单 |
| cc.MenuItem.create(callback: `function \| string`, target: `cc.Node`) → `cc.MenuItem` | 创建一个带有目标和回调的空菜单项 **已弃用**：从 v3.0 开始，请使用 new cc.MenuItem(callback,target) 代替 |
| cc.MenuItemAtlasFont.create(value: `string`, charMapFile: `string`, itemWidth: `number`, itemHeight: `number`, startCharMap: `string`, callback?: `function \| string \| Null`, target?: `cc.Node \| Null`) → `cc.MenuItemAtlasFont` | 从带有字体的字符串创建菜单项 **已弃用**：从 v3.0 开始，请使用 new cc.MenuItemAtlasFont() 代替。 |
| cc.MenuItemFont.create(value: `string`, callback: `string \| function \| Null`, target: `cc.Node \| Null`) → `cc.MenuItemFont` | 从字符串创建菜单项 **已弃用**：自 v3.0 起，请使用新结构 |
| cc.MenuItemFont.fontName() → `string` | 获取 menuitem 字体的字体名称的共享函数 |
| cc.MenuItemFont.fontSize() → `number` | 获取 menuitem 字体的字体大小的共享函数 |
| cc.MenuItemFont.setFontName() → `any` | 设置菜单项字体字体大小的共享函数 |
| cc.MenuItemFont.setFontSize(fontSize: `number`) → `any` | 设置 menuitem 字体的 fontSize 的共享函数 |
| cc.MenuItemImage.create(normalImage: `string`, selectedImage: `string`, three: `string \| cc.Node`, four?: `string \| function \| Null`, five?: `cc.Node \| string \| function \| Null`) → `cc.MenuItemImage` | 创建一个新的菜单项图像 **已弃用**：从 v3.0 开始，请使用 new cc.MenuItemImage(normalImage, selectedImage, Three, four, Five) 代替。 |
| cc.MenuItemLabel.create(label: `cc.Node`, selector?: `function \| string \| Null`, target?: `cc.Node \| Null`) → `cc.MenuItemLabel` | **已弃用**：从 v3.0 开始，请使用 new cc.MenuItemLabel(label,selector,target) 代替 |
| cc.MenuItemSprite.create(normalSprite: `Image`, selectedSprite: `Image \| Null`, three: `Image \| cc.Node \| Null`, four: `string \| function \| cc.Node \| Null`, five: `string \| function \| Null`) → `cc.MenuItemSprite` | 从精灵创建一个菜单项 **已弃用**：从 v3.0 开始请使用 new cc.MenuItemSprite(normalSprite, selectedSprite, Three, four, Five) 代替 |
| cc.MenuItemToggle.create() → `cc.MenuItemToggle` | 创建一个简单的容器类来“切换”其内部项目 **已弃用**：从 v3.0 开始请使用 new cc.MenuItemToggle(params) 代替 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc._globalFontName` | `string` | — |
| `cc._globalFontNameRelease` | `boolean` | — |
| `cc._globalFontSize` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.DEFAULT_PADDING` | `number` | — |
| `cc.MENU_HANDLER_PRIORITY` | `number` | — |
| `cc.MENU_STATE_TRACKING_TOUCH` | `number` | — |
| `cc.MENU_STATE_WAITING` | `number` | — |
