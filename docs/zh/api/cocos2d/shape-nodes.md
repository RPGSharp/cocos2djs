# 图形节点 Shape Nodes

源码目录：`src/cocos2d/shape-nodes/` · 类 1 · 函数 4 · 常量/变量 3

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.DrawNode](#ccdrawnode) | `cc.Node` | CCD绘图节点 |

## `cc.DrawNode`

CCD绘图节点

> 继承自 `cc.Node` · 定义于 `src/cocos2d/shape-nodes/CCDrawNode.js`

**构造函数**：new cc.DrawNode()

**方法**

| 签名 | 说明 |
| --- | --- |
| clear() → `any` | 清除节点缓冲区中的几何图形。 |
| ctor() → `any` | cc.DrawNodeCanvas 的构造函数。 |
| drawCardinalSpline(config: `any[]`, tension: `number`, segments: `number`, lineWidth?: `number`, color?: `cc.Color`) → `any` | 绘制基数样条路径 |
| drawCatmullRom(points: `any[]`, segments: `number`, lineWidth?: `number`, color?: `cc.Color`) → `any` | 绘制 CatmullRom 曲线 |
| drawCircle(center: `cc.Point`, radius: `number`, angle: `number`, segments: `number`, drawLineToCenter: `boolean`, lineWidth: `number`, color: `cc.Color`) → `any` | 给定圆心、半径和线段数绘制一个圆。 |
| drawCubicBezier(origin: `cc.Point`, control1: `cc.Point`, control2: `cc.Point`, destination: `cc.Point`, segments: `number`, lineWidth: `number`, color: `cc.Color`) → `any` | 绘制三次贝塞尔曲线路径 |
| drawDot(pos: `cc.Point`, radius: `number`, color?: `cc.Color`) → `any` | 在给定半径和颜色的位置绘制一个点 |
| drawDots(points: `any[]`, radius: `number`, color?: `cc.Color`) → `any` | 绘制点数组。 |
| drawPoly(verts: `any[]`, fillColor: `cc.Color \| null`, lineWidth?: `number`, lineColor?: `cc.Color`) → `any` | 绘制一个具有填充颜色和线条颜色的多边形，复制顶点列表 |
| drawPoly_(verts: `any[]`, fillColor: `cc.Color \| null`, lineWidth?: `number`, color?: `cc.Color`) → `any` | 绘制具有填充颜色和线条颜色的多边形，而不复制顶点列表 |
| drawQuadBezier(origin: `cc.Point`, control: `cc.Point`, destination: `cc.Point`, segments: `number`, lineWidth: `number`, color: `cc.Color`) → `any` | 绘制四边形贝塞尔曲线路径 |
| drawRect(origin: `cc.Point`, destination: `cc.Point`, fillColor: `cc.Color`, lineWidth: `number`, lineColor: `cc.Color`) → `any` | 绘制一个矩形，给定以点为单位的起点和终点。 |
| drawSegment(from: `cc.Point`, to: `cc.Point`, lineWidth?: `number`, color?: `cc.Color`) → `any` | 绘制一条具有半径和颜色的线段 |
| getBlendFunc() → `any` | 获取混合函数 |
| getDrawColor() → `cc.Color` | 绘制颜色吸气剂 |
| getLineWidth() → `number` | 线宽吸气剂 |
| setBlendFunc(blendFunc: `any`, dst: `any`) → `any` | 设置混合功能 |
| setDrawColor(color: `cc.Color`) → `any` | 绘制颜色设置器 |
| setLineWidth(width: `number`) → `any` | 线宽设置器 |
| setLocalBB(rectorX: `any`, y: `any`, width: `any`, height: `any`) → `any` | — |

## 全局函数

| 签名 | 说明 |
| --- | --- |
| cc._DrawNodeElement() → `any` | — |
| cc.DrawNode.CanvasRenderCmd() → `any` | — |
| cc.DrawNode.create() → `cc.DrawNode` | 创建一个绘制节点 **已弃用**：从 v3.0 开始，请使用 `new cc.DrawNode()` 代替。 |
| cc.DrawNode.WebGLRenderCmd() → `any` | — |

## 常量与变量

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `cc.DrawNode.TYPE_DOT` | `number` | — |
| `cc.DrawNode.TYPE_POLY` | `number` | — |
| `cc.DrawNode.TYPE_SEGMENT` | `number` | — |
