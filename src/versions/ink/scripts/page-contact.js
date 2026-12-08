// ink (D+ with the Ink edge): contact page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){const PMU=['Microblading','Powder brows','Combo brows','Lip blush','Lip neutralization','Correction consultation'];const more=document.getElementById('pmuMore');
function sync(){const v=(document.querySelector('input[name=service]:checked')||{}).value;more.hidden=!PMU.includes(v)}
document.querySelectorAll('input[name=service]').forEach(r=>r.addEventListener('change',sync));sync();
const ph=document.getElementById('ph'),pl=document.getElementById('phList');ph.addEventListener('change',()=>{const n=ph.files.length;pl.textContent=n?n+(n===1?' photo added':' photos added'):'Daylight, facing a window: one straight on, one of each side.'});
const f=document.getElementById('form'),ok=document.getElementById('sent');
f.addEventListener('submit',e=>{e.preventDefault();let bad=null;
 [['n','n-e'],['e','e-e'],['m','m-e']].forEach(([id,er])=>{const el=document.getElementById(id);const v=id==='e'?/\S+@\S+\.\S+/.test(el.value):el.value.trim().length>0;el.setAttribute('aria-invalid',!v);document.getElementById(er).hidden=v;if(!v&&!bad)bad=el});
 if(bad){bad.focus();return}
 const b=f.querySelector('button[type=submit]');b.disabled=true;b.textContent='Sending';
 setTimeout(()=>{f.hidden=true;ok.hidden=false;ok.focus()},700);// prototype only: the real site posts to a server action that emails Tati via Resend
});})();
}
