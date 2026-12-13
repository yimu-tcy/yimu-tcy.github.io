# Friend Page 完整使用教程

> 从克隆到上线：本地跑起来 → 换成你们的资料 → 加信笺（图片 / 文字 / 朗读）→ 部署分享。

这套页面适合这样的场景：两个人（或一群朋友）的纪念站点，用来记录相识、结伴、一起看过的海、写过的信。所有内容都是静态文件，不需要服务器和数据库，部署在 GitHub Pages、Vercel、Netlify、Cloudflare Pages 都可以。

---

## 目录

1. [先理解三件事](#1-先理解三件事)
2. [准备环境](#2-准备环境)
3. [本地跑起来](#3-本地跑起来)
4. [把内容换成你们的](#4-把内容换成你们的)
5. [加一封旧信（图片 + 文字 + 朗读）](#5-加一封旧信图片--文字--朗读)
6. [照片墙、音乐、纪念卡与彩蛋](#6-照片墙音乐纪念卡与彩蛋)
7. [主题与视觉定制](#7-主题与视觉定制)
8. [隐私与密码](#8-隐私与密码)
9. [部署上线](#9-部署上线)
10. [日常维护](#10-日常维护)
11. [排错手册](#11-排错手册)
12. [配置速查表](#12-配置速查表)
13. [文件地图](#13-文件地图)

---

## 1. 先理解三件事

**① 内容 = 默认配置 + 你的覆盖补丁。**

默认内容在 `src/config/defaults.ts`；你可以直接改它，也可以写一份自己的 JSON，通过环境变量 `VITE_FRIEND_CONFIG_JSON` 覆盖。合并规则是「对象深合并、数组整段替换」，见 [第 4.7 节](#47-合并规则很重要)。

**② 图片、音频都放 `public/`，用 `/xxx` 引用。**

`public/` 里的文件会被原样发布到网站根目录。比如 `public/letters/letter-1.jpg` 对应配置里的 `/letters/letter-1.jpg`。信笺素材统一放在 `public/letters/`。

**③ 没有后端，所有功能都在浏览器里完成。**

计时、纪念日倒计时、纪念卡生成（Canvas）、密码拦截、音乐播放、信件阅读都是前端实现。密码只是访问门槛，不是真正的安全认证。

---

## 2. 准备环境

| 工具 | 要求 | 说明 |
| --- | --- | --- |
| Node.js | 22 LTS 或更高 | 构建用 Astro 5；测试用 Node 原生 TS 支持 |
| npm | 10+ | 随 Node 安装 |
| 编辑器 | 任意 | VS Code / Cursor / WebStorm 均可 |
| Git | 可选 | 部署到 GitHub Pages 时需要 |

检查版本：

```bash
node -v   # 建议 v22.x 或更高
npm -v
```

---

## 3. 本地跑起来

```bash
cd friend-page
npm install
npm run dev
```

打开终端提示的地址（默认 <http://localhost:4321>）。首次构建会加载字体，稍等一两秒。

常用命令：

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器，改代码自动刷新 |
| `npm run build` | 生产构建，输出到 `dist/` |
| `npm run preview` | 本地预览 `dist/` 构建结果 |
| `npm run test` | 运行配置模型的单元测试 |
| `npx tsc --noEmit` | TypeScript 类型检查 |
| `npm ci` | CI 环境下的干净安装 |

> 如果构建时报 `ENOENT ... /root/.config/astro` 之类，说明运行环境不允许写家目录，可加 `ASTRO_TELEMETRY_DISABLED=1` 前缀再跑。

---

## 4. 把内容换成你们的

### 4.1 两种改法

**改法 A：直接改默认配置**（最直接，改动会进入 Git）

编辑 `src/config/defaults.ts` 里的 `DEFAULT_CONFIG`，保存后 `npm run dev` 即可看到效果。

**改法 B：自己的 JSON + 环境变量**（推荐）

1. 复制一份示例：

   ```bash
   cp config.example.json config.local.json
   ```

2. 在项目根目录新建 `.env.local`（已被 `.gitignore` 忽略）：

   ```bash
   VITE_FRIEND_CONFIG_JSON=./config.local.json
   ```

3. 之后只改 `config.local.json`，重启 `npm run dev` 或重新构建。

也可以临时用命令行覆盖：

```bash
VITE_FRIEND_CONFIG_JSON='{"nameA":"阿澄","nameB":"小汐"}' npm run build
```

> 路径可以是绝对路径，也可以是相对项目根目录的路径；值也可以直接是 JSON 字符串（单行）。

### 4.2 最小配置

```json
{
  "nameA": "阿澄",
  "nameB": "小汐",
  "meetDate": "2016-09-01",
  "friendDate": "2017-06-18"
}
```

只写这几项也能跑，其余内容会沿用默认值（包括示例信件，见 4.7）。

### 4.3 名字与日期

| 字段 | 说明 | 示例 |
| --- | --- | --- |
| `nameA` / `nameB` | 两个人的称呼，显示在首屏与纪念卡 | `"阿澄"` / `"小汐"` |
| `meetDate` | 相识日，用于「相识时光」计时与底部数据 | `"2016-09-01"` |
| `friendDate` | 成为挚友 / 约定结伴的日子 | `"2017-06-18"` |

日期统一用 `YYYY-MM-DD`，不要写中文或斜杠。

### 4.4 里程碑时间线

```json
{
  "milestones": [
    { "date": "2016-09-01", "label": "初次相识", "icon": "💧", "story": "在图书馆同时伸手去够同一本书。" },
    { "date": "2017-06-18", "label": "成为挚友", "icon": "🌊", "story": "一场从傍晚聊到天亮的通宵。" }
  ]
}
```

- 数组会**整段替换**默认的 5 条，所以要么全写，要么不写。
- 移动端到 6 条、桌面端到 8 条会自动变成横向滚动时间线。
- 点节点会弹出 `story`，没有 `story` 的节点只展示标签。

### 4.5 语录与主文案

```json
{
  "quotes": ["海内存知己，天涯若比邻", "君子之交淡如水，清而长流"],
  "motto": "山河不足重，重在遇知己",
  "secretMessage": "谢谢你在，愿我们的友情像海。"
}
```

- 首屏主文案：先取 `motto`，没有就用 `quotes[0]`。
- `quotes` 会在首屏每 10 秒轮换一次。
- `secretMessage` 是彩蛋文案（双击首屏、连点 5 次水波、长按 2 秒触发）。

### 4.6 数字、心愿、计时器、纪念日

```json
{
  "statsMode": "hybrid",
  "stats": [
    { "label": "一起看过的海", "value": 6, "icon": "🌊" },
    { "label": "共同爱好", "value": 9, "icon": "🎧" }
  ],
  "wishes": [
    { "text": "一起去看一次极光", "done": false },
    { "text": "每年至少看一次海", "done": true }
  ],
  "timers": [
    { "label": "相识时光", "icon": "💧", "date": "2016-09-01" },
    { "label": "结伴时光", "icon": "🌊", "date": "2017-06-18" }
  ],
  "anniversaries": [
    {
      "label": "相识纪念日",
      "icon": "💧",
      "date": "2016-09-01",
      "easterEggTemplates": {
        "soon": "💧 还有 {gap} 天就是{displayLabel}",
        "today": "💧 今天是我们的{displayLabel}",
        "celebrate": "{displayLabel}快乐"
      }
    }
  ]
}
```

- `statsMode`：`auto` 全自动算（天数、里程碑数、照片数、心愿完成率）、`manual` 只显示你写的 `stats`、`hybrid` 手动优先 + 自动补齐。
- `timers` 不写时默认「相识时光 + 结伴时光」。
- `anniversaries` 不写时默认「相识纪念日 + 结伴纪念日」；`anniversaryCountdownThreshold` 控制提前多少天进入「临近」高亮（默认 10 天，设 0 关闭）。

### 4.7 合并规则（很重要）

配置文件是「覆盖补丁」，不是完整配置：

- **对象**：递归合并。只写 `nameA` 不影响其它字段。
- **数组**：整段替换。写了 `milestones` 就不会保留默认 5 条。
- **`null` / `undefined`**：忽略。
- **不写** `letters`：会使用默认的 2 封示例信件。

所以：想完全清空示例信件，显式写 `"letters": []`。

---

## 5. 加一封旧信（图片 + 文字 + 朗读）

「信笺」板块会显示在「我们的故事」和「纪念日」之间。每封信 = 照片 + 正文 + 可选朗读音频。

### 5.1 准备素材

**信件照片**

- 用手机拍摄时尽量正对信纸、光线均匀，或直接用扫描件。
- 长边 1600–2000px、JPG 质量 80 足够；单张建议小于 1MB。
- 多页按顺序命名，例如 `2016-10-09-p1.jpg`、`2016-10-09-p2.jpg`。

**朗读音频**

- 用手机「语音备忘录」录完，导出为 m4a 或 mp3。
- 建议 mp3、单声道、64–96kbps，5 分钟以内；单条小于 5MB。
- 有 ffmpeg 的话可以顺手压缩：

```bash
ffmpeg -i recording.m4a -ac 1 -b:a 64k letter-1.mp3
```

**文件命名**

统一放在 `public/letters/`，文件名只用英文、数字、连字符，避免空格和中文（URL 里更容易出错）：

```
public/letters/
├── 2016-10-09-p1.jpg
├── 2016-10-09-p2.jpg
├── 2016-10-09-reading.mp3
└── 2018-07-24-postcard.jpg
```

### 5.2 写进配置

在配置（`config.local.json` 或 `src/config/defaults.ts`）里加 `letters`：

```json
{
  "letters": [
    {
      "title": "写给你的第一封信",
      "date": "2016-10-09",
      "from": "小汐",
      "to": "阿澄",
      "summary": "那天在图书馆，你替我占了靠窗的位置。",
      "text": "那天在图书馆，你替我占了靠窗的位置。\n阳光落在书页上，我忽然觉得，原来有人等我，是这样一件安静的事。\n\n后来我们走过很多地方，看过很多次海。\n\n谢谢你，一直都在。",
      "images": [
        { "src": "/letters/2016-10-09-p1.jpg", "alt": "手写信第一页" },
        { "src": "/letters/2016-10-09-p2.jpg", "alt": "手写信第二页" }
      ],
      "audio": {
        "src": "/letters/2016-10-09-reading.mp3",
        "title": "小汐读给你听"
      }
    }
  ]
}
```

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 信件标题 |
| `date` | 否 | 写信日期，显示为 `2016.10.09` |
| `from` / `to` | 否 | 署名与收信人，显示为「小汐 写给 阿澄」 |
| `summary` | 否 | 列表卡片摘要；不填取正文开头 |
| `text` | 否 | 正文，`\n` 换行、`\n\n` 空行分段 |
| `images` | 否 | 信件照片数组，`src` 必填、`alt` 可选 |
| `audio` | 否 | 朗读音频，`src` 必填、`title` 可选 |

`text`、`images`、`audio` 至少要有一项，否则这封信会被忽略。

### 5.3 验证

```bash
npm run dev
```

1. 页面滚到「信笺」，应该看到新卡片；
2. 点开：左边翻照片、右边看正文；
3. 有音频时点播放键，应能听到朗读，进度条可点击跳转；
4. 打开浏览器开发者工具 Network，确认没有 404。

### 5.4 多封信、隐藏、删除示例

- **多封信**：`letters` 数组按顺序展示，两列网格自动排版。
- **隐藏整个板块**：`"sections": { "letters": false }`。
- **清空示例信**：`"letters": []`。
- **调整位置**：`"sectionOrder": ["todaySummary","stats","timers","timeline","anniversary","letters","wishes"]`。
- **不想用示例素材**：把 `public/letters/sample-*.png`、`sample-reading.mp3` 删掉即可（配置里不再引用就不会 404）。

### 5.5 信笺常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 图片空白 / 404 | 路径没以 `/letters/` 开头，或文件名大小写不一致 | 检查 `src` 与 `public/letters/` 实际文件名 |
| 朗读没声音 | 格式浏览器不支持，或文件 404 | 换 mp3 / m4a；Network 看请求状态 |
| 文字挤成一段 | JSON 里写的是空格而不是 `\n` | 用 `\n` 表示换行、`\n\n` 表示分段 |
| 卡片不出现 | 没有 `title`，或 `text/images/audio` 全空 | 至少给标题 + 一项内容 |
| 点开没有播放器 | 这封信没配 `audio` | 正常行为，按需添加 |

---

## 6. 照片墙、音乐、纪念卡与彩蛋

### 6.1 照片墙

```json
{
  "photos": [
    { "url": "/photos/sea-1.jpg", "caption": "看海" },
    { "url": "https://example.com/photo.jpg", "caption": "远行" }
  ]
}
```

本地图片放 `public/photos/`，用 `/photos/xxx.jpg` 引用；也可以直接写外链。右下角相册按钮打开照片墙，支持大图左右切换和滑动。

### 6.2 背景音乐

1. 把音频放进 `public/music/`；
2. 打开开关并配置歌单：

```json
{
  "music": {
    "enabled": true,
    "autoPlay": false,
    "playMode": "sequence",
    "allowModeSwitch": true,
    "startPolicy": "first",
    "volume": 0.6,
    "rememberState": true,
    "smartShuffleWindow": 3,
    "tracks": [
      { "id": "sea-1", "src": "/music/sea-1.mp3", "title": "海边的风", "artist": "佚名" },
      { "id": "sea-2", "src": "/music/sea-2.mp3", "title": "夏夜", "artist": "佚名", "weight": 2 }
    ]
  }
}
```

浏览器普遍禁止自动播放，建议保持 `autoPlay: false` 让访客自己点。播放信件朗读时，背景音乐会自动暂停。

### 6.3 纪念卡

右下角上传按钮 / 各纪念日卡片右上角的分享按钮，会生成 3:4 竖版纪念卡（Canvas 绘制），可预览、下载。内容取自名字、主文案、最近纪念日、相识/结伴时长。

### 6.4 彩蛋

- 双击首屏任意位置；
- 连续点击标题中间的水波 `〰` 5 次；
- 首屏长按 2 秒。

都会弹出 `secretMessage`。纪念日当天进入页面还会有全屏庆祝彩蛋，提前 10 天内会有波光高亮。

---

## 7. 主题与视觉定制

### 7.1 配色

主题变量集中在两个文件：

- `src/styles/base.css` 的 `:root`：`--aqua`（主蓝）、`--aqua-light`、`--aqua-deep`、`--aqua-glow`、`--spray`、`--spray-soft`、`--spray-glow`；
- `src/styles/components.css` 顶部：按钮、面板、播放器、提示条等组件色。

想换一套颜色，至少改这四组：

```css
:root {
  --aqua: #4aa8ff;
  --aqua-light: #8fd3ff;
  --aqua-deep: #1f6feb;
  --spray: #9be8ff;
}
```

深色/浅色背景在 `src/styles/base.css` 的 `body` 与 `[data-theme='light'] body` 中；浏览器地址栏颜色在 `BaseLayout.astro` 的 `theme-color` 与 `manifest.webmanifest.ts` 里同步改。

### 7.2 字体

- 首屏拉丁手写体：`Dancing Script`（`.font-cursive`）；
- 中文标题/信纸：`Ma Shan Zheng`（`.font-hand`、`.letter-paper p`）；
- 正文字体栈在 `body` 的 `font-family`。

字体通过 `src/layouts/BaseLayout.astro` 里的 Google Fonts 链接加载。如果访问不了 Google，可下载字体文件放进 `public/fonts/`，用 `@font-face` 自托管。

### 7.3 纪念卡 / 信纸配色

- 纪念卡：`src/components/Share.astro` 里的 `memorialCardPalette`（深色、浅色两套）。
- 信纸：`src/styles/components.css` 的 `.letter-paper`（米色纸 + 横向纹理）。

### 7.4 默认主题

```json
{ "defaultTheme": "auto" }
```

可选 `dark` / `light` / `auto`；访客手动切换后会记住选择。

---

## 8. 隐私与密码

```json
{
  "privacy": { "privateMode": true, "noIndex": true },
  "passwordConfig": {
    "enabled": true,
    "password": "只有你们知道的暗号",
    "hint": "请输入我们的专属暗号",
    "successMessage": "欢迎回到我们的专属空间",
    "errorMessage": "暗号好像不太对哦",
    "bruteForceProtection": {
      "enabled": true,
      "freeAttempts": 5,
      "baseLockSeconds": 3,
      "maxLockSeconds": 120,
      "failureResetMinutes": 30
    }
  }
}
```

要点：

- 密码在**构建时**自动加密写入产物，但仍然是前端可见的校验值，只能挡人，不能当真正的鉴权。
- 支持 `?p=暗号` 链接自动解锁（成功后从地址栏清除），适合私发链接。
- 忘记密码：改配置重新部署；本机要清掉 `localStorage` 里的 `friend-page-local-store`。
- `noIndex: true` 会输出 `noindex, nofollow`；想让搜索引擎收录就改成 `false`。

---

## 9. 部署上线

### 9.0 先决定站点地址（很重要）

页面里的资源引用是**绝对路径**（`/letters/...`、`/og.png`、`/_astro/...`），因此：

- ✅ 推荐：自定义域名（如 `love.example.com`）或 GitHub 用户根站点（`用户名.github.io`）；
- ⚠️ 不推荐：项目子路径（`用户名.github.io/friend-page/`）——需要额外配置 `base` 并调整图片路径，容易 404。

确定地址后，把 `astro.config.mjs` 的 `site` 和配置里的 `siteUrl` 改成同一个域名。

### 9.1 GitHub Pages（推荐）

更完整的逐步操作（建仓库、推代码、配 Secret、自定义域名、排错）见 [GitHub Pages 部署指南](./deploy-github-pages.md)。

1. 把仓库推到 GitHub；
2. **Settings → Pages → Source** 选 **GitHub Actions**；
3. **Settings → Secrets and variables → Actions → New repository secret**：
   - Name：`FRIEND_CONFIG_JSON`
   - Value：你的配置 JSON（建议压成单行）

   压成单行的命令：

   ```bash
   jq -c . config.local.json
   # 或
   python3 -c "import json;print(json.dumps(json.load(open('config.local.json')),ensure_ascii=False,separators=(',',':')))"
   ```

4. push 到 `main`，Actions 会自动构建并发布；
5. 绑定域名：在 `public/CNAME` 里写一行域名，并在 Pages 设置里填 Custom domain。

> 没有配置 secret 时会使用默认配置（含示例信件），不要把这个状态当成上线完成。

### 9.2 Vercel

1. 导入仓库，Framework 选 Astro（通常自动识别）；
2. Build Command `npm run build`，Output Directory `dist`；
3. 环境变量加 `VITE_FRIEND_CONFIG_JSON`，值填 JSON 字符串或 `./config.local.json`（文件需一起提交）；
4. Deploy。

### 9.3 Netlify

- Build command：`npm run build`
- Publish directory：`dist`
- 环境变量同上：`VITE_FRIEND_CONFIG_JSON`

### 9.4 Cloudflare Pages

- Build command：`npm run build`
- Build output directory：`dist`
- 环境变量：`NODE_VERSION=22`、`VITE_FRIEND_CONFIG_JSON`

### 9.5 部署后检查清单

- [ ] 首屏名字、日期正确；
- [ ] 每个区块都能正常显示，控制台无报错；
- [ ] 信笺能打开、图片能翻页、朗读能播放；
- [ ] 生成纪念卡并下载成功；
- [ ] 分享链接的标题/封面（OG）正确；
- [ ] 需要密码时，未登录状态确实被拦住。

---

## 10. 日常维护

- **备份**：配置和素材就是全部内容。建议把 `config.local.json`、`public/letters/`、`public/photos/`、`public/music/` 单独备份一份。
- **更新依赖**：`npm outdated` 查看，`npm update` 谨慎升级 Astro 大版本；升级后跑 `npm run build`、`npm run test`、`npx tsc --noEmit`。
- **体积**：仓库主要增长来自图片和音频。单张图 < 1MB、单条音频 < 5MB 比较稳。
- **本地存储**：主题偏好、愿望勾选、访问次数存在浏览器本地，键前缀是 `friend-page-`。换域名/清缓存会重置，属正常现象。

---

## 11. 排错手册

| 现象 | 可能原因 | 处理 |
| --- | --- | --- |
| `Failed to parse VITE_FRIEND_CONFIG_JSON` | JSON 语法错、路径不存在、多了尾逗号 | 用 `jq . config.local.json` 校验 |
| 配置改了没生效 | 写在了错误层级 / 数组想增量合并 | 确认是覆盖补丁；数组一律整段替换 |
| 构建成功但页面 404 样式 | 部署在子路径、`site`/`siteUrl` 不一致 | 用根域名部署，或配置 `base` 并统一路径 |
| 图片不显示 | 少了开头的 `/`、文件名大小写不符、文件没进 `public/` | 对照 Network 面板 404 的 URL |
| 朗读没有声音 | 音频格式不被浏览器支持、文件 404、静音 | 换 mp3、检查路径、确认设备音量 |
| 音乐不自动播放 | 浏览器自动播放策略 | 保持 `autoPlay: false`，让用户点击 |
| 密码一直不对 | 配置未重新构建、旧密文缓存 | 重新构建；清站点数据后重试 |
| 纪念日倒计时为 0 | 日期格式错误或就是今天 | 检查 `YYYY-MM-DD` |
| 信笺整块不见 | `sections.letters: false`、`letters: []`、条目缺标题或内容 | 逐项检查 |
| CI 构建失败 | 缺 secret、Node 版本过低 | 配 `FRIEND_CONFIG_JSON`，Node 22 |

---

## 12. 配置速查表

| 分类 | 字段 | 作用 |
| --- | --- | --- |
| 基础 | `nameA` / `nameB` | 两人称呼 |
| 基础 | `meetDate` / `friendDate` | 相识日 / 结伴日 |
| 基础 | `motto` / `quotes` | 主文案 / 轮换语录 |
| 基础 | `secretMessage` | 彩蛋文案 |
| 基础 | `siteLocale` / `defaultTheme` | 语言 / 默认主题 |
| 内容 | `milestones` | 时间线 |
| 内容 | `photos` | 照片墙 |
| 内容 | `stats` / `statsMode` | 数字卡片 |
| 内容 | `wishes` | 心愿清单 |
| 内容 | `timers` | 计时器 |
| 内容 | `anniversaries` | 纪念日 |
| 内容 | `letters` | 信笺（图 + 文 + 朗读） |
| 音乐 | `music.*` | 歌单、播放模式、音量 |
| 分享 | `shareTemplates` | 兼容字段，当前固定单一样式 |
| SEO | `siteUrl` / `siteName` / `seoDescription` / `siteImage` / `siteLogo` | 标题、描述、封面、图标 |
| SEO | `googleAnalyticsId` | GA 统计，留空关闭 |
| 隐私 | `privacy.*` / `passwordConfig.*` | noindex / 密码 |
| 布局 | `sections.*` / `sectionOrder` | 区块显隐与顺序 |
| 行为 | `anniversaryCountdownThreshold` / `anniversarySortOrder` | 临近天数 / 排序 |
| 行为 | `welcomeMessage` / `enableWelcomeMessage` / `loadingLabel` | 欢迎语 / 加载文案 |

完整字段说明见 [CONFIG.md](../CONFIG.md)。

---

## 13. 文件地图

```
friend-page/
├── public/
│   ├── letters/            # 信件照片与朗读音频（自己放）
│   ├── photos/             # 照片墙素材（自己放）
│   ├── music/              # 背景音乐（自己放）
│   ├── favicon.svg         # 站点图标
│   └── og.png              # 分享封面
├── src/
│   ├── config/             # 默认配置、类型、合并与解析
│   ├── config.ts           # 配置入口
│   ├── components/         # 页面组件（Hero、Timeline、Letters…）
│   ├── i18n/               # 中英文案
│   ├── scripts/            # 计时、彩蛋、纪念卡、密码等前端逻辑
│   ├── styles/             # 主题变量与组件样式
│   └── pages/              # 路由（/ 与 /en-us/）
├── tests/                  # 配置模型测试
├── config.example.json     # 中文示例配置
├── config.example.en-US.json
├── CONFIG.md               # 字段级配置文档
└── README.md
```

---

有任何一步卡住，优先看 [排错手册](#11-排错手册)；还不行就打开浏览器控制台看报错，再对照 Network 里的 404 找文件路径。
