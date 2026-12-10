// v2: shared behaviour (menu, nav, reveals).
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
// Shared behaviour for inner pages: menu, nav hide on scroll, footer wordmark rise.
(function(){
const root=document.documentElement;root.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce)root.classList.add('motion');
const nav=document.getElementById('nav'),btn=document.getElementById('menuBtn'),menu=document.getElementById('menu');
const pics=[...menu.querySelectorAll('.menu-pic img')];
/* menu photos load on first intent to open the menu, and only where they show */
let picsReady=false;
const loadPics=()=>{if(picsReady||!matchMedia('(min-width: 901px)').matches)return;picsReady=true;pics.forEach(p=>{if(p.dataset.src){if(p.dataset.sizes)p.sizes=p.dataset.sizes;if(p.dataset.srcset)p.srcset=p.dataset.srcset;p.src=p.dataset.src}})};
btn.addEventListener('pointerenter',loadPics);btn.addEventListener('focus',loadPics);
function setMenu(open){if(open)loadPics();root.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',open);btn.querySelector('span').textContent=open?'Close':'Menu';if(open)menu.querySelector('a').focus({preventScroll:true})}
btn.addEventListener('click',()=>setMenu(!root.classList.contains('menu-open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu-open')){setMenu(false);btn.focus()}});
/* crossfade: only the new photo fades in, over the one it replaces */
const showPic=i=>{const next=pics[i];if(!next||next.classList.contains('on'))return;pics.forEach(p=>p.classList.remove('was'));const prev=pics.find(p=>p.classList.contains('on'));if(prev){prev.classList.remove('on');prev.classList.add('was')}void next.offsetWidth;next.classList.add('on')};
menu.querySelectorAll('li a').forEach((a,i)=>a.addEventListener('mouseenter',()=>showPic(i)));
let lastY=0;
function onScroll(y){if(!root.classList.contains('menu-open'))nav.classList.toggle('hide',y>240&&y>lastY+2);if(y<lastY-2)nav.classList.remove('hide');lastY=y}
addEventListener('scroll',()=>onScroll(scrollY),{passive:true});
if(!reduce&&window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  const bw=document.querySelector('#bigword img');
  if(bw)gsap.from(bw,{yPercent:60,ease:'none',scrollTrigger:{trigger:'#bigword',start:'top bottom',end:'bottom bottom',scrub:true}});
}
window.site={reduce};
})();
}
