import { writeFileSync } from 'node:fs'
if (!process.env.VITE_SUPABASE_URL || !process.env.VITE_SUPABASE_ANON_KEY) {
  try {
    const origin = 'https://shimacharles.ca'
    const html = await (await fetch(origin + '/')).text()
    const scripts = [...html.matchAll(/src="([^"]+\.js)"/g)].map(m => m[1])
    for (const src of scripts) {
      const js = await (await fetch(new URL(src, origin))).text()
      const url = (js.match(/https:\/\/[a-z0-9-]+\.supabase\.co/) || [])[0]
      const key = (js.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/) || [])[0]
      if (url && key) {
        writeFileSync('.env.production.local', 'VITE_SUPABASE_URL=' + url + '\nVITE_SUPABASE_ANON_KEY=' + key + '\n')
        console.log('Recovered public Supabase config from live bundle for this build.')
        break
      }
    }
  } catch (e) { console.warn('fetch-env skipped:', e.message) }
}

}
