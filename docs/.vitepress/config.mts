import { defineConfig } from 'vitepress'

// 部署到 GitHub Pages 项目页时，由 workflow 注入 VITEPRESS_BASE=/仓库名/
// 本地开发默认使用根路径
const base = process.env.VITEPRESS_BASE || '/'

export default defineConfig({
  lang: 'zh-CN',
  title: '符氏',
  titleTemplate: ':title · 符氏',
  description: '符氏宗族文化资料库：源流、世系字辈、先贤人物与家族文化',
  base,
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#a8372a' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '符氏',

    nav: [
      { text: '首页', link: '/' },
      { text: '源流', link: '/origin/' },
      { text: '世系字辈', link: '/genealogy/' },
      { text: '人物', link: '/figures/' },
      { text: '家族文化', link: '/culture/' },
      { text: '动态', link: '/news/' },
      { text: '关于', link: '/about' },
    ],

    sidebar: {
      '/origin/': [
        {
          text: '符氏源流',
          items: [{ text: '源流概述', link: '/origin/' }],
        },
      ],
      '/genealogy/': [
        {
          text: '世系字辈',
          items: [{ text: '世系与字辈', link: '/genealogy/' }],
        },
      ],
      '/figures/': [
        {
          text: '符氏人物',
          items: [{ text: '人物名录', link: '/figures/' }],
        },
      ],
      '/culture/': [
        {
          text: '家族文化',
          items: [{ text: '文化概览', link: '/culture/' }],
        },
      ],
      '/news/': [
        {
          text: '动态公告',
          items: [{ text: '最新动态', link: '/news/' }],
        },
      ],
    },

    outline: {
      level: [2, 3],
      label: '本页导航',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdated: {
      text: '最后更新于',
    },

    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',
    langMenuLabel: '语言',

    notFound: {
      title: '页面未找到',
      quote: '此页尚未收录，或链接已经变更。',
      linkLabel: '返回首页',
      linkText: '返回首页',
    },

    footer: {
      message: '符氏宗族文化资料站 · 内容持续整理中',
      copyright: 'Copyright © 2026 符氏',
    },
  },
})
