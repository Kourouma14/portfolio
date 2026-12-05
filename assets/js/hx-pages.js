// Pages intérieures : en-tête animé, apparitions au scroll, barre de progression
(function(){
 const $$=s=>[...document.querySelectorAll(s)],page=document.body.dataset.page,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const prog=document.createElement('div');prog.className='hxp-prog';document.body.appendChild(prog);
 const onS=()=>{const h=document.documentElement;prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'};addEventListener('scroll',onS,{passive:true});onS();
 // pastilles de l'en-tête
 const W={apropos:['Ingénieur logiciel','Dvelge Group','Conakry','Full-Stack','4+ ans','InformAfrik','Technopole','Laravel','Flutter'],
  competences:['Laravel','Flutter','PHP','React','MySQL','DigitalOcean','Forge','Node.js','VLAN','Git','Jira','WordPress'],
  projets:['Flutter','Laravel','React','PHP','SaaS','API REST','Google Play','App Store','9 projets','Full-Stack'],
  contact:['Disponible','Freelance','CDI','Remote','Conakry','Réponse 24–48 h','Laravel','Flutter']}[page]||[];
 const hd=document.querySelector('.page-header');
 if(hd){
  const C=['#1dd1a1','#3498db','#fcd116'],chips=[],isM=innerWidth<760,list=isM?W.slice(0,5):W;
  list.forEach((t,i)=>{const e=document.createElement('div');e.className='hxp-chip';e.textContent=t;e.style.setProperty('--c',C[i%3]);hd.appendChild(e);
   chips.push({e,x:(isM?30:62)+Math.random()*(isM?55:32),y:8+Math.random()*80,d:.5+Math.random(),r:Math.random()*6.3})});
  let mx=0,my=0;hd.addEventListener('pointermove',e=>{const b=hd.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5;hd.style.setProperty('--mx',(mx+.5)*100+'%');hd.style.setProperty('--my',(my+.5)*100+'%')});
  const f=t=>{requestAnimationFrame(f);const b=hd.getBoundingClientRect();if(b.bottom<0||reduce)return;
   chips.forEach(c=>{c.e.style.transform=`translate(${c.x/100*b.width+Math.sin(t/2300+c.r)*18+mx*50*c.d}px,${c.y/100*b.height+Math.sin(t/1700+c.r)*10+my*30*c.d}px)`})};
  requestAnimationFrame(f);
 }
 // apparitions
 const sel='.about-text,.about-image,.timeline-item,.education-card,.passion-card,.value-item,.skills-category,.tag-skill-item,.tool-card,.soft-skill-card,.project-filters,.project-card,.contact-card,.form-container,.faq-section,.social-link,.availability-card,.section-title,h2.text-center';
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.1});
 $$(sel).forEach(el=>{const sib=[...el.parentElement.children].indexOf(el);el.classList.add('hxp-rv');el.style.transitionDelay=Math.min(sib,6)*70+'ms';io.observe(el)});
})();
