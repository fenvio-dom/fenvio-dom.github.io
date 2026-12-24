# 小狗，出门了

这是一个 pnpm 工作区。两个 React + TypeScript 应用分别使用独立入口，统一构建到同一个 GitHub Pages 域名的根目录。小黑的庭院使用 Three.js，浏览相册无需加载游戏引擎。

| 入口 | 游客可用 | 成员额外可用 |
|---|---|---|
| /dog-life/ | 散步、喂食、摸头、追球、休息，本机存档 | 两人共同照顾小黑，云端存档 |
| /album/ | 七幅风景插画和公开照片 | 私密照片、每张云端图片的公开范围 |
| 两边的信箱 | 欢迎信、公开信件 | 私人信件、每封云端信件的公开范围 |

相遇时间从北京时间 2019 年 12 月 26 日起算。首页自动进入庭院，旧的 /#album 书签会转到 /album/。点击信箱可以读信；配置 Supabase 后，信箱下方也提供成员登录和退出入口。

## 本地运行

使用 Node.js 24 和 pnpm 10。没有 Supabase 设置也可以玩游戏和看公开相册。

```sh
corepack pnpm install --frozen-lockfile --ignore-scripts
corepack pnpm dev
corepack pnpm test
corepack pnpm build
corepack pnpm preview
```

单独开发可用 `corepack pnpm dev:album` 或 `corepack pnpm dev:dog-life`。单独编译可用 `corepack pnpm --filter @memories/album build` 或 `corepack pnpm --filter @memories/dog-life build`，分别输出到 dist-album 和 dist-dog-life。两个入口都使用站点根路径，正式发布使用统一构建的 dist。

## 公开资料与私人资料

public、前端源码和 Git 仓库里的内容应当视为公开资料。这里不保存私人照片、信件、真实行程图注或存储凭证。public/photos.json 仅适合可永久公开的 HTTPS 直链。可以把 baseUrl 留空，在 years 的年份数组中填链接，也可以填写公共 CDN 目录，默认查找 2020.webp 到 2026.webp。

需要以后切换可见范围的内容放在 Supabase 的 entries 表。新记录默认 members，只允许两个成员账号查看。公开会同时开放该条的标题、日期、正文和关联图片。登录后在相册大图或信箱中点「公开给所有人」，确认后生效。点「改为仅我们」可关闭后续公开读取。已经下载的副本、截图或已发出的有效签名链接无法追回。本站不主动创建签名链接。插画和固定欢迎信是静态公开内容。

## 连接一个新的 Supabase 项目

1. 在单独的项目中应用 [权限迁移](supabase/migrations/202612240001_access.sql)。它创建 entries、household、puppy、私有 memories 存储桶和对应权限。已有项目需先核对其他存储规则，避免宽松策略叠加。
2. 在 Auth 中关闭公开注册和匿名登录，管理员创建两个邮箱密码账号。用管理后台把两人的用户 UUID 分别写入 household 的 seat 1 和 2。不要把真实邮箱或 UUID 提交到仓库。
3. 将 .env.example 复制为本机 .env.local，填入 VITE_SUPABASE_URL（形如 https://项目编号.supabase.co，末尾无斜线）和 VITE_SUPABASE_PUBLISHABLE_KEY（以 sb_publishable_ 开头）。重启开发服务。严禁把管理员密钥或数据库密码作为前端配置。
4. 后台添加 entries 记录。kind 为 letter 时 object_path 留空。kind 为 photo 时填写私有 memories 桶内已经授权使用的对象路径，不含桶名。字段 title、taken_on、body 分别是标题、日期和文字。网站不提供本地照片上传功能。
5. 用无痕窗口核对匿名访问，再用两个成员分别测试。新建内容和其他设备修改的可见范围可通过刷新查看。测试使用 PGlite 模拟身份和文件表，不会连接真实云端。

游客使用本机存档。成员共用一条云端记录，完成互动后提交动作，由数据库更新并通过 Realtime 分发，活动时每 15 秒再同步一次。网络不可用时可继续玩，未确认的动作不会自动重放，恢复后以云端为准。游客存档不会合并到双人存档。

## GitHub Pages

默认分支 `dev` 保存源码。推送到 `dev` 或向它提交 PR 时，GitHub Actions 只做测试和构建检查。检查使用仓库的两个同名 Actions 变量。`main` 保留旧版本，不参与发布。

正式发布时，在本地同步并提交 `dev`，确认已推送到 `origin/dev`。检查本机 `.env.local` 的两个 Supabase 公开配置和 `public/photos.json`。本地构建不会读取 GitHub Actions 变量，缺少两项配置时只有公开版和本机存档。

```sh
corepack pnpm run deploy
```

命令运行测试、构建和公开文件检查，将 `dist/` 内的文件和 `.nojekyll` 提交到独立的 `gh-pages` 分支。GitHub Pages 从 **Deploy from a branch → gh-pages → / (root)** 发布。无需合并源码或切换分支。发布不执行数据库迁移。请勿手动向发布分支添加文件，下次发布会用新构建的内容替换。
