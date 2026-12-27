// Compress a chosen/taken photo in the browser to a small JPEG data URL,
// so it can be stored directly in participants.avatar_url (no Storage bucket).
// Robust against: empty MIME type (some Android pickers), EXIF orientation
// (selfies), very large photos, and HEIC/HEIF (iPhone) which most browsers
// cannot decode — those get a clear, translatable error code instead.
export async function compressImage(file, { maxSize = 720, quality = 0.82 } = {}) {
  if (!file) throw new Error('photo-error')
  const type = file.type || ''
  const name = (file.name || '').toLowerCase()
  const isHeic = type.includes('heic') || type.includes('heif') || /\.(heic|heif)$/.test(name)
  const looksImage = type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/.test(name)
  if (!looksImage) throw new Error('photo-error')

  let bitmap = null
  let img = null
  let url = null
  try {
    if ('createImageBitmap' in window) {
      try {
        bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
      } catch {
        bitmap = null // fall through to <img> decoding
      }
    }
    if (!bitmap) {
      url = URL.createObjectURL(file)
      img = await new Promise((resolve, reject) => {
        const el = new Image()
        el.onload = () => resolve(el)
        el.onerror = () => reject(new Error(isHeic ? 'photo-heic' : 'photo-error'))
        el.src = url
      })
    }
    const src = bitmap || img
    const w = src.width || src.naturalWidth
    const h = src.height || src.naturalHeight
    if (!w || !h) throw new Error('photo-error')
    const scale = Math.min(1, maxSize / Math.max(w, h))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(w * scale))
    canvas.height = Math.max(1, Math.round(h * scale))
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(src, 0, 0, canvas.width, canvas.height)
    let q = quality
    let dataUrl = canvas.toDataURL('image/jpeg', q)
    while (dataUrl.length > 350_000 && q > 0.45) {
      q -= 0.1
      dataUrl = canvas.toDataURL('image/jpeg', q)
    }
    return dataUrl
  } catch (e) {
    if (e.message === 'photo-heic' || e.message === 'photo-error') throw e
    throw new Error(isHeic ? 'photo-heic' : 'photo-error')
  } finally {
    if (bitmap?.close) bitmap.close()
    if (url) URL.revokeObjectURL(url)
  }
}

export function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || '?'
}
