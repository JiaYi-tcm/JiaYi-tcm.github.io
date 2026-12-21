// Elog 配置：语雀（账号密码模式） → Hugo content/ 理法方药四目录
// 文档：https://www.yuque.com/1874w/elog-docs/fe8ywmt999gon12w
// 线上凭据由 GitHub Actions Secrets 注入，本地调试用 .elog.env（已加入 .gitignore）。

module.exports = {
  write: {
    platform: 'yuque-pwd',
    'yuque-pwd': {
      username: process.env.YUQUE_USERNAME,
      password: process.env.YUQUE_PASSWORD,
      login: process.env.YUQUE_LOGIN,
      repo: process.env.YUQUE_REPO,
      linebreak: false,
    },
  },
  deploy: {
    platform: 'local',
    local: {
      // 配合 catalog: true，语雀知识库的目录名会直接成为 content/ 下的目录名。
      // 因此语雀目录必须叫 li / fa / fang / yao（理法方药），与 hugo.toml 的 mainSections 一致。
      outputDir: './content',
      // 用语雀文档「自定义路径」作文件名，保证英文 URL；每篇文档都要设置该路径。
      filename: 'urlname',
      format: 'matter-markdown',
      catalog: true,
      frontMatter: {
        enable: true,
        // include 是白名单：Hugo 模板需要的字段必须全部列出，否则会被 Elog 过滤掉。
        // author / top / topnum / references 由语雀文档开头的 YAML 块提供（author 也可回退到语雀用户名）。
        include: ['title', 'date', 'description', 'tags', 'draft', 'urlname', 'author', 'top', 'topnum', 'references'],
      },
    },
  },
  image: {
    enable: true,
    platform: 'local',
    local: {
      // Hugo 的 static/ 是站点根，图片下载到 static/images 后用 /images/... 引用。
      outputDir: './static/images',
      prefixKey: '/images',
    },
  },
};
