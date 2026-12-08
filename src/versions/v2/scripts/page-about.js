// v2: about page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
if(window.site&&!window.site.reduce&&window.ScrollTrigger){document.documentElement.classList.add('on-dark');gsap.to('#tatiImg',{yPercent:-10,ease:'none',scrollTrigger:{trigger:'#portrait',start:'top bottom',end:'bottom top',scrub:true}})}else document.documentElement.classList.add('on-dark');
}
