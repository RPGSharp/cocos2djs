// Type declarations for src/cocos2d/compression/gzip.js
// Derived from the Cocos2d-JS API documentation and JSDoc in the engine source.

declare namespace cc {
    namespace Codec {
        /** See cc.Codec.GZip.gunzip. */
        function GZip(data: any[] | string, ...args: any[]): any;
        namespace GZip {
            /** Unzips the gzipped data of the 'data' argument. */
            function gunzip(The: any, ...args: any[]): string;
            function HufNode(...args: any[]): any;
            const LITERALS: number;
            const NAMEMAX: number;
            const bitReverse: any[];
            const cplens: any[];
            const cplext: any[];
            const cpdist: any[];
            const cpdext: any[];
            const border: any[];
        }
    }
}
