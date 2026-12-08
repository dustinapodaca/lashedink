// ink (D+ with the Ink edge): index page behaviour.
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
rows.forEach((r,i)=>{r.addEventListener('mouseenter',()=>show(i));r.addEventListener('focus',()=>show(i))});
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)show(+e.target.dataset.i)}),{rootMargin:'-45% 0px -50% 0px'});rows.forEach(r=>io.observe(r))}
/* reviews: one quote at a time */
const qs=[...document.querySelectorAll('.q-stage blockquote')],cnt=document.getElementById('qCount');let qi=0;
function q(n){qi=(n+qs.length)%qs.length;qs.forEach((b,k)=>b.setAttribute('aria-hidden',k!==qi));cnt.textContent=(qi+1)+' of '+qs.length}
document.getElementById('qPrev').onclick=()=>q(qi-1);document.getElementById('qNext').onclick=()=>q(qi+1);
if(reduce||!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
/* hero: the middle arch opens into the full-screen photo */
const archC=document.getElementById('archC'),arches=document.getElementById('arches'),hero=document.getElementById('hero'),media=document.getElementById('heroMedia'),img=media.querySelector('img');
const IW=2000,IH=1018,PX=.42,PY=.40,FX=.47,S0=()=>{const sc=Math.max(hero.offsetWidth/IW,hero.offsetHeight/IH);return Math.min(1.3,Math.max(.7,.55*archC.offsetWidth/(250*sc)))},FY=()=>S0()<1.1?.47:.40;
const box=()=>{const t=arches.offsetTop+archC.offsetTop,l=arches.offsetLeft+archC.offsetLeft,w=archC.offsetWidth,h=archC.offsetHeight;return{t,l,w,h,r:hero.offsetWidth-(l+w),b:hero.offsetHeight-(t+h)}};
const clip=(hidden)=>{const a=box(),rad=a.w/2;return `inset(${hidden?a.t+a.h:a.t}px ${a.r}px ${a.b}px ${a.l}px round ${rad}px ${rad}px 16px 16px)`};
const focus=()=>{const W=hero.offsetWidth,H=hero.offsetHeight,sc=Math.max(W/IW,H/IH),dw=IW*sc,dh=IH*sc,ex=FX*dw+(W-dw)*PX,ey=FY()*dh+(H-dh)*PY,a=box();return{o:ex+'px '+ey+'px',dx:(a.l+a.w/2)-ex,dy:(a.t+a.h*.45)-ey}};
gsap.set('.hero-say .say-l',{y:32,opacity:0});
const tl=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top+='+document.querySelector('.nav').offsetHeight,end:'+=150%',pin:true,scrub:.4,invalidateOnRefresh:true,onRefresh:s=>{window.__heroEnd=s.end}}});
tl.fromTo(media,{clipPath:()=>clip(false)},{clipPath:'inset(0px 0px 0px 0px round 0px 0px 0px 0px)',ease:'power2.inOut',duration:.55},0)
  .fromTo(img,{scale:()=>S0(),x:()=>focus().dx,y:()=>focus().dy,transformOrigin:()=>focus().o},{scale:1,x:0,y:0,ease:'power2.inOut',duration:.55},0)
  .to('.arches .arch.l',{xPercent:-140,opacity:0,ease:'power2.in',duration:.4},0)
  .to('.arches .arch.r',{xPercent:140,opacity:0,ease:'power2.in',duration:.4},0)
  .to('#heroTop',{yPercent:-50,opacity:0,ease:'power1.in',duration:.32},0)
  .to('.arches .arch.c figcaption',{opacity:0,duration:.08},0)
  .to('#heroShade',{opacity:1,duration:.2},.38)
  .to('.hero-say .say-l',{y:0,opacity:1,stagger:.05,duration:.2,ease:'power2.out'},.5)
  .to({},{duration:.15});
/* load-in: the wordmark writes itself in, then the arches rise */
const R='round 999px 999px 16px 16px';
gsap.timeline({defaults:{ease:'expo.out'}})
  .fromTo('.hero-word',{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.3,ease:'power3.inOut'})
  .from('.hero-tag,.hero-sub',{y:14,opacity:0,duration:.8,stagger:.07},'-=.55')
  .fromTo('.arches .arch.l,.arches .arch.r',{clipPath:'inset(100% 0% 0% 0% '+R+')'},{clipPath:'inset(0% 0% 0% 0% '+R+')',duration:1.2},'-=.9')
  .fromTo(media,{clipPath:()=>clip(true)},{clipPath:()=>clip(false),duration:1.2},'<+.06')
  .from('.arches figcaption',{opacity:0,y:8,duration:.5},'-=.6');
/* instagram drifts, and speeds up with scroll velocity */
const igRow=document.getElementById('igRow');igRow.innerHTML+=igRow.innerHTML;igRow.querySelectorAll('a').forEach((a,i)=>{if(i>=igRow.children.length/2){a.setAttribute('aria-hidden','true');a.tabIndex=-1}});
let x=0,boost=0,paused=false;const half=()=>igRow.scrollWidth/2;
ScrollTrigger.create({trigger:'#ig',start:'top bottom',end:'bottom top',onUpdate:s=>{boost=Math.min(12,Math.abs(s.getVelocity())/200)}});
igRow.addEventListener('mouseenter',()=>paused=true);igRow.addEventListener('mouseleave',()=>paused=false);igRow.addEventListener('focusin',()=>paused=true);igRow.addEventListener('focusout',()=>paused=false);
const pb=document.getElementById('igPause'),pl=document.getElementById('igPauseL');let held=false;pb.hidden=false;
pb.addEventListener('click',()=>{held=!held;pl.textContent=held?'Play the moving photos':'Pause the moving photos';pb.querySelector('.i-pause').hidden=held;pb.querySelector('.i-play').hidden=!held});
gsap.ticker.add(()=>{if(paused||held)return;x-=(.4+boost);boost*=.92;if(-x>=half())x+=half();igRow.style.transform=`translate3d(${x}px,0,0)`});
if(document.readyState==='complete')ScrollTrigger.refresh();else addEventListener('load',()=>ScrollTrigger.refresh());
})();
}
