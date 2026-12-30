// Type declarations for src/cocos2d/core/event-manager/CCEventListener.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class EventListener {
        constructor(...args: any[]);
    }
    interface EventListener extends cc.Class {
        /** Checks whether the listener is available. */
        checkAvailable(...args: any[]): any;
        /** Clones the listener, its subclasses have to override this method. */
        clone(...args: any[]): cc.EventListener;
        /** Enables or disables the listener */
        setEnabled(enabled: any, ...args: any[]): any;
        /** Checks whether the listener is enabled */
        isEnabled(...args: any[]): any;
    }
    class _EventListenerCustom {
        constructor(...args: any[]);
    }
    interface _EventListenerCustom extends cc.EventListener {}
    class _EventListenerMouse {
        constructor(...args: any[]);
    }
    interface _EventListenerMouse extends cc.EventListener {}
    class _EventListenerTouchOneByOne {
        constructor(...args: any[]);
    }
    interface _EventListenerTouchOneByOne extends cc.EventListener {}
    class _EventListenerTouchAllAtOnce {
        constructor(...args: any[]);
    }
    interface _EventListenerTouchAllAtOnce extends cc.EventListener {}
    class _EventListenerFocus {
        constructor(...args: any[]);
    }
    interface _EventListenerFocus extends cc.EventListener {}
    namespace EventListener {
        /** Create a EventListener object by json object */
        function create(argObj: any, ...args: any[]): cc.EventListener;
        /** The type code of unknown event listener. */
        const UNKNOWN: any;
        /** The type code of one by one touch event listener. */
        const TOUCH_ONE_BY_ONE: any;
        /** The type code of all at once touch event listener. */
        const TOUCH_ALL_AT_ONCE: any;
        /** The type code of keyboard event listener. */
        const KEYBOARD: any;
        /** The type code of mouse event listener. */
        const MOUSE: any;
        /** The type code of acceleration event listener. */
        const ACCELERATION: any;
        /** The type code of Focus change event listener. */
        const FOCUS: any;
        /** The type code of custom event listener. */
        const CUSTOM: any;
    }
    namespace _EventListenerCustom {
        function create(...args: any[]): any;
    }
    namespace _EventListenerMouse {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
    namespace _EventListenerTouchOneByOne {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
    namespace _EventListenerTouchAllAtOnce {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
    namespace _EventListenerFocus {
        const LISTENER_ID: any;
    }
}
