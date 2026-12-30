// Type declarations for src/cocos2d/transitions/CCTransitionProgress.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.TransitionProgress transition. */
    class TransitionProgress {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionProgress extends cc.TransitionScene {
        /** Custom on enter. */
        onEnter(...args: any[]): any;
        /** custom on exit */
        onExit(...args: any[]): any;
    }
    /** cc.TransitionRadialCCW transition.<br/> */
    class TransitionProgressRadialCCW {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionProgressRadialCCW extends cc.TransitionProgress {}
    /** cc.TransitionRadialCW transition.<br/> */
    class TransitionProgressRadialCW {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionProgressRadialCW extends cc.TransitionProgress {}
    /** cc.TransitionProgressHorizontal transition.<br/> */
    class TransitionProgressHorizontal {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionProgressHorizontal extends cc.TransitionProgress {}
    /** cc.TransitionProgressVertical transition. */
    class TransitionProgressVertical {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionProgressVertical extends cc.TransitionProgress {}
    /** cc.TransitionProgressInOut transition. */
    class TransitionProgressInOut {
        constructor(...args: any[]);
    }
    interface TransitionProgressInOut extends cc.TransitionProgress {}
    /** cc.TransitionProgressOutIn transition. */
    class TransitionProgressOutIn {
        constructor(...args: any[]);
    }
    interface TransitionProgressOutIn extends cc.TransitionProgress {}
    /** tag for scene redial */
    const SCENE_RADIAL: number;
    namespace TransitionProgress {
        /** create a cc.TransitionProgress object
         * @deprecated since v3.0,please use new cc.TransitionProgress(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionProgress;
    }
    namespace TransitionProgressRadialCCW {
        /** create a cc.TransitionProgressRadialCCW object
         * @deprecated since v3.0,please use new cc.TransitionProgressRadialCCW(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionProgressRadialCCW;
    }
    namespace TransitionProgressRadialCW {
        /** create a cc.TransitionProgressRadialCW object
         * @deprecated since v3.0,please use cc.TransitionProgressRadialCW(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionProgressRadialCW;
    }
    namespace TransitionProgressHorizontal {
        /** create a cc.TransitionProgressHorizontal object
         * @deprecated since v3.0,please use new cc.TransitionProgressHorizontal(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionProgressHorizontal;
    }
    namespace TransitionProgressVertical {
        /** create a cc.TransitionProgressVertical object
         * @deprecated since v3.0,please use new cc.TransitionProgressVertical(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionProgressVertical;
    }
    namespace TransitionProgressInOut {
        /** create a cc.TransitionProgressInOut object */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionProgressInOut;
    }
    namespace TransitionProgressOutIn {
        /** create a cc.TransitionProgressOutIn object */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionProgressOutIn;
    }
}
