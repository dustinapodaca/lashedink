// dplus (D with v2 parts): services page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){const open=t=>{if(!t||t.tagName!=='DETAILS')return;if(window.site&&window.site.openDD)window.site.openDD(t,true);else t.open=true};
const h=location.hash.slice(1),t0=h&&document.getElementById(h);open(t0);
/* a target with no dropdown (brow tint and lamination, 2026-12-11): the browser's own jump lands before the page above
   it has its full height, so set it again, now and once everything has loaded, by the section's own scroll-margin in services.css, so arriving
   from another page lands where the header's links do (2026-12-11) */
if(t0&&t0.tagName!=='DETAILS'){const go=()=>t0.scrollIntoView({block:'start',behavior:'instant'});
  requestAnimationFrame(go);if(document.readyState!=='complete')addEventListener('load',go,{once:true})}
document.querySelectorAll('a[href^="/services#"],a[href^="#"]').forEach(a=>a.addEventListener('click',()=>open(document.getElementById(a.hash.slice(1)))));})();

/* recent before and afters: the row drifts left from page load, slower than the Instagram strip and a little
   faster while the page scrolls. It is a real scroll box, so it can also be swiped, scrolled with a trackpad or
   dragged with a mouse; the drift waits while someone is scrolling it, on hover, on keyboard focus, off screen
   and with the pause button. Reduced motion leaves it as a plain swipeable row. A copy of the photos follows
   the originals so it loops. */
(function(){
  const row=document.getElementById('baRow');if(!row)return;
  const track=row.parentElement,head=document.getElementById('r-h');
  let edge=0;const setEdge=()=>{edge=Math.round(head.getBoundingClientRect().left);track.style.setProperty('--ba-edge',edge+'px')};
  setEdge();addEventListener('resize',setEdge);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const orig=[...row.children],n=orig.length;
  orig.forEach((f,i)=>{const c=f.cloneNode(true);c.setAttribute('aria-hidden','true');
    c.querySelectorAll('button').forEach(b=>{b.tabIndex=-1;b.removeAttribute('data-lb');b.addEventListener('click',()=>orig[i].querySelector('button').click())});row.appendChild(c)});
  track.classList.add('ba-on');
  const period=()=>row.children[n].offsetLeft-row.children[0].offsetLeft;
  const SPEED=.25; /* px per 60Hz frame (the Instagram strip is .45) */
  const REST=1500; /* ms after someone stops scrolling it before the drift picks up again */
  /* pos is the drift's scroll position; whole pixels go to scrollLeft and the fraction to a transform, so it moves smoothly */
  let pos=track.scrollLeft,setTo=-1,userUntil=0,boost=0,hover=false,focus=false,held=false,seen=true,lastY=scrollY,last=performance.now();
  const apply=()=>{const whole=Math.floor(pos);setTo=whole;track.scrollLeft=whole;row.style.transform='translate3d('+(-(pos-whole)).toFixed(2)+'px,0,0)'};
  const byHand=()=>{userUntil=performance.now()+REST;pos=track.scrollLeft;row.style.transform='none'};
  /* any scroll the drift didn't make is the visitor's */
  track.addEventListener('scroll',()=>{if(Math.abs(track.scrollLeft-setTo)>1)byHand()},{passive:true});
  ['wheel','touchstart','touchmove'].forEach(t=>track.addEventListener(t,byHand,{passive:true}));
  /* mouse drag; a drag doesn't count as a click on the photo */
  let drag=null,moved=false;
  track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;drag={x:e.clientX,s:track.scrollLeft};moved=false});
  addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!moved&&Math.abs(dx)>5){moved=true;track.classList.add('dragging')}
    if(moved){track.scrollLeft=drag.s-dx;byHand()}});
  addEventListener('pointerup',()=>{if(!drag)return;drag=null;track.classList.remove('dragging')});
  track.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
  track.addEventListener('dragstart',e=>e.preventDefault());
  row.addEventListener('mouseenter',()=>hover=true);row.addEventListener('mouseleave',()=>hover=false);
  /* keyboard focus only: after a click or the enlarged view closing, focus is back on the photo but the drift goes on */
  row.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;focus=true;byHand()});row.addEventListener('focusout',()=>focus=false);
  /* the enlarged view hands focus back to the photo when it closes; that isn't someone tabbing to it, so drift on */
  const lbd=document.querySelector('dialog#lb');if(lbd)lbd.addEventListener('close',()=>{focus=false;userUntil=0});
  const pb=document.getElementById('baPause'),pl=document.getElementById('baPauseL');pb.hidden=false;
  pb.addEventListener('click',()=>{held=!held;pl.textContent=held?'Play the moving photos':'Pause the moving photos';pb.querySelector('.i-pause').hidden=held;pb.querySelector('.i-play').hidden=!held});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{seen=es[0].isIntersecting}).observe(track);
  (function tick(now){const dt=Math.min(64,now-last);last=now;
    const y=scrollY,v=Math.abs(y-lastY)/Math.max(dt,1)*1000;lastY=y;boost=Math.max(boost*.92,Math.min(3,v/600));
    if(seen&&!hover&&!focus&&!held&&!drag&&now>userUntil){
      pos+=(SPEED+boost)*dt/16.67;
      /* past the first set, jump back one set: the copy looks the same, so the jump can't be seen */
      const p=period();if(pos>=edge+p)pos-=p;
      const max=track.scrollWidth-track.clientWidth;if(pos>max)pos-=p;
      apply()}
    requestAnimationFrame(tick)})(last);
})();
}
