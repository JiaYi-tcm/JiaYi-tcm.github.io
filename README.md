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
- **轻量、自包含**：由 Hugo 生成纯静态页面，不使用前端框架、不依赖第三方主题或 CDN，也没有外部字体请求与跟踪脚本。
- **开箱可读的示例内容**：六篇原创中医科普文章，主题包括阴阳、藏象、生姜、山药、冬藏与情志养生。

> **重要声明**　站内文章均为中医药文化科普与个人学习笔记，仅供参考，不构成诊疗建议，也不能替代执业医师的诊断、治疗和处方。身体不适请及时就医，用药及进补请遵医嘱。

## 技术栈

| 组件 | 版本 / 说明 |
| --- | --- |
| [Hugo](https://gohugo.io/) | v0.172.4，Hugo Pipes 负责压缩、合并并指纹化 CSS |
| 字体 | 优先使用本机的 Noto Serif SC / Noto Sans SC，回退到系统宋体、雅黑等；不下载远程字体 |
| 代码高亮 | Hugo 内置 Chroma，`github-dark` 配色，见 `assets/css/syntax.css` |
| 部署 | GitHub Pages，构建产物位于 `docs/` |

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

## 写作与发布文章

三册内容分别位于 `content/yili/`、`content/bencao/`、`content/yangsheng/`。新建文章时指定目录即可：

```powershell
hugo new content content/yili/my-new-note.md
hugo new content content/bencao/my-herb-note.md
hugo new content content/yangsheng/my-season-note.md
```

新文章由 `archetypes/default.md` 生成，默认是草稿。编辑完成后把 `draft = true` 改为 `draft = false` 并重新构建即可发布。推荐文章开头：

```toml
+++
title = '文章标题'
date = '2026-12-20T09:00:00+08:00'
draft = false
description = '显示在文章列表、文章导语和搜索结果中的摘要。'
tags = ['标签一', '标签二']
+++
```

正文使用 Markdown：`##` 小标题会自动带朱砂色竖线装饰；引用块、列表、表格、加粗和链接均有对应排版；三个反引号加语言名可得到语法高亮代码块。

新增栏目时，在 `content/` 下建立目录与 `_index.md`，并在 `hugo.toml` 的 `params.mainSections`、`params.columns` 与 `menus.main` 中登记。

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
│   │   ├── page.html              # 文章页：导读、作者信息、正文、声明、导航
│   │   ├── about.html             # 关于页
│   │   └── taxonomy.html          # 标签总览与单个标签归档
│   └── partials/                  # head、印章、导航、页脚、文章卡片、分页
├── static/
│   ├── .nojekyll                  # 告诉 GitHub Pages 原样发布静态文件
│   └── favicon.svg                # 朱印「甲」字图标
├── docs/                          # 已构建的正式站点（提交到 Git，用于发布）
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
| `publishDir = 'docs'` | 将构建产物写入 `docs/`，便于 GitHub Pages 从分支直接发布。 |
| `markup.highlight` | 代码高亮使用 CSS 类名；如需更换风格，运行 `hugo gen chromastyles --style=样式名 \| Out-File -Encoding utf8 assets/css/syntax.css`。 |

配色、字体栈、圆角、阴影全部集中在 `assets/css/main.css` 顶部的 `:root` 与 `@media (prefers-color-scheme: dark)` 中。修改 CSS 或模板后，Hugo 会重新计算资源指纹，浏览器不会读到旧缓存。

## 部署到 GitHub Pages

仓库 `JiaYi-tcm/JiaYi-tcm.github.io` 是 GitHub 用户名对应的用户站点仓库，远端 `origin` 已指向：

```text
https://github.com/JiaYi-tcm/JiaYi-tcm.github.io.git
```

本站采用「从分支直接发布」方案，无需 GitHub Actions：

1. 确认 `main` 分支已推送到 `origin`，且仓库中包含最新的 `docs/` 目录。
2. 在 GitHub 仓库页面进入 **Settings → Pages**。
3. 在 **Build and deployment** 下选择 **Source: Deploy from a branch**。
4. **Branch** 选择 `main`，目录选择 `/docs`，点击 **Save**。
5. 等候一两分钟，访问 <https://jiayi-tcm.github.io/>。首次启用与 DNS 生效可能需要更久。

每次修改源文件后运行 `hugo --gc --minify --cleanDestinationDir`，提交并推送源文件和更新后的 `docs/` 即可上线。不要手动编辑 `docs/` 内的压缩文件。`/public/`、`/resources/_gen/` 与 `.hugo_build.lock` 是本地缓存，已加入 `.gitignore`。
