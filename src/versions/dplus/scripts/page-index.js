// dplus Home shared non-React behaviors: Before you book dialog & Instagram auto-drift strip.
// All Hero / Results / Services / Reviews / Tatiana GSAP ScrollTrigger timelines live inside
// HomeExperience.tsx via gsap.context() so live option switching reverts cleanly with zero DOM leaks.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){
const reduce=window.site&&window.site.reduce;
/* Before you book dialog: delegated click so every proof option opens it cleanly */
const dlg=document.getElementById('byb');
if(dlg){
  /* capture phase, so this runs before pt.js's page-transition click handler, which would otherwise take the
     button's fallback link to /services#before and leave the page (broken since the delegated version; v3 had the
     handler on the button itself, 2026-12-13) */
  /* opening and closing (owner, 2026-12-16): the card rises and settles, then its heading, each list and the button
     arrive one after another out of a light blur; closing, it sinks a little and fades, quicker, with the backdrop.
     Reduced motion: a fade in, closing at once. */
  const G=window.gsap,E='power4.out';let busy=null;
  const parts=()=>[dlg.querySelector('.dlg-h'),...dlg.querySelectorAll('.dlg-b > *'),dlg.querySelector('.dlg-f')].filter(Boolean);
  const done=()=>{busy=null;G&&G.set([dlg,...parts()],{clearProps:'transform,opacity,filter'})};
  const open=()=>{
    if(busy){busy.kill();done()}dlg.classList.remove('is-closing');dlg.showModal();
    if(reduce||!G)return;
    const tl=G.timeline({onComplete:done});busy=tl;
    tl.fromTo(dlg,{opacity:0,y:40,scale:.96},{opacity:1,y:0,scale:1,duration:.6,ease:E},0);
    tl.fromTo(parts(),{opacity:0,y:14,filter:'blur(4px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.6,ease:E,stagger:.06},.1);
  };
  const close=()=>{
    if(!dlg.open||dlg.classList.contains('is-closing'))return;
    if(reduce||!G){dlg.close();return}
    if(busy){busy.kill();done()}
    dlg.classList.add('is-closing');
    busy=G.to(dlg,{opacity:0,y:16,scale:.98,duration:.24,ease:'power2.out',onComplete:()=>{dlg.close();dlg.classList.remove('is-closing');done()}});
  };
  document.addEventListener('click',e=>{const btn=e.target&&e.target.closest&&e.target.closest('[data-open-byb],#openByb');if(!btn)return;e.preventDefault();open()},true);
  ['closeByb','okByb'].forEach(id=>{const el=document.getElementById(id);if(el)el.onclick=close});
  dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
  dlg.addEventListener('cancel',e=>{e.preventDefault();close()});
}
if(reduce||!window.gsap)return;
/* instagram drifts left at its own slow pace; scrolling the page doesn't move it */
const igRow=document.getElementById('igRow');
if(!igRow)return;
const track=igRow.parentElement;
/* the second copy for the loop is added after the first (2026-12-17): innerHTML+= rebuilt every tile, so photos already
   shown were thrown away and decoded again. It is parsed in a <template>, not cloned: a cloned <img> gets its src before
   its loading="lazy", so all the copies downloaded at once, 7,600px above the row */
{const t=document.createElement('template');t.innerHTML=igRow.innerHTML;igRow.appendChild(t.content)}
const n=igRow.children.length/2;
igRow.querySelectorAll('a').forEach((a,i)=>{if(i>=n){a.setAttribute('aria-hidden','true');a.tabIndex=-1}});
track.classList.add('ig-on');
const period=()=>igRow.children[n].offsetLeft-igRow.children[0].offsetLeft;
const SPEED=.45,REST=1500;
let pos=0,setTo=-1,userUntil=0,hover=false,focus=false,held=false,touching=false,seen=true,last=performance.now();
const apply=()=>{const whole=Math.floor(pos);setTo=whole;track.scrollLeft=whole;igRow.style.transform='translate3d('+(-(pos-whole)).toFixed(2)+'px,0,0)'};
const byHand=()=>{userUntil=performance.now()+REST;pos=track.scrollLeft;igRow.style.transform='none'};
track.addEventListener('scroll',()=>{if(Math.abs(track.scrollLeft-setTo)>1)byHand()},{passive:true});
track.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))byHand()},{passive:true});
track.addEventListener('touchstart',()=>{touching=true;byHand()},{passive:true});
addEventListener('touchend',()=>{if(touching){touching=false;userUntil=performance.now()+REST}},{passive:true});
let drag=null,moved=false;
track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;drag={x:e.clientX,s:track.scrollLeft};moved=false});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!moved&&Math.abs(dx)>5){moved=true;track.classList.add('dragging')}
  if(moved){track.scrollLeft=drag.s-dx;byHand()}});
addEventListener('pointerup',()=>{if(!drag)return;drag=null;track.classList.remove('dragging')});
track.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
track.addEventListener('dragstart',e=>e.preventDefault());
igRow.addEventListener('mouseenter',()=>hover=true);igRow.addEventListener('mouseleave',()=>hover=false);
igRow.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;focus=true;byHand()});igRow.addEventListener('focusout',()=>focus=false);
const pb=document.getElementById('igPause'),pl=document.getElementById('igPauseL');
if(pb&&pl){
  pb.hidden=false;
  pb.addEventListener('click',()=>{held=!held;pl.textContent=held?'Play the moving photos':'Pause the moving photos';pb.querySelector('.i-pause').hidden=held;pb.querySelector('.i-play').hidden=!held});
}
if('IntersectionObserver' in window)new IntersectionObserver(es=>{seen=es[0].isIntersecting}).observe(track);
window.gsap.ticker.add(()=>{const now=performance.now(),dt=Math.min(64,now-last);last=now;
  if(!seen||hover||focus||held||drag||touching||now<userUntil)return;
  pos+=SPEED*dt/16.67;
  const p=period();if(pos>=p)pos-=p;
  const max=track.scrollWidth-track.clientWidth;if(pos>max)pos-=p;
  apply()});
})();
}
