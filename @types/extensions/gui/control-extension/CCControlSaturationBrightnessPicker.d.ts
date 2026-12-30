// Type declarations for src/extensions/gui/control-extension/CCControlSaturationBrightnessPicker.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlSaturationBrightnessPicker: Saturation brightness picker ui component. */
    class ControlSaturationBrightnessPicker {
        constructor(...args: any[]);
    }
    interface ControlSaturationBrightnessPicker extends cc.Control {
        /** <@readonly> Saturation value of the picker */
        saturation: number;
        /** <@readonly> Brightness value of the picker */
        brightness: number;
        /** <@readonly> The background sprite */
        background: cc.Sprite;
        /** <@readonly> The overlay sprite */
        overlay: cc.Sprite;
        /** <@readonly> The shadow sprite */
        shadow: cc.Sprite;
        /** <@readonly> The slider sprite */
        slider: cc.Sprite;
        /** <@readonly> The start position of the picker */
        startPos: cc.Point;
    }
    namespace ControlSaturationBrightnessPicker {
        /** Creates a cc.ControlSaturationBrightnessPicker */
        function create(target: cc.Node, pos?: cc.Point, ...args: any[]): any;
    }
}
