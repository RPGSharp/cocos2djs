// Type declarations for src/cocos2d/core/platform/CCSAXParser.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    /** A SAX Parser */
    class SAXParser {
        constructor(...args: any[]);
    }
    interface SAXParser extends cc.Class {}
    class saxParser {
        constructor(...args: any[]);
    }
    interface saxParser {
        parse(xmlTxt: string, ...args: any[]): Document;
    }
    /** cc.plistParser is a singleton object for parsing plist files */
    class PlistParser {
        constructor(...args: any[]);
    }
    interface PlistParser extends cc.SAXParser {}
    class plistParser {
        constructor(...args: any[]);
    }
    interface plistParser {
        /** parse a xml string as plist object. */
        parse(xmlTxt: string, ...args: any[]): any;
    }
}
