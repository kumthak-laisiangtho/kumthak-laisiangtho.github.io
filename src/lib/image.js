// Compress a chosen/taken photo in the browser to a small JPEG data URL,
// so it can be stored directly in participants.avatar_url (no Storage bucket).
export function compressImage(file, { maxSize = 720, quality = 0.82 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file?.type?.startsWith('image/')) {
      reject(new Error('Välj en bildfil.'))
      return
    }
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      try {
        const scale = Math.min(1, maxSize / Math.max(img.naturalWidth, img.naturalHeight))
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        let q = quality
        let dataUrl = canvas.toDataURL('image/jpeg', q)
        // Keep the row small enough for fast Realtime sync on mobile networks.
        while (dataUrl.length > 350_000 && q > 0.45) {
          q -= 0.1
          dataUrl = canvas.toDataURL('image/jpeg', q)
        }
        resolve(dataUrl)
      } catch (e) {
        reject(e)
      } finally {
        URL.revokeObjectURL(url)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Bilden kunde inte läsas. Prova en annan bild.'))
    }
    img.src = url
  })
}

export function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || '?'
}
