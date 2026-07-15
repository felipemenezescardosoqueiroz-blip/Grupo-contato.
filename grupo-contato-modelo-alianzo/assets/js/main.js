const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const header=$('.site-header');addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>20));
const menu=$('.menu-toggle'),nav=$('.main-nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});$$('.main-nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
const phrases=['negócios exigentes','empresas em evolução','decisões mais seguras','crescimento sustentável'];let p=0,c=0,deleting=false;const typing=$('#typingText');function type(){if(!typing||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=phrases[p];typing.textContent=t.slice(0,c);if(!deleting&&c<t.length)c++;else if(deleting&&c>0)c--;else if(!deleting){deleting=true;return setTimeout(type,1500)}else{deleting=false;p=(p+1)%phrases.length}setTimeout(type,deleting?45:85)}setTimeout(type,900);
const solutionData={contabil:['Contabilidade consultiva','Informações confiáveis para impulsionar o seu negócio.','Organizamos a rotina contábil e transformamos dados em relatórios que ajudam sua empresa a planejar, corrigir rotas e crescer com segurança.',['Fechamento contábil e demonstrações','Conciliações e análises gerenciais','Atendimento consultivo e próximo']],fiscal:['Fiscal e tributário','Segurança fiscal com planejamento e visão de futuro.','Acompanhamos obrigações, apurações e oportunidades para reduzir riscos e apoiar uma gestão tributária responsável.',['Apuração e entrega de obrigações','Revisão de procedimentos fiscais','Planejamento tributário']],dp:['Departamento pessoal','Pessoas, prazos e obrigações sob controle.','Cuidamos das rotinas trabalhistas com precisão, organização e orientação para líderes e colaboradores.',['Folha de pagamento e encargos','eSocial e obrigações trabalhistas','Férias, admissões e rescisões']],bpo:['BPO financeiro','Mais controle financeiro para decidir melhor.','Estruturamos rotinas financeiras e indicadores para que sua empresa ganhe previsibilidade e foco no negócio.',['Contas a pagar e receber','Conciliação bancária','Fluxo de caixa e relatórios']],legal:['Legalização empresarial','Agilidade e segurança em cada mudança societária.','Apoiamos abertura, alteração e regularização de empresas com acompanhamento próximo em todas as etapas.',['Abertura e alterações','Regularização cadastral','Licenças e registros']],consultoria:['Consultoria estratégica','Diagnóstico, direção e decisões baseadas em dados.','Unimos conhecimento técnico e visão de negócio para construir soluções sob medida para seus desafios.',['Diagnóstico contábil e financeiro','Reestruturação de processos','Apoio à tomada de decisões']]};
$$('.solution-tabs button').forEach((b,i)=>b.addEventListener('click',()=>{$$('.solution-tabs button').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-selected','false')});b.classList.add('active');b.setAttribute('aria-selected','true');const d=solutionData[b.dataset.tab],box=$('#solutionContent');box.innerHTML=`<p class="eyebrow">${d[0]}</p><h3>${d[1]}</h3><p>${d[2]}</p><ul>${d[3].map(x=>`<li>${x}</li>`).join('')}</ul><a href="#contato" class="text-link">Quero falar com um especialista <span>→</span></a>`;$('.visual-index').textContent=String(i+1).padStart(2,'0')}));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.12});$$('.reveal').forEach(el=>io.observe(el));
$('#telefone')?.addEventListener('input',e=>{let v=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=v.length>10?v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3'):v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3')});
$('#contactForm')?.addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget,status=$('.form-status',f);if(!f.checkValidity()){status.textContent='Revise os campos obrigatórios antes de continuar.';f.reportValidity();return}const btn=$('button[type=submit]',f);btn.disabled=true;btn.textContent='Enviando...';setTimeout(()=>{status.textContent='Mensagem recebida. Em uma integração real, os dados serão enviados à API segura.';btn.textContent='Enviado com sucesso';f.reset()},800)});$('#year').textContent=new Date().getFullYear();

// Carrossel acessível de empresas parceiras
(()=>{
  const carousel=document.querySelector('[data-partners-carousel]');
  if(!carousel)return;
  const track=carousel.querySelector('.partners-track');
  const cards=[...carousel.querySelectorAll('.partner-card')];
  const prev=document.querySelector('[data-partners-prev]');
  const next=document.querySelector('[data-partners-next]');
  const dotsBox=carousel.querySelector('[data-partners-dots]');
  const status=carousel.querySelector('[data-partners-status]');
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let index=0,timer=null,perView=4,maxIndex=0;
  const getPerView=()=>innerWidth<=680?1:innerWidth<=980?2:4;
  const buildDots=()=>{
    perView=getPerView();maxIndex=Math.max(0,cards.length-perView);index=Math.min(index,maxIndex);
    dotsBox.innerHTML='';
    for(let i=0;i<=maxIndex;i++){const dot=document.createElement('button');dot.type='button';dot.className='carousel-dot';dot.setAttribute('aria-label',`Mostrar empresas a partir da posição ${i+1}`);dot.addEventListener('click',()=>go(i,true));dotsBox.append(dot)}
    update(false);
  };
  const update=(announce=true)=>{
    const gap=18;const cardWidth=cards[0].getBoundingClientRect().width;track.style.transform=`translateX(-${index*(cardWidth+gap)}px)`;
    [...dotsBox.children].forEach((dot,i)=>dot.setAttribute('aria-current',String(i===index)));
    if(announce)status.textContent=`Exibindo empresas ${index+1} a ${Math.min(index+perView,cards.length)} de ${cards.length}.`;
  };
  const go=(to,user=false)=>{index=to<0?maxIndex:to>maxIndex?0:to;update();if(user)restart()};
  const start=()=>{if(reduceMotion.matches)return;stop();timer=setInterval(()=>go(index+1),3500)};
  const stop=()=>{if(timer)clearInterval(timer)};
  const restart=()=>{stop();start()};
  prev?.addEventListener('click',()=>go(index-1,true));next?.addEventListener('click',()=>go(index+1,true));
  carousel.addEventListener('mouseenter',stop);carousel.addEventListener('mouseleave',start);carousel.addEventListener('focusin',stop);carousel.addEventListener('focusout',start);
  let touchX=0;carousel.addEventListener('touchstart',e=>touchX=e.touches[0].clientX,{passive:true});carousel.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-touchX;if(Math.abs(d)>45)go(index+(d<0?1:-1),true)},{passive:true});
  addEventListener('resize',buildDots);reduceMotion.addEventListener?.('change',restart);buildDots();start();
})();
