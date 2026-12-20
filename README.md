# 甲乙 · 中医文化笔记

> 读经典，识本草，养身心。

「甲乙」是一处关于中医药文化、本草与四时生活的中文博客。名字取自十天干之首——甲为阳木，乙为阴木，一刚一柔，一荣一润。站点以「医理、本草、养生」三册为骨架，用平实、审慎的语言分享中医经典与日常养生知识。

- 在线阅读（GitHub Pages 启用后）：<https://jiayi-tcm.github.io/>
- Git 仓库：<https://github.com/JiaYi-tcm/JiaYi-tcm.github.io>
- 许可证：保留仓库原有的 [Mozilla Public License 2.0](LICENSE)

## 站点特色

- **新中式视觉**：宣纸底色、松烟墨绿、朱砂印红，搭配宋体标题与无衬线正文；纯 CSS 绘制的旋转印章徽章和方形朱印。
- **浅色 / 深色主题**：自动跟随系统，无需切换按钮或额外脚本。
- **三册内容体系**：医理（THEORY）、本草（MATERIA MEDICA）、养生（LIVING WITH SEASONS），各自拥有主题色与栏目页。
- **完整的博客能力**：首页精选与最近更新、栏目文章列表与分页、文章详情、标签总览与标签归档、RSS、sitemap、robots.txt、自定义 404。
- **轻量、自包含**：由 Hugo 生成纯静态页面，不使用前端框架、不依赖第三方主题或 CDN，没有外部字体请求与跟踪脚本。评论是可随时关闭的 Giscus，关闭时零外部请求。
- **开箱可读的示例内容**：六篇原创中医科普文章，主题包括阴阳、藏象、生姜、山药、冬藏与情志养生。

> **重要声明**　站内文章均为中医药文化科普与个人学习笔记，仅供参考，不构成诊疗建议，也不能替代执业医师的诊断、治疗和处方。身体不适请及时就医，用药及进补请遵医嘱。

## 技术栈

| 组件 | 版本 / 说明 |
| --- | --- |
| [Hugo](https://gohugo.io/) | v0.172.4，Hugo Pipes 负责压缩、合并并指纹化 CSS |
| [Elog](https://github.com/LetTTGACO/elog) | `@elog/cli` 0.14.7，`yuque-pwd` 账号密码模式，把语雀文档同步为 Markdown |
| Node.js | 22（仅同步工具需要，站点本身是纯静态） |
| 字体 | 优先使用本机的 Noto Serif SC / Noto Sans SC，回退到系统宋体、雅黑等；不下载远程字体 |
| 代码高亮 | Hugo 内置 Chroma，`github-dark` 配色，见 `assets/css/syntax.css` |
| 部署 | GitHub Pages，由 GitHub Actions 构建并部署 Pages artifact |
| 评论 | [Giscus](https://giscus.app/)（基于 GitHub Discussions），已启用，可随时关闭，见 `hugo.toml` 的 `[params.giscus]` |

## 本地运行

在项目根目录（`F:\BLOG`）打开终端：

```powershell
# 启动开发服务器，保存文件后自动刷新；草稿也会显示
hugo server -D

# 构建正式站点，输出到 docs/
hugo --gc --minify

# 清理已删除页面残留的旧文件后重新构建
hugo --gc --minify --cleanDestinationDir
```

开发服务器默认地址为 <http://localhost:1313/>，按 `Ctrl+C` 停止。

本地从语雀同步一次（先复制 `.elog.example.env` 为 `.elog.env` 并填入账号信息；`.elog.example.env` 是空值模板会随仓库提交，切勿在里面填真实值，`.elog.env` 已被 `.gitignore` 忽略）：

```powershell
npm ci
npm run sync:local
hugo --gc --minify
```

## 写作与发布文章

三册内容分别位于 `content/yili/`、`content/bencao/`、`content/yangsheng/`。新建文章时指定目录即可：

```powershell
hugo new content content/yili/my-new-note.md
hugo new content content/bencao/my-herb-note.md
hugo new content content/yangsheng/my-season-note.md
```

新文章由 `archetypes/default.md` 生成，默认是草稿。编辑完成后把 `draft: true` 改为 `draft: false` 并重新构建即可发布。全站 front matter 统一使用 YAML（`---` 三点划线），与 Elog 从语雀同步输出、以及 Pages CMS 的 `yaml-frontmatter` 解析格式一致。推荐文章开头：

```yaml
---
title: 文章标题
date: 2026-12-20T09:00:00+08:00
draft: false
description: 显示在文章列表、文章导语和搜索结果中的摘要。
tags: [标签一, 标签二]
---
```

正文使用 Markdown：`##` 小标题会自动带朱砂色竖线装饰；引用块、列表、表格、加粗和链接均有对应排版；三个反引号加语言名可得到语法高亮代码块。

新增栏目时，在 `content/` 下建立目录与 `_index.md`，并在 `hugo.toml` 的 `params.mainSections`、`params.columns` 与 `menus.main` 中登记。

## 从语雀同步内容

站点用 Elog 把**一个语雀知识库**同步进 `content/`。配置见 [`elog.config.js`](elog.config.js)，CI 流程见 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。

**知识库目录约定**（`deploy.local.catalog = true`，语雀目录名直接成为 `content/` 下的目录名，必须与 `hugo.toml` 的 `mainSections` 一致）：

```text
知识库
├── yili/        → content/yili/        医理
├── bencao/      → content/bencao/      本草
└── yangsheng/   → content/yangsheng/   养生
```

**每篇文档两件事**：

1. 在语雀里给文档设置「自定义路径」（英文 slug），例如 `yinyang`。`filename = 'urlname'` 会用它作文件名和 Hugo 的 URL；不设置会导致文件名/URL 异常。
2. 文档开头写 YAML front matter（`---` 三点划线，仅语雀支持此写法；`format = 'matter-markdown'` 会把它合并进输出文件）：

```yaml
---
title: 阴阳：不是非黑即白，而是此消彼长
date: 2026-12-16T09:00:00+08:00
description: 显示在文章列表、文章导语和搜索结果中的摘要。
tags: [阴阳, 中医基础, 黄帝内经]
draft: false
---
```

`frontMatter.include` 是白名单，目前放行 `title / date / description / tags / draft / urlname`；新增 Hugo 模板要用到的字段时，必须同时加进这个数组，否则会被 Elog 过滤掉。语雀插入的图片会被下载到 `static/images` 并把链接替换为 `/images/...`，避免语雀图床防盗链导致图片失效。

同步采用 `yuque-pwd` 账号密码模式，不需要语雀会员或 Token。凭据只放在 `.elog.env`（本地）和 GitHub Secrets（线上），不要写进配置文件。现有六篇原创文章会保留在 `content/` 中，语雀文档的 `urlname` 不要与它们的文件名重名，否则会被覆盖。

## 目录结构

```text
F:\BLOG
├── archetypes/default.md          # 新文章模板
├── assets/css/
│   ├── main.css                   # 视觉系统：配色、排版、布局、动效、响应式
│   └── syntax.css                 # Chroma 代码高亮配色（github-dark）
├── content/
│   ├── about.md                   # 关于甲乙（使用专属 about 布局）
│   ├── yili/                      # 医理：栏目说明 + 阴阳、藏象
│   ├── bencao/                    # 本草：栏目说明 + 生姜、山药
│   ├── yangsheng/                 # 养生：栏目说明 + 冬藏、情志
│   └── tags/_index.md             # 标签总览页文案
├── layouts/
│   ├── 404.html                   # 自定义 404
│   ├── _default/
│   │   ├── baseof.html            # HTML 骨架
│   │   ├── home.html              # 首页：首屏、三册卡片、最近更新、经典摘录
│   │   ├── section.html           # 栏目页：题头水印、文章卡片、分页
│   │   ├── page.html              # 文章页：导读、作者信息、正文、声明、导航、评论区入口
│   │   ├── about.html             # 关于页
│   │   └── taxonomy.html          # 标签总览与单个标签归档
│   └── partials/                  # head、印章、导航、页脚、文章卡片、分页、comments（Giscus）
├── static/
│   ├── .nojekyll                  # 告诉 GitHub Pages 原样发布静态文件
│   ├── favicon.svg                # 朱印「甲」字图标
│   └── images/                    # Elog 下载的语雀图片（同步后生成）
├── .github/workflows/deploy.yml   # 语雀同步 + Hugo 构建 + Pages 部署
├── elog.config.js                 # 语雀 → content/ 的同步规则
├── package.json                   # Elog CLI 依赖与同步命令
├── package-lock.json              # 锁文件，CI 用 npm ci
├── .elog.example.env              # 本地同步凭据模板（复制为 .elog.env）
├── docs/                          # 历史构建产物，已不再作为发布源
├── hugo.toml                      # 站点主配置
├── LICENSE                        # 仓库原有的 MPL-2.0 许可证
└── README.md
```

`content` 之外的 `data/`、`i18n/`、`themes/` 等目录并非必需；需要时可按 Hugo 约定添加。

## 配置要点

主配置 [`hugo.toml`](hugo.toml) 中的常用项：

| 配置 | 作用 |
| --- | --- |
| `baseURL` | `https://jiayi-tcm.github.io/`。若绑定自定义域名，请修改这里并添加 `static/CNAME`。 |
| `title`、`params.tagline`、`params.latin` | 站名、中文副标题与英文眉题。 |
| `params.description` | 首页主文案与默认站点描述。 |
| `params.columns` | 首页三册卡片的顺序、名称、序号与英文名；内容来自各栏目 `_index.md`。 |
| `params.mainSections` | 参与首页「最近更新」的内容分区。 |
| `pagination.pagerSize` | 每个栏目列表页显示的文章数，当前为 6。 |
| `menus.main` | 顶部与页脚导航。 |
| `publishDir = 'docs'` | 本地构建的输出目录。CI 中用 `--destination ./public` 覆盖，无需改动此配置。 |
| `params.giscus` | 评论区配置，当前已启用；`enable = false` 即关闭。只有 `repo_id` / `category_id` 齐备且开启时才在文章页渲染。 |
| `markup.highlight` | 代码高亮使用 CSS 类名；如需更换风格，运行 `hugo gen chromastyles --style=样式名 \| Out-File -Encoding utf8 assets/css/syntax.css`。 |

配色、字体栈、圆角、阴影全部集中在 `assets/css/main.css` 顶部的 `:root` 与 `@media (prefers-color-scheme: dark)` 中。修改 CSS 或模板后，Hugo 会重新计算资源指纹，浏览器不会读到旧缓存。

## 部署到 GitHub Pages

仓库 `JiaYi-tcm/JiaYi-tcm.github.io` 是 GitHub 用户名对应的用户站点仓库，远端 `origin` 已指向：

```text
https://github.com/JiaYi-tcm/JiaYi-tcm.github.io.git
```

本站已改用 **GitHub Actions 构建部署**，不再从分支的 `/docs` 目录发布。

### 一次性配置

1. **Settings → Pages → Build and deployment**：Source 选 **GitHub Actions**（原来是 `Deploy from a branch` + `main /docs`）。
2. **Settings → Actions → General → Workflow permissions**：选 **Read and write permissions**，让流水线能回写同步后的 `content/`。
3. **Settings → Secrets and variables → Actions → Secrets**：新增四个 Repository secrets。

| Secret | 说明 |
| --- | --- |
| `YUQUE_USERNAME` | 语雀登录账号，一般是手机号 |
| `YUQUE_PASSWORD` | 语雀登录密码（未设置过需先在语雀账户设置里设置） |
| `YUQUE_LOGIN` | 语雀个人路径 / 空间 ID |
| `YUQUE_REPO` | 知识库短名称（知识库 URL 最后一段） |

4. 把上述改动推送到 `main`，在 **Actions** 页手动 **Run workflow** 跑一次，确认构建与部署都通过后访问 <https://jiayi-tcm.github.io/>。

### 触发方式

| 触发 | 行为 |
| --- | --- |
| `push` 到 `main` | 不同步语雀，直接用仓库现有内容构建部署 |
| `workflow_dispatch` | 手动触发，同步语雀 → 提交 `content/` → 构建部署 |
| `repository_dispatch` (`yuque-updated`) | 同上，供外部中转调用 |
| `schedule` 每天 UTC 00:00（北京时间 08:00） | 同上，定时兜底 |

### 链路与注意事项

- 流水线在**同一个 workflow** 内完成「同步 → 提交 → 构建 → 部署」。用 `GITHUB_TOKEN` 产生的 push 不会再触发新工作流（GitHub 的防循环机制），所以不能把同步和构建拆成两个靠 push 衔接的工作流。
- `hugo.toml` 的 `publishDir = 'docs'` 保持不动；CI 构建用 `--destination ./public` 覆盖，再把 `./public` 作为 Pages artifact 上传。`docs/` 是历史产物，不再更新，确认新链路稳定后可自行移除。
- CI 每次都是全新 checkout 且不提交 `elog.cache.json`，因此是**全量同步**；个人博客体量下没有问题，文章量大时可改用 `actions/cache` 缓存该文件。
- 若以后要实时发布：语雀 Webhook 属于付费能力，且知识库开启「自动发布」后不会发 Webhook；Webhook 也无法自定义请求头，需一层云函数/Serverless 中转，再调用 `POST https://api.github.com/repos/JiaYi-tcm/JiaYi-tcm.github.io/dispatches`，body 为 `{"event_type":"yuque-updated"}`。工作流已预留 `repository_dispatch`，无需改动。
- 不要手动编辑 `docs/` 内的压缩文件。`/public/`、`/resources/_gen/`、`.hugo_build.lock`、`.elog.env`、`elog.cache.json` 与 `node_modules/` 均为本地缓存或凭据，已加入 `.gitignore`。

## 可选：Pages CMS 可视化后台

[Pages CMS](https://pagescms.org/docs/) 直接读写本仓库的 Markdown，不另建内容数据库，适合在网页里改文章、传图片。配置见仓库根的 [`.pages.yml`](.pages.yml)。

**接入（托管版）**：在 <https://app.pagescms.org> 用 GitHub 登录 → 安装它的 GitHub App 到拥有该仓库的账号 → 按名称搜索 `JiaYi-tcm/JiaYi-tcm.github.io` 并打开。自托管需自行注册 GitHub App（Contents 与 Actions 读写权限）并运行 Node.js 22.19+ 实例。

**配置对应关系**：

| `.pages.yml` | 本项目 |
| --- | --- |
| `media: {input: static/images, output: /images}` | 与 Elog 图床一致，CMS 上传的图片和语雀同步的图片共用目录 |
| 三个 `collection` | 分别指向 `content/yili`、`content/bencao`、`content/yangsheng` |
| `format: yaml-frontmatter` | 全站已统一为 `---` YAML，与 Elog 的 `matter-markdown` 输出一致 |
| `exclude: [_index.md]` | 栏目说明页另以 `type: file` 单独管理 |
| `actions: sync-yuque` | 侧栏「同步语雀并部署」按钮，触发 `deploy.yml` 的 `workflow_dispatch` |

CMS 每次保存都是一次 Git commit，会触发 `deploy.yml` 的 `push` 分支（只构建，不同步语雀）；右上角的动作按钮则走 `workflow_dispatch`，会先同步语雀。为此 `deploy.yml` 的 `workflow_dispatch` 接受 CMS 必传的 `payload` 输入并给了默认值 `{}`，GitHub 页面手动运行时不必填写。

> **写作边界**　全站 front matter 已统一为 YAML `---`，`.pages.yml` 使用 `yaml-frontmatter`，与 Elog 的 `matter-markdown` 输出一致，满足 Pages CMS「一个 collection 一种 front matter 格式」的要求。仍需约定：CMS 编辑过的语雀来源文档，下次定时同步会被语雀内容覆盖，建议「语雀来源只在语雀改，CMS 只管本地文章与单页」。

## 可选：Giscus 评论

[Giscus](https://giscus.app/) 把评论区托管在 GitHub Discussions 里：访客用 GitHub 账号留言和表态，每条评论对应仓库中的一个 Discussion，不引入第三方数据库或广告脚本。配置集中在 `hugo.toml` 的 `[params.giscus]`，模板在 `layouts/partials/comments.html`，由文章页 `layouts/_default/page.html` 引入。**当前已启用**（两个 ID 见 `hugo.toml`），通过 `enable` 开关控制；设为 `false` 时站点完全不渲染评论区，也不发出任何外部请求。

**GitHub 侧一次性配置**

1. 仓库 **Settings → General → Features** 勾选 **Discussions**（仓库必须是 public，访客才能看到讨论）。
2. 安装 [giscus GitHub App](https://github.com/apps/giscus)，选择 **Only select repositories** 并勾选 `JiaYi-tcm/JiaYi-tcm.github.io`。不装 App，访客就只能看、不能评论或表态。
3. 在 Discussions 里新建一个 **Announcements** 类型分类（如「留言」）。这类分类只有维护者和 giscus 能新建讨论，避免读者随意开话题；名字要与 `hugo.toml` 的 `category` 一致。

**生成并填写参数**：打开 <https://giscus.app/zh-CN>，仓库填 `JiaYi-tcm/JiaYi-tcm.github.io`，映射选 **Discussion title contains page pathname**，分类选刚建的那个，页面底部会生成一段 `<script>`。只需抄两个值：

| 生成代码里的属性 | 填到 `hugo.toml` |
| --- | --- |
| `data-repo-id`（`R_kgDO...`） | `params.giscus.repo_id` |
| `data-category-id`（`DIC_kwDO...`） | `params.giscus.category_id` |

再把 `enable` 改为 `true`，提交推送即可。`data-repo`、`data-category`、`mapping` 等其余属性已在 `[params.giscus]` 里配好，不用改模板。

> **这两个 ID 是公开标识符，不是凭据**，可以随 `hugo.toml` 提交；真正需要保密的语雀账号密码仍只放在 `.elog.env`（本地）与 GitHub Secrets（线上），两者不要混。

**注意事项**

- `mapping = 'pathname'` 用页面路径匹配 Discussion。本站文章 URL 由语雀文档的 `urlname` 和所属栏目决定，**上线后不要轻易改 `urlname`、栏目名或 mapping**：旧评论不会丢，但页面会找不到它们。改动前先在 Discussions 里同步改讨论标题，或改用 `og:title`/`url` 映射并接受重新开帖。
- `theme = 'preferred_color_scheme'` 让评论区跟随访客系统深浅色；若要与宣纸/墨绿配色完全一致，可把 `theme` 换成自建 CSS 的 URL（放到 `static/` 下即可）。
- 验证：`hugo server -D` 本地可看到容器，但评论区是否正常加载建议在 <https://jiayi-tcm.github.io/> 的任一文章页确认；评论管理在仓库 Discussions 页完成。
- 排查「不显示」：依次检查 Discussions 是否开启、App 是否安装、两个 ID 是否正确、分类名是否一致、浏览器控制台是否报错。
