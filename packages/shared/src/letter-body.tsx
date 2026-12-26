import { imageReferrer } from './images'
import type { Block } from './letters'
import { Rich } from './rich'

function Part({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return (
        <p>
          <Rich text={block.text} />
        </p>
      )
    case 'heading':
      return (
        <h3>
          <Rich text={block.text} />
        </h3>
      )
    case 'quote':
      return (
        <blockquote>
          <Rich text={block.text} />
        </blockquote>
      )
    case 'list': {
      const Tag = block.start === undefined ? 'ul' : 'ol'
      return (
        <Tag start={block.start}>
          {block.items.map((item, i) => (
            <li key={i}>
              <Rich text={item} />
            </li>
          ))}
        </Tag>
      )
    }
    case 'image':
      return (
        <figure>
          <img src={block.src} alt={block.alt} loading="lazy" referrerPolicy={imageReferrer(block.src)} />
          {block.alt && <figcaption>{block.alt}</figcaption>}
        </figure>
      )
    case 'rule':
      return <hr />
  }
}

export function LetterBody({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => <Part key={i} block={block} />)
}
