import { fetchPosts, esc } from './_supabase.js'
const STATIC_POSTS=[{slug:'what-shopify-taught-me-about-the-future-of-travel-entrepreneurship',published_at:'2026-11-25',updated_at:'2026-12-29'}]
export async function onRequestGet(context){
 const origin=new URL(context.request.url).origin
 const site=(context.env&&context.env.VITE_SITE_URL)||origin
 const pages=[['/','1.0'],['/about','0.8'],['/speaking','0.9'],['/ventures','0.8'],['/perspectives','0.8'],['/coaching','0.9'],['/blog','0.7'],['/privacy','0.3'],['/work-with-me','0.9']]
 const today=new Date().toISOString().slice(0,10)
 const dbPosts=await fetchPosts(context,'select=slug,published_at,updated_at&published=eq.true&order=published_at.desc')
 const seen=new Set(STATIC_POSTS.map(p=>p.slug))
 const posts=[...STATIC_POSTS,...(Array.isArray(dbPosts)?dbPosts:[]).filter(p=>p.slug&&!seen.has(p.slug)&&p.slug!=='from-ecommerce-to-social-commerce-travel-commerce-revolution')]
 const urls=[...pages.map(([p,pri])=>({loc:site+p,lastmod:today,pri})),...posts.filter(p=>p.slug).map(p=>({loc:site+'/blog/'+encodeURIComponent(p.slug),lastmod:String(p.updated_at||p.published_at||today).slice(0,10),pri:'0.7'}))]
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url>\n    <loc>'+esc(u.loc)+'</loc>\n    <lastmod>'+esc(u.lastmod)+'</lastmod>\n    <priority>'+u.pri+'</priority>\n  </url>').join('\n')+'\n</urlset>\n'
 return new Response(xml,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=3600'}})
}
