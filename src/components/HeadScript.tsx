import { FOOT_BG_DEFAULT, FOOT_BG_KEY, FOOT_BG_OPTIONS } from '@/lib/footBg';

// Runs before first paint: marks JS and motion on <html> so the starting states apply without a flash, and
// holds the page-transition cover when arriving from an internal link (dropped after 4s if the page script
// never lifts it).
// A page opened at a section (/info#policies) lands there at once: smooth scrolling is off until the page has
// loaded, or the browser glides down from the top through everything above and can stop short (owner, 2026-12-11).
// The text face being compared (?font=, kept in localStorage so it follows from page to page, 2026-12-16; the key
// changed when Jost became the default again, so earlier picks of Satoshi don't stick) is set
// on <html> here too, so the page never paints in one face and then swaps. The footer background being compared
// (?footbg=, src/lib/footBg.ts, 2026-12-16) is kept and set the same way, as data-footbg.
// First it removes comments and blank text from <head>. Netlify adds a comment with line breaks after
// <meta charset> on *.netlify.app; the blank text makes React's hydration fail (error #418), React then
// rebuilds the page in the browser and the body class ("home", "dark") is lost (2026-12-11). Next's own
// <head> has neither, so nothing of ours is removed.
const FOOT = JSON.stringify(Object.fromEntries(FOOT_BG_OPTIONS.map((k) => [k, 1])));
const CODE =
  "try{var h=document.head;for(var n=h.firstChild;n;){var x=n.nextSibling;if(n.nodeType===8||(n.nodeType===3&&!n.nodeValue.trim()))h.removeChild(n);n=x}}catch(e){}try{if(location.hash){var q=document.documentElement;q.style.scrollBehavior='auto';addEventListener('load',function(){setTimeout(function(){q.style.scrollBehavior=''},300)})}}catch(e){}try{var F={satoshi:1,current:1},k=new URLSearchParams(location.search).get('font');if(k&&F[k])localStorage.setItem('lashedink-font-2',k);else k=localStorage.getItem('lashedink-font-2');if(k&&F[k])document.documentElement.setAttribute('data-font',k)}catch(e){}try{var G=" + FOOT + ",g=new URLSearchParams(location.search).get('footbg');if(g&&G[g])localStorage.setItem('" + FOOT_BG_KEY + "',g);else g=localStorage.getItem('" + FOOT_BG_KEY + "');if(g&&G[g]&&g!=='" + FOOT_BG_DEFAULT + "')document.documentElement.setAttribute('data-footbg',g)}catch(e){}try{var r=document.documentElement;r.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('motion');if(sessionStorage.getItem('lashedink-pt')){r.classList.add('pt-in');setTimeout(function(){r.classList.remove('pt-in')},4000)}}}catch(e){}";

export default function HeadScript() {
  return <script dangerouslySetInnerHTML={{ __html: CODE }} />;
}
