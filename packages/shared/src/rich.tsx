import { parseInline, type Inline } from './letters'

const tags = { bold: 'strong', italic: 'em', underline: 'u', strike: 's' } as const

function render(nodes: Inline[]) {
  return nodes.map((node, i) => {
    if (typeof node === 'string') return node
    if (node.type === 'link')
      return (
        <a key={i} href={node.href} target="_blank" rel="noreferrer">
          {render(node.children)}
        </a>
      )
    const Tag = tags[node.type]
    return <Tag key={i}>{render(node.children)}</Tag>
  })
}

// One run of letter text with its bold, italic, underline, strikethrough and links.
export function Rich({ text }: { text: string }) {
  return <>{render(parseInline(text))}</>
}
