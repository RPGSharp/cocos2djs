// Type declarations for src/cocos2d/audio/CCAudio.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Encapsulate DOM and webAudio */
    class Audio {
        constructor(...args: any[]);
    }
    interface Audio {}
    const audioEngine: any;
    namespace Audio {
        function touchStart(...args: any[]): any;
        function WebAudio(...args: any[]): any;
        const bindTouch: any;
        const touchPlayList: any[];
    }
}
