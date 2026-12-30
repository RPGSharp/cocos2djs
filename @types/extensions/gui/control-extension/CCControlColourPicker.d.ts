// Type declarations for src/extensions/gui/control-extension/CCControlColourPicker.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlColourPicker: color picker ui component. */
    class ControlColourPicker {
        constructor(...args: any[]);
    }
    interface ControlColourPicker extends cc.Control {
        /** <@readonly> The background sprite */
        background: cc.Sprite;
    }
    namespace ControlColourPicker {
        function create(...args: any[]): any;
    }
}
