# Friend Page

<p align="center">
  <strong>为知己而作 · 记录你们一起走过的每一段水路</strong><br>
  <sub>相识时光 · 里程碑故事 · 纪念日倒计时 · 一键生成纪念卡</sub>
</p>

<p align="center">
  <a href="https://github.com/yimu-tcy/friend-page/stargazers">
    <img src="https://img.shields.io/github/stars/yimu-tcy/friend-page?style=social" alt="GitHub stars">
  </a>
  <a href="https://github.com/yimu-tcy/friend-page/network/members">
    <img src="https://img.shields.io/github/forks/yimu-tcy/friend-page?style=social" alt="GitHub forks">
  </a>
</p>

<p align="center">
  <a href="https://github.com/yimu-tcy/friend-page/releases">
    <img src="https://img.shields.io/github/v/release/yimu-tcy/friend-page?include_prereleases" alt="Release">
  </a>
  <a href="https://github.com/yimu-tcy/friend-page/issues">
    <img src="https://img.shields.io/github/issues/yimu-tcy/friend-page" alt="Issues">
  </a>
  <a href="https://github.com/yimu-tcy/friend-page/actions/workflows/deploy.yml">
    <img src="https://github.com/yimu-tcy/friend-page/actions/workflows/deploy.yml/badge.svg" alt="Build">
  </a>
  <img src="https://img.shields.io/github/license/yimu-tcy/friend-page" alt="License">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-5.x-FF5D01?logo=astro" alt="Astro">
  <img src="https://img.shields.io/badge/Tailwind-4.x-06B6D4?logo=tailwindcss" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript" alt="TypeScript">
</p>

---

> 第一次使用？先读 [完整使用教程](./docs/guide.md)：环境准备 → 改内容 → 加信笺 → 部署上线。

## 设计基调

整站是一块会呼吸的水域：深海蓝打底，波光青作高光，深色模式像夜里的海面，浅色模式像被日光照透的浅滩。

- **配色**：`--aqua` 主蓝、`--aqua-light` 天光、`--spray` 浪花高光，深色底 `#05101f`，浅色底 `#f3fbff`
- **开场**：一滴水沿着轮廓被画出，再缓缓晕开
- **交互**：点击页面泛起涟漪，背景有气泡持续上浮，时间线末端是一朵浪
- **纪念日**：临近的日子会有波光呼吸效果的边框，当天有全屏庆祝彩蛋
- **纪念卡**：竖版 3:4，蓝调渐变 + 水滴分隔，适合朋友圈与聊天窗口
- **信笺**：信纸质感阅读层，左边信件照片、右边正文与朗读播放器，支持翻页与拖动进度

## 预览

<p align="center">
  <img src="./public/og.png" alt="Friend Page Preview" width="80%">
</p>

---

## 30秒部署你的专属页面

### 方式一：GitHub Pages（推荐）

```bash
# 1. Fork 本仓库
# 2. 设置 Secrets：Settings → Secrets → Actions → New secret
#    Name: FRIEND_CONFIG_JSON
#    Value: {"nameA":"你的名字","nameB":"TA的名字","meetDate":"2016-09-01"}
# 3. 等待自动部署完成
```

### 方式二：Vercel / Netlify / Cloudflare

```bash
# 克隆项目
git clone https://github.com/yimu-tcy/friend-page.git
cd friend-page
npm install

# 配置并构建
VITE_FRIEND_CONFIG_JSON='{"nameA":"你的名字","nameB":"TA的名字","meetDate":"2016-09-01"}' npm run build

# 部署到任意平台
npx vercel --prod          # Vercel
npx netlify deploy --prod  # Netlify
npx wrangler pages deploy dist  # Cloudflare
```

访问 `http://localhost:4321` 本地预览。

---

## 核心功能

| 功能 | 描述 |
|------|------|
| **今日摘要** | 首屏展示最近纪念日与常用入口 |
| **同行时光** | 实时显示相识、结伴的年、天、时、分、秒 |
| **里程碑时间线** | 横向时间轴展示重要节点与故事 |
| **纪念日倒计时** | 临近提醒 + 当天全屏庆祝彩蛋 |
| **纪念卡生成** | 一键生成适合分享的竖版纪念卡 |
| **信笺** | 旧信照片 + 正文 + 朗读音频，展开成一张可翻页的信纸 |
| **照片墙** | 大图预览、左右滑动浏览 |
| **背景音乐** | 自定义歌单，支持多种播放模式 |
| **主题切换** | 深色/浅色/跟随系统 |
| **多端适配** | 手机、平板、电脑都能舒适浏览 |
| **国际化** | 支持中文和英文 |
| **页面加密** | 可选暗号保护，适合私密分享 |
| **彩蛋** | 连点水波、双击首屏、长按标题都可以唤出秘密文案 |

---

## 快速配置

最小配置示例：

```json
{
  "nameA": "你的名字",
  "nameB": "TA的名字",
  "meetDate": "2016-09-01",
  "friendDate": "2017-06-18",
  "milestones": [
    {"date": "2016-09-01", "label": "初次相识", "icon": "💧", "story": "在图书馆同时伸手去够同一本书。"}
  ],
  "quotes": ["海内存知己，天涯若比邻"],
  "secretMessage": "谢谢你在，愿我们的友情像海一样长。"
}
```

信件素材放在 `public/letters/`，在 `letters` 里引用即可：

```json
{
  "letters": [
    {
      "title": "写给你的第一封信",
      "date": "2016-10-09",
      "from": "小汐",
      "to": "阿澄",
      "summary": "那天在图书馆，你替我占了靠窗的位置。",
      "text": "第一段……\n\n第二段……",
      "images": [{"src": "/letters/letter-1.jpg", "alt": "手写信第一页"}],
      "audio": {"src": "/letters/letter-1.mp3", "title": "小汐读给你听"}
    }
  ]
}
```

完整配置项请参考 [CONFIG.md](./CONFIG.md) 和 [config.example.json](./config.example.json)。

> 字段约定：`nameA` / `nameB` 是两位好友的称呼，`meetDate` 是相识日，`friendDate` 是成为挚友（或约定结伴）的日子。两者都会用于「同行时光」计时与纪念卡底部数据。

---

## 部署指南

### GitHub Pages

从零部署（含仓库名选择、Secret 配置、自定义域名、排错）见 [GitHub Pages 部署指南](./docs/deploy-github-pages.md)。

1. Fork 本仓库
2. **Settings** → **Pages** → Source 选择 **GitHub Actions**
3. **Settings** → **Secrets** → **Actions** → 添加 `FRIEND_CONFIG_JSON`

### Cloudflare Pages

| 配置项 | 值 |
|--------|-----|
| Build command | `npm run build` |
| Build output | `dist` |
| Environment | `NODE_VERSION=22` |

### Vercel

| 配置项 | 值 |
|--------|-----|
| Framework | Astro |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### Netlify

| 配置项 | 值 |
|--------|-----|
| Build command | `npm run build` |
| Publish directory | `dist` |

---

## 常见问题

<details>
<summary><strong>音乐无法自动播放？</strong></summary>
大多数浏览器禁止音频自动播放，需用户首次交互后才能播放。设置 `music.autoPlay: false` 让用户手动点击。
</details>

<details>
<summary><strong>如何更换字体？</strong></summary>

在 `src/layouts/BaseLayout.astro` 中修改 Google Fonts 链接，并在 CSS 中调整 `font-family`。
</details>

<details>
<summary><strong>如何关闭某个区块？</strong></summary>

通过 `sections` 配置关闭，例如：`{"sections":{"photoWall":false}}`。
</details>

<details>
<summary><strong>想换成别的配色？</strong></summary>

主题变量集中在 `src/styles/base.css` 的 `:root`（主色）与 `src/styles/components.css` 顶部（组件色）。改 `--aqua`、`--aqua-light`、`--aqua-deep`、`--spray` 四组即可整体换肤；纪念卡的配色在 `src/components/Share.astro` 的 `memorialCardPalette` 中单独维护。
</details>

<details>
<summary><strong>怎么加一封旧信？</strong></summary>

1. 把信件照片、朗读录音放进 `public/letters/`；
2. 在配置的 `letters` 数组里加一条：`title`、`text`、`images`、`audio` 按需填写，`date` / `from` / `to` 可选；
3. 重新构建部署。

图片建议用 jpg/png/webp，音频用 mp3/m4a/ogg；正文中的换行会保留，空行分段。没有音频的信件不会显示播放器。
</details>

<details>
<summary><strong>构建后样式异常？</strong></summary>

确保 `astro.config.mjs` 中的 `site` 与配置里的 `siteUrl` 一致。
</details>

---

## 开发指南

### 环境要求

- Node.js 18+（推荐 22）
- npm / pnpm / yarn

### 本地开发

```bash
npm install     # 安装依赖
npm run dev     # 启动开发服务器
npm run build   # 构建生产版本
npm run preview # 预览构建结果
npm run test    # 运行测试
```

### 目录结构

```
friend-page/
├── src/
│   ├── config/          # 配置模块
│   ├── i18n/            # 国际化
│   ├── components/      # Astro 组件
│   ├── scripts/         # 前端脚本
│   ├── styles/          # 样式文件
│   └── pages/           # 页面路由
├── public/
│   └── letters/         # 信件照片与朗读音频
├── config.example.json  # 配置示例
└── CONFIG.md            # 配置文档
```

### 技术栈

- [Astro](https://astro.build) 5.x - 静态站点生成
- [TypeScript](https://www.typescriptlang.org) - 类型安全
- [Tailwind CSS](https://tailwindcss.com) v4 - 原子化 CSS
- Google Fonts - Dancing Script / Ma Shan Zheng / Noto Sans SC

### 国际化

项目支持中文（`zh-CN`）和英文（`en-US`），通过 `siteLocale` 配置切换。

**新增语言步骤：**

1. 在 `src/i18n/locales.ts` 添加语言标识符
2. 在 `src/i18n/messages/` 创建消息文件（如 `ja-JP.ts`）
3. 在 `astro.config.mjs` 的 `i18n.locales` 添加新语言
4. 更新 `src/i18n/utils.ts` 中的 `MESSAGES_MAP`

### 缓存策略

项目针对静态资源优化了缓存策略：

| 资源类型 | 缓存策略 |
|----------|----------|
| HTML 页面 | `max-age=0, must-revalidate` |
| 指纹资源 `/_astro/*` | `max-age=31536000, immutable` |
| 非指纹媒体 | `max-age=604800, must-revalidate` |

- **Vercel**: 使用 `vercel.json` 配置
- **Cloudflare Pages**: 使用 `public/_headers` 配置

---

## 贡献

欢迎提交 Issue 和 Pull Request！

```bash
# 开发流程
git checkout -b feature/amazing-feature
git commit -m "feat: add amazing feature"
git push origin feature/amazing-feature
# 提交 Pull Request
```

提交规范：`feat` / `fix` / `docs` / `style` / `refactor` / `perf` / `test` / `chore`

---

## 许可证

[GNU Affero General Public License v3.0](LICENSE)

---

## 致谢

- [Astro](https://astro.build) - 现代静态站点框架
- [Tailwind CSS](https://tailwindcss.com) - 原子化 CSS 框架
- [Google Fonts](https://fonts.google.com) - 优质字体服务

---

<p align="center">
  <a href="https://api.star-history.com/svg?repos=yimu-tcy/friend-page&type=Date">
    <img src="https://api.star-history.com/svg?repos=yimu-tcy/friend-page&type=Date" alt="Star History" width="80%">
  </a>
</p>

<p align="center">
  如果这个项目对你有帮助，请给一个 ⭐️ 支持一下！
</p>
