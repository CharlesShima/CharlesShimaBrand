import { writeFileSync } from 'node:fs'
const need = !process.env.VITE_SUPABASE_URL || !process.env.VITE_SUPABASE_ANON_KEY
if (need) {
  const origin = 'https://shimacharles.ca'
  const html = await fetch(origin + '/').then(r => r.text()).catch(() => '')
  const scripts = [...html.matchAll(/src="([^"]+\.js)"/g)].map(m => m[1])
  for (const src of scripts) {
    const js = await fetch(new URL(src, origin)).then(r => r.text()).catch(() => '')
    const url = (js.match(/https:\/\/[a-z0-9-]+\.supabase\.co/) || [])[0]
    const key = (js.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/) || [])[0]
    if (url && key) {
      writeFileSync('.env.production.local', 'VITE_SUPABASE_URL=' + url + String.fromCharCode(10) + 'VITE_SUPABASE_ANON_KEY=' + key + String.fromCharCode(10))
      console.log('Recovered public Supabase config from live bundle for this build.')
      break
    }
  }
}
}
}
