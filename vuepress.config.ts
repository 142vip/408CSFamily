import { OPEN_SOURCE_AUTHOR } from '@142vip/open-source'
import {
  createVipViteBuildPlugin,
  defineVipVuepressConfig,
  getVipHopeTheme,
  handleImportCodePath,
} from '@142vip/vuepress'
import { isLinkWithProtocol } from 'vuepress/shared'
import {
  copyrightHtmlStr,
  footerHtmlStr,
  navbarConfig,
  pkg,
  sidebarConfig,
  siteBase,
  siteDescription,
  siteDevPort,
  siteHead,
  siteLogo,
  siteLogoDark,
  siteLogoUrl,
  siteOrigin,
  siteTitle,
} from './.vuepress/config'
import { formatExamPaper, transformMcqOptions } from './.vuepress/config/mcq'

// 站点只收录公开的笔记和路线，内部记录不进入搜索和站点地图。
export default defineVipVuepressConfig({
  base: siteBase,
  title: siteTitle,
  description: siteDescription,
  port: siteDevPort,
  pagePatterns: [
    'docs/**/*.md',
    '!docs/CHANGELOG.md',
    'learning-path/**/*.md',
    '!learning-path/exam-audit/**',
  ],
  head: siteHead,
  plugins: [createVipViteBuildPlugin()],
  // .vuepress/client.ts 由站点自动加载，负责作答和打印交互。
  extendsMarkdown: (md) => {
    md.core.ruler.before('normalize', 'mcq-options', (state) => {
      state.src = transformMcqOptions(state.src)
    })
    // 只处理年份页，章节里的同题练习不需要卷首和打印入口。
    md.core.ruler.before('block', 'exam-print', (state) => {
      if (state.env.frontmatter?.containerClass === 'exam-paper')
        state.src = formatExamPaper(state.src)
    })
  },
  markdown: {
    // 正文用站内永久地址，子路径部署时由路由统一补 base。
    links: { isExternal: isLinkWithProtocol },
    importCode: {
      handleImportPath: handleImportCodePath([
        ['@code', 'code'],
        ['@ds', 'code/ds'],
      ]),
    },
    headers: {
      level: [2, 3, 4],
    },
  },
  theme: getVipHopeTheme({
    navbar: navbarConfig,
    sidebar: sidebarConfig,
    // 阅读页只显示最近更新时间，开发预览和正式站都不展示提交记录。
    editLink: false,
    contributors: false,
    changelog: false,
    navbarLayout: {
      center: ['Links'],
      end: ['Search'],
    },
    logo: siteLogo,
    logoDark: siteLogoDark,
    hostname: siteOrigin,
    footer: footerHtmlStr,
    copyright: copyrightHtmlStr,
    plugins: {
      seo: {
        canonical: page => page.path === '/404.html' ? null : new URL(page.path, siteOrigin).href,
        fallBackImage: siteLogoUrl,
      },
      // 正文索引随开发服务自动更新，保留主题内置的中文提示。
      slimsearch: {
        indexContent: true,
        locales: { '/': { placeholder: '搜索考点、题干或年份' } },
      },
      watermark: {
        enabled: true,
        watermarkOptions: {
          content: OPEN_SOURCE_AUTHOR.name,
          globalAlpha: 0.09,
          fontColor: '#5b6b85',
        },
      },
    },
  }, {
    // 生产构建额外清理正文和页面数据中的私有仓库链接。
    closedSource: true,
    table: { header: true, align: 'center' },
    business: { confirmExternal: true },
    // 阅读页仅保留联系作者、外观切换和回顶。
    dock: { columns: false },
  }),
}, {
  appBuildLog: { version: pkg.version },
})
