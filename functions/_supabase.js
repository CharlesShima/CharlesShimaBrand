export const esc = (s='') => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
let cached = null
const pick = js => [(js.match(/https:\/\/[a-z0-9-]+\.supabase\.co/) || [])[0], (js.match(/sb_publishable_[A-Za-z0-9_-]+/) || [])[0] || (js.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/) || [])[0]]
const fromOrigin = async origin => {
  const html = await fetch(origin + '/').then(r => r.text()).catch(() => '')
  const scripts = [...html.matchAll(/src="([^"]+\.js)"/g)].map(m => m[1])
  const bundles = await Promise.all(scripts.map(src => fetch(new URL(src, origin)).then(r => r.text()).catch(() => '')))
  const found = pick(bundles.join(String.fromCharCode(10)))
  return found[0] && found[1] ? { url: found[0], key: found[1] } : null
}
export async function supaConfig(context) {
  const env = context.env || {}
  if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) return { url: env.VITE_SUPABASE_URL, key: env.VITE_SUPABASE_ANON_KEY }
  if (cached) return cached
  const origin = new URL(context.request.url).origin
  cached = await fromOrigin(origin) || await fromOrigin('https://shimacharles.ca')
  return cached
}
export async function fetchPosts(context, query) {
  const cfg = await supaConfig(context)
  if (!cfg) return []
  const r = await fetch(cfg.url + '/rest/v1/posts?' + query, { headers: { apikey: cfg.key, Authorization: 'Bearer ' + cfg.key } }).catch(() => null)
  if (!r || !r.ok) return []
  const data = await r.json().catch(() => [])
  return Array.isArray(data) ? data : []
}
