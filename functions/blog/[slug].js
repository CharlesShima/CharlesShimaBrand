import { fetchPosts, esc } from '../_supabase.js'
export async function onRequestGet(context){
 const url=new URL(context.request.url); const slug=context.params.slug
 const origin=url.origin; const site=(context.env&&context.env.VITE_SITE_URL)||origin
 const posts=await fetchPosts(context,'select=title,excerpt,cover_url,published_at,updated_at,seo_title,seo_description&slug=eq.'+encodeURIComponent(slug)+'&published=eq.true&limit=1')
 const indexRes=await fetch(origin+'/')
 let html=await indexRes.text()
 const post=posts[0]
 if(post){
  const title=post.seo_title||((post.title||'Perspectives')+' | Charles Shima')
  const desc=post.seo_description||post.excerpt||'Perspectives from Charles Shima, Architect of the Travelpreneur Economy.'
  const canonical=site+'/blog/'+encodeURIComponent(slug)
  const image=post.cover_url?new URL(post.cover_url,site).href:site+'/images/Charles_Shima_Feature_25_g65b.jpg'
  const ld={'@context':'https://schema.org','@type':'BlogPosting',headline:post.title,description:desc,image,url:canonical,datePublished:post.published_at||undefined,dateModified:post.updated_at||post.published_at||undefined,author:{'@type':'Person',name:'Charles Shima',url:site+'/'},publisher:{'@type':'Person',name:'Charles Shima'}}
  const tags='<title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'" /><link rel="canonical" href="'+esc(canonical)+'" /><meta property="og:type" content="article" /><meta property="og:title" content="'+esc(title)+'" /><meta property="og:description" content="'+esc(desc)+'" /><meta property="og:url" content="'+esc(canonical)+'" /><meta property="og:image" content="'+esc(image)+'" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content="'+esc(title)+'" /><meta name="twitter:description" content="'+esc(desc)+'" /><meta name="twitter:image" content="'+esc(image)+'" /><script type="application/ld+json">'+JSON.stringify(ld).replace(/</g,'\\u003c')+'</'+'script>'
  html=html.replace(/<title>[^<]*<\/title>/i,tags)
 }
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
