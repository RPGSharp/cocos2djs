// Type declarations for src/extensions/cocostudio/armature/datas/CCDatas.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** <p> */
    class BaseData {
        constructor(...args: any[]);
    }
    interface BaseData {
        /** x */
        x: number;
        /** y */
        y: number;
        /** zOrder */
        zOrder: number;
        /** skewX */
        skewX: number;
        /** skewY */
        skewY: number;
        /** scaleX */
        scaleX: number;
        /** scaleY */
        scaleY: number;
        /** tween Rotate */
        tweenRotate: number;
        /** is Use Color Info */
        isUseColorInfo: number;
        /** r of color */
        r: number;
        /** g of color */
        g: number;
        /** b of color */
        b: number;
        /** a of color */
        a: number;
        /** Copy data from node */
        copy(node: ccs.BaseData, ...args: any[]): any;
        /** Sets color to base data. */
        setColor(color: cc.Color, ...args: any[]): any;
        /** Returns the color of ccs.BaseData */
        getColor(...args: any[]): cc.Color;
        /** Calculate two baseData's between value(to - from) and set to self */
        subtract(from: ccs.BaseData, to?: ccs.BaseData, limit?: boolean, ...args: any[]): any;
    }
    /** The class use for save display data. */
    class DisplayData {
        constructor(...args: any[]);
    }
    interface DisplayData {
        /** the display type */
        displayType: number;
        /** the display name */
        displayName: string;
        /** Changes display name to texture type */
        changeDisplayToTexture(displayName: string, ...args: any[]): string;
        /** copy data */
        copy(displayData: ccs.DisplayData, ...args: any[]): any;
    }
    /** The sprite display data class. */
    class SpriteDisplayData {
        constructor(...args: any[]);
    }
    interface SpriteDisplayData extends ccs.DisplayData {
        /** the skin data */
        skinData: ccs.BaseData;
        /** copy data */
        copy(displayData?: any, ...args: any[]): any;
    }
    /** The armature display data class */
    class ArmatureDisplayData {
        constructor(...args: any[]);
    }
    interface ArmatureDisplayData extends ccs.DisplayData {}
    /** The particle display data class. */
    class ParticleDisplayData {
        constructor(...args: any[]);
    }
    interface ParticleDisplayData extends ccs.DisplayData {}
    /** <p> */
    class BoneData {
        constructor(...args: any[]);
    }
    interface BoneData extends ccs.BaseData {
        /** the display data list */
        displayDataList: any[];
        /** the name of Bone */
        name: string;
        /** the parent name of bone */
        parentName: string;
        /** the bone transform data */
        boneDataTransform: cc.AffineTransform;
        /** Initializes a ccs.BoneData */
        init(...args: any[]): any;
        /** Adds display data to list */
        addDisplayData(displayData: ccs.DisplayData, ...args: any[]): any;
        /** Returns display data with index. */
        getDisplayData(index: number, ...args: any[]): ccs.DisplayData;
    }
    /** <p> */
    class ArmatureData {
        constructor(...args: any[]);
    }
    interface ArmatureData {
        /** the bone data dictionary */
        boneDataDic: any;
        /** the name of armature data */
        name: string;
        /** the data version of armature data */
        dataVersion: number;
        /** Initializes a ccs.ArmatureData */
        init(...args: any[]): any;
        /** Adds bone data to dictionary */
        addBoneData(boneData: ccs.BoneData, ...args: any[]): any;
        /** Gets bone data dictionary */
        getBoneDataDic(...args: any[]): any;
        /** Gets bone data by bone name */
        getBoneData(boneName: string, ...args: any[]): ccs.BoneData;
    }
    /** FrameData saved the frame data needed for armature animation in this Armature. */
    class FrameData {
        constructor(...args: any[]);
    }
    interface FrameData extends ccs.BaseData {
        /** the duration of frame */
        duration: number;
        /** the easing type of frame */
        tweenEasing: number;
        /** the count of easing parameters. */
        easingParamNumber: number;
        /** the dictionary of easing parameters. */
        easingParams: any;
        /** the display renderer index. */
        displayIndex: number;
        /** the movement name. */
        movement: string;
        /** the event name */
        event: string;
        /** the sound path. */
        sound: string;
        /** the sound effect path. */
        soundEffect: string;
        /** the blendFunc of frame. */
        blendFunc: any;
        /** the frame ID of frame */
        frameID: number;
        /** the flag which frame whether is tween. */
        isTween: boolean;
        /** copy data */
        copy(frameData?: any, ...args: any[]): any;
    }
    /** MovementBoneData saved the name, delay, frame list of Bone's movement. */
    class MovementBoneData {
        constructor(...args: any[]);
    }
    interface MovementBoneData {
        /** the delay of bone's movement. */
        delay: number;
        /** the scale of bone's movement. */
        scale: number;
        /** the duration of bone's movement. */
        duration: number;
        /** the frame list of bone's movement. */
        frameList: any[];
        /** the name of bone's movement. */
        name: string;
        /** Initializes a ccs.MovementBoneData. */
        init(...args: any[]): any;
        /** Adds frame data to frame list. */
        addFrameData(frameData: ccs.FrameData, ...args: any[]): any;
        /** Gets frame data by Index. */
        getFrameData(index: number, ...args: any[]): ccs.FrameData;
    }
    /** The movement data information of Cocos Armature. */
    class MovementData {
        constructor(...args: any[]);
    }
    interface MovementData {}
    /** <p> */
    class AnimationData {
        constructor(...args: any[]);
    }
    interface AnimationData {}
    /** contour vertex */
    class ContourVertex2 {
        constructor(x: number, y?: number, ...args: any[]);
    }
    interface ContourVertex2 {}
    /** The Contour data information of Cocos Armature. */
    class ContourData {
        constructor(...args: any[]);
    }
    interface ContourData {}
    /** The texture data information of Cocos Armature */
    class TextureData {
        constructor(...args: any[]);
    }
    interface TextureData {}
    /** The value of the blend type of normal */
    const BLEND_TYPE_NORMAL: number;
    /** The value of the blend type of layer */
    const BLEND_TYPE_LAYER: number;
    /** The value of the blend type of darken */
    const BLEND_TYPE_DARKEN: number;
    /** The value of the blend type of multiply */
    const BLEND_TYPE_MULTIPLY: number;
    /** The value of the blend type of lighten */
    const BLEND_TYPE_LIGHTEN: number;
    /** The value of the blend type of screen */
    const BLEND_TYPE_SCREEN: number;
    /** The value of the blend type of overlay */
    const BLEND_TYPE_OVERLAY: number;
    /** The value of the blend type of highlight */
    const BLEND_TYPE_HIGHLIGHT: number;
    /** The value of the blend type of add */
    const BLEND_TYPE_ADD: number;
    /** The value of the blend type of subtract */
    const BLEND_TYPE_SUBTRACT: number;
    /** The value of the blend type of difference */
    const BLEND_TYPE_DIFFERENCE: number;
    /** The value of the blend type of invert */
    const BLEND_TYPE_INVERT: number;
    /** The value of the blend type of alpha */
    const BLEND_TYPE_ALPHA: number;
    /** The value of the blend type of erase */
    const BLEND_TYPE_ERASE: number;
    /** The Sprite flag of display render type. */
    const DISPLAY_TYPE_SPRITE: number;
    /** The Armature flag of display render type. */
    const DISPLAY_TYPE_ARMATURE: number;
    /** The Particle flag of display render type. */
    const DISPLAY_TYPE_PARTICLE: number;
    const DISPLAY_TYPE_MAX: any;
}
