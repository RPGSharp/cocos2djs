# 扩展 GUI

源码目录：`src/extensions/gui/` · 类 23 · 函数 23 · 常量/变量 18

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.ArrayForObjectSorting](#ccarrayforobjectsorting) | `cc.Class` | 用于对象排序的数组 utils |
| [cc.Control](#cccontrol) | `cc.Layer` | CCControl 的灵感来自 UIKit 库中的 UIControl API 类 |
| [cc.ControlButton](#cccontrolbutton) | `cc.Control` | CCControlButton：Cocos2D 的按钮控件。 |
| [cc.ControlColourPicker](#cccontrolcolourpicker) | `cc.Control` | ControlColourPicker：颜色选择器 ui 组件。 |
| [cc.ControlHuePicker](#cccontrolhuepicker) | `cc.Control` | ControlHuePicker：色调选择器 ui 组件。 |
| [cc.ControlPotentiometer](#cccontrolpotentiometer) | `cc.Control` | CCControlPotentiometer：Cocos2D 的电位器控制。 |
| [cc.ControlSaturationBrightnessPicker](#cccontrolsaturationbrightnesspicker) | `cc.Control` | ControlSaturationBrightnessPicker：饱和度亮度选择器 ui 组件。 |
| [cc.ControlSlider](#cccontrolslider) | `cc.Control` | ControlSlider：滑块 ui 组件。 |
| [cc.ControlStepper](#cccontrolstepper) | `cc.Control` | ControlStepper：Stepper ui 组件。 |
| [cc.ControlSwitch](#cccontrolswitch) | `cc.Control` | CCControlSwitch：开关控制ui组件 |
| [cc.ControlSwitchSprite](#cccontrolswitchsprite) | `cc.Sprite` | ControlSwitchSprite：精灵开关控制ui组件 |
| [cc.Invocation](#ccinvocation) | `cc.Class` | 调用类 |
| [cc.MenuPassive](#ccmenupassive) | `cc.Layer` | MenuPassive：菜单被动 ui 组件 |
| [cc.RGBA](#ccrgba) | `—` | RGBA 颜色类别，其值以百分比形式表示 |
| [cc.ScrollView](#ccscrollview) | `cc.Layer` | ScrollView 支持 cocos2d -x。 |
| [cc.ScrollViewDelegate](#ccscrollviewdelegate) | `cc.Class` | — |
| [cc.SortableObject](#ccsortableobject) | `cc.Class` | 可排序对象接口 |
| [cc.SortedObject](#ccsortedobject) | `cc.SortableObject` | SortedObject 类 |
| [cc.Spacer](#ccspacer) | `cc.Layer` | 间隔类 |
| [cc.TableView](#cctableview) | `cc.ScrollView` | iPhone 版 cocos2d 的 UITableView 对应项。 |
| [cc.TableViewCell](#cctableviewcell) | `cc.Node` | SWTableView 单元格节点的抽象类 |
| [cc.TableViewDataSource](#cctableviewdatasource) | `—` | 管理表后端数据的数据源。 |
| [cc.TableViewDelegate](#cctableviewdelegate) | `—` | 该委托的唯一目的是在此版本中执行单点触摸事件。 |

## `cc.ArrayForObjectSorting`

用于对象排序的数组 utils

> 继承自 `cc.Class` · 定义于 `src/extensions/gui/scrollview/CCSorting.js`

**构造函数**：new cc.ArrayForObjectSorting()

**方法**

| 签名 | 说明 |
| --- | --- |
| addObject(addObj: `any`) → `any` | — |
| count() → `any` | — |
| ctor() → `any` | — |
| getObjectWithObjectID(tag: `any`) → `any` | — |
| indexOfSortedObject(idxObj: `any`) → `any` | — |
| insertObject(addObj: `any`, idx: `any`) → `any` | — |
| insertSortedObject(addObject: `any`) → `any` | 将给定对象插入到数组中。 |
| lastObject() → `any` | — |
| objectAtIndex(idx: `any`) → `any` | — |
| objectWithObjectID(tag: `any`) → `any` | — |
| removeObjectAtIndex(idx: `any`) → `any` | — |
| removeSortedObject(delObject: `any`) → `any` | — |
| setObjectID_ofSortedObject(tag: `any`, setObject: `any`) → `any` | — |

## `cc.Control`

CCControl 的灵感来自 UIKit 库中的 UIControl API 类

> 继承自 `cc.Layer` · 定义于 `src/extensions/gui/control-extension/CCControl.js`

**构造函数**：new cc.Control()

**属性**

| 签名 | 说明 |
| --- | --- |
| enabled: `boolean` | 指示控制节点是否启用 |
| highlighted: `boolean` | 指示控制节点是否高亮 |
| selected: `boolean` | 指示是否选择控制节点 |
| state: `number` | 当前控制状态：cc.CONTROL_STATE_NORMAL \| cc.CONTROL_STATE_HIGHLIGHTED \| cc.CONTROL_STATE_DISABLED \| cc.CONTROL_STATE_SELECTED \| cc.CONTROL_STATE_INITIAL |

**方法**

| 签名 | 说明 |
| --- | --- |
| addTargetWithActionForControlEvents(target: `any`, action: `function`, controlEvents: `number`) → `any` | — |
| ctor() → `any` | — |
| getState() → `any` | — |
| getTouchLocation(touch: `cc.Touch`) → `any` | 返回与转换为的 touh 位置相对应的点 |
| hasVisibleParents() → `any` | — |
| init() → `any` | — |
| isEnabled() → `any` | — |
| isHighlighted() → `any` | — |
| isOpacityModifyRGB() → `any` | — |
| isSelected() → `any` | — |
| isTouchInside(touch: `cc.Touch`) → `boolean` | 返回一个布尔值，指示触摸是否在接收器的边界内。给定的触摸必须是相对于世界的。 |
| needsLayout() → `any` | 使用其当前的内部状态更新控件布局。 |
| onEnter() → `any` | — |
| removeTargetWithActionForControlEvents(target: `any`, action: `function`, controlEvents: `number`) → `any` | 从内部调度表中删除特定事件（或多个事件）的目标和动作。 |
| sendActionsForControlEvents(controlEvents: `number`) → `any` | 发送给定控制事件的动作消息。 |
| setEnabled(enabled: `boolean`) → `any` | 告知控件是否启用 |
| setHighlighted(highlighted: `boolean`) → `any` | 确定控件是否突出显示的布尔值。 |
| setOpacityModifyRGB(opacityModifyRGB?: `any`) → `any` | — |
| setSelected(selected: `boolean`) → `any` | 确定控件选定状态的布尔值。 |

## `cc.ControlButton`

CCControlButton：Cocos2D 的按钮控件。

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlButton.js`

**构造函数**：new cc.ControlButton()

**属性**

| 签名 | 说明 |
| --- | --- |
| adjustBackground: `any` | — |
| adjustBackgroundImage: `boolean` | 指示是否调整背景图片 |
| labelAnchor: `boolean` | 控制按钮标签的锚点 |
| preferredSize: `cc.Size` | 控制按钮的首选尺寸 |
| zoomOnTouchDown: `boolean` | 指示按钮按下时是否会缩放 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(label?: `any`, backgroundSprite?: `any`, fontSize?: `any`) → `any` | — |
| doesAdjustBackgroundImage() → `boolean` | 调整背景图像。默认为是。如果该属性设置为“否”，背景将使用背景图像的首选尺寸。 |
| getBackgroundSpriteForState(state: `number`) → `any` | 返回用于状态的背景精灵。 |
| getColor() → `any` | — |
| getLabelAnchorPoint() → `any` | — |
| getOpacity() → `any` | — |
| getPreferredSize() → `any` | 按钮的首选大小，如果标签较大，则会扩展。 |
| getTitleBMFontForState(state: `any`) → `any` | — |
| getTitleColorForState(state: `number`) → `cc.Color` | 返回用于状态的标题颜色。 |
| getTitleForState(state: `number`) → `string` | 返回用于状态的标题。 |
| getTitleLabelForState(state: `state`) → `cc.Node` | 返回用于状态的标题标签。 |
| getTitleTTFForState(state: `number`) → `string` | 返回用于指定状态的标题 TTF 文件名。 |
| getTitleTTFSizeForState(state: `number`) → `number` | 返回用于指定状态的 LabelTTF 字体大小 |
| getZoomOnTouchDown() → `any` | 调整触地时按钮的缩放比例。默认值为“是”。 |
| init() → `any` | — |
| initWithBackgroundSprite(sprite: `any`) → `any` | — |
| initWithLabelAndBackgroundSprite(label: `any`, backgroundSprite: `any`) → `any` | — |
| initWithTitleAndFontNameAndFontSize(title: `any`, fontName: `any`, fontSize: `any`) → `any` | — |
| isPushed() → `any` | 标记以了解当前是否按下按钮。 |
| needsLayout() → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchCancelled(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| setAdjustBackgroundImage(adjustBackgroundImage: `any`) → `any` | — |
| setBackgroundSpriteForState(sprite: `Scale9Sprite`, state: `number`) → `any` | 设置用于指定按钮状态的背景精灵。 |
| setBackgroundSpriteFrameForState(spriteFrame: `SpriteFrame`, state: `number`) → `any` | 设置用于指定按钮状态的背景 spriteFrame。 |
| setColor(color?: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |
| setHighlighted(enabled?: `any`) → `any` | — |
| setLabelAnchorPoint(labelAnchorPoint: `any`) → `any` | — |
| setMargins(marginH: `number`, marginV: `number`) → `any` | 一次设置边距（因此我们只需调用一次needsLayout） |
| setOpacity(opacity?: `any`) → `any` | — |
| setPreferredSize(size: `any`) → `any` | — |
| setSelected(enabled?: `any`) → `any` | — |
| setTitleBMFontForState(fntFile: `string`, state: `number`) → `any` | 设置标签的字体，如有必要，将标签更改为 CCLabelBMFont。 |
| setTitleColorForState(color: `cc.Color`, state: `number`) → `any` | 设置用于指定状态的标题颜色。 |
| setTitleForState(title: `string`, state: `number`) → `any` | — |
| setTitleLabelForState(titleLabel: `cc.Node`, state: `number`) → `any` | 设置用于指定状态的标题标签。 |
| setTitleTTFForState(fntFile: `string`, state: `number`) → `any` | 设置用于指定状态的标题 TTF 文件名。 |
| setTitleTTFSizeForState(size: `number`, state: `number`) → `any` | — |
| setZoomOnTouchDown(zoomOnTouchDown: `any`) → `any` | — |

## `cc.ControlColourPicker`

ControlColourPicker：颜色选择器 ui 组件。

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlColourPicker.js`

**构造函数**：new cc.ControlColourPicker()

**属性**

| 签名 | 说明 |
| --- | --- |
| background: `cc.Sprite` | 背景精灵 |

**方法**

| 签名 | 说明 |
| --- | --- |
| colourSliderValueChanged(sender: `any`, controlEvent: `any`) → `any` | — |
| ctor() → `any` | — |
| getBackground() → `any` | — |
| hueSliderValueChanged(sender: `any`, controlEvent: `any`) → `any` | — |
| init() → `any` | — |
| onTouchBegan() → `any` | — |
| setColor(color?: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |

## `cc.ControlHuePicker`

ControlHuePicker：色调选择器 ui 组件。

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlHuePicker.js`

**构造函数**：new cc.ControlHuePicker()

**属性**

| 签名 | 说明 |
| --- | --- |
| background: `cc.Sprite` | 背景精灵 |
| hue: `number` | 色相值 |
| huePercent: `number` | 以百分比表示的色相值 |
| slider: `cc.Sprite` | 滑块精灵 |
| startPos: `cc.Point` | 选择器的起始位置 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(target?: `any`, pos?: `any`) → `any` | cc.ControlHuePicker 的构造函数 |
| getBackground() → `any` | — |
| getHue() → `any` | — |
| getHuePercentage() → `any` | — |
| getSlider() → `any` | — |
| getStartPos() → `any` | — |
| initWithTargetAndPos(target: `any`, pos: `any`) → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |
| setHue(hueValue: `any`) → `any` | — |
| setHuePercentage(hueValueInPercent: `any`) → `any` | — |

## `cc.ControlPotentiometer`

CCControlPotentiometer：Cocos2D 的电位器控制。

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlPotentiometer.js`

**构造函数**：new cc.ControlPotentiometer()

**属性**

| 签名 | 说明 |
| --- | --- |
| maxValue: `number` | 电位器最大值 |
| minValue: `number` | 电位器最小值 |
| prevLocation: `cc.Point` | 电位计之前的位置 |
| progressTimer: `cc.ProgressTimer` | 电位计进度计时器 |
| thumbSprite: `cc.Sprite` | 电位计的拇指精灵 |
| value: `number` | 电位器当前值 |

**方法**

| 签名 | 说明 |
| --- | --- |
| angleInDegreesBetweenLineFromPoint_toPoint_toLineFromPoint_toPoint(beginLineA: `cc.Point`, endLineA: `cc.Point`, beginLineB: `cc.Point`, endLineB: `cc.Point`) → `number` | line1 和 line2 之间的角度（以度为单位）。 |
| ctor(backgroundFile?: `any`, progressFile?: `any`, thumbFile?: `any`) → `any` | — |
| distanceBetweenPointAndPoint(point1: `cc.Point`, point2: `cc.Point`) → `number` | 点 1 和点 2 之间的距离 |
| getMaximumValue() → `any` | — |
| getMinimumValue() → `any` | — |
| getPreviousLocation() → `any` | — |
| getProgressTimer() → `any` | — |
| getThumbSprite() → `any` | — |
| getValue() → `any` | — |
| initWithTrackSprite_ProgressTimer_ThumbSprite(trackSprite: `cc.Sprite`, progressTimer: `cc.ProgressTimer`, thumbSprite: `cc.Sprite`) → `boolean` | — |
| isTouchInside(touch?: `any`) → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| potentiometerBegan(location: `any`) → `any` | — |
| potentiometerEnded(location: `any`) → `any` | — |
| potentiometerMoved(location: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |
| setMaximumValue(maximumValue: `any`) → `any` | — |
| setMinimumValue(minimumValue: `any`) → `any` | — |
| setPreviousLocation(point: `any`) → `any` | — |
| setProgressTimer(sprite: `any`) → `any` | — |
| setThumbSprite(sprite: `any`) → `any` | — |
| setValue(value: `any`) → `any` | — |

## `cc.ControlSaturationBrightnessPicker`

ControlSaturationBrightnessPicker：饱和度亮度选择器 ui 组件。

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlSaturationBrightnessPicker.js`

**构造函数**：new cc.ControlSaturationBrightnessPicker()

**属性**

| 签名 | 说明 |
| --- | --- |
| background: `cc.Sprite` | 背景精灵 |
| brightness: `number` | 拾取器的亮度值 |
| overlay: `cc.Sprite` | 叠加精灵 |
| saturation: `number` | 选择器的饱和值 |
| shadow: `cc.Sprite` | 影子精灵 |
| slider: `cc.Sprite` | 滑块精灵 |
| startPos: `cc.Point` | 选择器的起始位置 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(target?: `any`, pos?: `any`) → `any` | cc.ControlSaturationBrightnessPicker 的构造函数 |
| getBackground() → `any` | — |
| getBrightness() → `any` | — |
| getOverlay() → `any` | — |
| getSaturation() → `any` | — |
| getShadow() → `any` | — |
| getSlider() → `any` | — |
| getStartPos() → `any` | — |
| initWithTargetAndPos(target: `any`, pos: `any`) → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |
| updateDraggerWithHSV(hsv: `any`) → `any` | — |
| updateWithHSV(hsv: `any`) → `any` | — |

## `cc.ControlSlider`

ControlSlider：滑块 ui 组件。

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlSlider.js`

**构造函数**：new cc.ControlSlider()

**属性**

| 签名 | 说明 |
| --- | --- |
| backgroundSprite: `cc.Sprite` | 叠加精灵 |
| maxAllowedValue: `number` | 滑块允许的最大值 |
| maxValue: `number` | 滑块的最大值 |
| minAllowedValue: `number` | 滑块允许的最小值 |
| minValue: `number` | 滑块的最小值 |
| progressSprite: `cc.Sprite` | 背景精灵 |
| thumbSprite: `number` | 拾取器的亮度值 |
| value: `number` | 滑块的值 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(bgFile?: `any`, progressFile?: `any`, thumbFile?: `any`) → `any` | — |
| getBackgroundSprite() → `any` | — |
| getMaximumAllowedValue() → `any` | — |
| getMaximumValue() → `any` | — |
| getMinimumAllowedValue() → `any` | — |
| getMinimumValue() → `any` | — |
| getProgressSprite() → `any` | — |
| getThumbSprite() → `any` | — |
| getTouchLocationInControl(touch: `any`) → `any` | — |
| getValue() → `any` | — |
| initWithSprites(backgroundSprite: `cc.Sprite`, progressSprite: `cc.Sprite`, thumbSprite: `cc.Sprite`) → `any` | 使用背景精灵、进度条和拇指初始化滑块 |
| isTouchInside(touch?: `any`) → `any` | — |
| locationFromTouch(touch: `any`) → `any` | — |
| needsLayout() → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |
| setMaximumAllowedValue(val: `any`) → `any` | — |
| setMaximumValue(maximumValue: `any`) → `any` | — |
| setMinimumAllowedValue(val: `any`) → `any` | — |
| setMinimumValue(minimumValue: `any`) → `any` | — |
| setValue(value: `any`) → `any` | — |
| sliderBegan(location: `any`) → `any` | — |
| sliderEnded(location: `any`) → `any` | — |
| sliderMoved(location: `any`) → `any` | — |
| valueForLocation(location: `any`) → `any` | 返回给定位置的值。 |

## `cc.ControlStepper`

ControlStepper：Stepper ui 组件。

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlStepper.js`

**构造函数**：new cc.ControlStepper()

**属性**

| 签名 | 说明 |
| --- | --- |
| continuous: `boolean` | 指示步进值是否连续 |
| maxValue: `number` | 步进控制最大值 |
| minusLabel: `cc.LabelTTF` | 步进控件减号按钮的标签 |
| minusSprite: `cc.Sprite` | 步进器控件的减号按钮的精灵 |
| minValue: `number` | 步进控制最小值 |
| plusLabel: `any` | — |
| plusSLabel: `cc.LabelTTF` | 步进控制器加号按钮的标签 |
| plusSprite: `cc.Sprite` | 步进器控件的加号按钮的精灵 |
| stepValue: `number` | 步进器控制每一步的间隔值 |
| value: `number` | 步进控制的值 |
| wraps: `boolean` | 指示步进器是否换行 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(minusSprite?: `any`, plusSprite?: `any`) → `any` | — |
| getMaximumValue() → `any` | — |
| getMinimumValue() → `any` | — |
| getMinusLabel() → `any` | — |
| getMinusSprite() → `any` | — |
| getPlusLabel() → `any` | — |
| getPlusSprite() → `any` | — |
| getStepValue() → `any` | — |
| getValue() → `any` | — |
| getWraps() → `any` | — |
| initWithMinusSpriteAndPlusSprite(minusSprite: `any`, plusSprite: `any`) → `any` | — |
| isContinuous() → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| setMaximumValue(maximumValue: `any`) → `any` | — |
| setMinimumValue(minimumValue: `any`) → `any` | — |
| setMinusLabel(sprite: `any`) → `any` | — |
| setMinusSprite(sprite: `any`) → `any` | — |
| setPlusLabel(sprite: `any`) → `any` | — |
| setPlusSprite(sprite: `any`) → `any` | — |
| setStepValue(stepValue: `any`) → `any` | — |
| setValue(value: `any`) → `any` | — |
| setValueWithSendingEvent(value: `any`, send: `any`) → `any` | — |
| setWraps(wraps: `any`) → `any` | — |
| startAutorepeat() → `any` | — |
| stopAutorepeat() → `any` | 停止自动重复。 |
| update(dt?: `any`) → `any` | — |
| updateLayoutUsingTouchLocation(location: `any`) → `any` | — |

## `cc.ControlSwitch`

CCControlSwitch：开关控制ui组件

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlSwitch.js`

**构造函数**：new cc.ControlSwitch()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(maskSprite?: `any`, onSprite?: `any`, offSprite?: `any`, thumbSprite?: `any`, onLabel?: `any`, offLabel?: `any`) → `any` | — |
| hasMoved() → `any` | — |
| initWithMaskSprite(maskSprite: `any`, onSprite: `any`, offSprite: `any`, thumbSprite: `any`, onLabel: `any`, offLabel: `any`) → `any` | 创建一个带有遮罩精灵、用于开/关状态的开/关精灵、拇指精灵和开/关标签的开关。 |
| isOn() → `any` | — |
| locationFromTouch(touch: `any`) → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchCancelled(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |
| setOn(isOn: `any`, animated: `any`) → `any` | — |

## `cc.ControlSwitchSprite`

ControlSwitchSprite：精灵开关控制ui组件

> 继承自 `cc.Sprite` · 定义于 `src/extensions/gui/control-extension/CCControlSwitch.js`

**构造函数**：new cc.ControlSwitchSprite()

**属性**

| 签名 | 说明 |
| --- | --- |
| maskPos: `cc.Point` | 面罩的位置 |
| maskTexture: `cc.Texture2D` | 面膜的质感 |
| offLabel: `cc.LabelTTF` | 关机精灵 |
| offPos: `cc.Point` | 开关关闭时滑块的位置 |
| offSideWidth: `number` | 开关控制关闭侧宽度 |
| offSprite: `cc.Sprite` | 关机精灵 |
| onLabel: `cc.LabelTTF` | 开机精灵 |
| onPos: `cc.Point` | 开关打开时滑块的位置 |
| onSideWidth: `number` | 开关控制一侧的宽度 |
| onSprite: `cc.Sprite` | 开机精灵 |
| sliderX: `number` | 滑块的 x 位置 |
| texturePos: `cc.Point` | 纹理的位置 |
| thumbSprite: `cc.Sprite` | 开关控制的拇指精灵 |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getMaskLocation() → `any` | — |
| getMaskTexture() → `any` | — |
| getOffLabel() → `any` | — |
| getOffPosition() → `any` | — |
| getOffSprite() → `any` | — |
| getOnLabel() → `any` | — |
| getOnPosition() → `any` | — |
| getOnSprite() → `any` | — |
| getSliderXPosition() → `any` | — |
| getTextureLocation() → `any` | — |
| getThumbSprite() → `any` | — |
| initWithMaskSprite(maskSprite: `any`, onSprite: `any`, offSprite: `any`, thumbSprite: `any`, onLabel: `any`, offLabel: `any`) → `any` | — |
| needsLayout() → `any` | — |
| setMaskLocation(maskLocation: `any`) → `any` | — |
| setMaskTexture(maskTexture: `any`) → `any` | — |
| setOffLabel(offLabel: `any`) → `any` | — |
| setOffPosition(offPosition: `any`) → `any` | — |
| setOffSprite(offSprite: `any`) → `any` | — |
| setOnLabel(onLabel: `any`) → `any` | — |
| setOnPosition(onPosition: `any`) → `any` | — |
| setOnSprite(onSprite: `any`) → `any` | — |
| setSliderXPosition(sliderXPosition: `any`) → `any` | — |
| setTextureLocation(textureLocation: `any`) → `any` | — |
| setThumbSprite(thumbSprite: `any`) → `any` | — |
| updateTweenAction(value: `any`, key: `any`) → `any` | — |

## `cc.Invocation`

调用类

> 继承自 `cc.Class` · 定义于 `src/extensions/gui/control-extension/CCInvocation.js`

**构造函数**：new cc.Invocation()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(target: `any`, action: `any`, controlEvent: `any`) → `any` | — |
| getAction() → `any` | — |
| getControlEvent() → `any` | — |
| getTarget() → `any` | — |
| invoke(sender: `any`) → `any` | — |

## `cc.MenuPassive`

MenuPassive：菜单被动 ui 组件

> 继承自 `cc.Layer` · 定义于 `src/extensions/gui/control-extension/CCMenuPassive.js`

**构造函数**：new cc.MenuPassive()

**方法**

| 签名 | 说明 |
| --- | --- |
| alignItemsHorizontally() → `any` | 水平对齐项目 |
| alignItemsHorizontallyWithPadding(padding: `any`) → `any` | 使用内边距水平对齐项目 |
| alignItemsInColumns(columns: `any`) → `any` | 对齐行列中的项目 |
| alignItemsInRows(rows: `any`) → `any` | 对齐行列中的项目 |
| alignItemsVertically() → `any` | 垂直对齐项目 |
| alignItemsVerticallyWithPadding(padding: `any`) → `any` | 使用内边距垂直对齐项目 |
| ctor() → `any` | — |
| getColor() → `any` | 颜色：符合CCRGBAProtocol协议 |
| getOpacity() → `any` | 不透明度：符合CCRGBAProtocol协议 |
| initWithItems(item: `any`, args: `any`) → `any` | 用它的项目初始化 CCMenu |
| isOpacityModifyRGB() → `any` | — |
| setColor(color?: `any`) → `any` | — |
| setOpacity(opacity?: `any`) → `any` | — |
| setOpacityModifyRGB(bValue?: `any`) → `any` | — |

## `cc.RGBA`

RGBA 颜色类别，其值以百分比形式表示

> 定义于 `src/extensions/gui/control-extension/CCControlUtils.js`

**构造函数**：new cc.RGBA(r: `number`, g: `number`, b: `number`, a: `number`)

**属性**

| 签名 | 说明 |
| --- | --- |
| a: `any` | — |
| b: `any` | — |
| g: `any` | — |
| r: `any` | — |

## `cc.ScrollView`

ScrollView 支持 cocos2d -x。

> 继承自 `cc.Layer` · 定义于 `src/extensions/gui/scrollview/CCScrollView.js`

**构造函数**：new cc.ScrollView()

**属性**

| 签名 | 说明 |
| --- | --- |
| bounceable: `boolean` | 指示滚动视图是否可反弹 |
| clippingToBounds: `boolean` | 指示滚动视图是否裁剪其子视图 |
| container: `cc.Layer` | 滚动视图的内部容器 |
| delegate: `cc.ScrollViewDelegate` | 滚动视图的内部容器 |
| direction: `number` | 允许滚动的方向：默认为 cc.SCROLLVIEW_DIRECTION_BOTH，或 cc.SCROLLVIEW_DIRECTION_NONE \| cc.SCROLLVIEW_DIRECTION_HORIZONTAL \| cc.SCROLLVIEW_DIRECTION_VERTICAL |
| maxOffset: `cc.Point` | 当前容器的最大偏移量 |
| minOffset: `cc.Point` | 当前容器的最小偏移量 |
| viewSize: `cc.Size` | 滚动视图的大小 |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child: `any`, zOrder: `any`, tag: `any`) → `any` | — |
| ctor(size?: `any`, container?: `any`) → `any` | — |
| getContainer() → `any` | — |
| getContentOffset() → `any` | — |
| getContentSize() → `any` | — |
| getDelegate() → `any` | — |
| getDirection() → `any` | 允许滚动的方向。 CCScrollViewDirection默认为两者。 |
| getViewSize() → `any` | — |
| getZoomScale() → `any` | — |
| init() → `any` | — |
| initWithViewSize(size: `cc.Size`, container: `cc.Node`) → `boolean` | 初始化无论成功还是失败 |
| isBounceable() → `any` | — |
| isClippingToBounds() → `any` | 确定是否剪辑其子项。 |
| isDragging() → `any` | — |
| isNodeVisible(node: `cc.Node`) → `boolean` | 确定给定节点的边界框是否在可见边界内 |
| isTouchEnabled() → `any` | — |
| isTouchMoved() → `any` | — |
| maxContainerOffset() → `cc.Point` | 返回当前容器的最大偏移量。当您自己设置滚动动画时，您可能需要这个 |
| minContainerOffset() → `cc.Point` | 返回当前容器的最小偏移量。当您自己设置滚动动画时，您可能需要这个 |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchCancelled(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| pause(sender?: `any`) → `any` | 提供使滚动视图兼容SWLayer的暂停方法 |
| resume(sender?: `any`) → `any` | 提供使滚动视图与SWLayer的resume方法兼容 |
| setBounceable(bounceable: `any`) → `any` | — |
| setClippingToBounds(clippingToBounds: `any`) → `any` | — |
| setContainer(container: `any`) → `any` | — |
| setContentOffset(offset: `cc.Point`, animated?: `number`) → `any` | 设置新的内容偏移量。它忽略最大/最小偏移。它只是设置给出的内容。 （就像UIKit的UIScrollView一样） |
| setContentOffsetInDuration(offset: `cc.Point`, dt: `number`) → `any` | 设置新的内容偏移量。它忽略最大/最小偏移。它只是设置给出的内容。 （就像UIKit的UIScrollView一样） |
| setContentSize(size?: `any`, height?: `any`) → `any` | — |
| setDelegate(delegate: `any`) → `any` | — |
| setDirection(direction: `any`) → `any` | — |
| setTouchEnabled(e: `any`) → `any` | — |
| setViewSize(size: `any`) → `any` | — |
| setZoomScale(scale: `number`, animated?: `boolean`) → `any` | 设置新的比例并在预定义的持续时间内执行此操作。 |
| setZoomScaleInDuration(s: `number`, dt: `number`) → `any` | 设置给定持续时间内容器的新比例。 |
| updateInset() → `any` | — |
| visit(parent: `any`) → `any` | — |

## `cc.ScrollViewDelegate`

> 继承自 `cc.Class` · 定义于 `src/extensions/gui/scrollview/CCScrollView.js`

**构造函数**：new cc.ScrollViewDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| scrollViewDidScroll(view: `any`) → `any` | — |
| scrollViewDidZoom(view: `any`) → `any` | — |

## `cc.SortableObject`

可排序对象接口

> 继承自 `cc.Class` · 定义于 `src/extensions/gui/scrollview/CCSorting.js`

**构造函数**：new cc.SortableObject()

**方法**

| 签名 | 说明 |
| --- | --- |
| getObjectID() → `any` | — |
| setObjectID(objectId: `any`) → `any` | — |

## `cc.SortedObject`

SortedObject 类

> 继承自 `cc.SortableObject` · 定义于 `src/extensions/gui/scrollview/CCSorting.js`

**构造函数**：new cc.SortedObject()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getObjectID() → `any` | — |
| setObjectID(objectID: `any`) → `any` | — |

## `cc.Spacer`

间隔类

> 继承自 `cc.Layer` · 定义于 `src/extensions/gui/control-extension/CCMenuPassive.js`

**构造函数**：new cc.Spacer()

## `cc.TableView`

iPhone 版 cocos2d 的 UITableView 对应项。

> 继承自 `cc.ScrollView` · 定义于 `src/extensions/gui/scrollview/CCTableView.js`

**构造函数**：new cc.TableView()

**属性**

| 签名 | 说明 |
| --- | --- |
| dataSource: `cc.TableViewDataSource` | 表视图的数据源 |
| delegate: `any` | 表视图的事件委托 |
| objectId: `any` | — |
| verticalFillOrder: `number` | 用于确定单元格在视图中如何排序和填充的索引 |

**方法**

| 签名 | 说明 |
| --- | --- |
| cellAtIndex(idx: `idx`) → `cc.TableViewCell` | 返回给定索引处的现有单元格。如果查询时单元格不存在，则返回 nil。 |
| ctor(dataSource?: `any`, size?: `any`, container?: `any`) → `any` | 的 |
| dequeueCell() → `TableViewCell` | 如果可用，则将空闲单元出队。如果没有则为零。 |
| getDataSource() → `any` | 数据来源 |
| getDelegate() → `any` | 代表 |
| getVerticalFillOrder() → `any` | — |
| initWithViewSize(size?: `any`, container?: `any`) → `any` | — |
| insertCellAtIndex(idx: `idx`) → `any` | 在给定索引处插入新单元格 |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchCancelled(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| reloadData() → `any` | 从数据源重新加载数据。视图将被刷新。 |
| removeCellAtIndex(idx: `idx`) → `any` | 删除给定索引处的单元格 |
| scrollViewDidScroll(view: `any`) → `any` | — |
| scrollViewDidZoom(view: `any`) → `any` | — |
| setDataSource(source: `any`) → `any` | — |
| setDelegate(delegate: `any`) → `any` | — |
| setVerticalFillOrder(fillOrder: `any`) → `any` | 确定单元格在视图中的排序和填充方式。 |
| updateCellAtIndex(idx: `idx`) → `any` | 更新给定索引处的单元格内容。 |

## `cc.TableViewCell`

SWTableView 单元格节点的抽象类

> 继承自 `cc.Node` · 定义于 `src/extensions/gui/scrollview/CCTableView.js`

**构造函数**：new cc.TableViewCell()

**属性**

| 签名 | 说明 |
| --- | --- |
| objectId: `number` | SWTableView及其子类内部使用的索引 |

**方法**

| 签名 | 说明 |
| --- | --- |
| getIdx() → `any` | SWTableView及其子类内部使用的索引 |
| getObjectID() → `any` | — |
| reset() → `any` | 清除链接到此单元的所有资源并重置 idx 属性。 |
| setIdx(idx: `any`) → `any` | — |
| setObjectID(idx: `any`) → `any` | — |

## `cc.TableViewDataSource`

管理表后端数据的数据源。

> 定义于 `src/extensions/gui/scrollview/CCTableView.js`

**构造函数**：new cc.TableViewDataSource()

**方法**

| 签名 | 说明 |
| --- | --- |
| cellSizeForTable(table: `cc.TableView`) → `cc.Size` | 给定表格的单元格高度。 |
| numberOfCellsInTableView(table: `cc.TableView`) → `number` | 返回给定表视图中的单元格数量。 |
| tableCellAtIndex(table: `cc.TableView`, idx: `idx`) → `cc.TableView` | 给定索引处的单元格实例 |
| tableCellSizeForIndex(table: `cc.TableView`, idx: `number`) → `cc.Size` | 给定索引的像元大小 |

## `cc.TableViewDelegate`

该委托的唯一目的是在此版本中执行单点触摸事件。

> 定义于 `src/extensions/gui/scrollview/CCTableView.js`

**构造函数**：new cc.TableViewDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| tableCellHighlight(table: `cc.TableView`, cell: `cc.TableViewCell`) → `any` | 委托响应表格单元格按下事件。 |
| tableCellTouched(table: `cc.TableView`, cell: `cc.TableViewCell`) → `any` | 委托响应触摸事件 |
| tableCellUnhighlight(table: `cc.TableView`, cell: `cc.TableViewCell`) → `any` | 委托响应表格单元格释放事件 |
| tableCellWillRecycle(table: `table`, cell: `cell`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc.Control.create() → `any` | — |
| cc.ControlButton.create() → `ControlButton` | — |
| cc.ControlColourPicker.create() → `ControlColourPicker` | — |
| cc.ControlHuePicker.create() → `ControlHuePicker` | — |
| cc.ControlPotentiometer.create() → `ControlPotentiometer` | — |
| cc.ControlSaturationBrightnessPicker.create(target: `cc.Node`, pos: `cc.Point`) → `ControlSaturationBrightnessPicker` | 创建一个 cc.ControlSaturationBrightnessPicker |
| cc.ControlSlider.create() → `any` | 创建一个带有给定背景精灵和进度条的滑块 |
| cc.ControlStepper.create(minusSprite: `cc.Sprite`, plusSprite: `cc.Sprite`) → `ControlStepper` | 创建一个 cc.ControlStepper |
| cc.ControlSwitch.create() → `any` | 创建一个带有遮罩精灵、用于开/关状态的开/关精灵和拇指精灵的开关。 |
| cc.ControlUtils.addSpriteToTargetWithPosAndAnchor() → `any` | — |
| cc.ControlUtils.CCRectUnion() → `any` | — |
| cc.ControlUtils.HSVfromRGB() → `any` | — |
| cc.ControlUtils.RGBfromHSV() → `any` | — |
| cc.convertDistanceFromPointToInch() → `any` | — |
| cc.HSV() → `any` | — |
| cc.MenuPassive.create() → `any` | 创建一个空的 CCMenu |
| cc.MenuPassive.createWithItem() → `any` | 创建一个 CCMenu 及其项目，然后使用 addChild() 添加 |
| cc.ScrollView.CanvasRenderCmd() → `any` | — |
| cc.ScrollView.create(size: `cc.Size`, container: `cc.Node`) → `cc.ScrollView` | 返回一个自动释放的滚动视图对象。 |
| cc.ScrollView.WebGLRenderCmd() → `any` | — |
| cc.Spacer.horizontalSpacer() → `any` | — |
| cc.Spacer.verticalSpacer() → `any` | — |
| cc.TableView.create(dataSource: `cc.TableViewDataSource`, size: `cc.Size`, container?: `cc.Node`) → `cc.TableView` | 已初始化的表视图对象 |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.AUTOREPEAT_DELTATIME` | `number` | — |
| `cc.AUTOREPEAT_INCREASETIME_INCREMENT` | `number` | — |
| `cc.CONTROL_EVENT_TOTAL_NUMBER` | `number` | 控制事件的种类数。 |
| `cc.CONTROL_EVENT_TOUCH_DOWN` | `any` | 控制对象可能发生的事件类型。 |
| `cc.CONTROL_STATE_NORMAL` | `any` | 控件的可能状态。 |
| `cc.CONTROL_STEPPER_LABELFONT` | `string` | — |
| `cc.CONTROL_STEPPER_PARTMINUS` | `number` | — |
| `cc.CONTROL_STEPPER_PARTNONE` | `number` | — |
| `cc.CONTROL_STEPPER_PARTPLUS` | `number` | — |
| `cc.ControlUtils` | `any` | — |
| `cc.SCROLLVIEW_DIRECTION_BOTH` | `number` | — |
| `cc.SCROLLVIEW_DIRECTION_HORIZONTAL` | `number` | — |
| `cc.SCROLLVIEW_DIRECTION_NONE` | `number` | — |
| `cc.SCROLLVIEW_DIRECTION_VERTICAL` | `number` | — |
| `cc.SLIDER_MARGIN_H` | `number` | — |
| `cc.SLIDER_MARGIN_V` | `number` | — |
| `cc.TABLEVIEW_FILL_BOTTOMUP` | `number` | cc.TableView从下到上填充样式的常量值 |
| `cc.TABLEVIEW_FILL_TOPDOWN` | `number` | cc.TableView从上到下填充样式的常量值 |
