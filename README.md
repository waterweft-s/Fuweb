# 符氏 · 宗族文化资料站

基于 VitePress 构建的静态站点，通过 GitHub Actions 自动部署到 GitHub Pages。

## 本地运行

```bash
npm install
npm run docs:dev      # 开发预览 http://localhost:5173
npm run docs:build    # 构建到 docs/.vitepress/dist
npm run docs:preview  # 预览构建产物
```

## 目录结构

```
FuWeb/
├─ .github/workflows/deploy.yml   # GitHub Pages 自动部署
└─ docs/
   ├─ index.md                    # 首页
   ├─ origin/                     # 源流
   ├─ genealogy/                  # 世系字辈
   ├─ figures/                    # 人物
   ├─ culture/                    # 家族文化
   ├─ news/                       # 动态公告
   ├─ about.md                    # 关于本站
   ├─ public/                     # logo、favicon 等静态文件
   └─ .vitepress/
      ├─ config.mts               # 站点配置（导航、侧边栏、标题）
      └─ theme/                   # 自定义主题与样式（朱砂红配色）
```

## 补充内容

- 新页面：在对应栏目目录下新建 `.md` 文件（如 `docs/origin/得姓渊源.md`），然后在 `docs/.vitepress/config.mts` 的 `sidebar` 中登记。
- 新栏目：新建目录 + `index.md`，在 `config.mts` 的 `nav`、`sidebar` 和 `docs/index.md` 首页卡片中添加对应条目。
- 图片等资源放在 `docs/public/` 下，引用路径以 `/` 开头（如 `/images/xxx.jpg`）。

## 部署步骤（首次）

1. 在 GitHub 新建仓库（如 `FuWeb`），不要初始化 README。
2. 本地关联并推送：
   ```bash
   git remote add origin https://github.com/<用户名>/FuWeb.git
   git push -u origin main
   ```
3. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
4. 推送后 Actions 自动构建部署，地址为 `https://<用户名>.github.io/FuWeb/`。
   （仓库名为 `<用户名>.github.io` 时自动使用根路径；使用自定义域名时，在 `deploy.yml` 中把 `VITEPRESS_BASE` 改为 `/`。）
