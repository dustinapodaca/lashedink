// Runs before first paint: marks JS and motion on <html> so the prototypes' starting states apply
// without a flash, and holds the page-transition cover when arriving from an internal link (dropped
// after 4s if the page script never lifts it).
const CODE =
  "try{var r=document.documentElement;r.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('motion');if(sessionStorage.getItem('lashedink-pt')){r.classList.add('pt-in');setTimeout(function(){r.classList.remove('pt-in')},4000)}}}catch(e){}";

export default function HeadScript() {
  return <script dangerouslySetInnerHTML={{ __html: CODE }} />;
}
