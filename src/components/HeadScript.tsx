// Runs before first paint: marks JS and motion on <html> so the starting states apply without a flash, and
// holds the page-transition cover when arriving from an internal link (dropped after 4s if the page script
// never lifts it).
// First it removes comments and blank text from <head>. Netlify adds a comment with line breaks after
// <meta charset> on *.netlify.app; the blank text makes React's hydration fail (error #418), React then
// rebuilds the page in the browser and the body class ("home", "dark") is lost (2026-12-11). Next's own
// <head> has neither, so nothing of ours is removed.
const CODE =
  "try{var h=document.head;for(var n=h.firstChild;n;){var x=n.nextSibling;if(n.nodeType===8||(n.nodeType===3&&!n.nodeValue.trim()))h.removeChild(n);n=x}}catch(e){}try{var r=document.documentElement;r.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('motion');if(sessionStorage.getItem('lashedink-pt')){r.classList.add('pt-in');setTimeout(function(){r.classList.remove('pt-in')},4000)}}}catch(e){}";

// Footer options (2026-12-11, docs/options.md): ?foot=current|fit|dots|list sets html[data-foot] and is remembered for
// the tab (sessionStorage) so the pick follows you between pages. dots is the default (owner, 2026-12-11).
const FOOT =
  "try{var q=new URLSearchParams(location.search).get('foot');if(q)sessionStorage.setItem('lashedink-foot',q);document.documentElement.setAttribute('data-foot',sessionStorage.getItem('lashedink-foot')||'dots')}catch(e){document.documentElement.setAttribute('data-foot','dots')}";

// Home "Natural and subtle to bold and dramatic" photo options (2026-12-11, docs/options.md): ?brows=before|face|close|upward
// and ?lashes=pads set html[data-brows] / html[data-lashes], remembered for the tab; current (or anything else) shows
// today's photo, the default until the owner picks.
const RES =
  "try{var o={brows:['before','face','close','upward'],lashes:['pads']};for(var p in o){var v=new URLSearchParams(location.search).get(p);if(v)sessionStorage.setItem('lashedink-'+p,v);v=sessionStorage.getItem('lashedink-'+p);if(o[p].indexOf(v)>-1)document.documentElement.setAttribute('data-'+p,v)}}catch(e){}";

export default function HeadScript() {
  return <script dangerouslySetInnerHTML={{ __html: CODE + FOOT + RES }} />;
}
