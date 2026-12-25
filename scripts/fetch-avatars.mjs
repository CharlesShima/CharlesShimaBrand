import { writeFileSync, mkdirSync } from 'node:fs'
mkdirSync('public/images', { recursive: true })
const people = [
  ['testimonial-maurice-foley.jpg', ['https://travelnoire.com/meet-maurice-foley-founder-of-the-black-travel-expo']],
  ['testimonial-juan-sanchez.jpg', ['https://www.linkedin.com/in/juan-sebastian-sanchez-chica-%F0%9F%87%A8%F0%9F%87%B4-62015a60/']],
  ['testimonial-genevieve-white.jpg', ['https://campion-comms.co.uk/about-genevieve/']],
]
const ua = { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36' }
for (const [file, pages] of people) {
  for (const profile of pages) {
    const html = await fetch(profile, { headers: ua }).then(r => r.text()).catch(() => '')
    const m = html.match(/property="og:image" content="([^"]+)"/) || html.match(/content="([^"]+)" property="og:image"/) || html.match(/name="twitter:image" content="([^"]+)"/)
    const url = m && m[1].replace(/&amp;/g, '&')
    console.log(file, url ? 'found image' : 'no image', html.length)
    const img = url ? await fetch(new URL(url, profile), { headers: ua }).catch(() => null) : null
    const buf = img && img.ok ? Buffer.from(await img.arrayBuffer()) : null
    buf && buf.length > 1000 && writeFileSync('public/images/' + file, buf)
    console.log(file, buf ? buf.length : 0)
  }
}
