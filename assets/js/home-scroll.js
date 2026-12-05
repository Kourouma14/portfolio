// Accueil animé — pilotage au scroll (Abdoulaye Kourouma)
(function(){
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const stage=$('.hx-stage'),scr=$('.hx-scroller');if(!stage||!scr)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const words=$$('.hx-word'),caps=$$('.hx-cap span'),lys=$$('.hx-ly'),dots=$$('.hx-dots i'),win=$('.hx-win'),file=$('#hx-file'),
  rp=$('#hx-rp'),L=rp.getTotalLength();rp.style.strokeDasharray=L;
 const files=['developer.php','GET /api/v1/orders — 200 OK','vaandi — Flutter · Laravel','projets/ — 9 réalisations'];
 // pastilles technologiques
 const T=['Laravel','Flutter','PHP','React','REST API','MySQL','Dart','Android','iOS','Windows Server','VLAN','DNS','DHCP','Ajax','Bootstrap','Google Play','App Store'],C=['#1dd1a1','#3498db','#fcd116'];
 const N=innerWidth<760?10:17,chips=[];
 for(let i=0;i<N;i++){
  const d=.4+Math.random()*1.1,e=document.createElement('div');
  e.className='hx-chip'+(d>1.2?' f':'');e.textContent=T[i%T.length];e.style.setProperty('--c',C[i%3]);e.style.fontSize=(10+d*3)+'px';
  let x,y;do{x=Math.random()*92;y=Math.random()*100}while(x>22&&x<78&&y>22&&y<82);
  stage.appendChild(e);chips.push({e,x,y,d,r:Math.random()*6.28});
 }
 let mx=0,my=0,p=0,tp=0,cur=-1;
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;stage.style.setProperty('--mx',(mx+.5)*100+'%');stage.style.setProperty('--my',(my+.5)*100+'%')});
 function frame(t){
  requestAnimationFrame(frame);
  const r=scr.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;
  tp=reduce?0:Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));p+=(tp-p)*.09;
  const f=p*3,W=innerWidth,H=innerHeight,idx=Math.min(3,Math.round(f)),pl=(a,w)=>Math.max(0,Math.min(1,(w-a)*2.6));
  words.forEach((w,i)=>{const d=f-i,a=Math.abs(d);w.style.opacity=pl(a,.75);w.style.transform=`translateY(${d*-16}vh) scale(${1+d*.22}) rotateX(${d*-22}deg)`;w.style.filter=`blur(${a*9}px)`});
  caps.forEach((c,i)=>{const a=Math.abs(f-i);c.style.opacity=pl(a,.7);c.style.transform=`translateY(${(f-i)*-26}px)`});
  lys.forEach((l,i)=>{const d=f-i,a=Math.abs(d);l.style.opacity=pl(a,.7);l.style.transform=`translateX(${d*-40}px) scale(${1-a*.06})`;l.style.pointerEvents='none'});
  if(idx!==cur){cur=idx;file.textContent=files[idx];dots.forEach((d,i)=>d.classList.toggle('on',i===idx))}
  win.style.transform=`rotateY(${(f-1.5)*9+mx*14}deg) rotateX(${5-my*10+Math.sin(t/1400)*1.6}deg) translateY(${Math.sin(t/900)*7}px)`;
  rp.style.strokeDashoffset=L*(1-Math.min(1,.08+p*.95));
  chips.forEach(c=>{const x=c.x/100*W+Math.sin(p*7+c.r+t/2500)*40*c.d+mx*70*c.d,y=((c.y/100*H-p*H*1.0*c.d)%(H*1.1)+H*1.1)%(H*1.1)+Math.sin(t/1700+c.r)*8+my*40*c.d;
   c.e.style.transform=`translate(${x}px,${y}px)`;});
 }
 requestAnimationFrame(frame);
 // apparition + compteurs
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15});
 $$('.hx-rv').forEach(e=>io.observe(e));
 const co=new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;const n=e.target,end=+n.dataset.n,t0=performance.now();
  (function s(t){const k=Math.min(1,(t-t0)/1800);n.textContent=Math.round(end*(1-Math.pow(1-k,3)))+'+';if(k<1)requestAnimationFrame(s)})(t0);o.unobserve(n)}),{threshold:.6});
 $$('.hx-num').forEach(n=>co.observe(n));
})();
