// ink (D+ with the Ink edge): info page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){const links=[...document.querySelectorAll('.toc a[href^="#"]')];const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});document.querySelectorAll('.block').forEach(b=>io.observe(b))})();
}
