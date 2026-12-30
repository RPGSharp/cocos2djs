// Type declarations for src/extensions/gui/control-extension/CCControlSwitch.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** CCControlSwitch: Switch control ui component */
    class ControlSwitch {
        constructor(...args: any[]);
    }
    interface ControlSwitch extends cc.Control {
        /** Sprite which represents the view. */
        _switchSprite: any;
        /** A Boolean value that determines the off/on state of the switch. */
        _on: any;
        /** Creates a switch with a mask sprite, on/off sprites for on/off states, a thumb sprite and an on/off labels. */
        initWithMaskSprite(maskSprite: any, onSprite?: any, offSprite?: any, thumbSprite?: any, onLabel?: any, offLabel?: any, ...args: any[]): any;
    }
    /** ControlSwitchSprite: Sprite switch control ui component */
    class ControlSwitchSprite {
        constructor(...args: any[]);
    }
    interface ControlSwitchSprite extends cc.Sprite {
        /** Slider's x position */
        sliderX: number;
        /** The position of slider when switch is on */
        onPos: cc.Point;
        /** The position of slider when switch is off */
        offPos: cc.Point;
        /** The texture of the mask */
        maskTexture: cc.Texture2D;
        /** The position of the texture */
        texturePos: cc.Point;
        /** The position of the mask */
        maskPos: cc.Point;
        /** The sprite of switch on */
        onSprite: cc.Sprite;
        /** The sprite of switch off */
        offSprite: cc.Sprite;
        /** The thumb sprite of the switch control */
        thumbSprite: cc.Sprite;
        /** The sprite of switch on */
        onLabel: cc.LabelTTF;
        /** The sprite of switch off */
        offLabel: cc.LabelTTF;
        /** <@readonly> The width of the on side of the switch control */
        onSideWidth: number;
        /** <@readonly> The width of the off side of the switch control */
        offSideWidth: number;
    }
    namespace ControlSwitch {
        /** Creates a switch with a mask sprite, on/off sprites for on/off states and a thumb sprite. */
        function create(...args: any[]): any;
    }
}
