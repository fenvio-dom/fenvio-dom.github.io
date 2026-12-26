import { fit, randomName } from '../src/fit'

const base = document.querySelector<HTMLInputElement>('#base')!
const list = document.querySelector<HTMLUListElement>('#list')!
const saved = localStorage.getItem('photo-base')
if (saved) base.value = saved
base.addEventListener('change', () => localStorage.setItem('photo-base', base.value.replace(/\/+$/, '')))

// Drawing to a canvas keeps only pixels, so EXIF data such as GPS is dropped.
async function convert(file: File) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const size = fit(bitmap.width, bitmap.height, 1600)
  const canvas = document.createElement('canvas')
  Object.assign(canvas, size)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, size.width, size.height)
  bitmap.close()
  const encode = (type: string) =>
    new Promise<Blob | null>((done) => canvas.toBlob(done, type, type === 'image/webp' ? 0.82 : 0.85))
  // Safari cannot encode WebP and silently returns PNG instead.
  let blob = await encode('image/webp')
  if (!blob || blob.type !== 'image/webp') blob = await encode('image/jpeg')
  if (!blob) throw new Error('编码失败')
  const name = randomName(crypto.getRandomValues(new Uint8Array(8))) + (blob.type === 'image/webp' ? '.webp' : '.jpg')
  return { blob, name, size }
}

document.querySelector<HTMLInputElement>('#files')!.addEventListener('change', async (e) => {
  const input = e.currentTarget as HTMLInputElement
  for (const file of Array.from(input.files ?? [])) {
    const item = document.createElement('li')
    list.append(item)
    try {
      const { blob, name, size } = await convert(file)
      const url = URL.createObjectURL(blob)
      const link = Object.assign(document.createElement('a'), { href: url, download: name })
      link.click()
      const prefix = base.value.replace(/\/+$/, '')
      const preview = Object.assign(document.createElement('img'), { src: url, alt: '' })
      const info = document.createElement('div')
      info.append(
        `${name} · ${size.width}×${size.height} · ${Math.round(blob.size / 1024)} KB`,
        Object.assign(document.createElement('code'), { textContent: `![](${prefix}/${name})` }),
        Object.assign(document.createElement('code'), { textContent: JSON.stringify(name) }),
      )
      item.append(preview, info)
    } catch {
      item.className = 'error'
      item.textContent = file.name + '：无法读取。HEIC 照片请改用 Safari，或先导出为 JPEG。'
    }
  }
  input.value = ''
})
