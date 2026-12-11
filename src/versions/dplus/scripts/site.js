// dplus (D with v2 parts): shared behaviour (menu, nav, reveals).
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){
const d=document,root=d.documentElement,nav=d.querySelector('.nav');root.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce)root.classList.add('motion');

/* menu layout options (2026-12-10), for the owner to compare: ?menu=current|close|split|rows|cover.
   current (the sheet as it was) is the default. The pick is kept in localStorage so links inside the site keep it;
   ?menu=current goes back. The layouts themselves are CSS keyed on html[data-menu] in site.css. */
const MENU_OPTS=['current','close','split','rows','cover'];
(()=>{let m=new URLSearchParams(location.search).get('menu');
 try{if(m&&MENU_OPTS.includes(m))localStorage.setItem('lashedink-menu',m);else m=localStorage.getItem('lashedink-menu')}catch(e){}
 if(m&&MENU_OPTS.includes(m)&&m!=='current')root.dataset.menu=m})();
/* menu: full-screen sheet with big links; the photo follows the link you point at */
const mb=d.getElementById('menuBtn'),menu=d.getElementById('menu');
const isOpen=()=>root.classList.contains('menu-open');
if(mb&&menu){const pics=[...menu.querySelectorAll('.menu-pic img')],picBox=menu.querySelector('.menu-pic');
 /* the menu photos load only when the menu is about to open, and only where they show (not on phones) */
 let picsLoaded=false;const bigSizes={split:'(max-width: 860px) 100vw, 50vw',cover:'100vw'}[root.dataset.menu];const loadPics=()=>{if(picsLoaded||!picBox||getComputedStyle(picBox).display==='none')return;picsLoaded=true;pics.forEach(p=>{if(p.dataset.src){if(p.dataset.sizes)p.sizes=bigSizes||p.dataset.sizes;if(p.dataset.srcset)p.srcset=p.dataset.srcset;p.src=p.dataset.src;p.removeAttribute('data-src')}})};
 mb.addEventListener('pointerenter',loadPics);mb.addEventListener('focus',loadPics);
 const set=o=>{if(o)loadPics();root.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);mb.querySelector('span').textContent=o?'Close':'Menu';if(o){nav&&nav.classList.remove('hide');menu.querySelector('a').focus({preventScroll:true})}};
 mb.addEventListener('click',()=>set(!isOpen()));
 /* close on a menu link only when the page cover isn't taking over (outside links, reduced motion): the cover
    slides up over the open menu, and closing it first showed the page behind for a moment (2026-12-07) */
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>setTimeout(()=>{if(!e.defaultPrevented)set(false)})));
 /* the rows option moves the photo level with the row you point at (--y); the other layouts ignore it */
 const placePic=li=>{if(!picBox||!li)return;const ul=li.parentElement,h=picBox.offsetHeight/2;
  picBox.style.setProperty('--y',Math.max(ul.offsetTop+h,Math.min(ul.offsetTop+ul.offsetHeight-h,li.offsetTop+li.offsetHeight/2))+'px')};
 menu.querySelectorAll('li a').forEach((a,i)=>a.addEventListener('mouseenter',()=>{pics.forEach((p,k)=>p.classList.toggle('on',k===i));placePic(a.parentElement)}));
 mb.addEventListener('click',()=>{if(isOpen()){const on=pics.findIndex(p=>p.classList.contains('on'));placePic(menu.querySelectorAll('li')[Math.max(0,on)])}});
 d.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){set(false);mb.focus()}});}

/* reveal: hairlines draw, images rise a little, the footer wordmark rises. Text is never hidden. */
const els=[...d.querySelectorAll('.rule.draw,.rise,.bigword')];
if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'))}
else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e))}

/* the nav and the pull-back all read the same scroll frame (the side thread was removed 2026-12-07) */
const pulls=[...d.querySelectorAll('[data-pull]')];
let ticking=false,lastY=scrollY;
function frame(){ticking=false;
 /* read every position first, then write, so a scroll frame costs one layout */
 const y=scrollY,vh=innerHeight;
 const pullTo=[];
 if(!reduce)for(const el of pulls){const r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;
  const t=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height*.35)));pullTo.push([el,(1+(+el.dataset.pull)*(1-t)).toFixed(4)]);}
 const heroEnd=window.__heroEnd||vh*.6;
 if(nav){nav.classList.toggle('logo-on',y>heroEnd*.35);nav.classList.toggle('solid',y>vh*.5);// v2's line under the nav, from half a screen down
  const open=isOpen();
  if(!open&&y>heroEnd&&y>lastY+4)nav.classList.add('hide');
  if(y<lastY-4||y<120)nav.classList.remove('hide');}
 lastY=y;
 for(const [el,s] of pullTo)el.querySelector('img').style.transform='scale('+s+')';
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();
nav&&nav.addEventListener('focusin',()=>nav.classList.remove('hide'));

/* lightbox: any [data-lb] button inside a [data-lb-set] */
const lb=d.getElementById('lb');
if(lb){const img=lb.querySelector('#lbImg'),cap=lb.querySelector('#lbCap');let set=[],k=0,last=null;
 function show(i){k=(i+set.length)%set.length;const b=set[k],im=b.querySelector('img'),src=b.dataset.full||im.src;cap.textContent=(b.dataset.cap||'')+', '+(k+1)+' of '+set.length;
  if(!lb.open||img.src===src){img.src=src;img.alt=im.alt;return}
  /* a new photo while open: drop to transparent, swap, then fade it in over 150ms */
  img.style.transition='none';img.style.opacity='0';img.src=src;img.alt=im.alt;
  const fade=()=>requestAnimationFrame(()=>{img.style.transition='';img.style.opacity='1'});
  (img.decode?img.decode():Promise.resolve()).then(fade,fade)}
 d.querySelectorAll('[data-lb-set]').forEach(g=>{const bs=[...g.querySelectorAll('[data-lb]')];bs.forEach((b,i)=>b.addEventListener('click',()=>{set=bs;last=b;show(i);lb.showModal()}))});
 lb.querySelector('#lbP').onclick=()=>show(k-1);lb.querySelector('#lbN').onclick=()=>show(k+1);lb.querySelector('#lbX').onclick=()=>lb.close();
 lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
 lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)});
 lb.addEventListener('close',()=>last&&last.focus());}
window.site={reduce,frame};
})();
}
