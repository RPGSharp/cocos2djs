---
layout: home

hero:
  name: Cocos2d-JS
  text: Web 专用 2D 游戏引擎
  tagline: v3.14 · 面向浏览器的 Cocos2d-html5 派生版本，支持 Canvas 与 WebGL
  actions:
    - theme: brand
      text: 快速开始
      link: /zh/guide/getting-started
    - theme: alt
      text: API 参考
      link: /zh/api/

features:
  - title: Web Only
    details: 仅面向浏览器平台，移除 JSB / 原生平台绑定与相关兼容代码，引擎源码统一位于 src/。
  - title: 双渲染后端
    details: 保留 Canvas 与 WebGL 渲染命令体系，提供分辨率策略、场景、节点、动作、事件与粒子等核心能力。
  - title: TypeScript 声明
    details: '@types/ 与 src/ 1:1 路径对应，覆盖全部 331 个源码文件，并提供 @types/index.d.ts 汇总入口。'
  - title: V3.13 API 对齐
    details: 公开 API 与类型声明对齐 V3.13 文档，保持 Web-only 约束，兼容旧版常用接口。
  - title: 模块化加载
    details: 通过 project.json 与 src/moduleConfig.json 按模块加载，可按需组合核心与扩展模块。
  - title: MIT 许可证
    details: 基于 Cocos2d-html5，根目录 LICENSE 为本项目 MIT 协议，licenses/ 保存第三方许可。
---

## 版本

当前版本为 **v3.14**（`cc.ENGINE_VERSION = "Cocos2d-JS v3.14"`）。关于 API 对齐与移除项，参见 [v3.14 版本说明](/zh/guide/migration-v3.14)。

## 最短路径

1. 阅读 [快速开始](/zh/guide/getting-started)，在项目根目录启动静态服务并打开 `index.html`。
2. 了解 [目录结构与模块](/zh/guide/project-structure)，按需调整 `project.json` 的 `modules` 与 `jsList`。
3. 在 TypeScript 项目中按 [TypeScript 支持](/zh/guide/typescript) 引入 `@types/index.d.ts`。
4. 查询具体类与方法时进入 [API 参考](/zh/api/)。

## 语言

本中文文档以 [English](/guide/getting-started) 英文文档为基准翻译维护。
