# 用 GitHub Pages 免费部署

> 目标：把 `friend-page` 发布到 `https://<你的用户名>.github.io/`，以后改内容只需更新 Secret 或重新推送。
>
> 全程免费（公开仓库），不需要服务器。

---

## 0. 先做一个选择：仓库名决定访问地址

页面里的图片、音频、图标都用**绝对路径**（`/letters/...`、`/og.png`）。所以：

| 方案 | 仓库名 | 访问地址 | 是否开箱可用 |
| --- | --- | --- | --- |
| ✅ 用户根站点（推荐） | `<你的用户名>.github.io` | `https://<你的用户名>.github.io/` | 是，零改动 |
| ⚠️ 项目站点 | 任意，如 `friend-page` | `https://<你的用户名>.github.io/friend-page/` | 否，绝对路径会 404 |
| ✅ 项目站点 + 自定义域名 | 任意 | `https://你的域名/` | 是 |

**结论**：如果 `<你的用户名>.github.io` 还没被占用，就用它做仓库名。

- 如果它已经被你的个人主页占用：用项目站点 + 自定义域名（见第 8 节），或者直接用 Vercel（免费，`xxx.vercel.app` 是根路径，零改动）。
- 想强行用项目站点且不用域名：需要给项目加 `base` 并把所有绝对资源路径改掉，属于额外开发工作。

下文以「根站点」为主路径。

---

## 1. 本地准备

### 1.1 设置 Git 身份

当前仓库还没有配置提交者信息，先设一次（把名字、邮箱换成你的）：

```bash
git config user.name "你的名字"
git config user.email "你的邮箱@example.com"
```

想全局生效就加 `--global`。

### 1.2 确认私密配置不会被提交

`config.local.json` 已在 `.gitignore` 里，不会被 `git add` 收进去。检查一下：

```bash
git check-ignore -v config.local.json
# 应输出: .gitignore:...:config.local.json
```

> 为什么不在仓库里放配置：配置里有你们的名字、日期，以后可能还有密码。仓库是公开的，配置改由 GitHub Actions Secret 注入。

### 1.3 把 `siteUrl` 改成最终地址

打开 `config.local.json`，把第一行的占位地址改掉：

```json
{
  "siteUrl": "https://你的用户名.github.io"
}
```

这个值用于 canonical、分享封面（OG）和站点地图；不填对也能看，但分享出来的链接/封面会不对。

同时把 `astro.config.mjs` 里的 `site` 改成同一个地址（sitemap 会用到）：

```js
export default defineConfig({
  site: 'https://你的用户名.github.io',
  // ...
});
```

如果在意 `public/robots.txt` 里的 `Sitemap:` 地址，也一并改成新域名。

### 1.4 本地自检

```bash
npm run build     # 应成功，dist/ 生成
npm run preview   # 打开提示的地址，确认信笺、照片、计时都正常
```

---

## 2. 在 GitHub 创建仓库

1. 打开 <https://github.com/new>；
2. **Repository name** 填 `<你的用户名>.github.io`（把用户名换成你的，全部小写）；
3. 选 **Public**（免费版 Pages 只支持公开仓库）；
4. **不要**勾选 “Add a README file / Add .gitignore / Choose a license”，保持空仓库；
5. Create repository。

创建后页面上会显示仓库地址，例如：

```
git@github.com:yourname/yourname.github.io.git
https://github.com/yourname/yourname.github.io.git
```

---

## 3. 关联远端并推送

当前项目的远端还是上游仓库（`funnyzak/love-page`），需要改成你自己的：

```bash
# 用 SSH（推荐，已配置过 SSH key）
git remote set-url origin git@github.com:你的用户名/你的用户名.github.io.git

# 或者用 HTTPS（会要求输入用户名 + Personal Access Token）
git remote set-url origin https://github.com/你的用户名/你的用户名.github.io.git

# 确认
git remote -v
```

提交并推送：

```bash
git add -A
git commit -m "feat: 友情页 + 信笺板块，准备部署"
git push -u origin main
```

> 如果提示 `main` 不存在或远端有内容：确认 GitHub 仓库是空的；如果远端默认分支不是 `main`，到仓库 Settings → Branches 改默认分支为 `main`，或者执行 `git push -u origin main:main`。

推送内容大约 3MB（代码 + 压缩后的信件图片/音频），速度很快。

---

## 4. 开启 GitHub Pages

1. 仓库页面 → **Settings** → 左侧 **Pages**；
2. **Build and deployment** → **Source** 选择 **GitHub Actions**（不要选 “Deploy from a branch”）；
3. 不需要手动选主题。

项目里已经有 `.github/workflows/deploy.yml`，会在 push 到 `main` 时自动构建并发布。

---

## 5. 配置内容 Secret（关键）

### 5.1 生成单行 JSON

GitHub Secret 建议用单行 JSON，避免换行问题：

```bash
# 需要 jq；没有的话用下面的 python 命令
jq -c . config.local.json

# 或者
python3 -c "import json;print(json.dumps(json.load(open('config.local.json')),ensure_ascii=False,separators=(',',':')))"
```

把输出的**一整行**复制到剪贴板（终端里选中复制即可）。

### 5.2 添加到仓库

1. 仓库 → **Settings** → **Secrets and variables** → **Actions**；
2. **New repository secret**；
3. Name 填：`FRIEND_CONFIG_JSON`（必须一模一样）；
4. Secret 粘贴刚才那一整行 JSON；
5. **Add secret**。

> 注意：workflow 读取的是 `secrets.FRIEND_CONFIG_JSON`，不是 `VITE_FRIEND_CONFIG_JSON`。名字写错会退回默认示例内容。

---

## 6. 触发并检查部署

推送时已经自动触发过一次。如果那次构建发生在配置 Secret 之前，重新跑一次：

1. 仓库 → **Actions** → 左侧 **Deploy to GitHub Pages**；
2. 右上角 **Run workflow** → 选 `main` → **Run workflow**；
3. 点进运行记录，在 **build** 里确认：
   - `Check config secret` 输出「已读取 FRIEND_CONFIG_JSON（xxxx 字符）」；
   - `npm run build` 成功；
4. **deploy** 成功后会显示站点地址：`https://你的用户名.github.io/`。

打开地址检查：

- [ ] 首屏名字、日期是你们的（不是阿澄/小汐）
- [ ] 信笺卡片出现，点开能看到信纸照片
- [ ] 朗读音频能播放（加载 2MB 左右）
- [ ] 生成纪念卡、下载正常
- [ ] 浏览器控制台无 404 / 报错

---

## 7. 以后怎么更新内容

内容只有两种更新方式：

### 只改配置（名字、日期、文案、信件路径等）

1. 改本地 `config.local.json`；
2. 重新生成单行 JSON 并**更新 Secret**（Settings → Secrets → `FRIEND_CONFIG_JSON` → Update）；
3. 到 Actions 手动 **Run workflow**（或随便推一个空提交触发）。

> Secret 更新不会自动触发部署，必须手动跑一次 workflow。

### 改代码或素材

```bash
git add -A
git commit -m "docs: 更新信件素材"
git push
```

push 会自动触发构建部署。

---

## 8. 绑定自定义域名（可选）

想用 `love.example.com` 这类地址：

1. 在 DNS 服务商添加记录：
   - 根域名：`A` 记录指向 `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`；
   - 或子域名：`CNAME` 指向 `你的用户名.github.io`。
2. 在仓库 `public/` 下新建 `CNAME`，内容只有一行域名：

   ```
   love.example.com
   ```

3. 提交推送；
4. 仓库 **Settings → Pages → Custom domain** 填同一个域名，保存；
5. 等 DNS 生效后勾选 **Enforce HTTPS**（证书签发可能要几分钟到几小时）；
6. 把 `config.local.json` 的 `siteUrl` 改成 `https://love.example.com`，更新 Secret 并重新部署。

---

## 9. 常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| Actions 报 `Get Pages site failed` / `Not Found` | Pages 没开或 Source 不是 GitHub Actions | Settings → Pages → Source 选 GitHub Actions |
| 部署成功但页面是阿澄/小汐 | Secret 没配、名字拼错、或构建在配 Secret 之前 | 检查 Secret 名称，重新 Run workflow |
| 打开是 404 | 仓库不是 `<用户名>.github.io`，或 Pages 还没发布完 | 等 Actions 完成；确认访问地址 |
| 页面能开但样式/图片全丢 | 部署在 `/<仓库名>/` 子路径 | 改用根站点或自定义域名 |
| 图片 404 | 路径大小写、文件没提交 | `git ls-files public/letters` 检查，确认引用是 `/letters/letter-1.jpg` |
| 音频要等很久 | 音频文件太大 | 压到 mp3 64–96kbps，单条 <5MB |
| 推送被拒（rejected） | 远端有你本地没有的提交（比如建仓库时勾了 README） | `git pull --rebase origin main` 后再 push |
| 私有仓库没有 Pages | 免费版不支持私有仓库 Pages | 把仓库改为 Public，或升级付费 |
| HTTPS 证书一直 Pending | DNS 未生效 | 等 24 小时；检查 CNAME/A 记录 |

---

## 10. 一次性检查清单

```
[ ] 仓库名 = <用户名>.github.io（或已配好自定义域名）
[ ] git config user.name / user.email 已设置
[ ] config.local.json 在 .gitignore 中（git check-ignore 验证）
[ ] siteUrl 改成最终地址
[ ] npm run build 本地通过
[ ] Settings → Pages → Source = GitHub Actions
[ ] Secret FRIEND_CONFIG_JSON 已添加且为单行 JSON
[ ] Actions 最近一次运行 build + deploy 均成功
[ ] 线上页面名字、信笺、朗读、纪念卡都正常
```
