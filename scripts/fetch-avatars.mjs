import { writeFileSync, mkdirSync } from 'node:fs'
mkdirSync('public/images', { recursive: true })
const people = [
  ['testimonial-maurice-foley.jpg', 'https://www.linkedin.com/in/mauricefoley491132118/'],
  ['testimonial-juan-sanchez.jpg', 'https://www.linkedin.com/in/juan-sebastian-sanchez-chica-%F0%9F%87%A8%F0%9F%87%B4-62015a60/'],
  ['testimonial-genevieve-white.jpg', 'https://www.linkedin.com/in/copywritingfortourism/'],
]
const ua = { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36' }
for (const [file, profile] of people) {
  const html = await fetch(profile, { headers: ua }).then(r => r.text()).catch(() => '')
  const m = html.match(/property="og:image" content="([^"]+)"/) || html.match(/content="([^"]+)" property="og:image"/)
  const url = m && m[1].replace(/&amp;/g, '&')
  console.log(file, url ? 'found profile image' : 'no profile image found', html.length)
  const img = url ? await fetch(url, { headers: ua }).catch(() => null) : null
  const buf = img && img.ok ? Buffer.from(await img.arrayBuffer()) : null
  buf && buf.length > 1000 && writeFileSync('public/images/' + file, buf)
  console.log(file, buf ? buf.length : 0)
}
