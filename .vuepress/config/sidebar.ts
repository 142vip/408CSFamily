import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { defineVipNavbarConfig, defineVipSidebarConfig } from '@142vip/vuepress'
import { CppSidebar } from '../../docs/ccp/cpp.sidebar'
import { CnSidebar } from '../../docs/cn/cn.sidebar'
import { DsSidebar } from '../../docs/ds/ds.sidebar'
import { OsSidebar } from '../../docs/os/os.sidebar'

/** 顶部导航栏：不设首页入口，点击左侧 Logo / 站点名返回首页 */
export const navbarConfig = defineVipNavbarConfig([
  { text: '🌳 数据结构', link: '/ds/' },
  { text: '⚙️ 操作系统', link: '/os/' },
  { text: '🖥️ 计算机组成原理', link: '/ccp/' },
  { text: '🌐 计算机网络', link: '/cn/' },
  { text: '📚 历年真题', link: '/past-exams.html' },
  {
    text: '👉 了解更多',
    children: [
      { text: '📄 变更记录', link: '/changelog.html' },
      {
        text: '外链',
        children: [
          { text: '🎉 历史版本', link: `${OPEN_SOURCE_ADDRESS.GITHUB_REPO_408}/releases` },
          { text: '🔗 常用站点', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/links` },
          { text: '📰 公众号', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/wechat` },
          { text: '📣 网站动态', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/history?target=408` },
        ],
      },
    ],
  },
])

/** 历年真题侧边栏：总览与各年份真题同级平铺 */
const PastExamsSidebar = [
  { text: '历年真题', link: '/past-exams.html' },
  { text: '2026 年', link: '/past-exams/2026.html' },
  { text: '2025 年', link: '/past-exams/2025.html' },
  { text: '2024 年', link: '/past-exams/2024.html' },
  { text: '2023 年', link: '/past-exams/2023.html' },
  { text: '2022 年', link: '/past-exams/2022.html' },
  { text: '2021 年', link: '/past-exams/2021.html' },
  { text: '2020 年', link: '/past-exams/2020.html' },
  { text: '2019 年', link: '/past-exams/2019.html' },
  { text: '2018 年', link: '/past-exams/2018.html' },
  { text: '2017 年', link: '/past-exams/2017.html' },
  { text: '2016 年', link: '/past-exams/2016.html' },
  { text: '2015 年', link: '/past-exams/2015.html' },
  { text: '2014 年', link: '/past-exams/2014.html' },
  { text: '2013 年', link: '/past-exams/2013.html' },
  { text: '2012 年', link: '/past-exams/2012.html' },
  { text: '2011 年', link: '/past-exams/2011.html' },
  { text: '2010 年', link: '/past-exams/2010.html' },
  { text: '2009 年', link: '/past-exams/2009.html' },
]

/** 考试大纲总览侧边栏：总览与四科首页的考试大纲部分同级平铺 */
const ExamSyllabusSidebar = [
  { text: '考试大纲', link: '/exam-syllabus.html' },
  { text: '数据结构', link: '/ds/' },
  { text: '操作系统', link: '/os/' },
  { text: '计算机组成原理', link: '/ccp/' },
  { text: '计算机网络', link: '/cn/' },
]

/**
 * 各学科侧边栏
 * - 路径键与 Hope 路由前缀一致
 * - 各页面链接直接使用 frontmatter `permalink`，由 `@142vip/vuepress` / Hope 原生解析
 */
export const sidebarConfig = defineVipSidebarConfig({
  '/learning-path': [
    { text: '🗺️ 学习路线', link: '/learning-path/' },
    { text: '大纲版', link: '/learning-path/outline.html' },
    { text: '站点版', link: '/learning-path/site.html' },
    { text: '公众号版', link: '/learning-path/wechat.html' },
  ],
  '/ds': DsSidebar,
  '/os': OsSidebar,
  '/ccp': CppSidebar,
  '/cn': CnSidebar,
  '/past-exams.html': PastExamsSidebar,
  '/past-exams/': PastExamsSidebar,
  '/exam-syllabus.html': ExamSyllabusSidebar,
})
