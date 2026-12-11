// dplus: about page behaviour (2026-12-10).
/* eslint-disable */
// @ts-nocheck
export default function init() {
/* Tati's portrait drifts inside its arch, as on v2's About */
if(window.site&&!window.site.reduce&&window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);gsap.to('#tatiImg',{yPercent:-10,ease:'none',scrollTrigger:{trigger:'#portrait',start:'top bottom',end:'bottom top',scrub:true}})}
}
