# cocos2d.js (Web) v3.14

[![CI](https://github.com/RPGSharp/cocos2djs/actions/workflows/ci.yml/badge.svg)](https://github.com/RPGSharp/cocos2djs/actions/workflows/ci.yml)

基于 Cocos2d-html5 的 Web 专用 2D 游戏引擎项目，仅面向浏览器平台，不包含 JSB / 原生平台绑定与相关兼容代码。支持 Canvas 与 WebGL 渲染。

[English](README.md)

## 目录结构

    index.html           Web 入口页面
    project.json         引擎与游戏脚本配置（engineDir: "src/"）
    main.js              游戏启动脚本
    resource.js          资源清单（示例）
    myApp.js             游戏场景（示例）
    res/                 示例资源
    src/                 引擎源码
        CCBoot.js        引导与加载器
        CCDebugger.js    调试与日志
        Base64Images.js  内置图片数据
        moduleConfig.json 模块与脚本加载清单
        cocos2d/         引擎核心模块
        extensions/      扩展模块
        external/        第三方库
    @types/              TypeScript 声明（与 src/ 1:1 对应）
    docs/                VitePress 文档（英文为默认基准，zh/ 为中文翻译）
    scripts/             构建、生成与校验脚本
    licenses/            第三方许可证
    LICENSE              本项目 MIT 协议

## 文档

在线文档：<https://rpgsharp.github.io/cocos2djs/zh/>（[English](https://rpgsharp.github.io/cocos2djs/)）

文档支持中英文双语：英文为默认文档与基准，中文文档位于 `/zh/`，由英文版翻译而来。文档基于 VitePress 构建，由 GitHub Actions 在推送到 `develop` 时自动部署。项目使用 Bun 作为包管理器与打包器（`bun.lock`）：

    bun install
    bun run docs:dev      # 本地开发预览
    bun run docs:build    # 生成静态站点到 docs/.vitepress/dist
    bun run docs:preview  # 预览构建产物

## 构建与生成脚本

    bun run build         # 按模块清单打包引擎为 cocos2d.js（可指定模块：bun scripts/build-cocos2d.mjs cocos2d ccui）
    bun run check         # 校验 src/@types 1:1 对应、模块引用与 JS 语法
    bun run types:gen     # 从 src/ JSDoc 重新生成 @types/
    bun run docs:api      # 从源码模型重新生成英文 docs/api/ 与中文 docs/zh/api/

`cocos2d.js` 与 `scripts/.model-stats.json` 为生成产物，已加入 `.gitignore`。

## 运行

在项目根目录启动任意静态 HTTP 服务器，例如：

    python3 -m http.server 8080

然后访问 `http://localhost:8080/`。引擎脚本由 `index.html` 加载 `src/CCBoot.js`，再依据 `project.json` 与 `src/moduleConfig.json` 按模块顺序加载 `src/` 下的源码。

## 许可证

MIT，详见 `LICENSE` 与 `licenses/`。
