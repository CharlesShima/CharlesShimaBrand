// Netlify Edge Function: serves /sitemap.xml live from the database,
// so a new blog post is listed for Google the moment you publish it.
// Falls back to the sitemap built with the site if the database can't be reached.

const SITE = 'https://shimacharles.ca'
const PAGES = ['/', '/about', '/contribute', '/speaking', '/ventures', '/perspectives', '/blog', '/work-with-me']

export default async (request, context) => {
  try {
    const base = Netlify.env.get('VITE_SUPABASE_URL')
    const key = Netlify.env.get('VITE_SUPABASE_ANON_KEY')
    if (!base || !key) return context.next()
    const res = await fetch(
      `${base.replace(/\/$/, '')}/rest/v1/posts?select=slug,published_at&published=eq.true&order=published_at.desc`,
      { headers: { apikey: key, Accept: 'application/json' } }
    )
    /* static posts included even if DB fails */
    const dbPosts = res.ok ? await res.json() : []; const STATIC_POSTS=[{slug:'from-ecommerce-to-social-commerce-travel-commerce-revolution',published_at:'2026-12-29'},{slug:'what-shopify-taught-me-about-the-future-of-travel-entrepreneurship',published_at:'2026-01-15'}]; const posts=[...STATIC_POSTS,...(Array.isArray(dbPosts) ? dbPosts : []).filter((p)=>!STATIC_POSTS.some((s)=>s.slug===p.slug))]
    const latest = posts[0]?.published_at?.slice(0, 10)
    const entry = (loc, lastmod) =>
      `  <url><loc>${SITE}${loc}</loc>${lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : ''}</url>`
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
  ...PAGES.map((p) => entry(p, p === '/perspectives' ? latest : undefined)),
  ...posts.map((p) => entry(`/blog/${encodeURIComponent(p.slug)}`, p.published_at)),
].join('\n')}
</urlset>
`
    return new Response(xml, {
      headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=600' },
    })
  } catch {
    return context.next()
  }
}

export const config = { path: '/sitemap.xml' }
