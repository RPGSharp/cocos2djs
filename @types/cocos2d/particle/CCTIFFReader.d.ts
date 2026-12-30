// Type declarations for src/cocos2d/particle/CCTIFFReader.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.tiffReader is a singleton object, it's a tiff file reader, it can parse byte array to draw into a canvas */
    class tiffReader {
        constructor(...args: any[]);
    }
    interface tiffReader {
        parseTIFF(tiffData: any[], canvas?: HTMLCanvasElement, ...args: any[]): any;
    }
}
