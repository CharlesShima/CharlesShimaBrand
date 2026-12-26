// Progressive redesign layer v2: preserves content/forms, fixes proportion.
const MAURICE='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNFnc9phaSf5y7cw8QpEffNvBXgcHiF5dkx6NrzpkrIA&s=10';
const ICONS={mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',compass:'<circle cx="12" cy="12" r="9"/><path class="fill" d="M15.5 8.5l-2 5-5 2 2-5z"/>',rocket:'<path d="M12 3c3 2 5 6 5 10l-5 4-5-4c0-4 2-8 5-10z"/><circle cx="12" cy="9" r="2"/><path d="M7 13l-3 4 4-1M17 13l3 4-4-1"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5M16 5a3.5 3.5 0 0 1 0 6.5M18 14.7c2 .7 3 2.4 3 5.3"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',pen:'<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',bolt:'<path class="fill" d="M13 2L4 14h6l-1 8 9-12h-6z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle class="fill" cx="12" cy="12" r="1.8"/>',plane:'<path d="M3 11l18-7-5 16-4-6-6 3 2-5z"/><path d="M12 14l9-10"/>',money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',star:'<path class="fill" d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z"/>'};
function iconFor(t){t=t.toLowerCase();if(/speak|keynote|stage|present|workshop|panel/.test(t))return'mic';if(/coach|mentor|guide|clarity/.test(t))return'compass';if(/venture|launch|startup|entrepreneur/.test(t))return'rocket';if(/travel|global|tourism|destination/.test(t))return'plane';if(/communit|audience|network|creator/.test(t))return'users';if(/revenue|income|money|econom|monet/.test(t))return'money';if(/growth|scale|market/.test(t))return'chart';if(/writ|book|perspectiv|story/.test(t))return'pen';if(/media|podcast|interview/.test(t))return'chat';if(/goal|strategy|plan|focus/.test(t))return'target';if(/energy|momentum|action/.test(t))return'bolt';return'star';}
let overlay;
function closeSheet(){if(overlay)overlay.classList.remove('open');document.body.style.overflow='';}
function sheet(title,body,foot){if(!overlay){overlay=document.createElement('div');overlay.className='rx-overlay';overlay.innerHTML='<div class="rx-sheet" role="dialog" aria-modal="true"><button class="rx-close" aria-label="Close">\u00d7</button><div class="rx-sheet-body"></div></div>';document.body.appendChild(overlay);overlay.addEventListener('click',e=>{if(e.target===overlay||e.target.closest('.rx-close'))closeSheet()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});}const b=overlay.querySelector('.rx-sheet-body');b.innerHTML='';const h=document.createElement('h3');h.textContent=title;const q=document.createElement('blockquote');q.textContent=body;const f=document.createElement('div');f.className='rx-tfoot';if(foot)f.innerHTML=foot;b.append(h,q,f);requestAnimationFrame(()=>overlay.classList.add('open'));document.body.style.overflow='hidden';}
function addReadMore(card,full,title,foot){if(card.querySelector(':scope > .rx-readmore'))return;const btn=document.createElement('button');btn.type='button';btn.className='rx-readmore';btn.textContent='Read more';btn.onclick=()=>sheet(title,full,foot);const f=card.querySelector('.rx-tfoot');f?card.insertBefore(btn,f):card.appendChild(btn);}
function enhance(){
 document.querySelectorAll('main blockquote').forEach(card=>{
  if(card.dataset.rx)return;const text=card.innerText||'';
  if(!/Maurice Foley|Franiece|Genevieve|Juan/.test(text))return;
  card.dataset.rx='1';card.classList.add('rx-tcard');
  const name=(text.match(/Maurice Foley|Franiece[^\n]*|Genevieve[^\n]*|Juan[^\n]*/)||['Testimonial'])[0];
  const foot=card.querySelector('footer,figcaption')||[...card.children].find(c=>c.innerText&&c.innerText.includes(name.split(' ')[0]));
  if(foot){foot.classList.add('rx-tfoot');card.appendChild(foot);}
  const quoteEl=[...card.querySelectorAll('p')].sort((a,b)=>b.innerText.length-a.innerText.length)[0]||card;
  const full=(quoteEl===card?text.replace(name,''):quoteEl.innerText).trim();
  if(quoteEl!==card)quoteEl.classList.add('rx-quote');
  const small=[...card.querySelectorAll('span,div,img')].find(n=>/^(MF|JM|JS|G\.?|GW)$/.test((n.innerText||'').trim())||(n.tagName==='IMG'&&/maurice/i.test(n.src+n.alt)));
  if(/Maurice/.test(name)){const img=document.createElement('img');img.src=MAURICE;img.alt='Maurice Foley';img.className='rx-avatar';img.onerror=()=>{const s=document.createElement('span');s.className='rx-avatar';s.textContent='MF';img.replaceWith(s);};if(small)small.replaceWith(img);else if(foot)foot.prepend(img);}
  else if(small){small.classList.add('rx-avatar');small.textContent=/Juan/.test(name)?'JS':/Genevieve/.test(name)?'GW':small.textContent.trim();}
  if(full.length>110)addReadMore(card,full,name,foot?foot.innerHTML:'');
 });
 document.querySelectorAll('main article').forEach(card=>{
  if(card.dataset.rxLong)return;card.dataset.rxLong='1';
  const p=[...card.querySelectorAll('p')].sort((a,b)=>b.innerText.length-a.innerText.length)[0];
  if(p&&p.innerText.length>280&&!card.querySelector('blockquote')){p.classList.add('rx-excerpt');addReadMore(card,p.innerText.trim(),(card.querySelector('h2,h3,h4')||{}).innerText||'More','');}
 });
 document.querySelectorAll('.h26-testi-track,main [class*="cards"],main [class*="grid"],main [class*="rail"]').forEach(c=>{
  if(c.children.length<2||c.querySelector('form,input,textarea,h1'))return;
  const kids=[...c.children];if(!kids.every(k=>k.querySelector('h2,h3,h4,blockquote')||/card/.test(k.className)))return;
  c.classList.add('rx-glide');if(c.dataset.rxDots)return;c.dataset.rxDots='1';
  const dots=document.createElement('div');dots.className='rx-dots';
  kids.forEach((_,i)=>{const d=document.createElement('button');d.setAttribute('aria-label','Go to card '+(i+1));if(!i)d.className='on';d.onclick=()=>kids[i].scrollIntoView({behavior:'smooth',inline:'start',block:'nearest'});dots.appendChild(d);});
  c.after(dots);c.addEventListener('scroll',()=>{const i=Math.round(c.scrollLeft/(kids[0].offsetWidth+14));[...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i));},{passive:true});
 });
 document.querySelectorAll('main article,main [class*="-card"]').forEach(card=>{
  if(card.querySelector('.rx-picto,blockquote,img'))return;const h=card.querySelector('h3,h4');if(!h)return;
  const old=card.querySelector('svg');const box=document.createElement('div');box.className='rx-picto';box.setAttribute('aria-hidden','true');
  box.innerHTML='<svg viewBox="0 0 24 24">'+ICONS[iconFor(h.innerText)]+'</svg>';
  if(old&&!old.closest('a,button'))old.replaceWith(box);else card.prepend(box);
 });
}
let queued=false;function queue(){if(queued)return;queued=true;setTimeout(()=>{queued=false;enhance();},120);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',queue);else queue();
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});
