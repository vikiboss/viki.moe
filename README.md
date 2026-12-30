# viki.moe

Viki 的个人主页 —— 黑白印刷风个人站。全站黑白灰、零圆角，只有头像保留彩色；以克制的分镜拼贴与纸张颗粒质感呈现，内容区最大宽度 1080px。

## 特性

- **插画与头像**：首页封面用成都屋顶的三只猫，生活章节用书桌场景。两幅黑白插画位于 `public/chengdu.webp` 和 `public/desk.webp`。小于 900px 时封面插画移到简介下方。原头像已保存为 `public/avatar.png`，替换时同步检查社交分享图片尺寸。
- **Astro 7 + React 19**：静态输出，交互组件按岛水合
- **Tailwind CSS 4**：自定义 `ink / paper / mist / graphite / ash` 色板与硬阴影 token
- **印刷式版面**：3px 墨线面板、硬投影、低透明度网点与全页纸张颗粒，错落分格与轻微倾斜，全部方角
- **首页内容**：封面 → 自述（角色档案）→ 生活（玩家 / 铲屎官 / 在路上 / 耳机常驻）→ 精选开源项目 → 联系方式；多处入口通往 [博客](https://blog.viki.moe) 与 [GitHub](https://github.com/vikiboss)
- **中英双语**：右上角小尺寸语言切换，记忆偏好并同步更新 `<html lang>`、标题与 OG / Twitter 元信息
- **细节**：自定义 404、错误边界、SEO 元信息、`prefers-reduced-motion` 支持

## 技术栈

| 用途 | 选型 |
| --- | --- |
| 框架 | [Astro 7](https://astro.build/) + [React 19](https://react.dev/) |
| 样式 | [Tailwind CSS 4](https://tailwindcss.com/) |
| 图标 | [@iconify/tailwind4](https://iconify.design/)（Remix / Phosphor / Material Design Icons） |
| 字体 | Bangers（仅标题展示字） |
| 语言 | TypeScript |
| 部署 | Cloudflare CLI（`cf`） |

## 本地开发

```bash
pnpm install
pnpm dev          # 启动开发服务器
pnpm build        # 生成 Build Output 到 .cloudflare/output
pnpm preview      # 本地预览构建结果
pnpm type-check   # astro check 类型检查
```

## 部署到 Cloudflare

项目使用最新 Cloudflare CLI `cf`，配置见 [`cloudflare.config.ts`](./cloudflare.config.ts)。

```bash
pnpm exec cf auth login   # 首次使用先登录
pnpm cf:build             # 等价于 cf build，产物在 .cloudflare/output
pnpm deploy               # 等价于 cf deploy（自动构建并部署）
pnpm exec cf deploy --dry-run  # 只构建和校验，不上传
```

`src/pages/404.astro` 会生成 `404.html`，与 `assets.notFoundHandling: '404-page'` 对应；`@astrojs/cloudflare` 适配器负责生成 `cf` 所需的 Build Output（静态资源位于 `.cloudflare/output/v1/workers/default/assets`，`dist/` 为空）。

## 目录结构

```
src/
├── pages/            # index.astro / 404.astro
├── layouts/Layout.astro  # HTML head、SEO、全局样式与字体
├── styles/global.css     # Tailwind 入口、主题 token、网点/纸张颗粒工具类与首页版式
├── components/
│   ├── home.tsx          # 首页版面（页眉目录 / 插画封面 / 自述 / 生活 / 项目 / 联系）
│   ├── lang-switch.tsx   # 小尺寸中英切换
│   ├── not-found.tsx     # 404 页
│   ├── error-boundary.tsx
│   └── error-fallback.tsx
├── i18n/index.tsx    # 文案、语言检测、SSR 安全 Provider 与 meta 同步
├── config.ts         # 头像、社交链接、精选项目数据
├── constants/index.ts    # 站点链接与存储 key
└── types/index.ts
```

## License

MIT
