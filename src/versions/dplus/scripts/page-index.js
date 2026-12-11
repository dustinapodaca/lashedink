// dplus (D with v2 parts): index page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){
const reduce=window.site.reduce,root=document.documentElement;
/* services: the arch photo follows the row you hover, focus or scroll past */
const rows=[...document.querySelectorAll('.svc .rows a')],pics=[...document.querySelectorAll('.svc-pic img')],cap=document.getElementById('svcCap'),desc=document.getElementById('svcDesc'),descs=rows.map(r=>r.querySelector('.d').textContent.trim());
let cur=0;function show(i){if(i===cur)return;cur=i;pics.forEach((p,k)=>p.classList.toggle('on',k===i));rows.forEach((r,k)=>r.classList.toggle('on',k===i));cap.textContent=rows[i].querySelector('.n').textContent;if(desc)desc.textContent=descs[i]}
rows[0].classList.add('on');
/* hover picks the photo only where scroll doesn't: while the desktop scroll steps hold the list, the scroll decides,
   so rows passing under a resting mouse don't flip the photo and then snap back */
rows.forEach((r,i)=>{r.addEventListener('mouseenter',()=>{if(!stepped)show(i)});r.addEventListener('focus',()=>show(i))});
/* without the desktop scroll steps (phones hide this list; reduced motion), the row crossing the middle picks the photo */
let stepped=false;
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!stepped)show(+e.target.dataset.i)}),{rootMargin:'-45% 0px -50% 0px'});rows.forEach(r=>io.observe(r))}
/* reviews: one quote at a time */
const qs=[...document.querySelectorAll('.q-stage blockquote')],cnt=document.getElementById('qCount');let qi=0;
function q(n){qi=(n+qs.length)%qs.length;qs.forEach((b,k)=>b.setAttribute('aria-hidden',k!==qi));cnt.textContent=(qi+1)+' of '+qs.length}
document.getElementById('qPrev').onclick=()=>q(qi-1);document.getElementById('qNext').onclick=()=>q(qi+1);
/* Before you book: v2's dialog, copied (2026-12-10); the button is a link to the list on Services until this runs */
const dlg=document.getElementById('byb');
document.getElementById('openByb').onclick=e=>{e.preventDefault();dlg.showModal()};
['closeByb','okByb'].forEach(id=>document.getElementById(id).onclick=()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
if(!reduce&&(!window.gsap||!window.ScrollTrigger))root.classList.remove('motion');// without GSAP, show the plain version rather than the hidden load-in states
if(reduce||!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
/* footer reveal (owner, 2026-12-11, measured from details.so's Footer 1): while the footer comes up, Before you book
   draws in from both sides (scale, to an inset of about 3.3% of the width a side) and rounds its bottom corners, both in
   step with the scroll until the footer's top is a third of the way down the screen; the footer's content rises from under it, starting 30% of the screen (or of the footer, if shorter) tucked under. Same on every footer option. */
{const card=document.getElementById('before'),foot=document.querySelector('footer.close');
  if(card&&foot){
    const inset=()=>Math.min(48,Math.max(12,innerWidth*.033)),rad=()=>Math.min(32,Math.max(18,innerWidth*.022));
    /* the cocoa behind the card's sides is the footer's ::before, as tall as the card */
    foot.style.setProperty('--card-h',card.offsetHeight+'px');
    const st={onRefresh:()=>foot.style.setProperty('--card-h',card.offsetHeight+'px'),trigger:foot,start:'top bottom',scrub:true,invalidateOnRefresh:true,
      /* done when the footer's top is a third of the way down the screen, as in the reference, or at the foot of the page if the footer is shorter */
      end:()=>'top '+Math.round(Math.max(innerHeight*.32,innerHeight-foot.offsetHeight))+'px'};
    gsap.fromTo(card,{scale:1,borderBottomLeftRadius:0,borderBottomRightRadius:0},
      {scale:()=>1-2*inset()/card.offsetWidth,borderBottomLeftRadius:()=>rad(),borderBottomRightRadius:()=>rad(),ease:'none',immediateRender:false,scrollTrigger:st});
    /* the Instagram strip's own background turns cocoa over the first 12% of a screen once the footer shows, while the sides are a few pixels in, so the gaps between photos next to the card's sides
       never show the paper or tan behind them (owner, 2026-12-11) */
    const strip=document.querySelector('.ig-track');
    if(strip)gsap.fromTo(strip,{'--strip':0},{'--strip':1,ease:'none',immediateRender:false,scrollTrigger:{trigger:foot,start:'top bottom',end:'top 88%',scrub:true}});
    gsap.fromTo([...foot.children],{y:()=>-Math.round(Math.min(foot.offsetHeight,innerHeight)*.3)},{y:0,ease:'none',immediateRender:false,scrollTrigger:{trigger:foot,start:'top bottom',end:'bottom bottom',scrub:true,invalidateOnRefresh:true}})}}
/* Tati's photo drifts inside its arch, as on v2 (2026-12-10) */
gsap.fromTo('#tatiImg',{yPercent:-10},{yPercent:0,ease:'none',scrollTrigger:{trigger:'#tatiFrame',start:'top bottom',end:'bottom top',scrub:true}});
/* hero: the middle arch opens into the full-screen photo */
const archC=document.getElementById('archC'),arches=document.getElementById('arches'),hero=document.getElementById('hero'),media=document.getElementById('heroMedia'),rise=document.getElementById('heroRise'),img=media.querySelector('img'),archL=arches.querySelector('.arch.l'),archR=arches.querySelector('.arch.r');
/* the photo's own box (taller than the hero on phones, so her face sits above the text) and its object-position */
const IW=2000,IH=1018,FX=.53,/* mirrored photo: her face is at 53% across */ibox=()=>{const op=getComputedStyle(img).objectPosition.split(' ').map(v=>parseFloat(v)/100);return{l:img.offsetLeft,t:img.offsetTop,w:img.offsetWidth,h:img.offsetHeight,px:op[0],py:op[1]}};
/* the closed arch's framing is worked out on the hero's box, as before the photo grew to v2's open size, then converted to the photo's scale: closed looks the same */
const s0h=()=>{const sh=Math.max(hero.offsetWidth/IW,hero.offsetHeight/IH);return Math.min(1.3,Math.max(.7,.55*archC.offsetWidth/(250*sh)))};
const S0=()=>{const b=ibox(),sc=Math.max(b.w/IW,b.h/IH),sh=Math.max(hero.offsetWidth/IW,hero.offsetHeight/IH);return s0h()*sh/sc},FY=()=>s0h()<1.1?.47:.40;
const box=()=>{const t=arches.offsetTop+archC.offsetTop,l=arches.offsetLeft+archC.offsetLeft,w=archC.offsetWidth,h=archC.offsetHeight;return{t,l,w,h,r:hero.offsetWidth-(l+w),b:hero.offsetHeight-(t+h)}};
const clip=()=>{const a=box(),rad=a.w/2;return `inset(${a.t}px ${a.r}px ${a.b}px ${a.l}px round ${rad}px ${rad}px 0px 0px)`};
const focus=()=>{const b=ibox(),sc=Math.max(b.w/IW,b.h/IH),dw=IW*sc,dh=IH*sc,ex=b.l+FX*dw+(b.w-dw)*b.px,ey=b.t+FY()*dh+(b.h-dh)*b.py,a=box();return{o:(ex-b.l)+'px '+(ey-b.t)+'px',dx:(a.l+a.w/2)-ex,dy:(a.t+a.h*.45)-ey}};
gsap.set('.hero-say .say-l',{y:24,opacity:0});
const tl=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top+='+document.querySelector('.nav').offsetHeight,end:'+=110%',pin:true,scrub:true,invalidateOnRefresh:true,onRefresh:s=>{window.__heroEnd=s.end}}});
tl.fromTo(media,{clipPath:()=>clip()},{clipPath:'inset(0px 0px 0px 0px round 0px 0px 0px 0px)',ease:'power2.inOut',duration:.55},0)
  .fromTo(img,{scale:()=>S0(),x:()=>focus().dx,y:()=>focus().dy,transformOrigin:()=>focus().o},{scale:1,x:0,y:0,ease:'power2.inOut',duration:.55},0)
  /* timing from v2's hero (owner's pick, 2026-12-07): the words come in earlier, the wordmark lifts less */
  .to(archL,{x:()=>-(arches.offsetLeft+archL.offsetLeft+archL.offsetWidth+40),ease:'power2.in',duration:.42},0)
  .to(archR,{x:()=>hero.offsetWidth-(arches.offsetLeft+archR.offsetLeft)+40,ease:'power2.in',duration:.42},0)
  .to('#heroTop',{yPercent:-25,ease:'power1.in',duration:.25},0)
  .to('#heroTop',{opacity:0,ease:'power1.out',duration:.16},0)
  .to('.arches .arch.c figcaption',{opacity:0,duration:.08},0)
  .to('#heroShade',{opacity:1,duration:.2},.3)
  .to('.hero-say .say-l',{y:0,opacity:1,stagger:.06,duration:.22,ease:'power2.out'},.38)
  .to({},{duration:.18});
const open=tl.getChildren()[0];
/* load-in: the wordmark writes itself in, then the arches rise. The start states are set in CSS under .motion,
   so the first paint shows nothing that then vanishes. The photo rises inside #heroRise, never on #heroMedia's
   clip-path (the scroll timeline owns that), and its top edge meets the arch's current top, wherever scroll has it. */
const R='round 999px 999px 0px 0px',up={p:0};
const riseTo=()=>{const a=box(),from=a.t+a.h,to=a.t*(1-open.ratio);rise.style.clipPath=`inset(${(from+(to-from)*up.p).toFixed(2)}px 0px 0px 0px)`};
gsap.timeline({defaults:{ease:'expo.out'}})
  .fromTo('.hero-word',{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.3,ease:'power3.inOut'})
  .fromTo('.hero-tag,.hero-sub',{y:14,opacity:0},{y:0,opacity:1,duration:.8,stagger:.07},'-=.55')
  .fromTo('.arches .arch.l,.arches .arch.r',{clipPath:'inset(100% 0% 0% 0% '+R+')'},{clipPath:'inset(0% 0% 0% 0% '+R+')',duration:1.2},'-=.9')
  .fromTo(up,{p:0},{p:1,duration:1.2,onStart:riseTo,onUpdate:riseTo,onComplete:()=>{rise.style.clipPath='none'}},'<+.06')
  .fromTo('.arches figcaption',{opacity:0,y:8},{opacity:1,y:0,duration:.5},'-=.6');
/* services (desktop): the list holds still and scroll moves one service at a time. Each service gets STEP of a
   screen height of scroll, and when scrolling stops the page settles on the next service in the direction you
   were going, so a short scroll is enough to move on (like a swipe). Starts where the sticky photo already sits
   (nav + 6vh), so nothing jumps when the hold begins. If the list is taller than the room under the nav, it
   slides up by the difference over the hold, so the last row ends on screen. */
const svcBody=document.querySelector('.svc-body'),svcList=svcBody&&svcBody.firstElementChild,STEP=.5,N=rows.length;
if(svcBody&&svcList)ScrollTrigger.matchMedia({'(min-width: 861px)':()=>{
  stepped=true;show(0);svcBody.classList.add('stepped');
  const top=()=>document.querySelector('.nav').offsetHeight+Math.round(innerHeight*.06);
  const over=()=>Math.max(0,svcList.offsetHeight-(innerHeight-top()-24));
  const st=ScrollTrigger.create({trigger:svcBody,start:()=>'top top+='+top(),end:()=>'+='+Math.round((N-1)*innerHeight*STEP),pin:true,invalidateOnRefresh:true,
    snap:{snapTo:1/(N-1),directional:true,inertia:false,delay:.06,duration:{min:.25,max:.5},ease:'power2.inOut'},
    onUpdate:s=>{show(Math.round(s.progress*(N-1)));const o=over();svcList.style.transform=o?`translate3d(0,${(-o*s.progress).toFixed(1)}px,0)`:''}});
  return()=>{stepped=false;svcBody.classList.remove('stepped');svcList.style.transform='';st.kill()};
}});
/* instagram drifts left at its own slow pace; scrolling the page doesn't move it (owner, 2026-12-10). Like the before and afters on Services, the track is
   a real scroll box, so it can also be swiped, scrolled sideways with a trackpad or dragged with a mouse; the drift
   waits while someone is scrolling it, on hover, on keyboard focus, off screen and with the pause button, and picks
   up again 1.5s after they stop. A copy of the posts follows the originals so it loops. */
(function(){
const igRow=document.getElementById('igRow'),track=igRow.parentElement;igRow.innerHTML+=igRow.innerHTML;
const n=igRow.children.length/2;igRow.querySelectorAll('a').forEach((a,i)=>{if(i>=n){a.setAttribute('aria-hidden','true');a.tabIndex=-1}});
track.classList.add('ig-on');
const period=()=>igRow.children[n].offsetLeft-igRow.children[0].offsetLeft;
const SPEED=.45,REST=1500;
let pos=0,setTo=-1,userUntil=0,hover=false,focus=false,held=false,touching=false,seen=true,last=performance.now();
/* whole pixels go to scrollLeft and the fraction to a transform, so it moves smoothly */
const apply=()=>{const whole=Math.floor(pos);setTo=whole;track.scrollLeft=whole;igRow.style.transform='translate3d('+(-(pos-whole)).toFixed(2)+'px,0,0)'};
const byHand=()=>{userUntil=performance.now()+REST;pos=track.scrollLeft;igRow.style.transform='none'};
/* any scroll the drift didn't make is the visitor's */
track.addEventListener('scroll',()=>{if(Math.abs(track.scrollLeft-setTo)>1)byHand()},{passive:true});
track.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))byHand()},{passive:true});
track.addEventListener('touchstart',()=>{touching=true;byHand()},{passive:true});
addEventListener('touchend',()=>{if(touching){touching=false;userUntil=performance.now()+REST}},{passive:true});
/* mouse drag; a drag doesn't count as a click on the post */
let drag=null,moved=false;
track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;drag={x:e.clientX,s:track.scrollLeft};moved=false});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!moved&&Math.abs(dx)>5){moved=true;track.classList.add('dragging')}
  if(moved){track.scrollLeft=drag.s-dx;byHand()}});
addEventListener('pointerup',()=>{if(!drag)return;drag=null;track.classList.remove('dragging')});
track.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
track.addEventListener('dragstart',e=>e.preventDefault());
igRow.addEventListener('mouseenter',()=>hover=true);igRow.addEventListener('mouseleave',()=>hover=false);
igRow.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;focus=true;byHand()});igRow.addEventListener('focusout',()=>focus=false);
const pb=document.getElementById('igPause'),pl=document.getElementById('igPauseL');pb.hidden=false;
pb.addEventListener('click',()=>{held=!held;pl.textContent=held?'Play the moving photos':'Pause the moving photos';pb.querySelector('.i-pause').hidden=held;pb.querySelector('.i-play').hidden=!held});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{seen=es[0].isIntersecting}).observe(track);
gsap.ticker.add(()=>{const now=performance.now(),dt=Math.min(64,now-last);last=now;
  if(!seen||hover||focus||held||drag||touching||now<userUntil)return;
  pos+=SPEED*dt/16.67;
  /* past the first set, jump back one set: the copy looks the same, so the jump can't be seen */
  const p=period();if(pos>=p)pos-=p;
  const max=track.scrollWidth-track.clientWidth;if(pos>max)pos-=p;
  apply()});
})();
if(document.readyState==='complete')ScrollTrigger.refresh();else addEventListener('load',()=>ScrollTrigger.refresh());
})();
}
