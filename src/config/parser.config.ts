export interface PlayParser {
  id: string
  name: string
  // 解析服务地址前缀，实际使用时拼上 encodeURIComponent(播放地址)
  url: string
}

// 没有配置 VITE_PLAY_PARSERS 时用的默认线路，配置后以环境变量为准
const DEFAULT_PARSERS: PlayParser[] = [
  { id: 'shandian', name: '闪电', url: 'https://www.shankubf.com/m3u8/?url=' },
  { id: 'sone', name: '索尼', url: 'https://dxfbk.com/?url=' },
  { id: 'wujin', name: '无尽', url: 'https://jx.xllmcms.com/dplayer/?url=' },
]

const HTTP_URL = /^https?:\/\/\S+$/i
const ENV_ASSIGNMENT = /^[A-Za-z_][A-Za-z0-9_]*\s*=\s*/
const PARSER_ASSIGNMENT = /^VITE_PLAY_PARSERS\s*=\s*/

// 解析 "名称|解析地址,名称|解析地址"：容忍整段 .env、注释行和 NAME= 前缀
const parseParserList = (raw: string): PlayParser[] => {
  const lines = raw
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line.length > 0 && !line.startsWith('#'))

  const valueLines = lines.filter(line => PARSER_ASSIGNMENT.test(line))
  const selected = valueLines.length > 0 ? valueLines : lines

  const parsers: PlayParser[] = []
  selected
    .map(line => line.replace(ENV_ASSIGNMENT, '').trim())
    .join(',')
    .split(',')
    .map(item => item.trim())
    .filter(Boolean)
    .forEach(item => {
      const separator = item.indexOf('|')
      if (separator === -1) return

      const name = item.slice(0, separator).trim()
      const url = item.slice(separator + 1).split('#')[0].trim()
      if (!name || !HTTP_URL.test(url)) return
      // 用名称当 id：线路顺序变了，之前记住的选择也不会指到别的线路
      if (parsers.some(parser => parser.id === name)) return

      parsers.push({ id: name, name, url })
    })

  return parsers
}

const configuredParsers = String(import.meta.env.VITE_PLAY_PARSERS ?? '').trim()

// 站点自带的播放器不再作为一条线路出现：播放只走这里配置的解析接口
export const PLAY_PARSERS: PlayParser[] = configuredParsers
  ? parseParserList(configuredParsers)
  : DEFAULT_PARSERS

export const DEFAULT_PARSER_ID = PLAY_PARSERS[0]?.id ?? ''

export const PARSER_STORAGE_KEY = 'kx-play-parser'

export const getActiveParser = (id: string): PlayParser | undefined =>
  PLAY_PARSERS.find(parser => parser.id === id) ?? PLAY_PARSERS[0]
