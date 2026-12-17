# 符氏 · 宗族文化资料站

基于 VitePress 构建的静态站点，通过 GitHub Actions 自动部署到 GitHub Pages。
仓库：<https://github.com/waterweft-s/Fuweb>（公开仓库）

## 本地运行

```bash
npm install
npm run docs:dev      # 开发预览 http://localhost:5173
npm run docs:build    # 构建到 docs/.vitepress/dist
npm run docs:preview  # 预览构建产物
```

## 目录结构

```
Fuweb/
├─ .github/workflows/deploy.yml   # GitHub Pages 自动部署
└─ docs/
   ├─ index.md                    # 首页
   ├─ origin/                     # 源流
   ├─ genealogy/                  # 世系字辈
   ├─ figures/                    # 人物
   ├─ culture/                    # 家族文化
   ├─ news/                       # 动态公告
   ├─ about.md                    # 关于本站
   ├─ public/                     # logo、favicon、图片等静态文件
   └─ .vitepress/
      ├─ config.mts               # 站点配置（栏目、导航、自动侧边栏）
      └─ theme/                   # 自定义主题与样式（朱砂红配色）
```

## 补充内容

- 新页面：在对应栏目目录下新建 `.md` 文件（如 `docs/origin/得姓渊源.md`），
  **侧边栏会自动出现**，无需改配置（标题取 frontmatter 的 `title`，没有则取正文第一个 `#` 标题，再没有则用文件名；`index.md` 固定排最前）。
- 新栏目：新建目录 + `index.md`，在 `config.mts` 的 `sections` 数组加一项，并在 `docs/index.md` 首页卡片中补充对应条目。
- 图片等资源放在 `docs/public/images/` 下，引用路径以 `/images/` 开头（如 `/images/xxx.jpg`）。

## 部署

- 推送到 `main` 即自动构建并发布到 <https://waterweft-s.github.io/Fuweb/>。
- 首次部署如未自动启用 Pages：仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，再手动重跑一次 workflow。
- `base` 由 workflow 按仓库名自动设置为 `/Fuweb/`；使用自定义域名时，把 `deploy.yml` 里的 `VITEPRESS_BASE` 改为 `/`。
