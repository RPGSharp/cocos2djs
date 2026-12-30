import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DOCS_ROOT = fileURLToPath(new URL('..', import.meta.url))
const API_ROOT = path.join(DOCS_ROOT, 'api')
const VERSION = 'v3.14'

const CATEGORY_LABELS = {
  boot: '引导与加载',
  cocos2d: {
    actions: '动作 Actions',
    actions3d: '3D 动作 Actions3D',
    audio: '音频 Audio',
    'clipping-nodes': '裁剪节点 Clipping Nodes',
    compression: '压缩 Compression',
    core: '核心 Core',
    effects: '特效 Effects',
    kazmath: '数学 Kazmath',
    labels: '文本标签 Labels',
    menus: '菜单 Menus',
    'motion-streak': '运动拖尾 Motion Streak',
    'node-grid': '节点网格 Node Grid',
    parallax: '视差 Parallax',
    particle: '粒子 Particle',
    physics: '物理 Physics',
    'progress-timer': '进度计时器 Progress Timer',
    'render-texture': '渲染纹理 Render Texture',
    shaders: '着色器 Shaders',
    'shape-nodes': '图形节点 Shape Nodes',
    'text-input': '文本输入 Text Input',
    tilemap: '瓦片地图 Tilemap',
    transitions: '场景转场 Transitions'
  },
  extensions: {
    'ccb-reader': 'CocosBuilder 读取器',
    ccpool: '对象池 CCPool',
    ccui: 'UI 组件 CCUI',
    cocostudio: 'CocosStudio',
    editbox: '输入框 EditBox',
    gui: '扩展 GUI',
    runtime: '运行时加载 Runtime',
    spine: 'Spine 骨骼动画'
  },
  external: {
    box2d: 'Box2D',
    chipmunk: 'Chipmunk',
    gaf: 'GAF',
    pluginx: 'PluginX',
    socketio: 'Socket.IO'
  }
}

function categoryItems(group) {
  const dir = path.join(API_ROOT, group)
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir)
    .filter(name => name.endsWith('.md'))
    .sort()
    .map(name => {
      const key = name.replace(/\.md$/, '')
      return {
        text: (CATEGORY_LABELS[group] && CATEGORY_LABELS[group][key]) || key,
        link: `/api/${group}/${key}`
      }
    })
}

export default defineConfig({
  title: 'Cocos2d-JS',
  description: `Web-only Cocos2d-JS ${VERSION} 文档与 API 参考`,
  lang: 'zh-CN',
  lastUpdated: true,
  cleanUrls: true,
  base: process.env.DOCS_BASE || '/cocos2djs/',
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/getting-started' },
      { text: 'API 参考', link: '/api/' },
      { text: VERSION, link: '/guide/migration-v3.14' }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询条件',
            displayText: {
              items: '个结果',
              selectText: '选择',
              navigateArrowDown: '向下',
              navigateArrowUp: '向上',
              navigateText: '切换'
            }
          }
        }
      }
    },
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: '目录结构与模块', link: '/guide/project-structure' },
          { text: 'Web 架构', link: '/guide/architecture' },
          { text: 'TypeScript 支持', link: '/guide/typescript' },
          { text: 'v3.14 版本说明', link: '/guide/migration-v3.14' }
        ]
      },
      {
        text: 'API 参考',
        items: [
          { text: '总览', link: '/api/' },
          { text: CATEGORY_LABELS.boot, link: '/api/boot' },
          { text: '核心引擎 (cocos2d)', collapsed: true, items: categoryItems('cocos2d') },
          { text: '扩展模块 (extensions)', collapsed: true, items: categoryItems('extensions') },
          { text: '第三方库 (external)', collapsed: true, items: categoryItems('external') }
        ]
      }
    ],
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    footer: {
      message: `基于 Cocos2d-html5 · ${VERSION} · MIT 许可证`,
      copyright: 'cocos2djs'
    },
    outline: {
      label: '本页目录',
      level: 'deep'
    },
    lastUpdated: {
      text: '最后更新于'
    }
  },
  markdown: {
    lineNumbers: true
  }
})
