// ink (D+ with the Ink edge): shared behaviour (menu, nav, reveals).
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){
const d=document,root=d.documentElement,nav=d.querySelector('.nav');root.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce)root.classList.add('motion');

/* menu: full-screen sheet with big links; the photo follows the link you point at */
const mb=d.getElementById('menuBtn'),menu=d.getElementById('menu');
const isOpen=()=>root.classList.contains('menu-open');
if(mb&&menu){const pics=[...menu.querySelectorAll('.menu-pic img')];
 const set=o=>{root.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);mb.querySelector('span').textContent=o?'Close':'Menu';if(o){nav&&nav.classList.remove('hide');menu.querySelector('a').focus({preventScroll:true})}};
 mb.addEventListener('click',()=>set(!isOpen()));
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
 menu.querySelectorAll('li a').forEach((a,i)=>a.addEventListener('mouseenter',()=>pics.forEach((p,k)=>p.classList.toggle('on',k===i))));
 d.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){set(false);mb.focus()}});}

/* reveal: hairlines draw, images rise a little, the footer wordmark rises. Text is never hidden. */
const els=[...d.querySelectorAll('.rule.draw,.rise,.bigword')];
if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'))}
else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e))}

/* the thread, the nav and the pull-back all read the same scroll frame */
const th=d.querySelector('.thread'),fill=th&&th.querySelector('.fill'),dot=th&&th.querySelector('.dot'),lbl=th&&th.querySelector('.lbl'),bar=d.querySelector('.progress');
const marks=[...d.querySelectorAll('[data-thread]')],pulls=[...d.querySelectorAll('[data-pull]')];
let ticking=false,lastY=scrollY;
function frame(){ticking=false;const y=scrollY;
 const max=root.scrollHeight-innerHeight,p=max>0?Math.min(1,Math.max(0,y/max)):0;
 if(th){const h=th.clientHeight;fill.style.transform='scaleY('+p+')';dot.style.transform='translateY('+(p*h)+'px)';lbl.style.top=(p*h)+'px';
  let cur=marks[0];for(const m of marks){if(m.getBoundingClientRect().top<innerHeight*.45)cur=m}
  if(cur&&lbl.textContent!==cur.dataset.thread)lbl.textContent=cur.dataset.thread;}
 if(bar)bar.style.transform='scaleX('+p+')';
 const heroEnd=window.__heroEnd||innerHeight*.6;
 if(nav){nav.classList.toggle('logo-on',y>heroEnd*.35);
  const open=isOpen();
  if(!open&&y>heroEnd&&y>lastY+4)nav.classList.add('hide');
  if(y<lastY-4||y<120)nav.classList.remove('hide');}
 lastY=y;
 if(!reduce)for(const el of pulls){const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;
  const t=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height*.35)));
  el.querySelector('img').style.transform='scale('+(1+(+el.dataset.pull)*(1-t)).toFixed(4)+')';}
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();
nav&&nav.addEventListener('focusin',()=>nav.classList.remove('hide'));

/* lightbox: any [data-lb] button inside a [data-lb-set] */
const lb=d.getElementById('lb');
if(lb){const img=lb.querySelector('#lbImg'),cap=lb.querySelector('#lbCap');let set=[],k=0,last=null;
 function show(i){k=(i+set.length)%set.length;const b=set[k],im=b.querySelector('img');img.src=b.dataset.full||im.src;img.alt=im.alt;cap.textContent=(b.dataset.cap||'')+', '+(k+1)+' of '+set.length}
 d.querySelectorAll('[data-lb-set]').forEach(g=>{const bs=[...g.querySelectorAll('[data-lb]')];bs.forEach((b,i)=>b.addEventListener('click',()=>{set=bs;last=b;show(i);lb.showModal()}))});
 lb.querySelector('#lbP').onclick=()=>show(k-1);lb.querySelector('#lbN').onclick=()=>show(k+1);lb.querySelector('#lbX').onclick=()=>lb.close();
 lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
 lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)});
 lb.addEventListener('close',()=>last&&last.focus());}
window.site={reduce,frame};
})();
}
