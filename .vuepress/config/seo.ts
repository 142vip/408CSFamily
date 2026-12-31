import type { VipVuepressUserConfig } from '@142vip/vuepress'
import { OPEN_SOURCE_AUTHOR } from '@142vip/open-source'
import { siteBase, siteLogo } from './site'

/** 408 考研相关 SEO 关键词 */
const siteKeywords = [
  '408',
  '计算机考研',
  '408专业课',
  '数据结构',
  '操作系统',
  '计算机组成原理',
  '计算机网络',
  '考研笔记',
  '计算机基础',
  '408 历年真题',
].join(', ')

/** 每篇文章的摘要、规范地址和分享卡片交给主题生成，避免首页信息覆盖正文。 */
export const siteHead: NonNullable<VipVuepressUserConfig['head']> = [
  ['meta', { name: 'keywords', content: siteKeywords }],
  ['meta', { name: 'author', content: OPEN_SOURCE_AUTHOR.name }],
  ['meta', { name: 'robots', content: 'max-image-preview:large' }],
  ['link', { rel: 'apple-touch-icon', href: `${siteBase}${siteLogo.slice(1)}` }],
  [
    'script',
    {},
    `var _hmt = _hmt || [];
    (function() {
      var hm = document.createElement("script");
      hm.src = "https://hm.baidu.com/hm.js?3515cc46ae60747b778140f0e5e22dfe";
      var s = document.getElementsByTagName("script")[0];
      s.parentNode.insertBefore(hm, s);
    })();`,
  ],
]
