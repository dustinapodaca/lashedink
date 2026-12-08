// ink (D+ with the Ink edge): services page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){const h=location.hash.slice(1);const el=h&&document.getElementById(h);if(el&&el.tagName==='DETAILS')el.open=true;
document.querySelectorAll('a[href^="/services#"],a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const t=document.getElementById(a.hash.slice(1));if(t&&t.tagName==='DETAILS')t.open=true}));})();
}
