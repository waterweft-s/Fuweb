import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vitepress'

// 部署到 GitHub Pages 项目页时，由 workflow 注入 VITEPRESS_BASE=/仓库名/
// 本地开发默认使用根路径
const base = process.env.VITEPRESS_BASE || '/'

const docsDir = path.resolve(process.cwd(), 'docs')

/** 栏目配置：目录名 + 导航栏文字 + 侧边栏分组标题（导航顺序与此一致） */
const sections = [
  { dir: 'origin', nav: '源流', sidebar: '符氏源流' },
  { dir: 'genealogy', nav: '世系字辈', sidebar: '世系字辈' },
  { dir: 'figures', nav: '人物', sidebar: '符氏人物' },
  { dir: 'culture', nav: '家族文化', sidebar: '家族文化' },
  { dir: 'news', nav: '动态', sidebar: '动态公告' },
]

/** 读取页面标题：frontmatter title > 首个 # 标题 > 文件名 */
function readTitle(file: string, fallback: string): string {
  const raw = fs.readFileSync(file, 'utf-8')
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (fm) {
    const m = fm[1].match(/^title:\s*(.+?)\s*$/m)
    if (m) return m[1].replace(/^['"]|['"]$/g, '')
  }
  const h1 = raw.match(/^#\s+(.+?)\s*$/m)
  if (h1) return h1[1]
  return fallback
}

/**
 * 根据 docs/<栏目>/*.md 自动生成侧边栏：
 * 在栏目目录下新建 .md 文件后无需改配置，自动出现在侧边栏（index.md 排最前）
 */
function buildSidebar(): Record<string, any> {
  const sidebar: Record<string, any> = {}
  for (const { dir, sidebar: groupText } of sections) {
    const abs = path.join(docsDir, dir)
    if (!fs.existsSync(abs)) continue
    const files = fs
      .readdirSync(abs)
      .filter((f) => f.endsWith('.md'))
      .sort((a, b) =>
        a === 'index.md' ? -1 : b === 'index.md' ? 1 : a.localeCompare(b, 'zh')
      )
    sidebar[`/${dir}/`] = [
      {
        text: groupText,
        items: files.map((f) => ({
          text: readTitle(path.join(abs, f), f.replace(/\.md$/, '')),
          link: f === 'index.md' ? `/${dir}/` : `/${dir}/${f.replace(/\.md$/, '')}`,
        })),
      },
    ]
  }
  return sidebar
}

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
      ...sections.map(({ dir, nav }) => ({ text: nav, link: `/${dir}/` })),
      { text: '关于', link: '/about' },
    ],

    sidebar: buildSidebar(),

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
