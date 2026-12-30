// Type declarations for src/cocos2d/core/event-manager/CCEventExtension.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The acceleration event */
    class EventAcceleration {
        constructor(...args: any[]);
    }
    interface EventAcceleration extends cc.Event {}
    /** The keyboard event */
    class EventKeyboard {
        constructor(...args: any[]);
    }
    interface EventKeyboard extends cc.Event {}
    class _EventListenerAcceleration {
        constructor(...args: any[]);
    }
    interface _EventListenerAcceleration extends cc.EventListener {}
    class _EventListenerKeyboard {
        constructor(...args: any[]);
    }
    interface _EventListenerKeyboard extends cc.EventListener {}
    namespace _EventListenerAcceleration {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
    namespace _EventListenerKeyboard {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
}
