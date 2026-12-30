# AGENTS.md

面向在本仓库工作的 agent / 贡献者的说明。用户文档见 [README.md](./README.md)。

## 项目概览

viki.moe 个人主页：Astro 7 静态站点 + React 19 岛 + Tailwind CSS 4，用 Cloudflare CLI（`cf`）部署。包管理器固定 pnpm 12（`pnpm-workspace.yaml` 的 `allowBuilds` 需保留 `esbuild`、`workerd`）。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `pnpm dev` | Astro 开发服务器 |
| `pnpm build` | `astro build`，Build Output 输出到 `.cloudflare/output`（`dist/` 为空） |
| `pnpm preview` | 预览构建产物 |
| `pnpm type-check` | `astro check` 类型检查 |
| `pnpm cf:dev` | `cf dev`（Cloudflare 本地开发） |
| `pnpm cf:build` | `cf build`，生成 `.cloudflare/output` |
| `pnpm deploy` | `cf deploy`，自动构建并部署 |
| `pnpm exec cf deploy --dry-run` | 构建并校验部署配置，不上传 |

## 目录结构

```
src/
├── pages/index.astro, 404.astro
├── layouts/Layout.astro      # head / SEO / 字体 / 全局样式
├── styles/global.css         # Tailwind 入口、主题 token、网点/纸张颗粒工具类
├── components/
│   ├── home.tsx              # 页眉目录、插画封面与四个章节
│   ├── lang-switch.tsx       # 唯一设置控件：小尺寸中英切换
│   ├── not-found.tsx         # 404
│   └── error-boundary.tsx, error-fallback.tsx
├── i18n/index.tsx            # 翻译、语言检测、Provider、meta 同步
├── config.ts                 # 头像、社交链接、精选项目
├── constants/index.ts        # 站点链接、storage key
└── types/index.ts
```

## 设计与样式约定

- **插画与头像**：首页封面用成都屋顶的三只猫，生活章节用书桌场景。两幅黑白插画位于 `public/chengdu.webp` 和 `public/desk.webp`。小于 900px 时封面插画移到简介下方。原头像已保存为 `public/avatar.png`，替换时同步检查社交分享图片尺寸。
- **单色原则**：界面只用黑白灰（`ink`、`paper`、`mist`、`graphite`、`ash` 与 white/black），头像 `siteConfig.avatarUrl` 是唯一彩色元素。
- **零圆角**：不要使用任何 `rounded-*` 类或圆角 CSS。
- **印刷质感**：分镜式拼贴，内容最大宽度 `1080px`，不退回常规居中文档流。面板用 3px 墨线边框 + 硬阴影 `shadow-comic-sm / shadow-comic / shadow-comic-lg`（2px / 5px / 8px，定义于 `src/styles/global.css`），黑底反白面板与错位层级；允许 ±0.5deg 的面板/卡片轻微倾斜、错落与压边叠层，避免整齐一致的卡片网格，但不要浮夸。
- **工具类**：`.halftone`、`.halftone-light`（低透明度网点点缀）、`.paper-grain`（全页纸张颗粒，固定悬浮叠层）；展示字使用 `font-display`（Bangers，用于章节大号数字、60s、404、CONTENTS、Hi! 气泡等，它没有真正的小写字形，人名 `Viki` 用 `font-black` 保持大小写；中文标题在 zh 下用 `font-black`）。
- **无主题切换**：不要恢复深色模式或大号分段开关，仅保留 `lang-switch.tsx` 的小尺寸语言切换。
- **图标**：`@iconify/tailwind4`，类名形如 `icon-[ri--github-fill]`（集合与图标名用双连字符），依赖 `@iconify-json/{ri,mdi,ph}`。图标类名必须写成完整字面量，Tailwind 才能扫描生成。
- **交互与可访问性**：文本链接配对应图标（外链用 `arrow-right-up-line`），按钮需有清晰按钮样式，不使用 emoji 按钮；外链加 `target="_blank" rel="noopener noreferrer"`；根容器 `overflow-x-clip` 防止阴影和网点造成横向滚动；保留 `prefers-reduced-motion` 处理。

## 国际化与数据

- `src/i18n/index.tsx` 以 `zh` 为 key 来源，`en` 必须完整实现 `Record<TranslationKey, string>`；新增或修改界面文案时中英同步。现有文案保持原样。
- 浏览器 API 只在 `useEffect` 中读取（SSR 固定初始 `zh`），避免水合不一致；切换语言会更新 `<html lang>`、标题、description/keywords 与 OG / Twitter 元信息。404 通过 `titleKey="notFoundHtmlTitle"` 保持自己的标题。
- 站点链接统一在 `src/constants/index.ts` 的 `SITE_CONFIG`；头像、社交链接（GitHub / 邮箱 / RSS）与精选项目在 `src/config.ts`。项目星级与链接来自 [blog.viki.moe/about](https://blog.viki.moe/about)。

## Cloudflare 配置

- `cloudflare.config.ts`：`import { defineConfig } from 'cf/config'`，配置 `worker.name: 'viki-moe'`、`compatibilityDate`、`assets.notFoundHandling: '404-page'`。
- `astro.config.mjs`：`output: 'static'` + `@astrojs/cloudflare` 适配器（`cf build` 依赖它产出 Build Output），Vite 插件注册 `@tailwindcss/vite`。
- 404 路由：`src/pages/404.astro` → `404.html`，需与 `notFoundHandling` 保持一致。
- 不要引入 Wrangler 配置文件；本项目只使用 `cloudflare.config.ts`。

## 文档维护

修改结构、命令、部署方式或设计约定后，同步更新本文件与 `README.md`。
