// Type declarations for src/extensions/cocostudio/loader/load.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace ccs {
    class _parser {
        constructor(...args: any[]);
    }
    interface _parser extends cc.Class {}
    /** Analysis of studio JSON file */
    function load(file: string, path?: string, ...args: any[]): any;
    /** Analysis of studio JSON file and layout ui widgets by visible size. */
    function loadWithVisibleSize(file: string, path?: string, ...args: any[]): any;
    /** ************************************************************************* */
    const _load: any;
    const actionTimelineCache: any;
    const csLoader: any;
    namespace load {
        const validate: any;
        const preload: any;
    }
}
