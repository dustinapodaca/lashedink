// dplus (D with v2 parts): shared behaviour (menu, nav, reveals).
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
const isOpen=()=>root.classList.contains('menu-on');
if(mb&&menu){const pics=[...menu.querySelectorAll('.menu-pic img')],picBox=menu.querySelector('.menu-pic');
 const sp=new URLSearchParams(location.search);
 const mnav=sp.get('mnav');if(mnav==='atelier'||mnav==='arch'||mnav==='editorial')menu.dataset.mnav=mnav;
 /* the menu photos load only when the menu is about to open, and only where they show */
 let picsLoaded=false;const loadPics=()=>{if(picsLoaded||!picBox||getComputedStyle(picBox).display==='none')return;picsLoaded=true;pics.forEach(p=>{if(p.dataset.src){if(p.dataset.sizes)p.sizes=p.dataset.sizes;if(p.dataset.srcset)p.srcset=p.dataset.srcset;p.src=p.dataset.src;p.removeAttribute('data-src')}})};
 mb.addEventListener('pointerenter',loadPics);mb.addEventListener('focus',loadPics);
 /* the menu's wordmark flies between the nav logo and its place above Home (phones and tablets, owner 2026-12-14).
    A copy of it, fixed above the nav and the menu, does the flying; the nav logo and the menu's wordmark are each
    hidden from the frame the copy covers them and shown the frame it lands, so the two never overlap (the blurred
    double the owner saw closing the menu on Services, 2026-12-14). */
 const mark=menu.querySelector('.menu-mark-word'),navLogo=d.querySelector('.nav-logo img');
 /* on Home at the very top the nav logo is hidden and the hero's wordmark is the one on screen, so it starts from
    that instead (owner, 2026-12-14). wordmark-black.svg has a little space round its letters (letters at 0.55% /
    3.51% in, 98.69% x 95.09% of the file); menu-word.svg is cut to the letters, so the letters map onto letters. */
 /* the hero's wordmark, when that is where the copy leaves from or lands, is hidden while the copy is near it */
 let hidHero=null;const showHero=()=>{if(hidHero){hidHero.style.visibility='';hidHero=null}};
 const heroWord=()=>{if(!d.body.classList.contains('home')||d.getElementById('nav')?.classList.contains('logo-on'))return null;for(const w of d.querySelectorAll('#hero .hl-word,#hero .hero-word')){const r=w.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight&&(w===hidHero||getComputedStyle(w).visibility!=='hidden'))return w}return null};
 const letters=()=>{const f=(heroWord()||navLogo).getBoundingClientRect();return{left:f.left+f.width*.0055,top:f.top+f.height*.0351,width:f.width*.98694}};
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 let flight=null;
 const flyMark=(open)=>{
  if(!mark||!navLogo||!mark.offsetWidth)return;
  let from=null;
  if(flight){from=flight.c.getBoundingClientRect();flight.a.cancel();flight.c.remove();flight=null}
  mark.classList.remove('on');
  if(open)root.classList.add('mark-fly');
  if(still.matches){if(open)mark.classList.add('on');else{root.classList.remove('mark-fly');showHero()}return}
  const hw=heroWord();
  if(!from)from=open?letters():mark.getBoundingClientRect();
  const to=open?mark.getBoundingClientRect():letters();
  if(hw){hw.style.visibility='hidden';hidHero=hw}else showHero();
  const c=mark.cloneNode();c.removeAttribute('class');c.setAttribute('aria-hidden','true');
  Object.assign(c.style,{position:'fixed',left:from.left+'px',top:from.top+'px',width:from.width+'px',height:'auto',margin:'0',zIndex:'250',pointerEvents:'none',transformOrigin:'0 0'});
  d.body.append(c);
  const k=to.width/from.width;
  const a=c.animate([{transform:'translate(0px,0px) scale(1)'},{transform:`translate(${to.left-from.left}px,${to.top-from.top}px) scale(${k})`}],{duration:open?550:260,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'});
  flight={a,c};
  a.onfinish=()=>{if(open)mark.classList.add('on');else{showHero();root.classList.add('mark-snap');root.classList.remove('mark-fly');requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('mark-snap')))}c.remove();if(flight&&flight.a===a)flight=null};
 };
 /* menu-on: the sheet, links, X and the scroll lock, at once. menu-open: the nav dressed for the menu (solid sand,
    ink), from the start of opening until the sheet has closed back into it (.2s), so nothing shows through it. */
 let shut=0;
 const lock=(o)=>{if(o){root.style.setProperty('--sbw',Math.max(0,innerWidth-root.clientWidth)+'px')}root.classList.toggle('menu-on',o);if(!o)root.style.removeProperty('--sbw')};
 const set=(o,skipFocus)=>{if(o)loadPics();if(o!==isOpen())flyMark(o);clearTimeout(shut);lock(o);if(o)root.classList.add('menu-open');else shut=setTimeout(()=>root.classList.remove('menu-open'),still.matches?0:220);mb.setAttribute('aria-expanded',o);mb.querySelector('span').textContent=o?'Close':'Menu';if(o&&!skipFocus){menu.querySelector('a').focus({preventScroll:true})}};
 /* iOS before 16 scrolls the page under overflow:hidden on a drag: stop drags outside a menu that can scroll */
 d.addEventListener('touchmove',e=>{if(!isOpen())return;const m=e.target.closest?e.target.closest('#menu'):null;if(m&&m.scrollHeight>m.clientHeight)return;e.preventDefault()},{passive:false});
 if(sp.get('openMenu')==='1')set(true,true);
 mb.addEventListener('click',()=>set(!isOpen()));
 /* close on a menu link only when the page cover isn't taking over (outside links, reduced motion): the cover
    slides up over the open menu, and closing it first showed the page behind for a moment (2026-12-07) */
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>setTimeout(()=>{if(!e.defaultPrevented)set(false)})));
 menu.querySelectorAll('li a').forEach((a,i)=>a.addEventListener('mouseenter',()=>pics.forEach((p,k)=>p.classList.toggle('on',k===i))));
 d.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){set(false);mb.focus()}});}

/* reveal: hairlines draw, images rise a little, the footer wordmark rises. Text is never hidden. */
const els=[...d.querySelectorAll('.rule.draw,.rise,.bigword,.stars')];
if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'))}
else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e))}

/* Sideways rows (owner's phone recording, 2026-12-17): browsers start a lazy photo only when it nears the screen top to
   bottom, never sideways inside a scrolling row, so the photos past a row's right edge (the results marquee, the
   Instagram row, the services strips) waited until they were sliding in and showed as blank sand first. Once the page
   is idle, every sideways-scrolling row holding lazy photos is found (rows hidden for now included, like the other
   services' strips); when one comes within a screen of view, all its photos load and decode (at the browser's own priority, which puts the
   ones on screen first). */
{const idle=window.requestIdleCallback||(f=>setTimeout(f,200));
 const start=()=>{if(!('IntersectionObserver' in window))return;
  const rails=new Set();
  d.querySelectorAll('img[loading="lazy"]').forEach(im=>{for(let p=im.parentElement;p&&p!==d.body;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll'){rails.add(p);break}}});
  if(!rails.size)return;
  /* a short row (the Instagram row, the results marquee: 16 photos or fewer) loads whole; a long one (a service's strip
     can hold 40) loads two and a half widths ahead of where it's scrolled, and further as it's swiped */
  const go=im=>{im.loading='eager';im.decode().catch(()=>{})};
  const ahead=r=>{const x=r.getBoundingClientRect().left,lim=r.clientWidth*2.5;
    r.querySelectorAll('img[loading="lazy"]').forEach(im=>{if(im.getBoundingClientRect().left-x<lim)go(im)})};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const r=e.target;io.unobserve(r);
    if(r.querySelectorAll('img').length<=16){r.querySelectorAll('img[loading="lazy"]').forEach(go);return}
    ahead(r);let q=0;r.addEventListener('scroll',()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;ahead(r)})},{passive:true})}),{rootMargin:'100% 0px'});
  rails.forEach(r=>io.observe(r))};
 if(d.readyState==='complete')idle(start);else addEventListener('load',()=>idle(start),{once:true})}

/* the nav and the pull-back all read the same scroll frame (the side thread was removed 2026-12-07) */
const pulls=[...d.querySelectorAll('[data-pull]')];
let ticking=false;
function frame(){ticking=false;
 /* read every position first, then write, so a scroll frame costs one layout */
 const y=scrollY,vh=innerHeight;
 const pullTo=[];
 if(!reduce)for(const el of pulls){const r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;
  const t=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height*.35)));pullTo.push([el,(1+(+el.dataset.pull)*(1-t)).toFixed(4)]);}
 const heroEnd=window.__heroEnd||vh*.6;
 if(nav){nav.classList.toggle('logo-on',y>heroEnd*.35);nav.classList.toggle('solid',y>vh*.5);// v2's line under the nav, from half a screen down
  /* the nav stays in view on every page, desktop and phone (owner, 2026-12-10): it no longer hides on the way down */}
 for(const [el,s] of pullTo)el.querySelector('img').style.transform='scale('+s+')';
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();

/* lightbox: any [data-lb] button inside a [data-lb-set] (delegated so live option switches work seamlessly) */
const lb=d.getElementById('lb');
if(lb){const img=lb.querySelector('#lbImg'),cap=lb.querySelector('#lbCap');let set=[],k=0,last=null;
 function show(i){if(!set.length)return;k=(i+set.length)%set.length;const b=set[k],im=b.querySelector('img'),src=b.dataset.full||(im?im.currentSrc||im.src:'');cap.textContent=(b.dataset.cap||'')+', '+(k+1)+' of '+set.length;
  if(!lb.open||img.src===src){img.src=src;img.alt=im?im.alt:'Enlarged photo';return}
  /* a new photo while open: drop to transparent, swap, then fade it in over 150ms */
  img.style.transition='none';img.style.opacity='0';img.src=src;img.alt=im?im.alt:'Enlarged photo';
  const fade=()=>requestAnimationFrame(()=>{img.style.transition='';img.style.opacity='1'});
  (img.decode?img.decode():Promise.resolve()).then(fade,fade)}
 /* opening and closing (owner, 2026-12-16): the photo grows out of the one you tapped, uncropping from its square to
    the whole picture, while the dark panel and its controls fade in round it; closing, it shrinks back into the photo
    it now shows if that one is on screen, or sinks and fades if not, and the backdrop fades out. About half as long as
    first made, and the photo on the page stays where it is throughout (owner, 2026-12-16). Reduced motion: fades. */
 const G=window.gsap,E='power4.out';let busy=null;
 const thumbOf=b=>b&&b.querySelector('img');
 const onScreen=el=>{if(!el)return false;const r=el.getBoundingClientRect();if(!(r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth))return false;
  /* scrolled out of its row entirely (or all but a sliver): no shape to land on, so the photo sinks and fades instead */
  for(let e=el.parentElement;e&&e!==d.body;e=e.parentElement){if(getComputedStyle(e).overflowX==='visible')continue;const R=e.getBoundingClientRect();if(Math.min(r.right,R.right)-Math.max(r.left,R.left)<24)return false}return true};
 /* the transform and clip that put the lightbox photo exactly over the thumbnail, cropped as the thumbnail crops it.
    The picture may sit inside a larger box (phones letterbox a tall photo), so the sums use the picture itself. */
 function over(t){const B=img.getBoundingClientRect(),nw=img.naturalWidth,nh=img.naturalHeight;if(!B.width||!B.height||!nw)return null;
  const a=nw/nh,cw0=B.width/B.height>a?B.height*a:B.width,ch0=B.width/B.height>a?B.height:B.width/a,ox=(B.width-cw0)/2,oy=(B.height-ch0)/2;
  const T=t.getBoundingClientRect(),s=Math.max(T.width/cw0,T.height/ch0),cw=T.width/s,ch=T.height/s;
  const pos=getComputedStyle(t).objectPosition.split(' ').map(v=>parseFloat(v)/100);const px=isNaN(pos[0])?.5:pos[0],py=isNaN(pos[1])?.5:pos[1];
  const l=ox+(cw0-cw)*px,tp=oy+(ch0-ch)*py,r=B.width-cw-l,bt=B.height-ch-tp;
  /* a thumbnail drawn larger than its frame (Info's Finding the studio photo is scaled up inside it) is cropped to the
     frame too, and takes its corners from the first box around it that is rounded (owner, 2026-12-16) */
  const fr=t.closest('.zoom,.arch')||t,F=fr.getBoundingClientRect();
  /* a photo half hidden past the edge of a sideways row (the last one showing in a services strip) is cropped to the part
     that shows, so closing lands on exactly what the page shows and nothing snaps off at the end; the cut edge is
     square, as the row draws it (owner's recording, 2026-12-17) */
  let cL=F.left,cT=F.top,cR=F.right,cB=F.bottom;const cut={l:0,t:0,r:0,b:0};
  for(let e=fr.parentElement;e&&e!==d.body;e=e.parentElement){const cs=getComputedStyle(e),ox=cs.overflowX!=='visible',oy=cs.overflowY!=='visible';if(!ox&&!oy)continue;const R=e.getBoundingClientRect();
   if(ox){if(R.left>cL){cL=R.left;cut.l=1}if(R.right<cR){cR=R.right;cut.r=1}}if(oy){if(R.top>cT){cT=R.top;cut.t=1}if(R.bottom<cB){cB=R.bottom;cut.b=1}}}
  const fl=Math.max(0,cL-T.left)/s,ft=Math.max(0,cT-T.top)/s,fri=Math.max(0,T.right-cR)/s,fb=Math.max(0,T.bottom-cB)/s;
  let rad=0;for(let e=fr,n=0;e&&n<3&&!rad;e=e.parentElement,n++)rad=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;rad=(rad||12)/s;
  const cr=(a,b)=>a||b?0:rad;
  return{x:T.left-(B.left+l*s),y:T.top-(B.top+tp*s),scale:s,clipPath:`inset(${tp+ft}px ${r+fri}px ${bt+fb}px ${l+fl}px round ${cr(cut.t,cut.l)}px ${cr(cut.t,cut.r)}px ${cr(cut.b,cut.r)}px ${cr(cut.b,cut.l)}px)`}}
 const rest=()=>`inset(0px 0px 0px 0px round ${parseFloat(getComputedStyle(img).borderTopLeftRadius)||0}px)`;
 const chrome=()=>[lb.querySelector('.lb-top'),lb.querySelector('.lb-nav')];
 function openLb(){
  if(busy){busy.kill();busy=null}lb.classList.remove('is-closing');
  lb.showModal();
  if(reduce||!G)return;
  const t=thumbOf(last),go=()=>{
   G.set(img,{transition:'none'});
   const v=t&&onScreen(t)?over(t):null;
   const tl=G.timeline({onComplete:()=>{busy=null;G.set([img,lb,...chrome()],{clearProps:'transform,transformOrigin,clipPath,opacity,backgroundColor,transition'})}});busy=tl;
   tl.fromTo(lb,{backgroundColor:'rgba(35,27,23,0)'},{backgroundColor:'rgba(35,27,23,1)',duration:.28,ease:'power2.out'},0);
   tl.fromTo(chrome(),{opacity:0,y:6},{opacity:1,y:0,duration:.32,ease:E,stagger:.04},.06);
   if(v)tl.fromTo(img,{x:v.x,y:v.y,scale:v.scale,clipPath:v.clipPath,transformOrigin:'0 0'},{x:0,y:0,scale:1,clipPath:rest(),duration:.42,ease:E},0);
   else tl.fromTo(img,{opacity:0,scale:.95},{opacity:1,scale:1,duration:.3,ease:E},0)};
  /* the photo's own size is needed to measure where it lands: wait for it if it hasn't arrived */
  if(img.complete&&img.naturalWidth)go();else{G.set(img,{opacity:0});img.addEventListener('load',()=>{G.set(img,{clearProps:'opacity'});go()},{once:true})}}
 function closeLb(){
  if(!lb.open||lb.classList.contains('is-closing'))return;
  if(reduce||!G){lb.close();return}
  if(busy){busy.kill();busy=null}
  G.set(img,{transition:'none',clearProps:'transform,clipPath'});
  const t=thumbOf(set[k]),v=t&&onScreen(t)?over(t):null;
  lb.classList.add('is-closing');
  const tl=G.timeline({onComplete:()=>{busy=null;lb.close();lb.classList.remove('is-closing');G.set([img,lb,...chrome()],{clearProps:'transform,transformOrigin,clipPath,opacity,backgroundColor,transition'})}});busy=tl;
  tl.to(chrome(),{opacity:0,duration:.12,ease:'power2.out'},0);
  tl.to(lb,{backgroundColor:'rgba(35,27,23,0)',duration:.2,ease:'power2.out'},.03);
  if(v)tl.to(img,{x:v.x,y:v.y,scale:v.scale,clipPath:v.clipPath,transformOrigin:'0 0',duration:.3,ease:'power3.inOut'},0);
  else tl.to(img,{opacity:0,scale:.96,y:10,duration:.18,ease:'power2.out'},0)}
 d.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-lb]');if(!b)return;const g=b.closest('[data-lb-set]');if(!g)return;const bs=[...g.querySelectorAll('[data-lb]')];const idx=bs.indexOf(b);if(idx<0)return;set=bs;last=b;show(idx);openLb()});
 lb.querySelector('#lbP').onclick=()=>show(k-1);lb.querySelector('#lbN').onclick=()=>show(k+1);lb.querySelector('#lbX').onclick=closeLb;
 lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});
 lb.addEventListener('cancel',e=>{e.preventDefault();closeLb()});
 lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)});
 lb.addEventListener('close',()=>{if(busy){busy.kill();busy=null}last&&last.focus()});}
/* each section paints its own background (CSS); the nav takes the colour of the section under it.
   Queries sections live so dynamic option switches update the nav colour accurately. */
if(nav&&window.ScrollTrigger){const ScrollTrigger=window.ScrollTrigger;window.gsap.registerPlugin(ScrollTrigger);
  const cols={paper:'#FDFCFA',sand:'#F1E8E0',cocoa:'#231B17',foot:'#231B17',dark:'#140F0C'};
  let shown=null;
  const px=v=>{const r=devicePixelRatio||1;return Math.round(v*r)/r};
  const paint=()=>{const line=nav.offsetHeight+2;let c=null;
    const fcard=d.querySelector('[data-foot-card]'),fsec=d.querySelector('footer[data-bg]');
    const secs=[...d.querySelectorAll('[data-bg]')].filter(x=>x!==fsec&&x.getBoundingClientRect().height>0);
    if(fcard&&fsec&&px(fcard.getBoundingClientRect().bottom)<=line)c=cols[fsec.dataset.bg];
    else for(const sec of secs){if(px(sec.getBoundingClientRect().top)<=line)c=cols[sec.dataset.bg];else break}
    c=c||(secs[0]&&cols[secs[0].dataset.bg]);
    if(!c||c===shown)return;shown=c;nav.style.setProperty('--navbg',c);root.classList.toggle('on-dark',c===cols.cocoa||c===cols.foot||c===cols.dark)};
  let paintQ=false;
  const reqPaint=()=>{if(paintQ)return;paintQ=true;requestAnimationFrame(()=>{paintQ=false;paint()})};
  ScrollTrigger.create({start:0,end:'max',onUpdate:reqPaint,onRefresh:reqPaint,refreshPriority:-1});
  addEventListener('scroll',reqPaint,{passive:true});
  addEventListener('dplus:nav',reqPaint);
  addEventListener('dplus:layout',()=>{shown=null;paint();ScrollTrigger.refresh()});
  paint();
  let rt=0,lastH=d.body.scrollHeight;
  new ResizeObserver(()=>{const h=d.body.scrollHeight;if(h===lastH)return;lastH=h;clearTimeout(rt);rt=setTimeout(()=>{shown=null;paint();ScrollTrigger.refresh()},150)}).observe(d.body);
}
/* dropdowns (services, FAQ), owner 2026-12-10: the panel grows open on a long soft ease and settles; the content
   rises out of a light blur, and photos follow one after another; the plus twirls into a minus. Closing folds it
   away a little quicker. Where a section is marked data-one, opening one closes the other, and the row you
   clicked holds still on screen while the other folds above it. Reduced motion: open and close at once. */
const dds=[...d.querySelectorAll('main details')].filter(x=>x.querySelector(':scope>summary'));
const EASE_OPEN='cubic-bezier(.23,1,.32,1)',EASE_CLOSE='cubic-bezier(.23,1,.32,1)';
const busy=new Map();
const body=det=>[...det.children].filter(c=>c.tagName!=='SUMMARY');
function setDD(det,want){
  const sum=det.querySelector(':scope>summary');
  const cur=busy.get(det);if(cur&&cur.want===want)return;if(!cur&&det.open===want)return;
  const from=det.offsetHeight;/* read before stopping a running animation, so a reversal starts where it is */
  if(cur)cur.stop();
  det.classList.toggle('is-open',want);
  if(reduce){det.open=want;return}
  if(want)det.open=true;
  const to=want?(det.style.height='auto',det.offsetHeight):sum.offsetHeight+(det.offsetHeight-det.clientHeight);
  const dist=Math.abs(to-from),dur=want?Math.min(250,175+dist*.08):Math.min(190,140+dist*.06);
  det.style.overflow='hidden';
  const a=det.animate({height:[from+'px',to+'px']},{duration:dur,easing:want?EASE_OPEN:EASE_CLOSE});
  const kids=[];
  if(want){
    body(det).forEach(c=>kids.push(c.animate({opacity:[0,1],transform:['translateY(6px)','none']},{duration:Math.min(220,dur),delay:25,easing:EASE_OPEN,fill:'backwards'})));
    det.querySelectorAll('.strip figure').forEach((f,i)=>{if(i<8)kids.push(f.animate({opacity:[0,1],transform:['translateY(8px) scale(.98)','none']},{duration:220,delay:30+i*35,easing:EASE_OPEN,fill:'backwards'}))});
  }else body(det).forEach(c=>kids.push(c.animate({opacity:[1,0],transform:['none','translateY(-3px)']},{duration:Math.min(140,dur*.7),easing:'ease-out',fill:'forwards'})));
  const done=()=>{busy.delete(det);det.style.overflow='';det.style.height='';kids.forEach(k=>k.cancel());if(!want)det.open=false};
  busy.set(det,{want,stop:()=>{a.cancel();kids.forEach(k=>k.cancel());busy.delete(det);det.style.overflow='';det.style.height=''}});
  a.onfinish=done;
  return {to,dur};
}
/* opening keeps the panel in view: the page moves with the opening, on the same curve, so the whole panel ends
   on screen (24px clear of the bottom). The row you clicked never goes under the nav; a panel taller than the
   screen settles with its row just under it. While another one folds above, the row is held against that too.
   Scrolling, touching or a key during the move hands the page straight back to you. */
let reveal=null;
function openDD(det,open){
  const grp=det.parentElement&&det.parentElement.closest('[data-one]');
  const sum=det.querySelector(':scope>summary'),y0=sum.getBoundingClientRect().top;
  if(open&&grp)grp.querySelectorAll('details').forEach(o=>{if(o!==det&&(o.open||busy.has(o)))setDD(o,false)});
  const r=setDD(det,open);
  if(!open)return;
  if(reveal)reveal.abort();
  const to=r?r.to:det.offsetHeight,dur=r?r.dur:0,top=(nav?nav.offsetHeight:0)+16;
  /* Services rows and Info questions (owner, 2026-12-11): a row opened below the middle rises so it and its panel are centred in the space
     under the nav, instead of stopping 24px from the bottom edge (a row above the middle stays put); a panel taller than that space still ends with its row under the nav */
  const centre=!!(det.closest('.sgrp')||det.matches('.qa')),navH=nav?nav.offsetHeight:0;
  const shift=centre?Math.max(0,y0-Math.max(top,navH+(innerHeight-navH-to)/2)):Math.max(0,Math.min(y0+to-(innerHeight-24),y0-top));
  const others=grp?[...grp.querySelectorAll('details')].filter(o=>o!==det&&busy.has(o)):[];
  if(!shift&&!others.length)return;
  if(reduce||!dur){scrollBy({top:sum.getBoundingClientRect().top-(y0-shift),behavior:'instant'});return}
  const ac=new AbortController();reveal=ac;
  ['wheel','touchstart','keydown','pointerdown'].forEach(ev=>addEventListener(ev,()=>ac.abort(),{passive:true,signal:ac.signal}));
  const t0=performance.now(),ease=p=>1-Math.pow(1-p,4);
  const step=now=>{if(ac.signal.aborted)return;const p=Math.max(0,Math.min(1,(now-t0)/dur)); /* the first frame's time can be just before the click: never below 0, or the page steps back */
    const dy=sum.getBoundingClientRect().top-(y0-shift*ease(p));if(Math.abs(dy)>.5)scrollBy({top:dy,behavior:'instant'});
    if(p<1||others.some(o=>busy.has(o)))requestAnimationFrame(step);else{ac.abort();if(reveal===ac)reveal=null}};
  requestAnimationFrame(step);
}
dds.forEach(det=>{
  det.classList.toggle('is-open',det.open);
  det.querySelector(':scope>summary').addEventListener('click',e=>{e.preventDefault();const b=busy.get(det);openDD(det,b?!b.want:!det.open)});
  /* the browser opens a closed one itself for find-in-page and links to text inside it */
  det.addEventListener('toggle',()=>{if(busy.has(det))return;det.classList.toggle('is-open',det.open);if(det.open){const grp=det.parentElement.closest('[data-one]');grp&&grp.querySelectorAll('details[open]').forEach(o=>{if(o!==det)setDD(o,false)})}});
});
/* footer reveal (owner, 2026-12-11; measured from details.so's Footer 1), on every page but About: while the footer
   comes up, the page above it ([data-foot-card]) draws in from both sides (scale, to an inset of about 3.3% of the
   width a side) and rounds its bottom corners, in step with the scroll until the footer's top is a third of the way
   down the screen; the footer's content rises from under it. The brown round the card's sides is the footer's
   ::before, kept as tall as the card. Transform and clip are cleared above the reveal, so nothing changes elsewhere. */
{const card=d.querySelector('[data-foot-card]'),foot=d.querySelector('footer.close'),gsap=window.gsap;
  if(card&&foot&&!reduce&&gsap&&window.ScrollTrigger){
    /* the card scales from its top (CSS), so its bottom lifts off the footer by the whole height it loses. On Home
       the card is Before you book, about a screen tall, so the lift is about 60px. Where the card is the whole page
       (<main> on Services, Info, Contact) that was 220 to 400px: the page's end ran off the top before the reveal was
       done and left a band of brown over the footer's words. Those pages scale from one screen above their bottom
       instead, so their end lifts about as much as Home's (owner, 2026-12-11) */
    const page=card.tagName==='MAIN';
    const setH=()=>{foot.style.setProperty('--card-h',card.offsetHeight+'px');
      if(page)card.style.transformOrigin='50% '+Math.max(0,card.offsetHeight-innerHeight)+'px'};setH();
    if('ResizeObserver' in window)new ResizeObserver(setH).observe(card,{box:'border-box'});
    if(page)addEventListener('resize',setH,{passive:true});
    const inset=()=>Math.min(48,Math.max(12,innerWidth*.033)),rad=()=>Math.min(32,Math.max(18,innerWidth*.022));
    gsap.fromTo(card,{scale:1,clipPath:'inset(0px 0px 0px 0px round 0px 0px 0px 0px)'},
      {scale:()=>1-2*inset()/card.offsetWidth,clipPath:()=>'inset(0px 0px 0px 0px round 0px 0px '+rad()+'px '+rad()+'px)',ease:'none',immediateRender:false,
       scrollTrigger:{trigger:foot,start:'top bottom',end:()=>'top '+Math.round(Math.max(innerHeight*.32,innerHeight-foot.offsetHeight))+'px',
         scrub:true,invalidateOnRefresh:true,onRefresh:setH,onLeaveBack:()=>gsap.set(card,{clearProps:'transform,clipPath'})}});
    gsap.fromTo([...foot.children],{y:()=>-Math.round(Math.min(foot.offsetHeight,innerHeight)*.3)},{y:0,ease:'none',immediateRender:false,
      scrollTrigger:{trigger:foot,start:'top bottom',end:'bottom bottom',scrub:true,invalidateOnRefresh:true}})}}
window.site={reduce,frame,openDD};
})();
}
