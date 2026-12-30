import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DOCS_ROOT = fileURLToPath(new URL('..', import.meta.url))
const VERSION = 'v3.14'

const CATEGORY_LABELS = {
  boot: ['Boot & Loader', '引导与加载'],
  cocos2d: {
    actions: ['Actions', '动作 Actions'],
    actions3d: ['Actions 3D', '3D 动作 Actions3D'],
    audio: ['Audio', '音频 Audio'],
    'clipping-nodes': ['Clipping Nodes', '裁剪节点 Clipping Nodes'],
    compression: ['Compression', '压缩 Compression'],
    core: ['Core', '核心 Core'],
    effects: ['Effects', '特效 Effects'],
    kazmath: ['Kazmath', '数学 Kazmath'],
    labels: ['Labels', '文本标签 Labels'],
    menus: ['Menus', '菜单 Menus'],
    'motion-streak': ['Motion Streak', '运动拖尾 Motion Streak'],
    'node-grid': ['Node Grid', '节点网格 Node Grid'],
    parallax: ['Parallax', '视差 Parallax'],
    particle: ['Particle', '粒子 Particle'],
    physics: ['Physics', '物理 Physics'],
    'progress-timer': ['Progress Timer', '进度计时器 Progress Timer'],
    'render-texture': ['Render Texture', '渲染纹理 Render Texture'],
    shaders: ['Shaders', '着色器 Shaders'],
    'shape-nodes': ['Shape Nodes', '图形节点 Shape Nodes'],
    'text-input': ['Text Input', '文本输入 Text Input'],
    tilemap: ['Tilemap', '瓦片地图 Tilemap'],
    transitions: ['Transitions', '场景转场 Transitions']
  },
  extensions: {
    'ccb-reader': ['CocosBuilder Reader', 'CocosBuilder 读取器'],
    ccpool: ['Object Pool', '对象池 CCPool'],
    ccui: ['CCUI Widgets', 'UI 组件 CCUI'],
    cocostudio: ['CocosStudio', 'CocosStudio'],
    editbox: ['EditBox', '输入框 EditBox'],
    gui: ['Extended GUI', '扩展 GUI'],
    runtime: ['Runtime Loader', '运行时加载 Runtime'],
    spine: ['Spine', 'Spine 骨骼动画']
  },
  external: {
    box2d: ['Box2D', 'Box2D'],
    chipmunk: ['Chipmunk', 'Chipmunk'],
    gaf: ['GAF', 'GAF'],
    pluginx: ['PluginX', 'PluginX'],
    socketio: ['Socket.IO', 'Socket.IO']
  }
}

function categoryItems(group, prefix, langIndex) {
  const dir = path.join(DOCS_ROOT, prefix.replace(/^\//, ''), 'api', group)
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir)
    .filter(name => name.endsWith('.md'))
    .sort()
    .map(name => {
      const key = name.replace(/\.md$/, '')
      const pair = CATEGORY_LABELS[group] && CATEGORY_LABELS[group][key]
      return {
        text: pair ? pair[langIndex] : key,
        link: `${prefix}api/${group}/${key}`
      }
    })
}

function makeThemeConfig(locale) {
  const zh = locale === 'zh'
  const prefix = zh ? '/zh/' : '/'
  const idx = zh ? 1 : 0
  const t = (en, cn) => zh ? cn : en
  const label = key => {
    const pair = CATEGORY_LABELS[key]
    return pair ? pair[idx] : key
  }
  return {
    skipToContentLabel: t('Skip to content', '跳转到正文'),
    darkModeSwitchLabel: t('Appearance', '外观'),
    lightModeSwitchTitle: t('Switch to light theme', '切换到浅色主题'),
    darkModeSwitchTitle: t('Switch to dark theme', '切换到深色主题'),
    langMenuLabel: t('Change language', '切换语言'),
    returnToTopLabel: t('Return to top', '返回顶部'),
    sidebarMenuLabel: t('Menu', '菜单'),
    nav: [
      { text: t('Guide', '指南'), link: `${prefix}guide/getting-started` },
      { text: t('API Reference', 'API 参考'), link: `${prefix}api/` },
      { text: VERSION, link: `${prefix}guide/migration-v3.14` }
    ],
    search: {
      provider: 'local',
      options: zh ? {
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
      } : undefined
    },
    sidebar: [
      {
        text: t('Guide', '指南'),
        items: [
          { text: t('Getting Started', '快速开始'), link: `${prefix}guide/getting-started` },
          { text: t('Project Structure & Modules', '目录结构与模块'), link: `${prefix}guide/project-structure` },
          { text: t('Web Architecture', 'Web 架构'), link: `${prefix}guide/architecture` },
          { text: t('TypeScript Support', 'TypeScript 支持'), link: `${prefix}guide/typescript` },
          { text: t('v3.14 Release Notes', 'v3.14 版本说明'), link: `${prefix}guide/migration-v3.14` }
        ]
      },
      {
        text: t('API Reference', 'API 参考'),
        items: [
          { text: t('Overview', '总览'), link: `${prefix}api/` },
          { text: label('boot'), link: `${prefix}api/boot` },
          { text: t('Core Engine (cocos2d)', '核心引擎 (cocos2d)'), collapsed: true, items: categoryItems('cocos2d', prefix, idx) },
          { text: t('Extensions (extensions)', '扩展模块 (extensions)'), collapsed: true, items: categoryItems('extensions', prefix, idx) },
          { text: t('Third-party (external)', '第三方库 (external)'), collapsed: true, items: categoryItems('external', prefix, idx) }
        ]
      }
    ],
    docFooter: {
      prev: t('Previous page', '上一页'),
      next: t('Next page', '下一页')
    },
    footer: {
      message: t(
        `Based on Cocos2d-html5 · ${VERSION} · MIT License`,
        `基于 Cocos2d-html5 · ${VERSION} · MIT 许可证`
      ),
      copyright: 'cocos2djs'
    },
    outline: {
      label: t('On this page', '本页目录'),
      level: 'deep'
    },
    lastUpdated: {
      text: t('Last updated', '最后更新于')
    }
  }
}

export default defineConfig({
  title: 'cocos2d.js',
  description: `Web-only cocos2d.js ${VERSION} documentation and API reference`,
  lang: 'en-US',
  lastUpdated: true,
  cleanUrls: true,
  base: process.env.DOCS_BASE || '/cocos2djs/',
  themeConfig: makeThemeConfig('root'),
  locales: {
    root: {
      label: 'English',
      lang: 'en-US'
    },
    // VitePress matches locale keys against the route path prefix (/zh/).
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      themeConfig: makeThemeConfig('zh')
    }
  },
  markdown: {
    lineNumbers: true
  }
})
