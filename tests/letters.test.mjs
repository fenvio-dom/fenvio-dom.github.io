import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { loadLetters, openedLetters, parseInline, parseLetter } from '../packages/shared/src/letters.ts'
import { fit, randomName } from '../apps/tools/src/fit.ts'

test('front matter, paragraphs, line breaks and images', () => {
  const letter = parseLetter(
    'a.md',
    '---\ntitle: "第一封信"\ndate: 2025-12-26\n---\n第一段\n还是第一段\n\n![晚霞](https://img.xiao-hei.com/a.webp)\n第二段\n',
  )
  assert.equal(letter.title, '第一封信')
  assert.equal(letter.date, '2025-12-26')
  assert.deepEqual(letter.blocks, [
    { type: 'text', text: '第一段\n还是第一段' },
    { type: 'image', src: 'https://img.xiao-hei.com/a.webp', alt: '晚霞' },
    { type: 'text', text: '第二段' },
  ])
})

test('invalid letters are rejected', () => {
  const ok = '---\ntitle: A\ndate: 2025-01-01\n---\n'
  assert.doesNotThrow(() => parseLetter('ok.md', ok))
  for (const bad of [
    'no front matter',
    '---\ndate: 2025-01-01\n---\n',
    '---\ntitle: A\ndate: 2025/01/01\n---\n',
    ok + '![](http://img.xiao-hei.com/a.webp)',
    ok + '![](file:///Users/me/a.jpg)',
    ok + '![](javascript:alert(1))',
    ok + '![](a.webp)',
  ])
    assert.throws(() => parseLetter('bad.md', bad))
})

test('newest letters first, broken files skipped', () => {
  const orig = console.error
  console.error = () => {}
  try {
    const list = loadLetters({
      'x/old.md': '---\ntitle: Old\ndate: 2020-01-01\n---\n',
      'x/new.md': '---\ntitle: New\ndate: 2024-01-01\n---\n',
      'x/broken.md': 'oops',
    })
    assert.deepEqual(list.map((l) => l.title), ['New', 'Old'])
  } finally {
    console.error = orig
  }
})

test('every committed letter parses', async () => {
  const dir = 'content/letters/'
  for (const name of (await readdir(dir)).filter((n) => n.endsWith('.md')))
    parseLetter(name, await readFile(dir + name, 'utf8'))
})

test('photo resize never upscales and keeps aspect', () => {
  assert.deepEqual(fit(4032, 3024, 1600), { width: 1600, height: 1200 })
  assert.deepEqual(fit(3024, 4032, 1600), { width: 1200, height: 1600 })
  assert.deepEqual(fit(800, 600, 1600), { width: 800, height: 600 })
  assert.equal(randomName(new Uint8Array([0, 15, 255])), '000fff')
})

test('letters dated in the future stay sealed until their day', () => {
  const list = loadLetters({
    'x/a.md': '---\ntitle: A\ndate: 2026-12-25\n---\n',
    'x/b.md': '---\ntitle: B\ndate: 2026-12-26\n---\n',
  })
  assert.deepEqual(openedLetters(list, '2026-12-25').map((l) => l.title), ['A'])
  assert.deepEqual(openedLetters(list, '2026-12-26').map((l) => l.title), ['B', 'A'])
})

test('the list takes its line from the description only', () => {
  const head = '---\ntitle: A\ndate: 2025-01-01\n'
  assert.equal(parseLetter('a.md', head + 'description: 一句话\n---\n正文').description, '一句话')
  assert.equal(parseLetter('a.md', head + '---\n正文').description, undefined)
})

test('headings, lists, quotes and dividers', () => {
  const body = '## 小事\n- 一\n- 二\n3. 三\n> 引用\n> 第二行\n接着写\n\n---\n2019. 那年'
  assert.deepEqual(parseLetter('a.md', '---\ntitle: A\ndate: 2025-01-01\n---\n' + body).blocks, [
    { type: 'heading', text: '小事' },
    { type: 'list', start: undefined, items: ['一', '二'] },
    { type: 'list', start: 3, items: ['三'] },
    { type: 'quote', text: '引用\n第二行' },
    { type: 'text', text: '接着写' },
    { type: 'rule' },
    { type: 'text', text: '2019. 那年' },
  ])
})

test('inline styles work next to Chinese text and nest', () => {
  const bold = (...children) => ({ type: 'bold', children })
  const italic = (...children) => ({ type: 'italic', children })
  assert.deepEqual(parseInline('**给你：**后面'), [bold('给你：'), '后面'])
  assert.deepEqual(parseInline('***又粗又斜***'), [bold(italic('又粗又斜'))])
  assert.deepEqual(parseInline('*斜**粗**斜*'), [italic('斜', bold('粗'), '斜')])
  assert.deepEqual(parseInline('<u>线</u>~~删~~'), [
    { type: 'underline', children: ['线'] },
    { type: 'strike', children: ['删'] },
  ])
  assert.deepEqual(parseInline('[站](https://xiao-hei.com/)'), [
    { type: 'link', href: 'https://xiao-hei.com/', children: ['站'] },
  ])
  assert.deepEqual(parseInline('[坏](javascript:alert(1))'), ['[坏](javascript:alert(1))'])
  assert.deepEqual(parseInline('\\*原样\\*'), ['*', '原样', '*'])
  assert.deepEqual(parseInline('<img src=x> 2 * 3'), ['<img src=x> 2 * 3'])
})
