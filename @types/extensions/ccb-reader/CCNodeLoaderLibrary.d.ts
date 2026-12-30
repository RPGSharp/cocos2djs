// Type declarations for src/extensions/ccb-reader/CCNodeLoaderLibrary.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ************************************************************************* */
    class NodeLoaderLibrary {
        constructor(...args: any[]);
    }
    interface NodeLoaderLibrary {
        ctor(...args: any[]): any;
        registerDefaultCCNodeLoaders(...args: any[]): any;
        registerCCNodeLoader(className: any, ccNodeLoader?: any, ...args: any[]): any;
        unregisterCCNodeLoader(className: any, ...args: any[]): any;
        getCCNodeLoader(className: any, ...args: any[]): any;
        purge(releaseCCNodeLoaders: any, ...args: any[]): any;
    }
    namespace NodeLoaderLibrary {
        function library(...args: any[]): any;
        function sharedCCNodeLoaderLibrary(...args: any[]): any;
        function purgeSharedCCNodeLoaderLibrary(...args: any[]): any;
        function newDefaultCCNodeLoaderLibrary(...args: any[]): any;
        const sSharedCCNodeLoaderLibrary: cc.NodeLoaderLibrary;
    }
}
