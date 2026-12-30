// Type declarations for src/extensions/cocostudio/armature/physics/CCColliderDetector.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** Base class for ccs.ColliderFilter */
    class ColliderFilter {
        constructor(...args: any[]);
    }
    interface ColliderFilter {}
    /** Base class for ccs.ColliderBody */
    class ColliderBody {
        constructor(...args: any[]);
    }
    interface ColliderBody {
        /** The contour data of collider body */
        contourData: ccs.ContourData;
        /** The shape of collider body */
        shape: any;
        /** The collider filter of collider body */
        colliderFilter: ccs.ColliderFilter;
        /** contourData getter */
        getContourData(...args: any[]): ccs.ContourData;
        /** colliderFilter setter */
        setColliderFilter(colliderFilter: ccs.ColliderFilter, ...args: any[]): any;
        /** get calculated vertex list */
        getCalculatedVertexList(...args: any[]): any[];
        /** shape getter */
        setShape(shape: any, ...args: any[]): any;
        /** shape setter */
        getShape(...args: any[]): any;
        /** contourData setter */
        setContourData(contourData: ccs.ContourData, ...args: any[]): any;
        /** colliderFilter getter */
        getColliderFilter(...args: any[]): ccs.ColliderFilter;
    }
    /** Base class for ccs.ColliderDetector */
    class ColliderDetector {
        constructor(bone?: ccs.Bone, ...args: any[]);
    }
    interface ColliderDetector {
        /** The collider filter of the collider detector */
        colliderFilter: ccs.ColliderFilter;
        /** Indicate whether the collider detector is active */
        active: boolean;
        /** The collider body */
        body: any;
        /** add contourData */
        addContourData(contourData: ccs.ContourData, ...args: any[]): any;
        /** add contourData */
        addContourDataList(contourDataList: any[], ...args: any[]): any;
        /** remove contourData */
        removeContourData(contourData: any, ...args: any[]): any;
        /** remove all body */
        removeAll(...args: any[]): any;
        /** set colliderFilter */
        setColliderFilter(filter: ccs.ColliderFilter, ...args: any[]): any;
        /** get colliderFilter */
        getColliderFilter(...args: any[]): ccs.ColliderFilter;
    }
    const PT_RATIO: any;
    namespace ColliderDetector {
        function create(...args: any[]): any;
    }
}
