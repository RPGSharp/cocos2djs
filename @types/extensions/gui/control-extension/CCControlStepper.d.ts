// Type declarations for src/extensions/gui/control-extension/CCControlStepper.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlStepper: Stepper ui component. */
    class ControlStepper {
        constructor(...args: any[]);
    }
    interface ControlStepper extends cc.Control {
        /** Indicate whether the stepper wraps */
        wraps: boolean;
        /** The value of the stepper control */
        value: number;
        /** The minimum value of the stepper control */
        minValue: number;
        /** The maximum value of the stepper control */
        maxValue: number;
        /** The interval value for each step of the stepper control */
        stepValue: number;
        /** <@readonly> Indicate whether the stepper value is continuous */
        continuous: boolean;
        /** The sprite for minus button of the stepper control */
        minusSprite: cc.Sprite;
        /** The sprite for plus button of the stepper control */
        plusSprite: cc.Sprite;
        /** The label for minus button of the stepper control */
        minusLabel: cc.LabelTTF;
        /** The label for plus button of the stepper control */
        plusSLabel: cc.LabelTTF;
        plusLabel: any;
        /** Stop the autorepeat. */
        stopAutorepeat(...args: any[]): any;
    }
    const CONTROL_STEPPER_PARTMINUS: any;
    const CONTROL_STEPPER_PARTPLUS: any;
    const CONTROL_STEPPER_PARTNONE: any;
    const CONTROL_STEPPER_LABELFONT: any;
    const AUTOREPEAT_DELTATIME: any;
    const AUTOREPEAT_INCREASETIME_INCREMENT: any;
    namespace ControlStepper {
        /** Creates a cc.ControlStepper */
        function create(minusSprite: cc.Sprite, plusSprite?: cc.Sprite, ...args: any[]): any;
    }
}
