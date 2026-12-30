# Menus

Source: `src/cocos2d/menus/` · classes 8 · functions 12 · constants / vars 7

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.Menu](#ccmenu) | `cc.Layer` | Features and Limitation: |
| [cc.MenuItem](#ccmenuitem) | `cc.Node` | Subclass cc.MenuItem (or any subclass) to create your custom cc.MenuItem objects. |
| [cc.MenuItemAtlasFont](#ccmenuitematlasfont) | `cc.MenuItemLabel` | Helper class that creates a MenuItemLabel class with a LabelAtlas |
| [cc.MenuItemFont](#ccmenuitemfont) | `cc.MenuItemLabel` | Helper class that creates a CCMenuItemLabel class with a Label |
| [cc.MenuItemImage](#ccmenuitemimage) | `cc.MenuItemSprite` | cc.MenuItemImage accepts images as items. |
| [cc.MenuItemLabel](#ccmenuitemlabel) | `cc.MenuItem` | Any cc.Node that supports the cc.LabelProtocol protocol can be added. |
| [cc.MenuItemSprite](#ccmenuitemsprite) | `cc.MenuItem` | CCMenuItemSprite accepts CCNode objects as items. |
| [cc.MenuItemToggle](#ccmenuitemtoggle) | `cc.MenuItem` | A simple container class that "toggles" it's inner items |

## `cc.Menu`

Features and Limitation:

> Inherits from `cc.Layer` · Defined in `src/cocos2d/menus/CCMenu.js`

**Constructor**:new cc.Menu(menuItems: `...cc.MenuItem \| null`)

**Methods**

| Signature | Description |
| --- | --- |
| addChild(child?: `any`, zOrder?: `any`, tag?: `any`) → `any` | add a child for cc.Menu |
| alignItemsHorizontally() → `any` | align items horizontally with default padding |
| alignItemsHorizontallyWithPadding(padding: `number`) → `any` | align items horizontally with specified padding |
| alignItemsInColumns(/*Multiple Arguments*/: `any`) → `any` | align items in columns |
| alignItemsInRows(/*Multiple arguments*/: `any`) → `any` | align menu items in rows |
| alignItemsVertically() → `any` | align items vertically with default padding |
| alignItemsVerticallyWithPadding(padding: `number`) → `any` | align items vertically with specified padding |
| ctor(menuItems?: `any`) → `any` | Constructor of cc.Menu override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. |
| initWithArray(arrayOfItems: `any[]`) → `boolean` | initializes a cc.Menu with a Array of cc.MenuItem objects |
| initWithItems(args: `any[]`) → `boolean` | initializes a cc.Menu with it's items |
| isEnabled() → `boolean` | return whether or not the menu will receive events |
| onEnter() → `any` | — |
| onExit() → `any` | — |
| removeChild(child?: `any`, cleanup?: `any`) → `any` | remove a child from cc.Menu |
| setEnabled(enabled: `boolean`) → `any` | set whether or not the menu will receive events |
| updateAlign() → `any` | — |

## `cc.MenuItem`

Subclass cc.MenuItem (or any subclass) to create your custom cc.MenuItem objects.

> Inherits from `cc.Node` · Defined in `src/cocos2d/menus/CCMenuItem.js`

**Constructor**:new cc.MenuItem(callback: `function \| string`, target: `cc.Node`)

**Methods**

| Signature | Description |
| --- | --- |
| activate() → `any` | call the selector with target |
| ctor(callback?: `any`, target?: `any`) → `any` | Constructor of cc.MenuItem |
| initWithCallback(callback: `function \| string`, target: `cc.Node`) → `boolean` | initializes a cc.MenuItem with callback |
| isEnabled() → `boolean` | return whether MenuItem is Enabled |
| isSelected() → `boolean` | return whether MenuItem is selected |
| rect() → `cc.Rect` | return rect value of cc.MenuItem |
| selected() → `any` | set the cc.MenuItem selected same as setIsSelected(true) |
| setCallback(callback: `function \| string`, target: `cc.Node`) → `any` | set the callback to the menu item |
| setEnabled(enable: `boolean`) → `any` | set enable value of MenuItem |
| setTarget(selector: `function \| string`, rec: `cc.Node`) → `any` | set the target/selector of the menu item **Deprecated**:since v3.0 |
| unselected() → `any` | set the cc.MenuItem unselected same as setIsSelected(false) |

## `cc.MenuItemAtlasFont`

Helper class that creates a MenuItemLabel class with a LabelAtlas

> Inherits from `cc.MenuItemLabel` · Defined in `src/cocos2d/menus/CCMenuItem.js`

**Constructor**:new cc.MenuItemAtlasFont(value: `string`, charMapFile: `string`, itemWidth: `number`, itemHeight: `number`, startCharMap: `string`, callback: `function \| string \| Null`, target: `cc.Node \| Null`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(value?: `any`, charMapFile?: `any`, itemWidth?: `any`, itemHeight?: `any`, startCharMap?: `any`, callback?: `any`, target?: `any`) → `any` | the contructor of cc.MenuItemAtlasFont |
| initWithString(value: `string`, charMapFile: `string`, itemWidth: `number`, itemHeight: `number`, startCharMap: `string`, callback: `function \| string \| Null`, target: `cc.Node \| Null`) → `boolean` | initializes a cc.MenuItemAtlasFont with string |

## `cc.MenuItemFont`

Helper class that creates a CCMenuItemLabel class with a Label

> Inherits from `cc.MenuItemLabel` · Defined in `src/cocos2d/menus/CCMenuItem.js`

**Constructor**:new cc.MenuItemFont(value: `string`, callback: `function \| string`, target: `cc.Node`)

**Properties**

| Signature | Description |
| --- | --- |
| fontName: `string` | Font name of font item |
| fontSize: `number` | Font size of font item |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(value?: `any`, callback?: `any`, target?: `any`) → `any` | Constructor of cc.MenuItemFont |
| getFontName() → `string` | return the font name for cc.MenuItemFont |
| getFontSize() → `number` | return the font size of cc.MenuItemFont |
| initWithString(value: `string`, callback: `function \| string`, target: `cc.Node`) → `boolean` | initializes cc.MenuItemFont with string |
| setFontName(name: `string`) → `any` | set the font name for cc.MenuItemFont |
| setFontSize(s: `number`) → `any` | set the font size for cc.MenuItemFont |

## `cc.MenuItemImage`

cc.MenuItemImage accepts images as items.

> Inherits from `cc.MenuItemSprite` · Defined in `src/cocos2d/menus/CCMenuItem.js`

**Constructor**:new cc.MenuItemImage(normalImage: `string \| null`, selectedImage: `string \| null`, disabledImage: `string \| null`, callback: `function \| string \| null`, target: `cc.Node \| null`)

**Methods**

| Signature | Description |
| --- | --- |
| ctor(normalImage?: `any`, selectedImage?: `any`, three?: `any`, four?: `any`, five?: `any`) → `any` | Constructor of cc.MenuItemImage |
| initWithNormalImage(normalImage: `string \| null`, selectedImage: `string \| null`, disabledImage: `string \| null`, callback: `function \| string \| null`, target: `cc.Node \| null`) → `boolean` | initializes a cc.MenuItemImage |
| setDisabledSpriteFrame(frame: `cc.SpriteFrame`) → `any` | sets the sprite frame for the disabled image |
| setNormalSpriteFrame(frame: `cc.SpriteFrame`) → `any` | sets the sprite frame for the normal image |
| setSelectedSpriteFrame(frame: `cc.SpriteFrame`) → `any` | sets the sprite frame for the selected image |

## `cc.MenuItemLabel`

Any cc.Node that supports the cc.LabelProtocol protocol can be added.

> Inherits from `cc.MenuItem` · Defined in `src/cocos2d/menus/CCMenuItem.js`

**Constructor**:new cc.MenuItemLabel(label: `cc.Node`, selector: `function \| string`, target: `cc.Node`)

**Properties**

| Signature | Description |
| --- | --- |
| disabledColor: `cc.Color` | Color of label when it's disabled |
| label: `cc.Node` | Label of label item |
| string: `string` | Content string of label item |

**Methods**

| Signature | Description |
| --- | --- |
| activate() → `any` | activate the menu item |
| ctor(label?: `any`, selector?: `any`, target?: `any`) → `any` | Constructor of cc.MenuItemLabel |
| getDisabledColor() → `cc.Color` | return the disable color for this cc.MenuItemLabel |
| getLabel() → `cc.Node` | return label of cc.MenuItemLabel |
| getString() → `string` | return the string of cc.MenuItemLabel |
| initWithLabel(label: `cc.Node`, selector: `function \| string`, target: `cc.Node`) → `boolean` | initializes a cc.MenuItemLabel with a label |
| selected() → `any` | menu item is selected (runs callback) |
| setDisabledColor(color: `cc.Color`) → `any` | set the disable color for this cc.MenuItemLabel |
| setEnabled(enabled: `boolean`) → `any` | set enable value to cc.MenuItemLabel |
| setLabel(label: `cc.Node`) → `any` | set a label for cc.MenuItemLabel |
| setString(label: `string`) → `any` | set the string for cc.MenuItemLabel |
| unselected() → `any` | menu item goes back to unselected state |

## `cc.MenuItemSprite`

CCMenuItemSprite accepts CCNode objects as items.

> Inherits from `cc.MenuItem` · Defined in `src/cocos2d/menus/CCMenuItem.js`

**Constructor**:new cc.MenuItemSprite(normalSprite: `Image \| Null`, selectedSprite: `Image \| Null`, three: `Image \| cc.Node \| Null`, four: `string \| function \| cc.Node \| Null`, five: `string \| function \| Null`)

**Properties**

| Signature | Description |
| --- | --- |
| disabledImage: `cc.Sprite` | Sprite in disabled state |
| normalImage: `cc.Sprite` | Sprite in normal state |
| selectedImage: `cc.Sprite` | Sprite in selected state |

**Methods**

| Signature | Description |
| --- | --- |
| ctor(normalSprite?: `any`, selectedSprite?: `any`, three?: `any`, four?: `any`, five?: `any`) → `any` | Constructor of cc.MenuItemSprite |
| getDisabledImage() → `cc.Sprite` | return the disabled status of cc.MenuItemSprite |
| getNormalImage() → `cc.Sprite` | return the normal status image(cc.Sprite) |
| getSelectedImage() → `cc.Sprite` | return the selected status image(cc.Sprite) of cc.MenuItemSprite |
| initWithNormalSprite(normalSprite: `cc.Node`, selectedSprite: `cc.Node`, disabledSprite: `cc.Node`, callback: `function \| string`, target: `cc.Node`) → `boolean` | initializes cc.MenuItemSprite with a cc.Sprite |
| selected() → `any` | menu item is selected (runs callback) |
| setDisabledImage(disabledImage: `cc.Sprite`) → `any` | set the disabled status image(cc.Sprite) |
| setEnabled(bEnabled: `boolean`) → `any` | set cc.MenuItemSprite enable to receive the touch event |
| setNormalImage(normalImage: `cc.Sprite`) → `any` | set the normal status image(cc.Sprite) |
| setSelectedImage(selectedImage: `cc.Sprite`) → `any` | set the selected status image(cc.Sprite) |
| unselected() → `any` | menu item goes back to unselected state |

## `cc.MenuItemToggle`

A simple container class that "toggles" it's inner items

> Inherits from `cc.MenuItem` · Defined in `src/cocos2d/menus/CCMenuItem.js`

**Constructor**:new cc.MenuItemToggle()

**Properties**

| Signature | Description |
| --- | --- |
| disabledColor: `cc.Color` | — |
| disabledImage: `cc.Sprite` | — |
| enabled: `boolean` | — |
| fontName: `string` | — |
| fontSize: `number` | — |
| label: `cc.Node` | — |
| normalImage: `cc.Sprite` | — |
| selectedImage: `cc.Sprite` | — |
| selectedIndex: `number` | Index of selected sub item |
| string: `string` | — |
| subItems: `any[]` | Sub items |

**Methods**

| Signature | Description |
| --- | --- |
| activate() → `any` | activate the menu item |
| addSubItem(item: `cc.MenuItem`) → `any` | add the subitem for cc.MenuItemToggle |
| ctor(/*Multiple arguments follow*/?: `any`) → `any` | Constructor of cc.MenuItemToggle |
| getColor() → `cc.Color` | return the color of cc.MenuItemToggle |
| getOpacity() → `any` | return the opacity of cc.MenuItemToggle |
| getSelectedIndex() → `number` | return the index of selected |
| getSelectedItem() → `cc.MenuItem` | returns the selected item. |
| getSubItems() → `any[]` | similar to get children,return the sumItem array. |
| initWithItems(args: `...cc.MenuItem`, secondTolast: `function \| string`, last: `cc.Node`) → `boolean` | initializes a cc.MenuItemToggle with items |
| onEnter() → `any` | \* |
| selected() → `any` | menu item is selected (runs callback) |
| selectedItem() → `cc.MenuItem` | returns the selected item (deprecated in -x, please use getSelectedItem instead.) |
| setColor(color: `cc.Color`) → `any` | set the color for cc.MenuItemToggle |
| setEnabled(enabled: `boolean`) → `any` | set the enable status for cc.MenuItemToggle |
| setOpacity(opacity: `number`) → `any` | set the opacity for cc.MenuItemToggle |
| setSelectedIndex(SelectedIndex: `number`) → `any` | set the seleceted index for cc.MenuItemToggle |
| setSubItems(subItems: `cc.MenuItem`) → `any` | set the subitem for cc.MenuItemToggle |
| unselected() → `any` | menu item goes back to unselected state |

## Global Functions

| Signature | Description |
| --- | --- |
| cc.Menu.create(menuItems: `...cc.MenuItem \| null`) → `cc.Menu` | create a new menu **Deprecated**:since v3.0, please use new cc.Menu(menuitem1, menuitem2, menuitem3) to create a new menu |
| cc.MenuItem.create(callback: `function \| string`, target: `cc.Node`) → `cc.MenuItem` | creates an empty menu item with target and callback **Deprecated**:since v3.0, please use new cc.MenuItem(callback,target) instead |
| cc.MenuItemAtlasFont.create(value: `string`, charMapFile: `string`, itemWidth: `number`, itemHeight: `number`, startCharMap: `string`, callback?: `function \| string \| Null`, target?: `cc.Node \| Null`) → `cc.MenuItemAtlasFont` | create menu item from string with font **Deprecated**:since v3.0 ,please use new cc.MenuItemAtlasFont() instead. |
| cc.MenuItemFont.create(value: `string`, callback: `string \| function \| Null`, target: `cc.Node \| Null`) → `cc.MenuItemFont` | create a menu item from string **Deprecated**:since v3.0, please use new construction instead |
| cc.MenuItemFont.fontName() → `string` | a shared function to get the font name for menuitem font |
| cc.MenuItemFont.fontSize() → `number` | a shared function to get the font size for menuitem font |
| cc.MenuItemFont.setFontName() → `any` | a shared function to set the fontsize for menuitem font |
| cc.MenuItemFont.setFontSize(fontSize: `number`) → `any` | a shared function to set the fontSize for menuitem font |
| cc.MenuItemImage.create(normalImage: `string`, selectedImage: `string`, three: `string \| cc.Node`, four?: `string \| function \| Null`, five?: `cc.Node \| string \| function \| Null`) → `cc.MenuItemImage` | creates a new menu item image **Deprecated**:since v3.0, please use new cc.MenuItemImage(normalImage, selectedImage, three, four, five) instead. |
| cc.MenuItemLabel.create(label: `cc.Node`, selector?: `function \| string \| Null`, target?: `cc.Node \| Null`) → `cc.MenuItemLabel` | **Deprecated**:since v3.0 ,please use new cc.MenuItemLabel(label,selector,target) instead |
| cc.MenuItemSprite.create(normalSprite: `Image`, selectedSprite: `Image \| Null`, three: `Image \| cc.Node \| Null`, four: `string \| function \| cc.Node \| Null`, five: `string \| function \| Null`) → `cc.MenuItemSprite` | create a menu item from sprite **Deprecated**:since v3.0 please use new cc.MenuItemSprite(normalSprite, selectedSprite, three, four, five) instead |
| cc.MenuItemToggle.create() → `cc.MenuItemToggle` | create a simple container class that "toggles" it's inner items **Deprecated**:since v3.0 please use new cc.MenuItemToggle(params) instead |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc._globalFontName` | `string` | — |
| `cc._globalFontNameRelease` | `boolean` | — |
| `cc._globalFontSize` | `any` | \*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\* |
| `cc.DEFAULT_PADDING` | `number` | — |
| `cc.MENU_HANDLER_PRIORITY` | `number` | — |
| `cc.MENU_STATE_TRACKING_TOUCH` | `number` | — |
| `cc.MENU_STATE_WAITING` | `number` | — |
