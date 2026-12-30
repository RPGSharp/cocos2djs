// Type declarations for src/extensions/gui/control-extension/CCControlSlider.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlSlider: Slider ui component. */
    class ControlSlider {
        constructor(...args: any[]);
    }
    interface ControlSlider extends cc.Control {
        /** The value of the slider */
        value: number;
        /** The minimum value of the slider */
        minValue: number;
        /** The maximum value of the slider */
        maxValue: number;
        /** The minimum allowed value of the slider */
        minAllowedValue: number;
        /** The maximum allowed value of the slider */
        maxAllowedValue: number;
        /** <@readonly> Brightness value of the picker */
        thumbSprite: number;
        /** <@readonly> The background sprite */
        progressSprite: cc.Sprite;
        /** <@readonly> The overlay sprite */
        backgroundSprite: cc.Sprite;
        /** Initializes a slider with a background sprite, a progress bar and a thumb */
        initWithSprites(backgroundSprite: cc.Sprite, progressSprite?: cc.Sprite, thumbSprite?: cc.Sprite, ...args: any[]): any;
        /** Returns the value for the given location. */
        valueForLocation(location: any, ...args: any[]): any;
    }
    const SLIDER_MARGIN_H: any;
    const SLIDER_MARGIN_V: any;
    namespace ControlSlider {
        /** Creates a slider with a given background sprite and a progress bar and a */
        function create(...args: any[]): any;
    }
}
