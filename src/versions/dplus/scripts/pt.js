// dplus (D with v2 parts): page transition.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
// Page transition: a sand panel covers the page on leave and lifts away on arrival. Skipped for reduced motion.
(function(){
  var R=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement,K='lashedink-pt';
  /* the cover is in the server HTML (PageCover) so it covers the first paint; made here only as a fallback */
  var p=document.querySelector('.pt');
  if(!p){p=document.createElement('div');p.className='pt';p.setAttribute('aria-hidden','true');var w=document.createElement('img');w.src='/assets/d/logo-stacked-black.svg';w.alt='Lashed.Ink';p.appendChild(w);document.body.appendChild(p)}
  function lift(){if(!root.classList.contains('pt-in'))return;requestAnimationFrame(function(){requestAnimationFrame(function(){p.classList.add('go');root.classList.remove('pt-in');p.addEventListener('transitionend',function(){p.classList.remove('go')},{once:true})})})}
  try{sessionStorage.removeItem(K)}catch(e){}
  lift();
  addEventListener('pageshow',function(e){if(e.persisted){p.classList.remove('cover');root.classList.remove('pt-in');if(root.classList.contains('menu-on')){var mb=document.getElementById('menuBtn');if(mb)mb.click()}}});
  if(R)return;
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
    var h=a.getAttribute('href');if(!/^\/(services|about|info|contact)?(#.*)?$/.test(h))return;
    e.preventDefault();try{sessionStorage.setItem(K,'1')}catch(x){}
    /* a link in the open menu leaves the menu up and the cover slides over it; closing it first showed the page behind (2026-12-07) */
    if(!a.closest('#menu')){root.classList.remove('menu-on');root.classList.remove('menu-open')}p.classList.add('cover');setTimeout(function(){location.href=a.href},300);
  });
})();
}
