const MAURICE='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNFnc9phaSf5y7cw8QpEffNvBXgcHiF5dkx6NrzpkrIA&s=10';
export function mergeTestimonialAvatars(items=[],defaults=[]){
 const byName=new Map(defaults.map(d=>[String(d.name||'').toLowerCase(),d]));
 return items.map(item=>{
  const name=String(item.name||'');const base=byName.get(name.toLowerCase())||{};
  const merged={...base,...item};
  if(/Maurice Foley/i.test(name))merged.avatar=MAURICE;
  if(/Juan/i.test(name))merged.initials='JS';
  if(/Genevieve/i.test(name))merged.initials='GW';
  return merged;
 });
}
