// dplus (D with v2 parts): contact page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
import { submitContact } from '@/lib/contactSubmit';

export default function init() {
(function(){const PMU=['Microblading','Powder brows','Combo brows','Lip blush','Lip neutralization','Correction consultation'];const more=document.getElementById('pmuMore');
const svc=document.getElementById('svc');function sync(){more.hidden=!PMU.includes(svc.value)}
/* "Book a free consultation" on Services links here with ?service=<name> (2026-12-11): pick that service */
const asked=(new URLSearchParams(location.search).get('service')||'').replace(/-/g,' ').toLowerCase();
if(asked)for(const o of svc.options){if(o.value&&o.value.toLowerCase().startsWith(asked)){svc.value=o.value;break}}
svc.addEventListener('change',sync);sync();
const ph=document.getElementById('ph'),pl=document.getElementById('phList');ph.addEventListener('change',()=>{const n=ph.files.length;pl.textContent=n?n+(n===1?' photo added':' photos added'):'Daylight, facing a window: one straight on, one of each side.'});
const f=document.getElementById('form'),ok=document.getElementById('sent');
f.addEventListener('submit',e=>{e.preventDefault();let bad=null;
 [['n','n-e'],['e','e-e'],['m','m-e']].forEach(([id,er])=>{const el=document.getElementById(id);const v=id==='e'?/\S+@\S+\.\S+/.test(el.value):el.value.trim().length>0;el.setAttribute('aria-invalid',!v);document.getElementById(er).hidden=v;if(!v&&!bad)bad=el});
 if(bad){bad.focus();return}
 const b=f.querySelector('button[type=submit]'),err=document.getElementById('sendErr');b.disabled=true;b.textContent='Sending';err.hidden=true;
 // Sent to Netlify Forms (src/lib/contactSubmit.ts); Netlify emails it to Tati.
 submitContact(f,'dplus').then(sent=>{if(sent){f.hidden=true;ok.hidden=false;ok.focus()}else{b.disabled=false;b.textContent='Send message';err.hidden=false}});
});})();
}
