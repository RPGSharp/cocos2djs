// Type declarations for src/cocos2d/labels/CCLabelAtlas.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** using image file to print text label on the screen, might be a bit slower than cc.Label, similar to cc.LabelBMFont */
    class LabelAtlas {
        constructor(strText: string, charMapFile?: string, itemWidth?: number, itemHeight?: number, startCharMap?: number, ...args: any[]);
    }
    interface LabelAtlas extends cc.LabelBMFont {
        /** Content string of label */
        "string": string;
    }
    /** <p>cc.LabelBMFont is a subclass of cc.SpriteBatchNode.</p> */
    class LabelBMFont {
        constructor(str: string, fntFile?: string, width?: number, alignment?: number, imageOffset?: cc.Point, ...args: any[]);
    }
    interface LabelBMFont extends cc.SpriteBatchNode {
        /** <p> */
        initWithString(strText: string, charMapFile?: string | cc.Texture2D, itemWidth?: number, itemHeight?: number, startCharMap?: number, ...args: any[]): boolean;
    }
    namespace LabelAtlas {
        /** <p>
         * @deprecated since v3.0 please use new cc.LabelAtlas */
        function create(strText: string, charMapFile?: string, itemWidth?: number, itemHeight?: number, startCharMap?: number, ...args: any[]): cc.LabelAtlas;
    }
}
