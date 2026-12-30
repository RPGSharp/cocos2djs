// Type declarations for src/extensions/ccb-reader/CCSpriteLoader.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    class SpriteLoader {
        constructor(...args: any[]);
    }
    interface SpriteLoader extends cc.NodeLoader {}
    class LayerLoader {
        constructor(...args: any[]);
    }
    interface LayerLoader extends cc.NodeLoader {}
    class LayerColorLoader {
        constructor(...args: any[]);
    }
    interface LayerColorLoader extends cc.LayerLoader {}
    class LayerGradientLoader {
        constructor(...args: any[]);
    }
    interface LayerGradientLoader extends cc.LayerLoader {}
    class MenuLoader {
        constructor(...args: any[]);
    }
    interface MenuLoader extends cc.LayerLoader {}
    class MenuItemLoader {
        constructor(...args: any[]);
    }
    interface MenuItemLoader extends cc.NodeLoader {}
    class MenuItemImageLoader {
        constructor(...args: any[]);
    }
    interface MenuItemImageLoader extends cc.MenuItemLoader {}
    class LabelTTFLoader {
        constructor(...args: any[]);
    }
    interface LabelTTFLoader extends cc.NodeLoader {}
    class LabelBMFontLoader {
        constructor(...args: any[]);
    }
    interface LabelBMFontLoader extends cc.NodeLoader {}
    class ParticleSystemLoader {
        constructor(...args: any[]);
    }
    interface ParticleSystemLoader extends cc.NodeLoader {}
    namespace SpriteLoader {
        function loader(...args: any[]): any;
    }
    namespace LayerLoader {
        function loader(...args: any[]): any;
    }
    namespace LayerColorLoader {
        function loader(...args: any[]): any;
    }
    namespace LayerGradientLoader {
        function loader(...args: any[]): any;
    }
    namespace MenuLoader {
        function loader(...args: any[]): any;
    }
    namespace MenuItemImageLoader {
        function loader(...args: any[]): any;
    }
    namespace LabelTTFLoader {
        function loader(...args: any[]): any;
    }
    namespace LabelBMFontLoader {
        function loader(...args: any[]): any;
    }
    namespace ParticleSystemLoader {
        function loader(...args: any[]): any;
    }
}
