import { readFile, readdir, access } from 'node:fs/promises'
import { extname } from 'node:path'
import assert from 'node:assert/strict'
for (const page of ['index.html', 'album/index.html', 'dog-life/index.html']) await access('dist/' + page)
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
