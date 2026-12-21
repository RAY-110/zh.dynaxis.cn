import { defineConfig } from 'astro/config';

// 企业门户：纯静态输出，直接托管到 GitHub Pages。
// site 用于生成 canonical / sitemap 的绝对地址；
// base 为站点根路径 —— 本项目绑定自定义域名 zh.dynaxis.cn（根域），故为 '/'。
// 若将来改成项目页（如 https://<user>.github.io/<repo>/），需把 base 改为 '/<repo>/'。
export default defineConfig({
  site: 'https://zh.dynaxis.cn',
  base: '/',
  output: 'static',
  build: {
    // 生成 sitemap 需额外安装 @astrojs/sitemap，此处先保持零依赖。
    format: 'directory',
  },
  vite: {
    build: {
      // 兼容部分老浏览器的 CSS 目标，企业站受众较广时更稳妥。
      cssTarget: 'es2018',
    },
  },
});
