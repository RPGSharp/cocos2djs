# Shape Nodes

Source: `src/cocos2d/shape-nodes/` · classes 1 · functions 4 · constants / vars 3

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.DrawNode](#ccdrawnode) | `cc.Node` | CCDrawNode |

## `cc.DrawNode`

CCDrawNode

> Inherits from `cc.Node` · Defined in `src/cocos2d/shape-nodes/CCDrawNode.js`

**Constructor**:new cc.DrawNode()

**Methods**

| Signature | Description |
| --- | --- |
| clear() → `any` | Clear the geometry in the node's buffer. |
| ctor() → `any` | The cc.DrawNodeCanvas's constructor. |
| drawCardinalSpline(config: `any[]`, tension: `number`, segments: `number`, lineWidth?: `number`, color?: `cc.Color`) → `any` | draw a cardinal spline path |
| drawCatmullRom(points: `any[]`, segments: `number`, lineWidth?: `number`, color?: `cc.Color`) → `any` | draw a CatmullRom curve |
| drawCircle(center: `cc.Point`, radius: `number`, angle: `number`, segments: `number`, drawLineToCenter: `boolean`, lineWidth: `number`, color: `cc.Color`) → `any` | draws a circle given the center, radius and number of segments. |
| drawCubicBezier(origin: `cc.Point`, control1: `cc.Point`, control2: `cc.Point`, destination: `cc.Point`, segments: `number`, lineWidth: `number`, color: `cc.Color`) → `any` | draws a cubic bezier path |
| drawDot(pos: `cc.Point`, radius: `number`, color?: `cc.Color`) → `any` | draw a dot at a position, with a given radius and color |
| drawDots(points: `any[]`, radius: `number`, color?: `cc.Color`) → `any` | draws an array of points. |
| drawPoly(verts: `any[]`, fillColor: `cc.Color \| null`, lineWidth?: `number`, lineColor?: `cc.Color`) → `any` | draw a polygon with a fill color and line color, copying the vertex list |
| drawPoly_(verts: `any[]`, fillColor: `cc.Color \| null`, lineWidth?: `number`, color?: `cc.Color`) → `any` | draw a polygon with a fill color and line color without copying the vertex list |
| drawQuadBezier(origin: `cc.Point`, control: `cc.Point`, destination: `cc.Point`, segments: `number`, lineWidth: `number`, color: `cc.Color`) → `any` | draws a quad bezier path |
| drawRect(origin: `cc.Point`, destination: `cc.Point`, fillColor: `cc.Color`, lineWidth: `number`, lineColor: `cc.Color`) → `any` | draws a rectangle given the origin and destination point measured in points. |
| drawSegment(from: `cc.Point`, to: `cc.Point`, lineWidth?: `number`, color?: `cc.Color`) → `any` | draw a segment with a radius and color |
| getBlendFunc() → `any` | Gets the blend func |
| getDrawColor() → `cc.Color` | draw color getter |
| getLineWidth() → `number` | line width getter |
| setBlendFunc(blendFunc: `any`, dst: `any`) → `any` | Set the blend func |
| setDrawColor(color: `cc.Color`) → `any` | draw color setter |
| setLineWidth(width: `number`) → `any` | line width setter |
| setLocalBB(rectorX: `any`, y: `any`, width: `any`, height: `any`) → `any` | — |

## Global Functions

| Signature | Description |
| --- | --- |
| cc._DrawNodeElement() → `any` | — |
| cc.DrawNode.CanvasRenderCmd() → `any` | — |
| cc.DrawNode.create() → `cc.DrawNode` | Creates a DrawNode **Deprecated**:since v3.0 please use `new cc.DrawNode()` instead. |
| cc.DrawNode.WebGLRenderCmd() → `any` | — |

## Constants & Variables

| Name | Type | Description |
| --- | --- | --- |
| `cc.DrawNode.TYPE_DOT` | `number` | — |
| `cc.DrawNode.TYPE_POLY` | `number` | — |
| `cc.DrawNode.TYPE_SEGMENT` | `number` | — |
