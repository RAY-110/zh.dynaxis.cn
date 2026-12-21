# Dynaxis 企业门户

基于 **Astro 7** 的企业门户站点，通过 **GitHub Actions** 自动构建并发布到 **GitHub Pages**，绑定自定义域名 `www.dynaxis.cn`。

## 技术栈

- Astro 7（静态站点生成，零运行时 JS 默认）
- TypeScript（strict）
- GitHub Actions + `actions/deploy-pages`
- 无第三方 UI 框架，样式为原生 CSS（便于定制与维护）

## 快速开始

```bash
npm install       # 安装依赖
npm run dev       # 本地开发，默认 http://localhost:4321
npm run check     # 类型检查
npm run build     # 构建到 dist/
npm run preview   # 本地预览构建产物
```

## 目录结构

```
.
├── .github/workflows/deploy.yml  # 自动部署工作流
├── public/
│   ├── CNAME                     # 自定义域名声明（关键文件，勿删）
│   ├── favicon.svg
│   └── images/                   # 静态图片
├── src/
│   ├── components/
│   │   ├── Header.astro          # 导航（含移动端菜单）
│   │   ├── Footer.astro
│   │   └── PageHero.astro        # 内页统一头图
│   ├── layouts/BaseLayout.astro  # 全站 HTML 骨架与 SEO meta
│   ├── pages/                    # 路由即文件
│   │   ├── index.astro           # 首页
│   │   ├── about.astro
│   │   ├── services.astro
│   │   ├── news.astro
│   │   └── contact.astro
│   └── styles/global.css         # 设计变量与全局样式
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

新增页面：在 `src/pages/` 下新建 `.astro` 文件，并在 `src/components/Header.astro` 的 `navItems` 中追加导航项。

## 部署到 GitHub Pages

1. 仓库 Settings → Pages → **Build and deployment** → Source 选择 **GitHub Actions**。
2. 仓库 Settings → Pages → **Custom domain** 填写 `www.dynaxis.cn` 并保存。
3. DNS 解析（以根域 + www 均访问为例）：

   | 主机记录 | 类型  | 记录值                |
   | -------- | ----- | --------------------- |
   | zh       | CNAME | `<用户名>.github.io`  |
   | www      | CNAME | `<用户名>.github.io`  |

   若使用 `dynaxis.cn` 根域，则添加 4 条 A 记录指向 `185.199.108.153` ~ `185.199.111.153`。
4. 推送到 `main` 分支即自动部署，可在 Actions 页查看进度。
5. 开启 HTTPS：Settings → Pages → 勾选 **Enforce HTTPS**（证书签发可能需数分钟）。

> `public/CNAME` 会随构建进入 `dist/`，确保自定义域名在每次部署后保持生效。

## 常见坑

- **页面 404 / 样式丢失**：站点绑定的是自定义域名（根路径），`astro.config.mjs` 中 `base` 必须为 `/`。若改为 `<用户名>.github.io/<仓库名>/` 形式的项目页，需同步把 `base` 改为 `/<仓库名>/`，且所有站内链接都要带该前缀。
- **部署后旧内容仍在**：浏览器或 CDN 缓存，强刷（Ctrl+F5）后等待几分钟；检查 Actions 是否成功、`dist/` 是否包含最新文件。
- **`npm ci` 失败**：`package-lock.json` 必须与 `package.json` 一致，改动依赖后记得重新 `npm install` 并提交 lock 文件。
- **工作流无权限**：确认仓库 Settings → Actions → General → Workflow permissions 中 Read and write 已开启（workflow 中已显式声明 `pages: write` 与 `id-token: write`）。
- **表单不可用**：当前联系我们页面是静态骨架，需接入表单服务或后端 API 后才能真正提交。

## 上线前待替换的占位内容

- 公司名称、 Logo（`public/favicon.svg` 与 Header/Footer 中的 SVG）
- 联系电话、邮箱、地址（Footer 与 contact 页面）
- 首页数据（10+/100+/20+）、优势卡片与简介文案
- 关于我们、产品服务、新闻动态的真实内容
- 若需 SEO 增强：安装 `@astrojs/sitemap` 并生成 `robots.txt`
