# 小狗，出门了

这是一个 pnpm 工作区，网站是一个 React + TypeScript 单页应用（`apps/site`），构建到 GitHub Pages 域名的根目录。首页和相册之间切换不会刷新页面。

| 入口 | 内容 |
|---|---|
| / | 首页：随日期变化。平时显示“相遇第几天”，周年前 7 天倒数，周年当天换成纪念样式，并展示第一张照片 |
| /album/ | 时光相册：按年份展示 R2 里的照片 |
| 页头的信箱 | `content/letters/` 里的信件列表，点开一封看全文 |

网站是纯静态的，没有登录，所有内容都公开。唯一的服务端部分是 `worker/photos.js`，它只负责列出照片文件名。相遇时间从北京时间 2019 年 12 月 26 日起算。旧的 /#album 书签会转到 /album/，原来庭院的 /dog-life/ 会转到首页。

## 本地运行

使用 Node.js 24 和 pnpm 10。

```sh
corepack pnpm install --frozen-lockfile --ignore-scripts
corepack pnpm dev
corepack pnpm test
corepack pnpm build
corepack pnpm preview
```

GitHub Pages 不支持地址改写，所以构建时会把 index.html 复制成 album/index.html、dog-life/index.html 和 404.html，`scripts/verify.mjs` 会检查这几份是否一致。

## 公开资料与私人资料

public、content、前端源码和 Git 仓库里的内容都是公开资料，不要放私人信息或任何凭证。进入 Git 历史的文件无法彻底删除，所以照片不放仓库，统一放在 Cloudflare R2 存储桶，通过 https://img.xiao-hei.com 访问。在 R2 后台删除文件后网站上就看不到了，但别人已保存的副本无法追回。

## 首页的三种状态

按北京时间判断：12 月 26 日当天是周年样式，前 7 天是倒数，其余日子是日常样式。开发时可以在地址后加 `?date=2026-12-26` 预览某一天，正式构建会忽略这个参数。图床只接受来自 xiao-hei.com 和 localhost:5173 的请求，所以本地预览要用默认的 5173 端口，否则照片加载不出来。

周年当天展示的照片是 R2 里的 `Photos/home.jpg`，在 R2 后台上传同名文件即可替换。照片下面不加说明文字。没有这个文件或加载失败时不显示照片，首页改为显示信件。

信件的日期如果在未来，到那天才会出现在信箱和首页，可以提前写好周年那天的信。但网站是公开的静态网站，所有信件都打包在前端代码里，懂技术的人能提前看到内容。

## 照片

在 Cloudflare R2 的 `xiaohei` 存储桶里按下面的名字上传，刷新页面就能看到，不用改代码：

| 文件 | 显示在哪里 |
|---|---|
| `Photos/home.jpg` | 首页（周年当天） |
| `Photos/trip/2020/annual.jpg` | 2020 年的年度照片，相册里的大图 |
| `Photos/trip/2020/西湖.jpg` | 2020 年的其他照片，列在大图下面的“2020 年的照片”里 |

- 支持 jpg、jpeg、png、webp、gif、avif，不支持 HEIC。
- 年度照片的相纸上只写年份，如“二零二零年”。其他照片写年份和文件名，如“二零二零年 西湖”；相机和聊天软件自动起的名字（如 `IMG_1234`、纯数字、随机字符）什么文字都不写。
- 同一年的照片按文件名排序。
- 没有照片的年份不会出现。有两年以上时，大图两侧的箭头用来切换年份。
- 同名覆盖即可替换照片，网页地址带版本号，不会一直显示缓存的旧图。

`corepack pnpm photos` 可以在上传前把照片缩小到长边 1600 像素并去掉拍摄地点等信息，iPhone 的 HEIC 照片用 Safari 打开该页面。照片不会离开本机。

如果某年要手动指定照片和说明，在 public/photos.json 的 `years` 里写 `"2021": [{ "src": "Photos/a.jpg", "day": "09.01", "place": "北京", "story": "秋天" }]`，这一年就不再读取存储桶。

### 照片清单 Worker

浏览器看不到 R2 里有哪些文件，所以由 Worker `xiaohei-photos`（`https://photos.xiao-hei.com/`）返回清单。它只列出上表中的文件，任何人都能访问这份清单。部署：

```sh
npx wrangler@4 deploy -c worker/wrangler.jsonc
```

Worker 读不到时，页面只查找 `Photos/home.jpg` 和各年的 `年份/annual.jpg`。更换域名时要同时改 public/photos.json 的 `api`、apps/index.html 里 CSP 的 `connect-src` 和 Worker 里的 `ORIGINS`。

## 信件

每封信是 content/letters 下的一个 .md 文件，推送后自动出现在信箱里，新的在前。

```md
---
title: 第一封信
date: 2025-12-26
description: 显示在信箱列表里的一句话
---
正文。空一行分段，单个换行会保留。

**加粗**、*斜体*、<u>下划线</u>、~~删除线~~、[链接](https://xiao-hei.com/)

## 小标题

- 列表
- 列表

> 引用

---

![图片说明](https://img.xiao-hei.com/0a1b2c3d4e5f6a7b.webp)
```

description 可以不写，不写时列表只显示标题和日期。标题只出现在列表里，打开信后只显示正文。正文里单独一行的 `---` 是分隔线；想原样显示 `*` 这类符号，在前面加 `\`。图片单独占一行，图片和链接只能使用 https 地址。格式错误时 `corepack pnpm test` 会报出文件名。

## GitHub Pages

默认分支 `dev` 保存源码。推送到 `dev` 后，GitHub Actions 运行测试、构建和公开文件检查，通过后自动发布。向 `dev` 提交 PR 时只做检查，不发布。`main` 保留旧版本，不参与发布。

仓库的 Settings → Pages → Build and deployment → Source 需要设为 **GitHub Actions**。
