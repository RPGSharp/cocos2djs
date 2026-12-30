---
layout: home

hero:
  name: cocos2d.js
  text: Web-only 2D Game Engine
  tagline: v3.13 · A Cocos2d-html5 derivative for browsers, with Canvas and WebGL rendering
  actions:
    - theme: brand
      text: Getting Started
      link: /guide/getting-started
    - theme: alt
      text: API Reference
      link: /api/

features:
  - title: Web Only
    details: Targets browsers exclusively, with JSB / native bindings and compatibility code removed. All engine source lives in src/.
  - title: Dual Renderers
    details: Keeps both Canvas and WebGL render command pipelines, resolution policies, scenes, nodes, actions, events and particles.
  - title: TypeScript Declarations
    details: '@types/ maps 1:1 to src/ across all 331 source files, with a single @types/index.d.ts entry point.'
  - title: V3.13 API Alignment
    details: Public APIs and type declarations align with V3.13 documentation under the Web-only constraint, retaining classic compatibility interfaces.
  - title: Modular Loading
    details: Load core and extension modules on demand through project.json and src/moduleConfig.json.
  - title: MIT License
    details: Based on Cocos2d-html5; the root LICENSE covers this project and licenses/ holds third-party notices.
---

## Version

The current version is **v3.13** (`cc.ENGINE_VERSION = "cocos2d.js v3.13"`). See [v3.13 Release Notes](/guide/migration-v3.13) for API alignment and removals.

## Quick Path

1. Follow [Getting Started](/guide/getting-started) to serve the project root and open `index.html`.
2. Read [Project Structure & Modules](/guide/project-structure) to tune `modules` and `jsList` in `project.json`.
3. For TypeScript projects, include `@types/index.d.ts` as described in [TypeScript Support](/guide/typescript).
4. Look up classes and methods in the [API Reference](/api/).

## Languages

This documentation is maintained in English, with a Chinese translation at [简体中文](/zh/).
