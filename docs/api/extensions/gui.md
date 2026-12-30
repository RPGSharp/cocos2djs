# 扩展 GUI

源码目录：`src/extensions/gui/` · 类 23 个 · 函数 23 个 · 常量/变量 18 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.ArrayForObjectSorting](#ccarrayforobjectsorting) | `cc.Class` | Array for object sorting utils |
| [cc.Control](#cccontrol) | `cc.Layer` | CCControl is inspired by the UIControl API class from the UIKit library of |
| [cc.ControlButton](#cccontrolbutton) | `cc.Control` | CCControlButton: Button control for Cocos2D. |
| [cc.ControlColourPicker](#cccontrolcolourpicker) | `cc.Control` | ControlColourPicker: color picker ui component. |
| [cc.ControlHuePicker](#cccontrolhuepicker) | `cc.Control` | ControlHuePicker: HUE picker ui component. |
| [cc.ControlPotentiometer](#cccontrolpotentiometer) | `cc.Control` | CCControlPotentiometer: Potentiometer control for Cocos2D. |
| [cc.ControlSaturationBrightnessPicker](#cccontrolsaturationbrightnesspicker) | `cc.Control` | ControlSaturationBrightnessPicker: Saturation brightness picker ui component. |
| [cc.ControlSlider](#cccontrolslider) | `cc.Control` | ControlSlider: Slider ui component. |
| [cc.ControlStepper](#cccontrolstepper) | `cc.Control` | ControlStepper: Stepper ui component. |
| [cc.ControlSwitch](#cccontrolswitch) | `cc.Control` | CCControlSwitch: Switch control ui component |
| [cc.ControlSwitchSprite](#cccontrolswitchsprite) | `cc.Sprite` | ControlSwitchSprite: Sprite switch control ui component |
| [cc.Invocation](#ccinvocation) | `cc.Class` | An Invocation class |
| [cc.MenuPassive](#ccmenupassive) | `cc.Layer` | MenuPassive: The menu passive ui component |
| [cc.RGBA](#ccrgba) | `—` | An RGBA color class, its value present as percent |
| [cc.ScrollView](#ccscrollview) | `cc.Layer` | ScrollView support for cocos2d -x. |
| [cc.ScrollViewDelegate](#ccscrollviewdelegate) | `cc.Class` | — |
| [cc.SortableObject](#ccsortableobject) | `cc.Class` | The sortable object interface |
| [cc.SortedObject](#ccsortedobject) | `cc.SortableObject` | The SortedObject class |
| [cc.Spacer](#ccspacer) | `cc.Layer` | The Spacer class |
| [cc.TableView](#cctableview) | `cc.ScrollView` | UITableView counterpart for cocos2d for iphone. |
| [cc.TableViewCell](#cctableviewcell) | `cc.Node` | Abstract class for SWTableView cell node |
| [cc.TableViewDataSource](#cctableviewdatasource) | `—` | Data source that governs table backend data. |
| [cc.TableViewDelegate](#cctableviewdelegate) | `—` | Sole purpose of this delegate is to single touch event in this version. |

## `cc.ArrayForObjectSorting`

Array for object sorting utils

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
| insertSortedObject(addObject: `any`) → `any` | Inserts a given object into array. |
| lastObject() → `any` | — |
| objectAtIndex(idx: `any`) → `any` | — |
| objectWithObjectID(tag: `any`) → `any` | — |
| removeObjectAtIndex(idx: `any`) → `any` | — |
| removeSortedObject(delObject: `any`) → `any` | — |
| setObjectID_ofSortedObject(tag: `any`, setObject: `any`) → `any` | — |

## `cc.Control`

CCControl is inspired by the UIControl API class from the UIKit library of

> 继承自 `cc.Layer` · 定义于 `src/extensions/gui/control-extension/CCControl.js`

**构造函数**：new cc.Control()

**属性**

| 签名 | 说明 |
| --- | --- |
| enabled: `boolean` | Indicate whether the control node is enbaled |
| highlighted: `boolean` | Indicate whether the control node is highlighted |
| selected: `boolean` | Indicate whether the control node is selected |
| state: `number` | The current control state: cc.CONTROL_STATE_NORMAL \| cc.CONTROL_STATE_HIGHLIGHTED \| cc.CONTROL_STATE_DISABLED \| cc.CONTROL_STATE_SELECTED \| cc.CONTROL_STATE_INITIAL |

**方法**

| 签名 | 说明 |
| --- | --- |
| addTargetWithActionForControlEvents(target: `any`, action: `function`, controlEvents: `number`) → `any` | — |
| ctor() → `any` | — |
| getState() → `any` | — |
| getTouchLocation(touch: `cc.Touch`) → `any` | Returns a point corresponding to the touh location converted into the |
| hasVisibleParents() → `any` | — |
| init() → `any` | — |
| isEnabled() → `any` | — |
| isHighlighted() → `any` | — |
| isOpacityModifyRGB() → `any` | — |
| isSelected() → `any` | — |
| isTouchInside(touch: `cc.Touch`) → `boolean` | Returns a boolean value that indicates whether a touch is inside the bounds of the receiver. The given touch must be relative to the world. |
| needsLayout() → `any` | Updates the control layout using its current internal state. |
| onEnter() → `any` | — |
| removeTargetWithActionForControlEvents(target: `any`, action: `function`, controlEvents: `number`) → `any` | Removes a target and action for a particular event (or events) from an internal dispatch table. |
| sendActionsForControlEvents(controlEvents: `number`) → `any` | Sends action messages for the given control events. |
| setEnabled(enabled: `boolean`) → `any` | Tells whether the control is enabled |
| setHighlighted(highlighted: `boolean`) → `any` | A Boolean value that determines whether the control is highlighted. |
| setOpacityModifyRGB(opacityModifyRGB?: `any`) → `any` | — |
| setSelected(selected: `boolean`) → `any` | A Boolean value that determines the control selected state. |

## `cc.ControlButton`

CCControlButton: Button control for Cocos2D.

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlButton.js`

**构造函数**：new cc.ControlButton()

**属性**

| 签名 | 说明 |
| --- | --- |
| adjustBackground: `any` | — |
| adjustBackgroundImage: `boolean` | Indicate whether the background image will be adjusted |
| labelAnchor: `boolean` | The anchor point for the label of the control button |
| preferredSize: `cc.Size` | The preferred size of the control button |
| zoomOnTouchDown: `boolean` | Indicate whether the button will be zoomed while touch down |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(label?: `any`, backgroundSprite?: `any`, fontSize?: `any`) → `any` | — |
| doesAdjustBackgroundImage() → `boolean` | Adjust the background image. YES by default. If the property is set to NO, the background will use the preferred size of the background image. |
| getBackgroundSpriteForState(state: `number`) → `any` | Returns the background sprite used for a state. |
| getColor() → `any` | — |
| getLabelAnchorPoint() → `any` | — |
| getOpacity() → `any` | — |
| getPreferredSize() → `any` | The preferred size of the button, if label is larger it will be expanded. |
| getTitleBMFontForState(state: `any`) → `any` | — |
| getTitleColorForState(state: `number`) → `cc.Color` | Returns the title color used for a state. |
| getTitleForState(state: `number`) → `string` | Returns the title used for a state. |
| getTitleLabelForState(state: `state`) → `cc.Node` | Returns the title label used for a state. |
| getTitleTTFForState(state: `number`) → `string` | return the title TTF filename to use for the specified state. |
| getTitleTTFSizeForState(state: `number`) → `number` | return the font size of LabelTTF to use for the specified state |
| getZoomOnTouchDown() → `any` | Adjust the button zooming on touchdown. Default value is YES. |
| init() → `any` | — |
| initWithBackgroundSprite(sprite: `any`) → `any` | — |
| initWithLabelAndBackgroundSprite(label: `any`, backgroundSprite: `any`) → `any` | — |
| initWithTitleAndFontNameAndFontSize(title: `any`, fontName: `any`, fontSize: `any`) → `any` | — |
| isPushed() → `any` | Flag to know if the button is currently pushed. |
| needsLayout() → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchCancelled(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| setAdjustBackgroundImage(adjustBackgroundImage: `any`) → `any` | — |
| setBackgroundSpriteForState(sprite: `Scale9Sprite`, state: `number`) → `any` | Sets the background sprite to use for the specified button state. |
| setBackgroundSpriteFrameForState(spriteFrame: `SpriteFrame`, state: `number`) → `any` | Sets the background spriteFrame to use for the specified button state. |
| setColor(color?: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |
| setHighlighted(enabled?: `any`) → `any` | — |
| setLabelAnchorPoint(labelAnchorPoint: `any`) → `any` | — |
| setMargins(marginH: `number`, marginV: `number`) → `any` | set the margins at once (so we only have to do one call of needsLayout) |
| setOpacity(opacity?: `any`) → `any` | — |
| setPreferredSize(size: `any`) → `any` | — |
| setSelected(enabled?: `any`) → `any` | — |
| setTitleBMFontForState(fntFile: `string`, state: `number`) → `any` | Sets the font of the label, changes the label to a CCLabelBMFont if necessary. |
| setTitleColorForState(color: `cc.Color`, state: `number`) → `any` | Sets the color of the title to use for the specified state. |
| setTitleForState(title: `string`, state: `number`) → `any` | — |
| setTitleLabelForState(titleLabel: `cc.Node`, state: `number`) → `any` | Sets the title label to use for the specified state. |
| setTitleTTFForState(fntFile: `string`, state: `number`) → `any` | Sets the title TTF filename to use for the specified state. |
| setTitleTTFSizeForState(size: `number`, state: `number`) → `any` | — |
| setZoomOnTouchDown(zoomOnTouchDown: `any`) → `any` | — |

## `cc.ControlColourPicker`

ControlColourPicker: color picker ui component.

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlColourPicker.js`

**构造函数**：new cc.ControlColourPicker()

**属性**

| 签名 | 说明 |
| --- | --- |
| background: `cc.Sprite` | The background sprite |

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

ControlHuePicker: HUE picker ui component.

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlHuePicker.js`

**构造函数**：new cc.ControlHuePicker()

**属性**

| 签名 | 说明 |
| --- | --- |
| background: `cc.Sprite` | The background sprite |
| hue: `number` | The hue value |
| huePercent: `number` | The hue value in percentage |
| slider: `cc.Sprite` | The slider sprite |
| startPos: `cc.Point` | The start position of the picker |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(target?: `any`, pos?: `any`) → `any` | The constructor of cc.ControlHuePicker |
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

CCControlPotentiometer: Potentiometer control for Cocos2D.

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlPotentiometer.js`

**构造函数**：new cc.ControlPotentiometer()

**属性**

| 签名 | 说明 |
| --- | --- |
| maxValue: `number` | The maximum value of the potentionmeter |
| minValue: `number` | The minimum value of the potentionmeter |
| prevLocation: `cc.Point` | The previous location of the potentionmeter |
| progressTimer: `cc.ProgressTimer` | The progress timer of the potentionmeter |
| thumbSprite: `cc.Sprite` | The thumb sprite of the potentionmeter |
| value: `number` | The current value of the potentionmeter |

**方法**

| 签名 | 说明 |
| --- | --- |
| angleInDegreesBetweenLineFromPoint_toPoint_toLineFromPoint_toPoint(beginLineA: `cc.Point`, endLineA: `cc.Point`, beginLineB: `cc.Point`, endLineB: `cc.Point`) → `number` | the angle in degree between line1 and line2. |
| ctor(backgroundFile?: `any`, progressFile?: `any`, thumbFile?: `any`) → `any` | — |
| distanceBetweenPointAndPoint(point1: `cc.Point`, point2: `cc.Point`) → `number` | the distance between the point1 and point2 |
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

ControlSaturationBrightnessPicker: Saturation brightness picker ui component.

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlSaturationBrightnessPicker.js`

**构造函数**：new cc.ControlSaturationBrightnessPicker()

**属性**

| 签名 | 说明 |
| --- | --- |
| background: `cc.Sprite` | The background sprite |
| brightness: `number` | Brightness value of the picker |
| overlay: `cc.Sprite` | The overlay sprite |
| saturation: `number` | Saturation value of the picker |
| shadow: `cc.Sprite` | The shadow sprite |
| slider: `cc.Sprite` | The slider sprite |
| startPos: `cc.Point` | The start position of the picker |

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(target?: `any`, pos?: `any`) → `any` | The constructor of cc.ControlSaturationBrightnessPicker |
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

ControlSlider: Slider ui component.

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlSlider.js`

**构造函数**：new cc.ControlSlider()

**属性**

| 签名 | 说明 |
| --- | --- |
| backgroundSprite: `cc.Sprite` | The overlay sprite |
| maxAllowedValue: `number` | The maximum allowed value of the slider |
| maxValue: `number` | The maximum value of the slider |
| minAllowedValue: `number` | The minimum allowed value of the slider |
| minValue: `number` | The minimum value of the slider |
| progressSprite: `cc.Sprite` | The background sprite |
| thumbSprite: `number` | Brightness value of the picker |
| value: `number` | The value of the slider |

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
| initWithSprites(backgroundSprite: `cc.Sprite`, progressSprite: `cc.Sprite`, thumbSprite: `cc.Sprite`) → `any` | Initializes a slider with a background sprite, a progress bar and a thumb |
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
| valueForLocation(location: `any`) → `any` | Returns the value for the given location. |

## `cc.ControlStepper`

ControlStepper: Stepper ui component.

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlStepper.js`

**构造函数**：new cc.ControlStepper()

**属性**

| 签名 | 说明 |
| --- | --- |
| continuous: `boolean` | Indicate whether the stepper value is continuous |
| maxValue: `number` | The maximum value of the stepper control |
| minValue: `number` | The minimum value of the stepper control |
| minusLabel: `cc.LabelTTF` | The label for minus button of the stepper control |
| minusSprite: `cc.Sprite` | The sprite for minus button of the stepper control |
| plusLabel: `any` | — |
| plusSLabel: `cc.LabelTTF` | The label for plus button of the stepper control |
| plusSprite: `cc.Sprite` | The sprite for plus button of the stepper control |
| stepValue: `number` | The interval value for each step of the stepper control |
| value: `number` | The value of the stepper control |
| wraps: `boolean` | Indicate whether the stepper wraps |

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
| stopAutorepeat() → `any` | Stop the autorepeat. |
| update(dt?: `any`) → `any` | — |
| updateLayoutUsingTouchLocation(location: `any`) → `any` | — |

## `cc.ControlSwitch`

CCControlSwitch: Switch control ui component

> 继承自 `cc.Control` · 定义于 `src/extensions/gui/control-extension/CCControlSwitch.js`

**构造函数**：new cc.ControlSwitch()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor(maskSprite?: `any`, onSprite?: `any`, offSprite?: `any`, thumbSprite?: `any`, onLabel?: `any`, offLabel?: `any`) → `any` | — |
| hasMoved() → `any` | — |
| initWithMaskSprite(maskSprite: `any`, onSprite: `any`, offSprite: `any`, thumbSprite: `any`, onLabel: `any`, offLabel: `any`) → `any` | Creates a switch with a mask sprite, on/off sprites for on/off states, a thumb sprite and an on/off labels. |
| isOn() → `any` | — |
| locationFromTouch(touch: `any`) → `any` | — |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchCancelled(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| setEnabled(enabled?: `any`) → `any` | — |
| setOn(isOn: `any`, animated: `any`) → `any` | — |

## `cc.ControlSwitchSprite`

ControlSwitchSprite: Sprite switch control ui component

> 继承自 `cc.Sprite` · 定义于 `src/extensions/gui/control-extension/CCControlSwitch.js`

**构造函数**：new cc.ControlSwitchSprite()

**属性**

| 签名 | 说明 |
| --- | --- |
| maskPos: `cc.Point` | The position of the mask |
| maskTexture: `cc.Texture2D` | The texture of the mask |
| offLabel: `cc.LabelTTF` | The sprite of switch off |
| offPos: `cc.Point` | The position of slider when switch is off |
| offSideWidth: `number` | The width of the off side of the switch control |
| offSprite: `cc.Sprite` | The sprite of switch off |
| onLabel: `cc.LabelTTF` | The sprite of switch on |
| onPos: `cc.Point` | The position of slider when switch is on |
| onSideWidth: `number` | The width of the on side of the switch control |
| onSprite: `cc.Sprite` | The sprite of switch on |
| sliderX: `number` | Slider's x position |
| texturePos: `cc.Point` | The position of the texture |
| thumbSprite: `cc.Sprite` | The thumb sprite of the switch control |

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

An Invocation class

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

MenuPassive: The menu passive ui component

> 继承自 `cc.Layer` · 定义于 `src/extensions/gui/control-extension/CCMenuPassive.js`

**构造函数**：new cc.MenuPassive()

**方法**

| 签名 | 说明 |
| --- | --- |
| alignItemsHorizontally() → `any` | align items horizontally |
| alignItemsHorizontallyWithPadding(padding: `any`) → `any` | align items horizontally with padding |
| alignItemsInColumns(columns: `any`) → `any` | align items in rows of columns |
| alignItemsInRows(rows: `any`) → `any` | align items in columns of rows |
| alignItemsVertically() → `any` | align items vertically |
| alignItemsVerticallyWithPadding(padding: `any`) → `any` | align items vertically with padding |
| ctor() → `any` | — |
| getColor() → `any` | Color: conforms with CCRGBAProtocol protocol |
| getOpacity() → `any` | Opacity: conforms with CCRGBAProtocol protocol |
| initWithItems(item: `any`, args: `any`) → `any` | initializes a CCMenu with it's items |
| isOpacityModifyRGB() → `any` | — |
| setColor(color?: `any`) → `any` | — |
| setOpacity(opacity?: `any`) → `any` | — |
| setOpacityModifyRGB(bValue?: `any`) → `any` | — |

## `cc.RGBA`

An RGBA color class, its value present as percent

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

ScrollView support for cocos2d -x.

> 继承自 `cc.Layer` · 定义于 `src/extensions/gui/scrollview/CCScrollView.js`

**构造函数**：new cc.ScrollView()

**属性**

| 签名 | 说明 |
| --- | --- |
| bounceable: `boolean` | Indicate whether the scroll view is bounceable |
| clippingToBounds: `boolean` | Indicate whether the scroll view clips its children |
| container: `cc.Layer` | The inside container of the scroll view |
| delegate: `cc.ScrollViewDelegate` | The inside container of the scroll view |
| direction: `number` | The direction allowed to scroll: cc.SCROLLVIEW_DIRECTION_BOTH by default, or cc.SCROLLVIEW_DIRECTION_NONE \| cc.SCROLLVIEW_DIRECTION_HORIZONTAL \| cc.SCROLLVIEW_DIRECTION_VERTICAL |
| maxOffset: `cc.Point` | The current container's maximum offset |
| minOffset: `cc.Point` | The current container's minimum offset |
| viewSize: `cc.Size` | The size of the scroll view |

**方法**

| 签名 | 说明 |
| --- | --- |
| addChild(child: `any`, zOrder: `any`, tag: `any`) → `any` | — |
| ctor(size?: `any`, container?: `any`) → `any` | — |
| getContainer() → `any` | — |
| getContentOffset() → `any` | — |
| getContentSize() → `any` | — |
| getDelegate() → `any` | — |
| getDirection() → `any` | direction allowed to scroll. CCScrollViewDirectionBoth by default. |
| getViewSize() → `any` | — |
| getZoomScale() → `any` | — |
| init() → `any` | — |
| initWithViewSize(size: `cc.Size`, container: `cc.Node`) → `boolean` | initialized whether success or fail |
| isBounceable() → `any` | — |
| isClippingToBounds() → `any` | Determines whether it clips its children or not. |
| isDragging() → `any` | — |
| isNodeVisible(node: `cc.Node`) → `boolean` | Determines if a given node's bounding box is in visible bounds |
| isTouchEnabled() → `any` | — |
| isTouchMoved() → `any` | — |
| maxContainerOffset() → `cc.Point` | Returns the current container's maximum offset. You may want this while you animate scrolling by yourself |
| minContainerOffset() → `cc.Point` | Returns the current container's minimum offset. You may want this while you animate scrolling by yourself |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchCancelled(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| pause(sender?: `any`) → `any` | Provided to make scroll view compatible with SWLayer's pause method |
| resume(sender?: `any`) → `any` | Provided to make scroll view compatible with SWLayer's resume method |
| setBounceable(bounceable: `any`) → `any` | — |
| setClippingToBounds(clippingToBounds: `any`) → `any` | — |
| setContainer(container: `any`) → `any` | — |
| setContentOffset(offset: `cc.Point`, animated?: `number`) → `any` | Sets a new content offset. It ignores max/min offset. It just sets what's given. (just like UIKit's UIScrollView) |
| setContentOffsetInDuration(offset: `cc.Point`, dt: `number`) → `any` | Sets a new content offset. It ignores max/min offset. It just sets what's given. (just like UIKit's UIScrollView) |
| setContentSize(size?: `any`, height?: `any`) → `any` | — |
| setDelegate(delegate: `any`) → `any` | — |
| setDirection(direction: `any`) → `any` | — |
| setTouchEnabled(e: `any`) → `any` | — |
| setViewSize(size: `any`) → `any` | — |
| setZoomScale(scale: `number`, animated?: `boolean`) → `any` | Sets a new scale and does that for a predefined duration. |
| setZoomScaleInDuration(s: `number`, dt: `number`) → `any` | Sets a new scale for container in a given duration. |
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

The sortable object interface

> 继承自 `cc.Class` · 定义于 `src/extensions/gui/scrollview/CCSorting.js`

**构造函数**：new cc.SortableObject()

**方法**

| 签名 | 说明 |
| --- | --- |
| getObjectID() → `any` | — |
| setObjectID(objectId: `any`) → `any` | — |

## `cc.SortedObject`

The SortedObject class

> 继承自 `cc.SortableObject` · 定义于 `src/extensions/gui/scrollview/CCSorting.js`

**构造函数**：new cc.SortedObject()

**方法**

| 签名 | 说明 |
| --- | --- |
| ctor() → `any` | — |
| getObjectID() → `any` | — |
| setObjectID(objectID: `any`) → `any` | — |

## `cc.Spacer`

The Spacer class

> 继承自 `cc.Layer` · 定义于 `src/extensions/gui/control-extension/CCMenuPassive.js`

**构造函数**：new cc.Spacer()

## `cc.TableView`

UITableView counterpart for cocos2d for iphone.

> 继承自 `cc.ScrollView` · 定义于 `src/extensions/gui/scrollview/CCTableView.js`

**构造函数**：new cc.TableView()

**属性**

| 签名 | 说明 |
| --- | --- |
| dataSource: `cc.TableViewDataSource` | The data source of the table view |
| delegate: `any` | The event delegate of the table view |
| objectId: `any` | — |
| verticalFillOrder: `number` | The index to determine how cell is ordered and filled in the view |

**方法**

| 签名 | 说明 |
| --- | --- |
| cellAtIndex(idx: `idx`) → `cc.TableViewCell` | Returns an existing cell at a given index. Returns nil if a cell is nonexistent at the moment of query. |
| ctor(dataSource?: `any`, size?: `any`, container?: `any`) → `any` | The |
| dequeueCell() → `TableViewCell` | Dequeues a free cell if available. nil if not. |
| getDataSource() → `any` | data source |
| getDelegate() → `any` | delegate |
| getVerticalFillOrder() → `any` | — |
| initWithViewSize(size?: `any`, container?: `any`) → `any` | — |
| insertCellAtIndex(idx: `idx`) → `any` | Inserts a new cell at a given index |
| onTouchBegan(touch: `any`, event: `any`) → `any` | — |
| onTouchCancelled(touch: `any`, event: `any`) → `any` | — |
| onTouchEnded(touch: `any`, event: `any`) → `any` | — |
| onTouchMoved(touch: `any`, event: `any`) → `any` | — |
| reloadData() → `any` | reloads data from data source. the view will be refreshed. |
| removeCellAtIndex(idx: `idx`) → `any` | Removes a cell at a given index |
| scrollViewDidScroll(view: `any`) → `any` | — |
| scrollViewDidZoom(view: `any`) → `any` | — |
| setDataSource(source: `any`) → `any` | — |
| setDelegate(delegate: `any`) → `any` | — |
| setVerticalFillOrder(fillOrder: `any`) → `any` | determines how cell is ordered and filled in the view. |
| updateCellAtIndex(idx: `idx`) → `any` | Updates the content of the cell at a given index. |

## `cc.TableViewCell`

Abstract class for SWTableView cell node

> 继承自 `cc.Node` · 定义于 `src/extensions/gui/scrollview/CCTableView.js`

**构造函数**：new cc.TableViewCell()

**属性**

| 签名 | 说明 |
| --- | --- |
| objectId: `number` | The index used internally by SWTableView and its subclasses |

**方法**

| 签名 | 说明 |
| --- | --- |
| getIdx() → `any` | The index used internally by SWTableView and its subclasses |
| getObjectID() → `any` | — |
| reset() → `any` | Cleans up any resources linked to this cell and resets idx property. |
| setIdx(idx: `any`) → `any` | — |
| setObjectID(idx: `any`) → `any` | — |

## `cc.TableViewDataSource`

Data source that governs table backend data.

> 定义于 `src/extensions/gui/scrollview/CCTableView.js`

**构造函数**：new cc.TableViewDataSource()

**方法**

| 签名 | 说明 |
| --- | --- |
| cellSizeForTable(table: `cc.TableView`) → `cc.Size` | cell height for a given table. |
| numberOfCellsInTableView(table: `cc.TableView`) → `number` | Returns number of cells in a given table view. |
| tableCellAtIndex(table: `cc.TableView`, idx: `idx`) → `cc.TableView` | a cell instance at a given index |
| tableCellSizeForIndex(table: `cc.TableView`, idx: `number`) → `cc.Size` | cell size for a given index |

## `cc.TableViewDelegate`

Sole purpose of this delegate is to single touch event in this version.

> 定义于 `src/extensions/gui/scrollview/CCTableView.js`

**构造函数**：new cc.TableViewDelegate()

**方法**

| 签名 | 说明 |
| --- | --- |
| tableCellHighlight(table: `cc.TableView`, cell: `cc.TableViewCell`) → `any` | Delegate to respond a table cell press event. |
| tableCellTouched(table: `cc.TableView`, cell: `cc.TableViewCell`) → `any` | Delegate to respond touch event |
| tableCellUnhighlight(table: `cc.TableView`, cell: `cc.TableViewCell`) → `any` | Delegate to respond a table cell release event |
| tableCellWillRecycle(table: `table`, cell: `cell`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| `cc.Control.create() → `any`` | — |
| `cc.ControlButton.create() → `ControlButton`` | — |
| `cc.ControlColourPicker.create() → `ControlColourPicker`` | — |
| `cc.ControlHuePicker.create() → `ControlHuePicker`` | — |
| `cc.ControlPotentiometer.create() → `ControlPotentiometer`` | — |
| `cc.ControlSaturationBrightnessPicker.create(target: `cc.Node`, pos: `cc.Point`) → `ControlSaturationBrightnessPicker`` | Creates a cc.ControlSaturationBrightnessPicker |
| `cc.ControlSlider.create() → `any`` | Creates a slider with a given background sprite and a progress bar and a |
| `cc.ControlStepper.create(minusSprite: `cc.Sprite`, plusSprite: `cc.Sprite`) → `ControlStepper`` | Creates a cc.ControlStepper |
| `cc.ControlSwitch.create() → `any`` | Creates a switch with a mask sprite, on/off sprites for on/off states and a thumb sprite. |
| `cc.ControlUtils.CCRectUnion() → `any`` | — |
| `cc.ControlUtils.HSVfromRGB() → `any`` | — |
| `cc.ControlUtils.RGBfromHSV() → `any`` | — |
| `cc.ControlUtils.addSpriteToTargetWithPosAndAnchor() → `any`` | — |
| `cc.HSV() → `any`` | — |
| `cc.MenuPassive.create() → `any`` | creates an empty CCMenu |
| `cc.MenuPassive.createWithItem() → `any`` | creates a CCMenu with it's item, then use addChild() to add |
| `cc.ScrollView.CanvasRenderCmd() → `any`` | — |
| `cc.ScrollView.WebGLRenderCmd() → `any`` | — |
| `cc.ScrollView.create(size: `cc.Size`, container: `cc.Node`) → `cc.ScrollView`` | Returns an autoreleased scroll view object. |
| `cc.Spacer.horizontalSpacer() → `any`` | — |
| `cc.Spacer.verticalSpacer() → `any`` | — |
| `cc.TableView.create(dataSource: `cc.TableViewDataSource`, size: `cc.Size`, container?: `cc.Node`) → `cc.TableView`` | An initialized table view object |
| `cc.convertDistanceFromPointToInch() → `any`` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.AUTOREPEAT_DELTATIME` | `number` | — |
| `cc.AUTOREPEAT_INCREASETIME_INCREMENT` | `number` | — |
| `cc.CONTROL_EVENT_TOTAL_NUMBER` | `number` | Number of kinds of control event. |
| `cc.CONTROL_EVENT_TOUCH_DOWN` | `any` | Kinds of possible events for the control objects. |
| `cc.CONTROL_STATE_NORMAL` | `any` | The possible state for a control. |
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
| `cc.TABLEVIEW_FILL_BOTTOMUP` | `number` | The constant value of the fill style from bottom to top for cc.TableView |
| `cc.TABLEVIEW_FILL_TOPDOWN` | `number` | The constant value of the fill style from top to bottom for cc.TableView |
