export const esc = (s='') => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
let cached=null
export async function supaConfig(context){
 const env=context.env||{}
 if(env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) return {url:env.VITE_SUPABASE_URL,key:env.VITE_SUPABASE_ANON_KEY}
 if(cached) return cached
 try{
  const origin=new URL(context.request.url).origin
  const html=await (await fetch(origin+'/')).text()
  const scripts=[...html.matchAll(/src="([^"]+\.js)"/g)].map(m=>m[1])
  for(const src of scripts){
   const js=await (await fetch(new URL(src,origin))).text()
   const url=(js.match(/https:\/\/[a-z0-9-]+\.supabase\.co/)||[])[0]
   const key=(js.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/)||[])[0]
   if(url&&key){cached={url,key};return cached}
  }
 }catch(e){}
 return null
}
export async function fetchPosts(context,query){
 const cfg=await supaConfig(context); if(!cfg) return []
 try{
  const r=await fetch(cfg.url+'/rest/v1/posts?'+query,{headers:{apikey:cfg.key,Authorization:'Bearer '+cfg.key}})
  if(!r.ok) return []
  const data=await r.json(); return Array.isArray(data)?data:[]
 }catch(e){return []}
}
