import { fileURLToPath } from 'node:url'
import {
  OPEN_SOURCE_ADDRESS,
  OPEN_SOURCE_AUTHOR,
} from '@142vip/open-source'
import {
  createVipViteBuildPlugin,
  defineVipVuepressConfig,
  getVipHopeTheme,
  handleImportCodePath,
} from '@142vip/vuepress'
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
  siteOrigin,
  siteTitle,
} from './.vuepress/config'
import { transformMcqOptions } from './.vuepress/config/mcq'

/**
 * VuePress 站点配置
 *
 * 对齐 `@142vip/vuepress`（见 core-x `packages/vuepress`）：
 * - `locales` / `lang` / `bundler` 由 `defineVipVuepressConfig` 默认注入
 * - `author` / `docsDir` / `docsBranch` / `contributors` 由 `getVipHopeTheme` 默认注入
 * - 导航栏 / 侧边栏使用包内统一入口 `defineVipNavbarConfig` / `defineVipSidebarConfig`
 * - 站点 favicon 由主题 `favicon` 注入页头，不在 `head` 中重复写 link
 * - 开启主题 `print` 选项，桌面端 TOC 显示打印按钮（历年真题页另提供试题版 / 解析版打印）
 * - 大文档站 chunk 告警用包内 `createVipViteBuildPlugin`
 * - 文档路由依赖各 md 的 frontmatter `permalink`
 * - 侧边栏链接直接使用页面 permalink
 */
export default defineVipVuepressConfig({
  base: siteBase,
  // 客户端脚本：选择题点击作答与正误对比
  clientConfigFile: fileURLToPath(new URL('./.vuepress/client.ts', import.meta.url)),
  title: siteTitle,
  description: siteDescription,
  port: siteDevPort,
  pagePatterns: [
    'docs/**/*.md',
    'learning-path/**/*.md',
    '!node_modules',
    '!.vuepress',
    '!code/**',
  ],
  head: siteHead,
  plugins: [
    createVipViteBuildPlugin(),
  ],
  // 选择题选项预处理：生成可点击的选项结构并绑定答案
  extendsMarkdown: (md) => {
    md.core.ruler.before('normalize', 'mcq-options', (state) => {
      state.src = transformMcqOptions(state.src)
    })
  },
  markdown: {
    importCode: {
      handleImportPath: handleImportCodePath([
        ['@code', 'code'],
        ['@ds', 'code/ds'],
        ['~', ''],
      ]),
    },
    headers: {
      level: [2, 3, 4],
    },
  },
  // 主题配置
  theme: getVipHopeTheme({
    // 导航栏
    navbar: navbarConfig,
    // 侧边栏
    sidebar: sidebarConfig,
    navbarLayout: {
      start: ['Brand'],
      center: ['Links'],
      end: ['Language', 'Outlook', 'Repo', 'Search'],
    },
    logo: siteLogo,
    logoDark: siteLogoDark,
    // 站点图标（.vuepress/public/favicon.ico），由主题注入页头
    favicon: '/favicon.ico',
    hostname: siteOrigin,
    // 主题打印按钮（TOC 顶部），历年真题页由自定义工具栏提供双版本打印
    print: true,
    // 页脚
    footer: footerHtmlStr,
    // 版权
    copyright: copyrightHtmlStr,
    // 仓库 142vip/408CSFamily
    repo: `${OPEN_SOURCE_ADDRESS.GITHUB_ORGANIZATION_NAME}/${pkg.name}`,
    docsRepo: OPEN_SOURCE_ADDRESS.GITHUB_REPO_408,
    plugins: {
      watermark: {
        enabled: true,
        watermarkOptions: {
          content: OPEN_SOURCE_AUTHOR.name,
        },
      },
    },
  }),
}, {
  appBuildLog: { version: pkg.version },
})
