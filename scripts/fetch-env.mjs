import { writeFileSync } from 'node:fs'
const need = !process.env.VITE_SUPABASE_URL || !process.env.VITE_SUPABASE_ANON_KEY
const origin = 'https://shimacharles.ca'
const html = need ? await fetch(origin + '/').then(r => r.text()).catch(() => '') : ''
const scripts = [...html.matchAll(/src="([^"]+\.js)"/g)].map(m => m[1])
const bundles = await Promise.all(scripts.map(src => fetch(new URL(src, origin)).then(r => r.text()).catch(() => '')))
const js = bundles.join(String.fromCharCode(10))
const url = (js.match(/https:\/\/[a-z0-9-]+\.supabase\.co/) || [])[0]
const pub = (js.match(/sb_publishable_[A-Za-z0-9_-]+/) || [])[0]
const jwt = (js.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/) || [])[0]
const key = pub || jwt
const ok = need && url && key
console.log('fetch-env scripts', scripts.length, 'bundle chars', js.length, 'url', url || 'none', 'key type', pub ? 'publishable' : jwt ? 'jwt' : 'none', 'key len', key ? key.length : 0)
const test = ok ? await fetch(url + '/rest/v1/posts?select=slug&published=eq.true', { headers: { apikey: key, Authorization: 'Bearer ' + key } }).catch(() => null) : null
const rows = test && test.ok ? await test.json().catch(() => []) : []
console.log('fetch-env posts test status', test ? test.status : 'none', 'rows', Array.isArray(rows) ? rows.length : 'not-array')
ok && writeFileSync('.env', 'VITE_SUPABASE_URL=' + url + String.fromCharCode(10) + 'VITE_SUPABASE_ANON_KEY=' + key + String.fromCharCode(10))
ok && writeFileSync('.env.production.local', 'VITE_SUPABASE_URL=' + url + String.fromCharCode(10) + 'VITE_SUPABASE_ANON_KEY=' + key + String.fromCharCode(10))
