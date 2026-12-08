// v2: services page behaviour.
// Ported as-is from the static prototype; runs once per page load from Runtime.tsx.
/* eslint-disable */
// @ts-nocheck
export default function init() {
(function(){const lb=document.getElementById('lb');if(!lb)return;const bs=[...document.querySelectorAll('[data-lb]')];let k=0,last=null;
function show(i){k=(i+bs.length)%bs.length;const im=bs[k].querySelector('img');document.getElementById('lbImg').src=im.src;document.getElementById('lbImg').alt=im.alt;document.getElementById('lbCap').textContent=bs[k].nextElementSibling.textContent+', '+(k+1)+' of '+bs.length}
bs.forEach((b,i)=>b.addEventListener('click',()=>{last=b;show(i);lb.showModal()}));
document.getElementById('lbP').onclick=()=>show(k-1);document.getElementById('lbN').onclick=()=>show(k+1);document.getElementById('lbX').onclick=()=>lb.close();
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)});lb.addEventListener('close',()=>last&&last.focus());})();

(function(){
document.querySelectorAll('.car').forEach(c=>{const im=[...c.querySelectorAll('.frame img')];if(im.length<2)return;let i=0;const cnt=c.querySelector('.count');
 function go(d){const p=im[i];i=(i+d+im.length)%im.length;im.forEach(x=>x.classList.remove('was'));p.classList.remove('on');p.classList.add('was');void im[i].offsetWidth;im[i].classList.add('on');cnt.textContent=(i+1)+' of '+im.length}
 c.querySelector('.prev').onclick=()=>go(-1);c.querySelector('.next').onclick=()=>go(1)});
const d=document.getElementById('byb'),seen='lashedink-byb-seen';
const open=()=>{d.showModal()},shut=()=>{d.close()};
d.addEventListener('close',()=>{try{localStorage.setItem(seen,'1')}catch(e){}});
document.querySelectorAll('.open-byb').forEach(b=>b.onclick=open);
document.getElementById('closeByb').onclick=shut;document.getElementById('okByb').onclick=shut;
d.addEventListener('click',e=>{if(e.target===d)shut()});
let s=null;try{s=localStorage.getItem(seen)}catch(e){}
if(!s)setTimeout(open,700);
})();
}
