// Type declarations for src/extensions/ccb-reader/CCControlLoader.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    class BuilderFileLoader {
        constructor(...args: any[]);
    }
    interface BuilderFileLoader extends cc.NodeLoader {}
    class ControlLoader {
        constructor(...args: any[]);
    }
    interface ControlLoader extends cc.NodeLoader {}
    class ControlButtonLoader {
        constructor(...args: any[]);
    }
    interface ControlButtonLoader extends cc.ControlLoader {}
    class ScrollViewLoader {
        constructor(...args: any[]);
    }
    interface ScrollViewLoader extends cc.NodeLoader {}
    class Scale9SpriteLoader {
        constructor(...args: any[]);
    }
    interface Scale9SpriteLoader extends cc.NodeLoader {}
    namespace BuilderFileLoader {
        function loader(...args: any[]): any;
    }
    namespace ControlButtonLoader {
        function loader(...args: any[]): any;
    }
    namespace ScrollViewLoader {
        function loader(...args: any[]): any;
    }
    namespace Scale9SpriteLoader {
        function loader(...args: any[]): any;
    }
}
