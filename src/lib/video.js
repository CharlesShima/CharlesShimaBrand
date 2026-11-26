// Reads a YouTube or TikTok link and works out how to embed it.
// Used by the admin (to check links as you paste them) and by blog posts (to show them).

export function parseVideo(rawUrl) {
  const url = String(rawUrl || '').trim()
  if (!url) return { ok: false, reason: 'empty' }
  let u
  try {
    u = new URL(url.startsWith('http') ? url : `https://${url}`)
  } catch {
    return { ok: false, reason: 'That doesn’t look like a web address.' }
  }
  const host = u.hostname.replace(/^www\.|^m\./, '')

  // YouTube: watch?v=, youtu.be/, /shorts/, /embed/, /live/
  if (host === 'youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com' || host === 'music.youtube.com') {
    let id = null
    let vertical = false
    if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0]
    else if (u.searchParams.get('v')) id = u.searchParams.get('v')
    else {
      const m = u.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/)
      if (m) {
        id = m[2]
        vertical = m[1] === 'shorts'
      }
    }
    if (!id || !/^[\w-]{6,20}$/.test(id)) return { ok: false, reason: 'Paste the address of one YouTube video.' }
    return {
      ok: true,
      platform: 'youtube',
      label: vertical ? 'YouTube Short' : 'YouTube video',
      id,
      vertical,
      embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
      thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      watch: vertical ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`,
    }
  }

  // TikTok: tiktok.com/@name/video/1234567890
  if (host.endsWith('tiktok.com')) {
    const m = u.pathname.match(/\/video\/(\d{8,25})/)
    if (m)
      return {
        ok: true,
        platform: 'tiktok',
        label: 'TikTok video',
        id: m[1],
        vertical: true,
        embed: `https://www.tiktok.com/embed/v2/${m[1]}`,
        thumb: null,
        watch: url,
      }
    if (host === 'vt.tiktok.com' || host === 'vm.tiktok.com' || u.pathname.startsWith('/t/'))
      return {
        ok: false,
        short: true,
        reason:
          'This is a TikTok share link. Open it in your browser, then copy the full address from the address bar (it looks like tiktok.com/@name/video/123…).',
      }
    return { ok: false, reason: 'Paste the address of one TikTok video (tiktok.com/@name/video/…).' }
  }

  return { ok: false, reason: 'Only YouTube and TikTok links can be shown as videos.' }
}
