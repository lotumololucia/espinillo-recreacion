const $=q=>document.querySelector(q),m=$('.masc'),g=m.querySelector('.globo'),c=m.querySelector('.cuerpo'),wa=$('.wa'),cta=$('#cta');
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!quieto&&'IntersectionObserver' in window){document.documentElement.classList.add('anim');
const o=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ver',e.isIntersecting)),{rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.pop').forEach(x=>o.observe(x))}
const partes=[...document.querySelectorAll('[data-dice]')];let actual,flotando=false,t;
function mirar(){
 let a=partes[0];partes.forEach(p=>{if(p.getBoundingClientRect().top<innerHeight*.55)a=p});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)a=partes[partes.length-1];
 if(a!==actual){actual=a;g.textContent=a.dataset.dice}
 wa.classList.toggle('habla',a.id==='precios');
 const r=cta.getBoundingClientRect(),f=r.bottom<70;
 m.classList.toggle('oculto',$('.grande').getBoundingClientRect().bottom>90);
 if(f!==flotando){flotando=f;wa.classList.toggle('oculto',!f);
  if(f&&!quieto){const w=wa.getBoundingClientRect();
   wa.animate([{transform:`translate(${r.left-w.left}px,${Math.max(r.top,70)-w.top}px) scale(1.8,.9)`},{transform:'none'}],{duration:650,easing:'cubic-bezier(.3,1.4,.5,1)'})}}
}
addEventListener('scroll',()=>{mirar();if(quieto)return;c.style.transform=`translateY(${-Math.abs(Math.sin(scrollY/45))*12}px) rotate(${Math.sin(scrollY/90)*10}deg)`;clearTimeout(t);t=setTimeout(()=>c.style.transform='',180)},{passive:true});
addEventListener('resize',mirar);mirar();

/* menú desplegable */
const mb=$('#menuBtn'),mn=$('#menu');
function menu(abrir){mn.hidden=!abrir;mb.setAttribute('aria-expanded',abrir)}
mb.onclick=e=>{e.stopPropagation();menu(mn.hidden)};
mn.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('click',e=>{if(!mn.hidden&&!e.target.closest('.tabs'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
addEventListener('scroll',()=>{if(!mn.hidden&&!matchMedia('(hover:none)').matches)menu(false)},{passive:true});

/* fotos polaroid: pasan solas; si las tocás se frenan y al soltar siguen solas */
const tira=$('.tira'),cinta=$('.cinta2'),VELOCIDAD=55; /* píxeles por segundo */
let pos=1,usuario=false,tocando=false,reloj,enPantalla=false,arrastra=false,ax=0,as=0,vel=0,px=0,pt=0,inercia=0,ult=0;
const mitad=()=>cinta.scrollWidth/2;
function manual(){usuario=true;clearTimeout(reloj);reloj=setTimeout(()=>{if(tocando||arrastra)return;usuario=false;pos=tira.scrollLeft},1200)}
tira.addEventListener('touchstart',()=>{tocando=true;inercia=0;manual()},{passive:true});
['touchend','touchcancel'].forEach(ev=>tira.addEventListener(ev,()=>{tocando=false;manual()},{passive:true}));
tira.addEventListener('wheel',manual,{passive:true});
tira.addEventListener('scroll',()=>{
 if(usuario)manual();
 const h=mitad();
 if(tira.scrollLeft>=h){tira.scrollLeft-=h;as-=h}
 else if(tira.scrollLeft<1&&usuario){tira.scrollLeft+=h;as+=h}
},{passive:true});
tira.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;arrastra=true;inercia=0;ax=e.clientX;as=tira.scrollLeft;px=e.clientX;pt=performance.now();vel=0;tira.classList.add('agarrada');tira.setPointerCapture(e.pointerId);manual()});
tira.addEventListener('pointermove',e=>{if(!arrastra)return;tira.scrollLeft=as-(e.clientX-ax);const t=performance.now();vel=(px-e.clientX)/Math.max(1,(t-pt))*16;px=e.clientX;pt=t;manual()});
const suelta=()=>{if(!arrastra)return;arrastra=false;tira.classList.remove('agarrada');inercia=vel;manual()};
tira.addEventListener('pointerup',suelta);tira.addEventListener('pointercancel',suelta);
tira.querySelectorAll('img').forEach(i=>i.draggable=false);
if('IntersectionObserver' in window)new IntersectionObserver(es=>enPantalla=es[0].isIntersecting).observe(tira);else enPantalla=true;
tira.scrollLeft=1;
(function paso(t){
 const dt=Math.min(50,t-ult)||16;ult=t;
 if(Math.abs(inercia)>.3){tira.scrollLeft+=inercia;inercia*=.95;manual()}
 else if(!usuario&&!quieto&&enPantalla&&!document.hidden){pos+=VELOCIDAD*dt/1000;const h=mitad();if(pos>=h)pos-=h;tira.scrollLeft=pos}
 requestAnimationFrame(paso)
})(0);
