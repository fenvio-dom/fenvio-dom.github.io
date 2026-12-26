import { readFile, readdir } from 'node:fs/promises'
import { extname } from 'node:path'
import assert from 'node:assert/strict'
// Every route is a copy of the single-page app, because GitHub Pages has no rewrites.
const app = await readFile('dist/index.html', 'utf8')
for (const page of ['album/index.html', 'dog-life/index.html', '404.html'])
  assert.equal(await readFile('dist/' + page, 'utf8'), app, page + ' should be a copy of index.html')
for (const name of await readdir('dist', { recursive: true, withFileTypes: true })) {
  if (name.isDirectory()) continue
  const file = name.parentPath + '/' + name.name
  assert(
    name.isFile() && ['.html', '.js', '.svg', '.css', '.woff2', '.txt', '.json'].includes(extname(file)),
    file,
  )
  if (file.endsWith('.woff2')) continue
  const text = await readFile(file, 'utf8')
  assert(
    !/sb_secret_[A-Za-z0-9_-]{8,}|data:image\/(png|webp|jpeg);base64|file:\/\/\/|\/Volumes\/Extra\/|七周年本地相册/.test(
      text,
    ),
    file,
  )
}
const config = JSON.parse(await readFile('dist/photos.json', 'utf8'))
assert(
  !JSON.stringify(config).match(/"visibility":"(members|private)"|[?&](token|signature|x-amz-signature)=/i),
  'Public photos.json cannot contain protected entries',
)
console.log('Static pages and public files checked')
