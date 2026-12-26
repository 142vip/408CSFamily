import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { vipDocSite, VipPackageJSON } from '@142vip/utils'

export const pkg = VipPackageJSON.getPackageJSON<{ description: string }>()

/** 站点标题 */
export const siteTitle = '计算机408全家桶'

/** 站点描述（与 package.json 保持一致） */
export const siteDescription = pkg.description

/** 站点域名（无尾部斜杠） */
export const siteOrigin = OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_408.replace(/\/$/, '')

/**
 * 站点 base 路径
 * - `NEED_PROXY=true` 时为 `/{pkg.name}/`
 * - 否则为 `/`
 */
export const siteBase = vipDocSite.getBase(pkg.name)

/** 站点首页绝对地址 */
export const homeUrl = new URL(siteBase || '/', `${siteOrigin}/`).href

/** 本地开发端口，与 docker-compose.yaml 中宿主机 7200 端口保持一致 */
export const siteDevPort = 7200

/** 站点 Logo（导航栏通用，`.vuepress/public/logo.png`） */
export const siteLogo = '/logo.png'

/**
 * 深色模式导航栏 Logo
 * - 在原 Logo 基础上提亮蓝紫渐变背景并加一圈浅蓝描边，避免与深色导航栏融为一体
 */
export const siteLogoDark = '/logo-dark.png'

/** Open Graph / 社交平台分享图绝对地址 */
export const siteLogoUrl = new URL(siteLogo, homeUrl).href
