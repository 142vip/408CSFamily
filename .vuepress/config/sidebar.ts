import { readdirSync } from 'node:fs'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { defineVipNavbarConfig, defineVipSidebarConfig, VIP_ICON_WECHAT_MP } from '@142vip/vuepress'
import { CppSidebar } from '../../docs/ccp/cpp.sidebar'
import { CnSidebar } from '../../docs/cn/cn.sidebar'
import { DsSidebar } from '../../docs/ds/ds.sidebar'
import { OsSidebar } from '../../docs/os/os.sidebar'

// 导航和大纲共用四科入口，避免顺序和地址不一致。
const subjects = [
  { text: '数据结构', icon: 'lucide:list-tree', link: '/ds/' },
  { text: '操作系统', icon: 'lucide:monitor-cog', link: '/os/' },
  { text: '计算机组成原理', icon: 'lucide:cpu', link: '/ccp/' },
  { text: '计算机网络', icon: 'lucide:network', link: '/cn/' },
]
export const navbarConfig = defineVipNavbarConfig([
  ...subjects,
  { text: '历年真题', icon: 'lucide:clipboard-pen-line', link: '/past-exams/2026.html', activeMatch: '^/past-exams/' },
  {
    text: '了解更多',
    icon: 'lucide:compass',
    children: [
      { text: '学习路线', icon: 'lucide:map', link: '/learning-path/' },
      { text: '常用站点', icon: 'lucide:link', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/links` },
      { text: '公众号文章', icon: VIP_ICON_WECHAT_MP, link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/wechat` },
      { text: '网站动态', icon: 'lucide:radio', link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP}/extra/history?target=408` },
    ],
  },
])

// 只列出已有的四位年份卷，排除说明文档和题图目录。
const pastExamsSidebar = readdirSync(new URL('../../docs/past-exams/', import.meta.url))
  .filter(file => /^\d{4}\.md$/.test(file))
  .map(file => file.slice(0, 4))
  .sort()
  .reverse()
  .map(year => ({ text: `${year} 年真题`, link: `/past-exams/${year}.html` }))

/** 考试大纲总览侧边栏：总览与四科首页的考试大纲部分同级平铺 */
const ExamSyllabusSidebar = [
  { text: '考试大纲', link: '/exam-syllabus.html' },
  ...subjects,
]

export const sidebarConfig = defineVipSidebarConfig({
  '/learning-path': [
    { text: '学习路线', link: '/learning-path/' },
    { text: '大纲版', link: '/learning-path/outline.html' },
    { text: '站点版', link: '/learning-path/site.html' },
    { text: '公众号版', link: '/learning-path/wechat.html' },
  ],
  '/ds': DsSidebar,
  '/os': OsSidebar,
  '/ccp': CppSidebar,
  '/cn': CnSidebar,
  '/past-exams/': pastExamsSidebar,
  '/exam-syllabus.html': ExamSyllabusSidebar,
})
