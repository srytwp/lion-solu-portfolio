(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const closeMenu = () => { mobileNav.hidden = true; menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Abrir menu'); };
  menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; mobileNav.hidden = !open; menuButton.setAttribute('aria-expanded',String(open)); menuButton.setAttribute('aria-label',open ? 'Fechar menu' : 'Abrir menu'); });
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event => { if (event.key === 'Escape') closeMenu(); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', e => { if(e.matches) closeMenu(); });

  const filters = [...document.querySelectorAll('[data-filter]')];
  const projects = [...document.querySelectorAll('.project')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(b => { b.classList.toggle('active',b===button); b.setAttribute('aria-pressed',String(b===button)); });
    projects.forEach(p => { p.hidden = button.dataset.filter !== 'all' && p.dataset.category !== button.dataset.filter; });
    const count=projects.filter(p => !p.hidden).length;
    document.querySelector('#filter-status').textContent = `${count} ${count === 1 ? 'projeto exibido' : 'projetos exibidos'}`;
  }));

  const cases={
    noma:{title:'Noma Arquitetura',intro:'Uma presença digital editorial para um estúdio de arquitetura fictício.',problem:'Apresentar um trabalho visual com espaço para respirar e criar uma passagem clara entre conhecer o estúdio e iniciar um projeto.',solution:'Paleta mineral, tipografia editorial, imagens amplas, seleção de projetos e um formulário que organiza o briefing.',interaction:'Filtre a galeria, abra os detalhes de cada estudo e gere um briefing local para copiar.',url:'projetos/noma/'},
    atelier:{title:'Atelier Barber',intro:'Uma experiência de marca para uma barbearia fictícia.',problem:'Tornar serviços e valores fáceis de encontrar e organizar uma solicitação de agendamento sem uma conversa longa.',solution:'Direção visual em preto e areia, lista de serviços e seleção de profissional, data e horário.',interaction:'Escolha o serviço, o profissional e um horário para gerar uma simulação de solicitação. Nenhuma reserva é feita.',url:'projetos/atelier/'},
    brasa:{title:'Brasa Burger',intro:'Um cardápio digital com personalidade para uma hamburgueria fictícia.',problem:'Apresentar os produtos e permitir que a pessoa organize o pedido com clareza, especialmente no celular.',solution:'Identidade quente, filtros por categoria, detalhes dos itens e uma sacola que calcula quantidades e valores.',interaction:'Adicione itens, altere quantidades e confira o resumo. É uma simulação sem pagamento ou envio para restaurante.',url:'projetos/brasa/'}
  };
  const dialog=document.querySelector('#case-dialog');let dialogTrigger=null;
  document.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click',() => {const c=cases[b.dataset.case];dialogTrigger=b;document.querySelector('#case-title').textContent=c.title;document.querySelector('#case-intro').textContent=c.intro;document.querySelector('#case-problem').textContent=c.problem;document.querySelector('#case-solution').textContent=c.solution;document.querySelector('#case-interaction').textContent=c.interaction;document.querySelector('#case-link').href=c.url;dialog.showModal();document.body.classList.add('body-locked');}));
  dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.classList.remove('body-locked');dialogTrigger?.focus();});

  const showStep=(n)=>{[1,2,3].forEach(i=>{document.querySelector(`#brief-step-${i}`).hidden=i!==n;});document.querySelector('#brief-progress').textContent=`0${n} / 03`;document.querySelector(`#brief-step-${n} legend`).setAttribute('tabindex','-1');document.querySelector(`#brief-step-${n} legend`).focus({preventScroll:true});};
  document.querySelector('#brief-form').addEventListener('submit',e=>e.preventDefault());
  document.querySelector('#brief-next').addEventListener('click',()=>{if(!document.querySelector('[name="goal"]:checked')){document.querySelector('#brief-error').textContent='Escolha uma opção para continuar.';return;}document.querySelector('#brief-error').textContent='';showStep(2);});
  document.querySelectorAll('[name="goal"]').forEach(r=>r.addEventListener('change',()=>{document.querySelector('#brief-error').textContent='';}));
  document.querySelector('#brief-generate').addEventListener('click',()=>{
    const name=document.querySelector('#brief-name');if(!name.value.trim()){document.querySelector('#name-error').textContent='Preencha seu nome e o nome do negócio.';name.focus();return;}
    document.querySelector('#name-error').textContent='';
    const goal=document.querySelector('[name="goal"]:checked').value, timeline=document.querySelector('#brief-time').value,detail=document.querySelector('#brief-detail').value.trim();
    const message=`Olá, Cauã! Conheci seu portfólio e quero conversar sobre um projeto.\n\nNome e negócio: ${name.value.trim()}\nObjetivo: ${goal}\nInício: ${timeline}${detail?`\n\nMinha ideia: ${detail}`:''}`;
    document.querySelector('#brief-preview').textContent=message;document.querySelector('#brief-send').href=`https://wa.me/5562992667324?text=${encodeURIComponent(message)}`;showStep(3);
  });
  document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>showStep(Number(b.dataset.back))));
})();
