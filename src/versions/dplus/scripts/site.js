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
const isOpen=()=>root.classList.contains('menu-open');
if(mb&&menu){const pics=[...menu.querySelectorAll('.menu-pic img')],picBox=menu.querySelector('.menu-pic');
 /* the menu photos load only when the menu is about to open, and only where they show (not on phones) */
 let picsLoaded=false;const loadPics=()=>{if(picsLoaded||!picBox||getComputedStyle(picBox).display==='none')return;picsLoaded=true;pics.forEach(p=>{if(p.dataset.src){if(p.dataset.sizes)p.sizes=p.dataset.sizes;if(p.dataset.srcset)p.srcset=p.dataset.srcset;p.src=p.dataset.src;p.removeAttribute('data-src')}})};
 mb.addEventListener('pointerenter',loadPics);mb.addEventListener('focus',loadPics);
 const set=o=>{if(o)loadPics();root.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);mb.querySelector('span').textContent=o?'Close':'Menu';if(o){menu.querySelector('a').focus({preventScroll:true})}};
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
/* each section paints its own background (CSS); the nav takes the colour of the section under it.
   v2's home-page code, copied (2026-12-10), on every page, with D+'s colours (and dark for About);
   refreshPriority so it's measured after the home page's pinned sections */
if(nav&&window.ScrollTrigger){const ScrollTrigger=window.ScrollTrigger;window.gsap.registerPlugin(ScrollTrigger);
  const cols={paper:'#FDFCFA',sand:'#F1E8E0',cocoa:'#231B17',foot:'#231B17',dark:'#140F0C'};/* foot: v2's footer brown (owner, 2026-12-11) */
  /* the nav takes the colour of what is drawn under its bottom line (owner, 2026-12-11): a section's colour takes over the
     moment its top reaches that line, so the one before lets go as its last pixel passes behind the nav, and it runs
     until the next one starts (D+ has margins between sections). Read from where each section is drawn on every
     scroll, so it's exact to the pixel and follows the home page's pinned sections (v2 switched halfway up the nav) */
  const fcard=d.querySelector('[data-foot-card]'),fsec=d.querySelector('footer[data-bg]');
  const secs=[...d.querySelectorAll('[data-bg]')].filter(x=>x!==fsec);
  let shown=null;
  /* edges as the browser paints them: snapped to the screen's device pixels */
  const px=v=>{const r=devicePixelRatio||1;return Math.round(v*r)/r};
  const paint=()=>{const line=nav.offsetHeight;let c=null;
    /* the footer: the nav turns brown the moment the last of the light page above it passes the nav's bottom line. The
       page above shrinks and lifts off the footer as you reach it (below), so this follows where it is drawn */
    if(fcard&&fsec&&px(fcard.getBoundingClientRect().bottom)<=line)c=cols[fsec.dataset.bg];
    else for(const sec of secs){if(px(sec.getBoundingClientRect().top)<=line)c=cols[sec.dataset.bg];else break}
    c=c||(secs[0]&&cols[secs[0].dataset.bg]);
    if(!c||c===shown)return;shown=c;nav.style.setProperty('--navbg',c);root.classList.toggle('on-dark',c===cols.cocoa||c===cols.foot)};
  ScrollTrigger.create({start:0,end:'max',onUpdate:paint,onRefresh:paint,refreshPriority:-1});
  addEventListener('scroll',paint,{passive:true});paint();
  /* not in v2: D+'s FAQ and service panels open and close, so re-measure when the page's height changes */
  let rt=0,lastH=d.body.scrollHeight;
  new ResizeObserver(()=>{const h=d.body.scrollHeight;if(h===lastH)return;lastH=h;clearTimeout(rt);rt=setTimeout(()=>ScrollTrigger.refresh(),150)}).observe(d.body);
}
/* dropdowns (services, FAQ), owner 2026-12-10: the panel grows open on a long soft ease and settles; the content
   rises out of a light blur, and photos follow one after another; the plus twirls into a minus. Closing folds it
   away a little quicker. Where a section is marked data-one, opening one closes the other, and the row you
   clicked holds still on screen while the other folds above it. Reduced motion: open and close at once. */
const dds=[...d.querySelectorAll('main details')].filter(x=>x.querySelector(':scope>summary'));
const EASE_OPEN='cubic-bezier(.22,1,.36,1)',EASE_CLOSE='cubic-bezier(.45,0,.2,1)';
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
  const dist=Math.abs(to-from),dur=want?Math.min(760,420+dist*.35):Math.min(520,300+dist*.22);
  det.style.overflow='hidden';
  const a=det.animate({height:[from+'px',to+'px']},{duration:dur,easing:want?EASE_OPEN:EASE_CLOSE});
  const kids=[];
  if(want){
    body(det).forEach(c=>kids.push(c.animate({opacity:[0,1],transform:['translateY(10px)','none'],filter:['blur(3px)','blur(0)']},{duration:dur*.9,delay:70,easing:EASE_OPEN,fill:'backwards'})));
    det.querySelectorAll('.strip figure').forEach((f,i)=>{if(i<8)kids.push(f.animate({opacity:[0,1],transform:['translateY(14px) scale(.97)','none']},{duration:620,delay:110+i*55,easing:EASE_OPEN,fill:'backwards'}))});
  }else body(det).forEach(c=>kids.push(c.animate({opacity:[1,0],transform:['none','translateY(-4px)']},{duration:Math.min(220,dur*.5),easing:'ease-out',fill:'forwards'})));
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
