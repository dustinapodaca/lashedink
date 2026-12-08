// Runs before first paint: marks JS and motion on <html> so the prototypes' starting states apply
// without a flash, and holds the page-transition cover when arriving from an internal link.
const CODE =
  "try{var r=document.documentElement;r.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('motion');if(sessionStorage.getItem('lashedink-pt'))r.classList.add('pt-in')}}catch(e){}";

export default function HeadScript() {
  return <script dangerouslySetInnerHTML={{ __html: CODE }} />;
}
