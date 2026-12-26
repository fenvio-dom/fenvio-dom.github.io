// Letters are Markdown files in content/letters. Only a small, safe subset is
// supported: a front matter block, then paragraphs, headings, lists, quotes,
// dividers and images, with bold, italic, underline, strikethrough and links.
export type Block =
  | { type: 'text' | 'heading' | 'quote'; text: string }
  | { type: 'list'; start?: number; items: string[] } // numbered when start is set
  | { type: 'image'; src: string; alt: string }
  | { type: 'rule' }
export type Inline =
  | string
  | { type: 'bold' | 'italic' | 'underline' | 'strike'; children: Inline[] }
  | { type: 'link'; href: string; children: Inline[] }
export interface Letter {
  id: string
  title: string
  date: string
  description?: string
  blocks: Block[]
}

const image = /^!\[([^\]]*)\]\(([^)\s]+)\)$/

export function parseLetter(id: string, source: string): Letter {
  const text = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text)
  if (!match) throw new Error(id + ': 缺少开头的 --- 信息块')
  const meta: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const pair = /^(\w+):\s*(.*)$/.exec(line.trim())
    if (pair) meta[pair[1]] = pair[2].replace(/^(['"])(.*)\1$/, '$2')
  }
  const title = meta.title?.trim()
  const date = meta.date?.trim()
  if (!title) throw new Error(id + ': 缺少 title')
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)))
    throw new Error(id + ': date 应写成 2025-12-26 这样的格式')
  const blocks: Block[] = []
  for (const chunk of match[2].split(/\n\s*\n/)) {
    let lines: string[] = []
    let quoting = false
    let list: Extract<Block, { type: 'list' }> | undefined
    const flush = () => {
      const joined = lines.join('\n').trim()
      if (joined) blocks.push({ type: quoting ? 'quote' : 'text', text: joined })
      if (list) blocks.push(list)
      lines = []
      quoting = false
      list = undefined
    }
    for (const line of chunk.split('\n')) {
      const pic = image.exec(line.trim())
      if (!pic) {
        const trimmed = line.trim()
        if (trimmed.startsWith('![')) throw new Error(id + ': 图片应单独一行，写成 ![说明](https://...) ' + line)
        const quote = /^>\s?(.*)$/.exec(trimmed)
        const item = /^(?:[-*]|(\d{1,3})\.)\s+(.+)$/.exec(trimmed)
        const heading = /^#{1,3}\s+(.+)$/.exec(trimmed)
        if (quote) {
          if (!quoting) flush()
          quoting = true
          lines.push(quote[1])
        } else if (item) {
          const start = item[1] === undefined ? undefined : Number(item[1])
          if (!list || (list.start === undefined) !== (start === undefined)) {
            flush()
            list = { type: 'list', start, items: [] }
          }
          list.items.push(item[2])
        } else if (heading || /^-{3,}$/.test(trimmed)) {
          flush()
          blocks.push(heading ? { type: 'heading', text: heading[1] } : { type: 'rule' })
        } else {
          if (quoting || list) flush()
          lines.push(line)
        }
        continue
      }
      let url: URL
      try {
        url = new URL(pic[2])
      } catch {
        throw new Error(id + ': 图片地址无效 ' + pic[2])
      }
      if (url.protocol !== 'https:') throw new Error(id + ': 图片必须使用 https 地址 ' + pic[2])
      flush()
      blocks.push({ type: 'image', src: url.href, alt: pic[1].trim() })
    }
    flush()
  }
  return { id, title, date, description: meta.description?.trim() || undefined, blocks }
}

// Written here instead of using a Markdown library because CommonMark leaves
// **中文：**后面 unbolded: it expects spaces around the markers.
const styles = [
  ['literal', /\\([\\*~<>[\]()#.-])/],
  ['bold', /\*\*(?=\S)([\s\S]*?\S)\*\*(?!\*)/],
  ['italic', /\*(?![\s*])([\s\S]*?[^\s*])\*(?!\*)/],
  ['underline', /<u>([\s\S]*?)<\/u>/],
  ['strike', /~~(?=\S)([\s\S]*?\S)~~/],
  ['link', /(?<!!)\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/],
] as const

export function parseInline(text: string): Inline[] {
  let first: { type: (typeof styles)[number][0]; match: RegExpExecArray } | undefined
  for (const [type, pattern] of styles) {
    const match = pattern.exec(text)
    if (match && (!first || match.index < first.match.index)) first = { type, match }
  }
  if (!first) return text ? [text] : []
  const { type, match } = first
  const node: Inline =
    type === 'literal'
      ? match[1]
      : type === 'link'
        ? { type, href: match[2], children: parseInline(match[1]) }
        : { type, children: parseInline(match[1]) }
  return [...parseInline(text.slice(0, match.index)), node, ...parseInline(text.slice(match.index + match[0].length))]
}

// A letter dated in the future stays sealed until its day, so a letter for the
// anniversary can be written ahead of time.
export function openedLetters(letters: Letter[], today: string): Letter[] {
  return letters.filter((letter) => letter.date <= today)
}

export function loadLetters(files: Record<string, string>): Letter[] {
  const letters: Letter[] = []
  for (const [path, source] of Object.entries(files)) {
    try {
      letters.push(parseLetter(path.split('/').pop()!, source))
    } catch (error) {
      console.error(error)
    }
  }
  return letters.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
}
