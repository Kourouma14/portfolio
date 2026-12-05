// Intro « pipeline » : Build → Test → Production, puis révélation du portfolio
(function(){
 const ov=document.getElementById('hx-intro');if(!ov)return;
 const $=s=>ov.querySelector(s),sts=[...ov.querySelectorAll('.in-st')],lns=[...ov.querySelectorAll('.in-ln')],log=$('.in-log'),bar=$('.in-bar i'),pct=$('.in-pct'),state=$('.in-state');
 const html=document.documentElement;let token=0;
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const steps=[
  {n:'BUILD EN COURS',l:[['c','composer install --no-dev'],['o','✔ 47 packages installés'],['c','flutter build apk --release'],['o','✔ app-release.apk généré (18.4 Mo)'],['c','npm run build'],['o','✔ assets compilés et minifiés']]},
  {n:'TESTS EN COURS',l:[['c','php artisan test'],['o','✔ AuthTest ............ PASS'],['o','✔ OrderApiTest ........ PASS'],['o','✔ PaymentTest ......... PASS'],['o','✔ Tests : 42 réussis · 0 échec']]},
  {n:'MISE EN PRODUCTION',l:[['c','git push origin main'],['c','deploy --env=production'],['o','✔ Déploiement réussi'],['l','● EN LIGNE — kourouma14.github.io/portfolio']]}];
 const total=steps.reduce((a,s)=>a+s.l.length,0);
 function finish(fast){
  try{sessionStorage.setItem('hxIntro','1')}catch(e){}
  token++;ov.classList.add('out');
  setTimeout(()=>{html.classList.remove('hx-lock');document.body.classList.remove('hx-pre')},fast?0:350);
  setTimeout(()=>{ov.style.display='none'},1100);
 }
 async function play(){
  const my=++token;ov.style.display='';ov.classList.remove('out');html.classList.add('hx-lock');document.body.classList.add('hx-pre');
  log.innerHTML='';bar.style.width='0';pct.textContent='0%';sts.forEach(s=>s.className='in-st');lns.forEach(l=>l.classList.remove('fill'));state.classList.remove('done');
  await sleep(600);let done=0;
  for(let i=0;i<3;i++){
   if(my!==token)return;sts[i].classList.add('run');state.textContent=steps[i].n;
   for(const [t,x] of steps[i].l){
    if(my!==token)return;const d=document.createElement('div');d.className=t;d.textContent=x;log.appendChild(d);
    while(log.children.length>8)log.firstChild.remove();
    done++;const v=Math.round(done/total*100);bar.style.width=v+'%';pct.textContent=v+'%';await sleep(t==='c'?330:300);
   }
   sts[i].classList.remove('run');sts[i].classList.add('ok');if(lns[i])lns[i].classList.add('fill');await sleep(450);
  }
  state.textContent='EN PRODUCTION — BIENVENUE';state.classList.add('done');await sleep(1100);
  if(my===token)finish();
 }
 $('.in-skip').addEventListener('click',()=>finish(true));
 window.hxIntroPlay=play;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!html.classList.contains('hx-lock')){html.classList.remove('hx-lock');document.body.classList.remove('hx-pre');ov.style.display='none'}
 else play();
})();
