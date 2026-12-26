import React,{useRef,useState} from 'react';
const MAURICE='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNFnc9phaSf5y7cw8QpEffNvBXgcHiF5dkx6NrzpkrIA&s=10';
function initials(t){if(/Juan/.test(t.name))return'JS';if(/Genevieve/.test(t.name))return'GW';return t.initials||t.name.split(' ').map(w=>w[0]).slice(0,2).join('');}
function Avatar({t}){const[src,setSrc]=useState(/Maurice Foley/.test(t.name)?MAURICE:(t.avatar&&!/maurice-foley/.test(t.avatar)?t.avatar:''));return src?<img className="rx-avatar" src={src} alt={t.name} onError={()=>setSrc('')}/>:<span className="rx-avatar" aria-hidden="true">{initials(t)}</span>;}
export default function Testimonials({items=[]}){
 const[open,setOpen]=useState(null);const[active,setActive]=useState(0);const track=useRef(null);
 const list=items.filter(Boolean);if(!list.length)return null;
 return <div className="rx-testimonials">
  <div className="rx-glide rx-testi-track" ref={track} onScroll={e=>{const el=e.currentTarget;setActive(Math.round(el.scrollLeft/(el.children[0].offsetWidth+14)));}}>
   {list.map((t,i)=><blockquote key={t.name+i} className="rx-tcard">
    <p className="rx-quote">{t.quote}</p>
    {t.quote.length>110&&<button type="button" className="rx-readmore" onClick={()=>setOpen(t)}>Read more</button>}
    <footer className="rx-tfoot"><Avatar t={t}/><span><strong>{t.name}</strong>{t.role&&<small>{t.role}</small>}</span></footer>
   </blockquote>)}
  </div>
  <div className="rx-dots" aria-label="Testimonial navigation">{list.map((t,i)=><button key={i} type="button" aria-label={'Go to testimonial '+(i+1)} className={i===active?'on':''} onClick={()=>track.current.children[i].scrollIntoView({behavior:'smooth',inline:'start',block:'nearest'})}/>)}</div>
  {open&&<div className="rx-overlay open" onClick={()=>setOpen(null)}><div className="rx-sheet" role="dialog" aria-modal="true" aria-label={'Full testimonial from '+open.name} onClick={e=>e.stopPropagation()}>
   <button type="button" className="rx-close" aria-label="Close" onClick={()=>setOpen(null)}>{'\u00d7'}</button>
   <h3>{open.name}</h3><blockquote>{open.quote}</blockquote>
   <div className="rx-tfoot"><Avatar t={open}/><span><strong>{open.name}</strong>{open.role&&<small>{open.role}</small>}</span></div>
  </div></div>}
 </div>;
}
