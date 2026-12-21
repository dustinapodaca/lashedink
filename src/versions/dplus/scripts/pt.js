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
  /* The lift ends only when the cover's own slide has run its course. Chrome sometimes fires a stray transitionend
     with no time elapsed just as the slide starts (seen when the page is still scrolling as it arrives, 2026-12-17);
     taking that as the end dropped the slide and the cover vanished in one frame. A timer finishes it if the real
     event never comes (a hidden tab). */
  function lift(){if(!root.classList.contains('pt-in'))return;requestAnimationFrame(function(){requestAnimationFrame(function(){
    p.classList.add('go');root.classList.remove('pt-in');
    var tid,done=function(e){if(e&&(e.target!==p||e.propertyName!=='transform'||e.elapsedTime<.35))return;p.removeEventListener('transitionend',done);clearTimeout(tid);p.classList.remove('go')};
    p.addEventListener('transitionend',done);tid=setTimeout(done,700);
  })})}
  try{sessionStorage.removeItem(K)}catch(e){}
  lift();
  addEventListener('pageshow',function(e){if(e.persisted){p.classList.remove('cover');root.classList.remove('pt-in');if(root.classList.contains('menu-on')){var mb=document.getElementById('menuBtn');if(mb)mb.click()}}});
  /* Warm the next page (2026-12-17): as soon as a visitor shows they may go to another page (a pointer over or a
     finger on its link, focus on it, or the menu opening), fetch that page and start its first photos, the ones its
     own <head> preloads, at low priority, with the same srcset and sizes so the same files are chosen. Speculation
     rules let the navigation reuse the fetched page where the browser supports them (Chrome); elsewhere the photos
     are still in the cache when the page arrives. Each page is warmed once. */
  var IN=/^\/(services|about|info|contact)?(#.*)?$/,warmed={},keep=[];
  function warm(h,hi){
    var k=h.split('#')[0]||'/';if(k===location.pathname||warmed[k])return;warmed[k]=1;
    try{if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){var sr=document.createElement('script');sr.type='speculationrules';sr.textContent=JSON.stringify({prefetch:[{source:'list',urls:[k]}]});document.head.appendChild(sr)}}catch(x){}
    fetch(k,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():''}).then(function(html){
      var head=html.split('</head>')[0];if(!head)return;
      var doc=new DOMParser().parseFromString(head+'</head><body></body>','text/html');
      doc.querySelectorAll('link[rel="preload"][as="image"]').forEach(function(l){
        var m=l.getAttribute('media');if(m&&!matchMedia(m).matches)return;
        var im=new Image();im.decoding='async';try{im.fetchPriority=hi?'high':'low'}catch(x){}
        var ss=l.getAttribute('imagesrcset'),sz=l.getAttribute('imagesizes');if(sz)im.sizes=sz;if(ss)im.srcset=ss;
        var hr=l.getAttribute('href');if(hr&&!ss)im.src=hr;keep.push(im)});
    }).catch(function(){});
  }
  function linkOf(t){var a=t&&t.closest&&t.closest('a[href]');if(!a||a.target)return null;var h=a.getAttribute('href');return IN.test(h)?h:null}
  function intent(e){var h=linkOf(e.target);if(h)warm(h,e.type==='pointerdown'||e.type==='touchstart')}
  document.addEventListener('pointerover',intent,{passive:true});
  document.addEventListener('focusin',intent);
  document.addEventListener('pointerdown',intent,{passive:true});
  document.addEventListener('touchstart',intent,{passive:true});
  /* the menu opening: every page in it is a likely next stop */
  new MutationObserver(function(){if(root.classList.contains('menu-on'))document.querySelectorAll('#menu a[href]').forEach(function(a){var h=a.getAttribute('href');if(IN.test(h))warm(h,false)})}).observe(root,{attributes:true,attributeFilter:['class']});
  if(R)return;
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
    var h=a.getAttribute('href');if(!/^\/(services|about|info|contact)?(#.*)?$/.test(h))return;
    e.preventDefault();warm(h,true);try{sessionStorage.setItem(K,'1')}catch(x){}
    /* a link in the open menu leaves the menu up and the cover slides over it; closing it first showed the page behind (2026-12-07) */
    if(!a.closest('#menu')){root.classList.remove('menu-on');root.classList.remove('menu-open')}p.classList.add('cover');setTimeout(function(){location.href=a.href},300);
  });
})();
}
