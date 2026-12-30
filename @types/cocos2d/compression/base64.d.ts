// Type declarations for src/cocos2d/compression/base64.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    function uint8ArrayToUint32Array(...args: any[]): any;
    namespace Codec {
        namespace Base64 {
            /** <p> */
            function decode(input: string, ...args: any[]): string;
            /** <p> */
            function decodeAsArray(input: string, bytes?: number, ...args: any[]): any[];
            const _keyStr: any;
        }
    }
}
