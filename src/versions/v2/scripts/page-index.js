// v2: index page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
{
const BOOK='https://squareup.com/appointments/book/ZD47SF4KTBRZS';
const services=[
 {g:'Lashes',n:'Classic lashes',img:'s-classic.jpg',t:'One extension on each natural lash. The most natural option, in place of mascara.'},
 {g:'Lashes',n:'Hybrid lashes',img:'s-hybrid-arch.jpg',t:'Classic lashes mixed with light volume fans for texture and fullness without full drama.'},
 {g:'Lashes',n:'Volume lashes',img:'s-volume.jpg',t:'Several fine extensions fanned on each lash. The fullest, fluffiest set.'},
 {g:'Brows',n:'Microblading',pmu:1,img:'s-microblading.jpg',t:'Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.'},
 {g:'Brows',n:'Powder brows',pmu:1,img:'s-powder.jpg',t:'Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.'},
 {g:'Brows',n:'Combo brows',pmu:1,img:'s-combo.jpg',t:'Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.'},
 {g:'Brows',n:'Corrections',pmu:1,img:'s-corrections.jpg',t:'Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.'},
 {g:'Lips',n:'Lip blush',pmu:1,img:'s-lipblush.jpg',t:'Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.'},
 {g:'Lips',n:'Lip neutralization',pmu:1,img:'s-darklip.jpg',t:'Gradually neutralizes dark or uneven pigment on the lips over a few sessions.'},
 {g:'Also',n:'Brow tint & lamination',img:'tati-gloves.jpg',t:'Not permanent makeup. Tint darkens and defines; lamination sets brow hairs lifted for a fuller look.'}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lastG='';
const info=document.getElementById('svcInfo'),btns=[...document.querySelectorAll('#svcList button')],imgs=[...document.querySelectorAll('#svcFrame img')];
let cur=-1;
function show(i){
  if(i===cur)return;cur=i;const s=services[i];
  btns.forEach(b=>b.setAttribute('aria-current',String(+b.dataset.i===i)));
  const prev=imgs.find(im=>im.classList.contains('on'));
  const next=imgs.find(im=>+im.dataset.i===i);
  imgs.forEach(im=>{im.classList.remove('was');if(im!==next)im.classList.remove('on')});
  if(prev&&prev!==next)prev.classList.add('was');
  if(next){void next.offsetWidth;next.classList.add('on')}
  const act=s.pmu?`<a class="btn btn-ink" href="/contact">Book a free consultation</a>`:`<a class="btn btn-ink" href="${BOOK}">Book ${esc(s.n.toLowerCase())}</a>`;
  info.innerHTML=`<h3>${esc(s.n)}</h3><p>${esc(s.t)}</p><div class="acts">${act}<a href="#before">Before you book</a></div>`;
}
show(0);
/* the pinned service photos only show at desktop widths, so phones never download them */
const desk=matchMedia('(min-width: 901px)');
const loadFrame=()=>{if(desk.matches)imgs.forEach(im=>{if(!im.getAttribute('src')&&im.dataset.src){if(im.dataset.sizes)im.sizes=im.dataset.sizes;if(im.dataset.srcset)im.srcset=im.dataset.srcset;im.src=im.dataset.src}})};
loadFrame();desk.addEventListener('change',loadFrame);

const reviews=[
 {q:'Tatiana is by far the most talented, she’s like an artist.',w:'Heidi S., lash extensions'},
 {q:'Hands down the best lash artist in Denver!',w:'Rachel S., lash extensions for almost four years'},
 {q:'My brows have held up for 4+ years.',w:'Deidre H., microblading and lashes'},
 {q:'I also gained so much knowledge about skin and permanent makeup from Tatiana.',w:'Marissa P., correction'},
 {q:'Extremely detail oriented, responsive, professional & so sweet.',w:'Summer V.'}
];
const STAR='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z"/></svg>';const row=document.getElementById('revRow');
const step=()=>row.querySelector('.rev-card').getBoundingClientRect().width+20;
document.getElementById('revPrev').onclick=()=>row.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'});document.getElementById('revNext').onclick=()=>row.scrollBy({left:step(),behavior:reduce?'auto':'smooth'});

const ig=['ig1','ig12','ig4','ig10','ig7','ig9','ig2','ig13'];
const igRow=document.getElementById('igRow');

/* menu */
const root=document.documentElement,menuBtn=document.getElementById('menuBtn'),menu=document.getElementById('menu'),pics=[...menu.querySelectorAll('.menu-pic img')];
root.classList.add('js');
/* menu photos load on first intent to open the menu, and only where they show */
let picsReady=false;
const loadPics=()=>{if(picsReady||!matchMedia('(min-width: 901px)').matches)return;picsReady=true;pics.forEach(p=>{if(p.dataset.src){if(p.dataset.sizes)p.sizes=p.dataset.sizes;if(p.dataset.srcset)p.srcset=p.dataset.srcset;p.src=p.dataset.src}})};
menuBtn.addEventListener('pointerenter',loadPics);menuBtn.addEventListener('focus',loadPics);
function setMenu(open){if(open)loadPics();root.classList.toggle('menu-open',open);menuBtn.setAttribute('aria-expanded',String(open));menuBtn.querySelector('span').textContent=open?'Close':'Menu';if(open)menu.querySelector('a').focus({preventScroll:true})}
menuBtn.onclick=()=>setMenu(!root.classList.contains('menu-open'));
/* crossfade: only the new photo fades in, over the one it replaces */
const showPic=i=>{const next=pics[i];if(!next||next.classList.contains('on'))return;pics.forEach(p=>p.classList.remove('was'));const prev=pics.find(p=>p.classList.contains('on'));if(prev){prev.classList.remove('on');prev.classList.add('was')}void next.offsetWidth;next.classList.add('on')};
menu.querySelectorAll('a[data-pic]').forEach(a=>a.addEventListener('mouseenter',()=>showPic(+a.dataset.pic)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu-open'))setMenu(false)});

/* dialog */
const dlg=document.getElementById('byb');
document.getElementById('openByb').onclick=()=>dlg.showModal();
['closeByb','okByb'].forEach(id=>document.getElementById(id).onclick=()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

/* nav: solid after hero, hide on scroll down */
const nav=document.getElementById('nav'),navLogo=document.getElementById('navLogo');
let lastY=0;
function onScroll(y){
  const heroEnd=(window.__heroEnd||innerHeight*.6);
  nav.classList.toggle('solid',y>innerHeight*.5);
  navLogo.classList.toggle('show',y>heroEnd*.35);
  if(!root.classList.contains('menu-open'))nav.classList.toggle('hide',y>heroEnd&&y>lastY+2);
  if(y<lastY-2)nav.classList.remove('hide');
  lastY=y;
}
addEventListener('scroll',()=>onScroll(scrollY),{passive:true});

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce&&window.gsap&&window.ScrollTrigger){
  root.classList.add('motion');
  gsap.registerPlugin(ScrollTrigger);

  /* hero: the center arch is a window onto a full-screen photo; scrolling opens it */
  const archC=document.getElementById('archC'),arches=document.getElementById('arches'),hero=document.getElementById('hero'),media=document.getElementById('heroMedia');
  const box=()=>{const t=arches.offsetTop+archC.offsetTop,l=arches.offsetLeft+archC.offsetLeft,w=archC.offsetWidth,h=archC.offsetHeight;return{t,l,w,h,r:hero.offsetWidth-(l+w),b:hero.offsetHeight-(t+h)}};
  /* where Tati's face sits in the full-screen photo, so the arch starts framed on her face at every width */
  /* the photo is mirrored, so her face is at 53% across; its object-position is read from CSS (it changes by width) */
  const IW=2000,IH=1018,FX=.53,OP=()=>getComputedStyle(media.querySelector('img')).objectPosition.split(' ').map(v=>parseFloat(v)/100);
  const S0=()=>{const sc=Math.max(hero.offsetWidth/IW,hero.offsetHeight/IH);return Math.min(1.3,Math.max(.7,.55*archC.offsetWidth/(250*sc)))},FY=()=>S0()<1.1?.47:.40;
  const eye=()=>{const W=hero.offsetWidth,H=hero.offsetHeight,sc=Math.max(W/IW,H/IH),dw=IW*sc,dh=IH*sc,[PX,PY]=OP(),ex=FX*dw+(W-dw)*PX,ey=FY()*dh+(H-dh)*PY,a=box();return{o:ex+'px '+ey+'px',dx:(a.l+a.w/2)-ex,dy:(a.t+a.h*.45)-ey}};
  /* the photo's clip is drawn from two values: load (the arch rising on arrival) and open (scroll).
     One painter owns clip-path, so scrolling during the load-in can't knock it out of step. */
  const hs={load:0,open:0};
  const paint=()=>{const a=box(),k=1-hs.open,rad=a.w/2*k,br=16*k,top=(a.t+a.h*(1-hs.load))*k;
    media.style.clipPath=`inset(${top}px ${a.r*k}px ${a.b*k}px ${a.l*k}px round ${rad}px ${rad}px ${br}px ${br}px)`};
  paint();
  gsap.set('.say-l',{y:24,opacity:0});
  const tl=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'+=110%',pin:true,scrub:true,invalidateOnRefresh:true,onRefresh:s=>{window.__heroEnd=s.end;paint()}}});
  tl.to(hs,{open:1,ease:'power2.inOut',duration:.55,onUpdate:paint},0)
    .fromTo(media.querySelector('img'),{scale:()=>S0(),x:()=>eye().dx,y:()=>eye().dy,transformOrigin:()=>eye().o},{scale:1,x:0,y:0,ease:'power2.inOut',duration:.55},0)
    .to('.arches .arch.l',{x:()=>-(arches.offsetLeft+document.querySelector('.arches .arch.l').offsetLeft+document.querySelector('.arches .arch.l').offsetWidth+40),ease:'power2.in',duration:.42},0)
    .to('.arches .arch.r',{x:()=>hero.offsetWidth-(arches.offsetLeft+document.querySelector('.arches .arch.r').offsetLeft)+40,ease:'power2.in',duration:.42},0)
    .to('#heroTop',{yPercent:-25,ease:'power1.in',duration:.25},0)
    .to('#heroTop',{opacity:0,ease:'power1.out',duration:.16},0)
    .to('#heroShade',{opacity:1,duration:.2},.3)
    .to('.say-l',{y:0,opacity:1,stagger:.06,duration:.22,ease:'power2.out'},.38)
    .to({},{duration:.18});

  /* load-in: the wordmark draws in like a pen stroke, then the arches open upward */
  const word=document.querySelector('.hero-word'),R='round 999px 999px 16px 16px';
  gsap.timeline({defaults:{ease:'expo.out'}})
    .fromTo(word,{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.5,ease:'power3.inOut'})
    .fromTo('.hero-tag,.hero-sub',{y:16,opacity:0},{y:0,opacity:1,duration:.9,stagger:.08},'-=.6')
    .fromTo('.arches .arch.l,.arches .arch.r',{clipPath:'inset(100% 0% 0% 0% '+R+')'},{clipPath:'inset(0% 0% 0% 0% '+R+')',duration:1.4},'-=1.0')
    .to(hs,{load:1,duration:1.4,onUpdate:paint},'<+.06')
    .fromTo('.arches figcaption',{opacity:0,y:8},{opacity:1,y:0,duration:.6},'-=.7');

  /* services: pinned list drives the photo (desktop only), one service at a time. Each service gets STEP of a
     screen height of scroll, and when scrolling stops the page settles on the next service in the direction you
     were going, so a short scroll is enough to move on (like a swipe). */
  ScrollTrigger.matchMedia({'(min-width: 901px)':()=>{
    const STEP=.5,N=services.length;
    const st=ScrollTrigger.create({trigger:'#svcPin',start:()=>'center '+Math.round((innerHeight+nav.offsetHeight)/2)+'px',end:()=>'+='+Math.round((N-1)*innerHeight*STEP),pin:true,invalidateOnRefresh:true,
      snap:{snapTo:1/(N-1),directional:true,inertia:false,delay:.06,duration:{min:.25,max:.5},ease:'power2.inOut'},
      onUpdate:s=>show(Math.round(s.progress*(N-1)))});
    btns.forEach(b=>b.onclick=()=>{const i=+b.dataset.i,y=st.start+(st.end-st.start)*i/(N-1);scrollTo({top:y,behavior:reduce?'auto':'smooth'})});
  }});

  /* each section paints its own background (CSS); the solid nav takes the colour of the section under it */
  const cols={paper:'#FDFDFC',sand:'#F1E8E0',cocoa:'#231B17'};
  document.querySelectorAll('[data-bg]').forEach(sec=>{
    const c=cols[sec.dataset.bg];
    ScrollTrigger.create({trigger:sec,start:'top top+=34',end:'bottom top+=34',onToggle:self=>{if(self.isActive){nav.style.setProperty('--navbg',c);root.classList.toggle('on-dark',sec.dataset.bg==='cocoa')}}});
  });


  /* Tati portrait drifts inside its arch */
  gsap.fromTo('#tatiImg',{yPercent:-10},{yPercent:0,ease:'none',scrollTrigger:{trigger:'#tatiFrame',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.from('#tatiFrame',{clipPath:'inset(30% 0 0 0 round 999px 999px 16px 16px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'#tatiFrame',start:'top 80%',once:true}});

  /* instagram row drifts, faster with scroll */
  igRow.innerHTML+=igRow.innerHTML;
  let x=0,boost=0;const half=()=>igRow.scrollWidth/2;
  ScrollTrigger.create({trigger:'#ig',start:'top bottom',end:'bottom top',onUpdate:s=>{boost=Math.min(14,Math.abs(s.getVelocity())/180)}});
  let paused=false,held=false;igRow.addEventListener('mouseenter',()=>paused=true);igRow.addEventListener('mouseleave',()=>paused=false);igRow.addEventListener('focusin',()=>paused=true);igRow.addEventListener('focusout',()=>paused=false);
  const pb=document.getElementById('igPause'),pl=document.getElementById('igPauseL');pb.hidden=false;pb.addEventListener('click',()=>{held=!held;pl.textContent=held?'Play the moving photos':'Pause the moving photos';pb.querySelector('.i-pause').hidden=held;pb.querySelector('.i-play').hidden=!held});
  gsap.ticker.add(()=>{if(paused||held)return;x-=(.45+boost);boost*=.92;if(-x>=half())x+=half();igRow.style.transform=`translate3d(${x}px,0,0)`});

  /* closing wordmark rises out of the floor */
  gsap.from('#bigword img',{yPercent:100,ease:'expo.out',duration:1.6,scrollTrigger:{trigger:'#bigword',start:'top 95%',once:true}});
  if(document.readyState==='complete')ScrollTrigger.refresh();else addEventListener('load',()=>ScrollTrigger.refresh());
}
}
}
