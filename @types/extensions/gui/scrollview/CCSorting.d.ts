// Type declarations for src/extensions/gui/scrollview/CCSorting.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The sortable object interface */
    class SortableObject {
        constructor(...args: any[]);
    }
    interface SortableObject extends cc.Class {}
    /** The SortedObject class */
    class SortedObject {
        constructor(...args: any[]);
    }
    interface SortedObject extends cc.SortableObject {}
    /** Array for object sorting utils */
    class ArrayForObjectSorting {
        constructor(...args: any[]);
    }
    interface ArrayForObjectSorting extends cc.Class {
        /** Inserts a given object into array. */
        insertSortedObject(addObject: any, ...args: any[]): any;
    }
}
