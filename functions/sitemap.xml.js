import { fetchPosts, esc } from './_supabase.js'
export async function onRequestGet(context){
 const origin=new URL(context.request.url).origin
 const site=(context.env&&context.env.VITE_SITE_URL)||origin
 const pages=[['/', '1.0'],['/about','0.8'],['/speaking','0.9'],['/ventures','0.8'],['/perspectives','0.8'],['/coaching','0.9'],['/blog','0.7'],['/privacy','0.3'],['/work-with-me','0.9']]
 const today=new Date().toISOString().slice(0,10)
 const posts=await fetchPosts(context,'select=slug,published_at,updated_at&published=eq.true&order=published_at.desc')
 const urls=[...pages.map(([p,pri])=>({loc:site+p,lastmod:today,pri})),...posts.filter(p=>p.slug).map(p=>({loc:site+'/blog/'+encodeURIComponent(p.slug),lastmod:String(p.updated_at||p.published_at||today).slice(0,10),pri:'0.7'}))]
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url>\n    <loc>'+esc(u.loc)+'</loc>\n    <lastmod>'+esc(u.lastmod)+'</lastmod>\n    <priority>'+u.pri+'</priority>\n  </url>').join('\n')+'\n</urlset>\n'
 return new Response(xml,{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=3600'}})
}
