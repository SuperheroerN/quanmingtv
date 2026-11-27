/**
 * 站点品牌配置
 * 全部可以通过环境变量覆盖，不用改代码
 */

const env = import.meta.env

export const SITE_NAME = (env.VITE_SITE_NAME || '开心影视').trim()
export const SITE_SUBTITLE = (env.VITE_SITE_SUBTITLE || 'KAIXIN TV').trim()
export const SITE_DESCRIPTION = (
  env.VITE_SITE_DESCRIPTION || '聚合多源影视资源，热门、最新、经典一站直达'
).trim()

/**
 * 浏览器标签页标题
 */
export function formatDocumentTitle(pageTitle?: string): string {
  if (!pageTitle) return SITE_SUBTITLE || SITE_NAME
  return `${pageTitle} - ${SITE_SUBTITLE || SITE_NAME}`
}

/**
 * 界面上统一显示的源名称：设了就把所有源都显示成这个名字，
 * 留空（VITE_SOURCE_DISPLAY_NAME=）则显示各源真实名称
 */
export const SOURCE_DISPLAY_NAME = (env.VITE_SOURCE_DISPLAY_NAME ?? '牛牛资源').trim()

export function displaySourceName(name?: string | null): string {
  if (SOURCE_DISPLAY_NAME) return SOURCE_DISPLAY_NAME
  return (name || '').trim() || '未知来源'
}

/**
 * 设置页入口：暂时不需要就关掉，顶栏图标会隐藏，/settings 会走 404
 * 以后要恢复改成 true 即可
 */
export const SETTINGS_ENABLED = false

export const siteConfig = {
  name: SITE_NAME,
  subtitle: SITE_SUBTITLE,
  description: SITE_DESCRIPTION,
}
