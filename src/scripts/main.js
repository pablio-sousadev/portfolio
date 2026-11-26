import { loadGitHub } from './github.js';

(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(hover: none)').matches;
  if (!reduce) document.documentElement.classList.add('anim');
  const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch {} } };
  const seeded = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };

  /* ================= content ================= */
  const GH_USER = 'pablio-sousadev';
  const T = {
    pt: {
      'nav.stack':'Stack','nav.proj':'Projetos','nav.gh':'GitHub','nav.traj':'Trajetória','nav.contact':'Contato',
      'nav.projl':'projetos','nav.trajl':'trajetória','nav.contactl':'contato',
      'graph.head':n => `<b>${n}</b> contribuições no último ano`,'graph.less':'Menos','graph.more':'Mais',
      'graph.hint':'passe o mouse para commitar · clique no gráfico para um novo commit','graph.hintTouch':'toque no gráfico para um novo commit','graph.scroll':'role para explorar ↓',
      'role':[['Desenvolvedor'],['de'],['Software.','acc']],
      'hero.lead':'Estudante de Análise e Desenvolvimento de Sistemas na UCB e Estagiário de TI no Ministério da Gestão e Inovação (MGI). Focado em desenvolvimento backend, integrações com APIs e soluções práticas com IA.',
      'hero.cta2':'Ver projetos',
      'hs.years':'ano de vivência prática em TI & IA','hs.repos':'repositórios públicos no GitHub','hs.commits':'contribuições no último ano','hs.effort':'foco em código limpo, testes e usabilidade',
      'cm.stack':'backend, web e IA','cm.proj':'5 projetos em destaque','cm.gh':n => n > 0 ? `sequência de ${n} ${n === 1 ? 'dia' : 'dias'}` : 'sincronizado com o GitHub','cm.traj':'experiência + formação','cm.contact':'aguardando seu contato',
      'stack.title':'Com o que eu trabalho','stack.lead':'Desenvolvimento de software focado em APIs, dados e soluções web, integrando IA generativa e boas práticas.',
      'proj.title':'Coisas que eu construí',
      'proj.arch':'arquitetura','proj.res':'destaques','proj.code':'Código do projeto','proj.ui':'Interface web','proj.live':'Ver ao vivo',
      'proj.updated':d => `atualizado ${d}`,'proj.stars':n => `${n} ★`,
      'gh.title':'Atividade no GitHub','gh.total':'contribuições no último ano',
      'gh.loading':'carregando dados do GitHub…','gh.live':'dados reais · API do GitHub','gh.error':'não foi possível carregar o GitHub agora · tente recarregar',
      'gh.cell':n => `${n} ${n === 1 ? 'contribuição' : 'contribuições'}`,'gh.days':'dias ativos','gh.streak':'sequência atual','gh.best':'maior sequência','gh.top':'melhor dia','gh.today':'hoje ▢',
      'gh.repos':'repositórios atualizados recentemente','gh.all':'Ver todos no GitHub ↗',
      'traj.title':'Experiência e formação','traj.now':'atual',
      'contact.title':'Vamos conversar?','contact.lead':'Quer conversar sobre desenvolvimento, oportunidades ou projetos? Me chame no LinkedIn ou envie uma mensagem.',
      'footer':'Feito com Astro e commits reais no GitHub.',
      'a.nav':'Seções','a.lang':'Idioma','a.proj':'Projetos','a.heat':'Mapa de contribuições do último ano','a.name':'Páblio Sousa escrito com quadrados do gráfico de contribuições'
    },
    en: {
      'nav.stack':'Stack','nav.proj':'Projects','nav.gh':'GitHub','nav.traj':'Journey','nav.contact':'Contact',
      'nav.projl':'projects','nav.trajl':'journey','nav.contactl':'contact',
      'graph.head':n => `<b>${n}</b> contributions in the last year`,'graph.less':'Less','graph.more':'More',
      'graph.hint':'hover to commit · click the graph for a new commit','graph.hintTouch':'tap the graph for a new commit','graph.scroll':'scroll to explore ↓',
      'role':[['Software'],['Developer.','acc']],
      'hero.lead':'Systems Analysis student at UCB and IT Intern at the Ministry of Management and Innovation (MGI). Focused on backend development, API integrations and practical AI solutions.',
      'hero.cta2':'See projects',
      'hs.years':'year of hands-on IT & AI experience','hs.repos':'public repositories on GitHub','hs.commits':'contributions in the last year','hs.effort':'focus on clean code, testing and usability',
      'cm.stack':'backend, web and AI','cm.proj':'5 featured projects','cm.gh':n => n > 0 ? `${n}-day streak` : 'synced with GitHub','cm.traj':'experience + education','cm.contact':'waiting for your message',
      'stack.title':'What I work with','stack.lead':'Software development focused on APIs, data and web solutions, combining generative AI and engineering best practices.',
      'proj.title':'Things I’ve built',
      'proj.arch':'architecture','proj.res':'highlights','proj.code':'Project code','proj.ui':'Web interface','proj.live':'Live demo',
      'proj.updated':d => `updated ${d}`,'proj.stars':n => `${n} ★`,
      'gh.title':'GitHub activity','gh.total':'contributions in the last year',
      'gh.loading':'loading GitHub data…','gh.live':'live data · GitHub API','gh.error':'couldn’t load GitHub right now · try reloading',
      'gh.cell':n => `${n} ${n === 1 ? 'contribution' : 'contributions'}`,'gh.days':'active days','gh.streak':'current streak','gh.best':'longest streak','gh.top':'best day','gh.today':'today ▢',
      'gh.repos':'recently updated repositories','gh.all':'See all on GitHub ↗',
      'traj.title':'Experience & education','traj.now':'current',
      'contact.title':'Let’s talk','contact.lead':'Want to discuss software development, opportunities or projects? Reach out on LinkedIn or drop a message.',
      'footer':'Built with Astro and real commits on GitHub.',
      'a.nav':'Sections','a.lang':'Language','a.proj':'Projects','a.heat':'Contribution map for the last year','a.name':'Páblio Sousa written with contribution graph squares'
    }
  };
  const STACK = [
    { name:'Backend & APIs', desc:{pt:'APIs REST, lógica estruturada e suporte a integrações.',en:'REST APIs, structured business logic and integration support.'},
      items:['Node.js','TypeScript','Fastify','Java','Python','SQL','REST APIs','Postman'] },
    { name:{pt:'IA & Automação',en:'AI & Automation'}, desc:{pt:'Modelos generativos, curadoria de conhecimento e prevenção de alucinações.',en:'Generative models, knowledge curation and hallucination prevention.'},
      items:{pt:['Google Gemini','Prompt Engineering','Curadoria de Chatbots','QA de LLMs','Automação Web'],en:['Google Gemini','Prompt Engineering','Chatbot Curating','LLM QA','Web Automation']} },
    { name:{pt:'Front-end & Web',en:'Front-end & Web'}, desc:{pt:'Interfaces modernas, responsivas e alinhadas ao design.',en:'Modern, responsive interfaces faithful to design specifications.'},
      items:['HTML5','CSS3','JavaScript','React','Next.js','Tailwind CSS','Vite','Bootstrap 5','Leaflet'] },
    { name:{pt:'Banco de Dados',en:'Databases'}, desc:{pt:'Modelagem relacional, consultas SQL e serviços em nuvem.',en:'Relational modeling, SQL queries and cloud database services.'},
      items:{pt:['PostgreSQL','Supabase','MySQL','DynamoDB','Modelagem Relacional','Consultas SQL'],en:['PostgreSQL','Supabase','MySQL','DynamoDB','Relational Modeling','SQL Queries']} },
    { name:{pt:'Práticas & Ferramentas',en:'Practices & Tools'}, desc:{pt:'Controle de versão, testes e metodologias ágeis.',en:'Version control, testing and agile methodologies.'},
      items:{pt:['Git','GitHub','VS Code','Linux (Ubuntu)','AWS (S3/Lambda)','Vercel','Scrum','Kanban','Documentação Técnica'],en:['Git','GitHub','VS Code','Linux (Ubuntu)','AWS (S3/Lambda)','Vercel','Scrum','Kanban','Technical Documentation']} }
  ];
  const PROJECTS = [
    { name:'Delivery Açaí Web', repo:'delivery-acai-web', live:'https://delivery-acai-web.vercel.app', kind:{pt:'web · e-commerce',en:'web · e-commerce'},
      desc:{pt:'Aplicação web mobile-first de cardápio digital e realização de pedidos para delivery de açaí e polpas, com cálculo em tempo real e fluxo de pagamento PIX.',en:'Mobile-first web application for digital menu and order management for an açaí delivery, featuring real-time pricing and PIX payment.'},
      flow:['React + Vite',{pt:'Montagem de Copos',en:'Cup Builder'},{pt:'Cálculo Dinâmico',en:'Dynamic Pricing'},{pt:'Comprovante PIX',en:'PIX Receipt'},'WhatsApp Link'],
      items:{pt:['Interface moderna e responsiva construída em React com TypeScript e Vite.','Cálculo determinístico em tempo real de adicionais, polpas e frete por região.','Integração direta com WhatsApp para envio do pedido estruturado e comprovante de pagamento.'],
             en:['Modern, responsive interface built with React, TypeScript and Vite.','Deterministic real-time calculation of add-ons, fruit pulps and regional delivery fees.','Direct WhatsApp integration to dispatch structured orders and payment receipts.']},
      tech:['React','TypeScript','Vite','CSS3'] },
    { name:'Pixel Dominó AWS', repo:'pixel-domino-aws', live:'http://pixel-domino-pablio-aws.s3-website.us-east-2.amazonaws.com', kind:{pt:'multiplayer · serverless aws',en:'multiplayer · aws serverless'},
      desc:{pt:'Dominó multiplayer em tempo real com estética retrô em Pixel Art e arquitetura 100% Serverless na AWS, projetado para alta escalabilidade, baixa latência e custo zero.',en:'Real-time multiplayer domino game with retro Pixel Art styling and 100% Serverless architecture on AWS, engineered for high scalability, low latency and zero cost.'},
      flow:['Pixel Art UI','Amazon S3','API Gateway WebSocket','AWS Lambda (Python)','DynamoDB + TTL'],
      items:{pt:['Arquitetura 100% Serverless no AWS Free Tier via API Gateway WebSocket (wss://) para conexões bidirecionais de baixa latência.','Lógica de salas, matchmaking e estados de jogo em AWS Lambda (Python 3.12) e DynamoDB (Single-Table Design com TTL automático).','Interface imersiva em Pixel Art com sistema de emotes animados, partidas individuais ou 2x2, robôs IA para assentos vagos e fallback local.'],
             en:['100% Serverless architecture on AWS Free Tier using API Gateway WebSocket (wss://) for low-latency bidirectional connections.','Room management, matchmaking and match states powered by AWS Lambda (Python 3.12) and DynamoDB (Single-Table Design with TTL).','Immersive Pixel Art interface with animated emotes, 2v2 or individual matches, smart AI bots for empty seats, and local fallback.']},
      tech:['AWS Lambda','DynamoDB','API Gateway','WebSocket','Python','Pixel Art','JavaScript'] },
    { name:'Tropical Fit Web', repo:'tropical-fit-web', live:'https://tropical-fit-web.vercel.app', kind:{pt:'web · landing page',en:'web · landing page'},
      desc:{pt:'Landing page oficial da Academia Tropical Fit (Unidade Água Quente - DF), construída em Next.js 15 (Static Export) e Tailwind CSS para conversão via WhatsApp e SEO local.',en:'Official landing page for Academia Tropical Fit (Água Quente - DF), built with Next.js 15 (Static Export) and Tailwind CSS for WhatsApp conversion and local SEO.'},
      flow:['Next.js 15 (Export)','Tailwind CSS',{pt:'Dados Centralizados',en:'Centralized Data'},'Schema.org JSON-LD','WhatsApp CTA'],
      items:{pt:['Arquitetura 100% estática e responsiva (mobile-first) com dados centralizados de planos, campanha sazonal, grade de aulas e estrutura.','Carrosséis interativos de planos e estrutura com efeitos 3D/Spotlight e placar semanal de aulas coletivas acessível por teclado.','SEO local com metadados Open Graph, Schema.org JSON-LD (ExerciseGym) e links dinâmicos direcionados ao WhatsApp da unidade.'],
             en:['100% static, mobile-first responsive architecture with centralized data for plans, seasonal campaigns, class schedule and facilities.','Interactive plan and facility carousels with 3D/Spotlight effects and a keyboard-accessible weekly group class scoreboard.','Local SEO with Open Graph metadata, Schema.org JSON-LD (ExerciseGym) and dynamic direct-to-WhatsApp conversion links.']},
      tech:['Next.js','React','TypeScript','Tailwind CSS','Motion','Schema.org'] },
    { name:'Prompts Manager', repo:'Prompts-Manager', kind:{pt:'web app · IA',en:'web app · AI'},
      desc:{pt:'Aplicação web intuitiva para gerenciamento, categorização e busca rápida de prompts para modelos de Inteligência Artificial.',en:'Intuitive web application to manage, categorize and quickly search AI prompts for maximum productivity.'},
      flow:[{pt:'HTML5 Semântico',en:'Semantic HTML5'},'CSS3 Grid','JavaScript Modular',{pt:'Busca & Filtros',en:'Search & Filters'},'LocalStorage'],
      items:{pt:['Organização e catalogação de prompts por categorias e tags temáticas.','Filtro em tempo real com busca instantânea no navegador.','Armazenamento local persistente com LocalStorage sem dependência de backend.'],
             en:['Organization and cataloging of prompts by categories and thematic tags.','Real-time filtering with instant in-browser search.','Persistent client-side storage with LocalStorage without backend dependencies.']},
      tech:['HTML5','CSS3','JavaScript'] },
    { name:'Happy Web', repo:'Happy_Web', kind:{pt:'web · responsivo',en:'web · responsive'},
      desc:{pt:'Plataforma web para catálogo e agendamento de visitas a orfanatos, implementada com base no design Figma com mapas interativos e Bootstrap 5.',en:'Web platform for orphanage discovery and visit scheduling, built from Figma specifications with interactive maps and Bootstrap 5.'},
      flow:['Figma Tokens',{pt:'HTML5 Semântico',en:'Semantic HTML5'},'Bootstrap 5','Leaflet Maps','WhatsApp Contact'],
      items:{pt:['Implementação fiel do design system do Figma com tipografia Nunito e paleta de cores acessível.','Mapas interativos com Leaflet para localização e rotas de visitação.','Formulário completo de agendamento e cadastro com validação de campos.'],
             en:['Faithful implementation of Figma design tokens with Nunito typography and accessible color palette.','Interactive maps powered by Leaflet for location and visit routes.','Complete scheduling and registration form with input validation.']},
      tech:['HTML5','CSS3','Bootstrap 5','JavaScript','Leaflet'] }
  ];
  const TIMELINE = [
    { work:true, now:true, role:{pt:'Estagiário de TI',en:'IT Intern'}, org:'Ministério da Gestão e Inovação em Serviços Públicos (MGI)', period:{pt:'2025 — atual',en:'2025 — present'},
      items:{pt:['Curadoria e manutenção da base de conhecimento de chatbot institucional com IA, garantindo respostas precisas e livres de alucinações.','Realização de testes de qualidade (QA) em modelos de linguagem e fluxos conversacionais.','Suporte técnico de segundo nível à equipe de atendimento para chamados relacionados a APIs públicas governamentais.','Elaboração e atualização de documentação técnica de APIs e procedimentos operacionais.'],
             en:['Curated and maintained the knowledge base for an institutional AI chatbot, ensuring accurate and hallucination-free answers.','Executed QA testing on language models and conversational flows.','Provided tier-2 technical support for queries related to government public APIs.','Authored and standardized technical documentation for REST APIs and internal workflows.']} },
    { work:false, role:{pt:'Tecnólogo em Análise e Desenvolvimento de Sistemas',en:'Associate Degree in Systems Analysis and Development'}, org:'Universidade Católica de Brasília (UCB)', period:{pt:'ago 2024 — dez 2026 (Previsão)',en:'Aug 2024 — Dec 2026 (Expected)'},
      items:{pt:['Estruturas de Dados, Programação Orientada a Objetos (Java/Python), Banco de Dados (SQL), Engenharia de Software e Arquitetura Web.'],
             en:['Data Structures, Object-Oriented Programming (Java/Python), Databases (SQL), Software Engineering and Web Architecture.']} }
  ];
  // ticker fallback while GitHub loads (or if it fails); replaced by recently pushed repos
  const COMMITS = [
    'feat(acai-web): montagem de copo interativa',
    'feat(pixel-domino): multiplayer em tempo real com websocket',
    'feat(tropical-fit): landing page next.js e placar de aulas',
    'feat(prompts): busca instantanea de prompts',
    'feat(pixel-domino): arquitetura serverless na aws',
    'feat(happy): mapa interativo com leaflet',
    'feat(acai-web): fluxo de comprovante pix',
    'docs: documentacao de api governamental',
    'feat(prompts): persistencia em localstorage',
    'refactor: acessibilidade e design responsivo',
    'chore: integracao continua com github actions'
  ];


  let lang = store.get('pf-lang') === 'en' ? 'en' : 'pt';
  let curProj = 0, heroCount = null;
  const t = k => T[lang][k];
  const v = x => typeof x === 'string' ? x : x[lang];
  const loc = () => lang === 'pt' ? 'pt-BR' : 'en-US';

  /* ================= reveal system ================= */
  // 18% of an element, or a fifth of the screen for blocks taller than the viewport (the timeline on phones never reaches 18%)
  const shown = e => e.isIntersecting && (e.intersectionRatio >= 0.18 || e.intersectionRect.height >= innerHeight * 0.2);
  const revealIO = new IntersectionObserver(es => es.forEach(e => { if (shown(e)) { e.target.classList.add('in'); revealIO.unobserve(e.target); onIn(e.target); } }), { threshold: [0, 0.02, 0.05, 0.1, 0.18], rootMargin: '0px 0px -6% 0px' });
  const watch = el => { if (!el.classList.contains('in')) revealIO.observe(el); };
  function split(el, words) {
    const txt = words ? words.map(w => w[0]).join(' ') : el.textContent;
    el.setAttribute('aria-label', txt);
    el.innerHTML = (words || txt.split(' ').map(w => [w])).map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}"${w[1] ? ` class="${w[1]}"` : ''}>${w[0]}</span></span>`).join(' ');
  }
  function countUp(b) {
    const end = parseFloat(b.dataset.count), dec = +(b.dataset.dec || 0), suf = b.dataset.suffix || '';
    const fmt = n => n.toLocaleString(loc(), { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    if (reduce) { b.textContent = fmt(end); b.dataset.done = 1; return; }
    const t0 = performance.now(), dur = 1500;
    const st = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4); b.textContent = fmt(dec ? +(end * e).toFixed(dec) : Math.round(end * e)); if (p < 1) requestAnimationFrame(st); else b.dataset.done = 1; };
    requestAnimationFrame(st);
  }
  function onIn(el) { el.querySelectorAll?.('[data-count]').forEach(countUp); }

  /* commit rows next to section kickers */
  const rc = seeded(5);
  document.querySelectorAll('.commits').forEach(row => {
    row.setAttribute('aria-hidden', 'true');
    row.innerHTML = Array.from({ length: 22 }, (_, k) => { const q = rc(); return `<i class="l${q < .2 ? 1 : q < .45 ? 2 : q < .75 ? 3 : 4}" style="--k:${k}"></i>`; }).join('');
  });

  /* ================= renderers ================= */
  function renderStack() {
    document.getElementById('stack-grid').innerHTML = STACK.map((s, i) => `
      <div class="card hov rv" style="--d:${120 + i * 90}ms">
        <div class="sk-head"><h3>${v(s.name)}</h3></div>
        <p class="sk-desc">${s.desc[lang]}</p>
        <div class="chips">${(Array.isArray(s.items) ? s.items : s.items[lang]).map(x => `<span>${x}</span>`).join('')}</div>
      </div>`).join('');
    document.querySelectorAll('#stack-grid .rv').forEach(watch);
  }
  function renderProjects(animate) {
    const tabs = document.getElementById('ptabs'), d = document.getElementById('pdetail');
    tabs.innerHTML = PROJECTS.map((p, i) => `<button class="ptab" role="tab" id="pt-${i}" aria-controls="pdetail" aria-selected="${i === curProj}" tabindex="${i === curProj ? 0 : -1}">${v(p.name)}<span>${v(p.kind)}</span></button>`).join('');
    const p = PROJECTS[curProj], r = repoInfo(p.repo), ui = repoInfo(p.ui);
    const meta = r ? [r.lang, r.stars ? t('proj.stars')(r.stars) : '', r.pushed ? t('proj.updated')(fmtMonth(r.pushed)) : ''].filter(Boolean) : [];
    d.setAttribute('aria-labelledby', `pt-${curProj}`);
    d.innerHTML = `
      <span class="pstatus">${v(p.kind)}</span>
      <h3>${v(p.name)}</h3>
      <p>${esc(p.desc[lang] || r?.desc || '')}</p>
      <p class="sublabel">${t('proj.arch')}</p>
      <div class="flow">${p.flow.map(s => `<span>${v(s)}</span>`).join('<i>→</i>')}</div>
      <p class="sublabel">${t('proj.res')}</p>
      <ul class="phl">${p.items[lang].map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="chips">${p.tech.map(s => `<span>${s}</span>`).join('')}</div>
      ${meta.length ? `<p class="gmeta">${meta.map(esc).join(' · ')}</p>` : ''}
      <div class="plinks"><a class="btn g sm" href="${esc(r?.url || `https://github.com/${GH_USER}/${p.repo}`)}" target="_blank" rel="noopener">${t('proj.code')} ↗</a>${p.ui ? `<a class="btn g sm" href="${esc(ui?.url || `https://github.com/${GH_USER}/${p.ui}`)}" target="_blank" rel="noopener">${t('proj.ui')} ↗</a>` : ''}${(p.live || r?.homepage) ? `<a class="btn g sm" href="${esc(p.live || r?.homepage)}" target="_blank" rel="noopener">${t('proj.live')} ↗</a>` : ''}</div>`;
    if (animate && !reduce) { d.classList.remove('swap'); void d.offsetWidth; d.classList.add('swap'); }
    tabs.querySelectorAll('.ptab').forEach((b, i) => {
      b.addEventListener('click', () => { if (i === curProj) return; curProj = i; renderProjects(true); document.getElementById(`pt-${i}`).focus(); FX.pulse(); });
      b.addEventListener('keydown', e => {
        const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (!dir) return; e.preventDefault();
        curProj = (curProj + dir + PROJECTS.length) % PROJECTS.length; renderProjects(true); document.getElementById(`pt-${curProj}`).focus(); FX.pulse();
      });
    });
  }
  function renderTimeline() {
    const tl = document.getElementById('tl');
    tl.innerHTML = TIMELINE.map((e, n) => `
      <div class="tl-item rv ${e.work ? 'work' : ''} ${e.now ? 'now' : ''}" style="--d:${200 + n * 220}ms;--n:${n}">
        <span class="tl-dot"></span>
        <div>
          <div class="tl-head"><h3>${v(e.role)}${e.now ? `<span class="now-tag">${t('traj.now')}</span>` : ''}</h3><span>${e.period[lang]}</span></div>
          <p class="tl-org">${e.org}</p>
          ${e.items ? `<ul>${e.items[lang].map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
        </div>
      </div>`).join('');
    const isIn = tl.classList.contains('in');
    tl.querySelectorAll('.rv').forEach(el => isIn ? el.classList.add('in') : watch(el));
    if (!isIn) watch(tl);
  }
  function renderTicker() {
    const r = seeded(9), hex = () => Math.floor(r() * 0xfffffff).toString(16).padStart(7, '0');
    const dot = () => { const q = r(); return `<i style="background:var(--c${q < .3 ? 2 : q < .7 ? 3 : 4})"></i>`; };
    const repos = ownRepos().slice(0, 12);
    const items = repos.length
      ? repos.map(x => `<span>${dot()}<b>${esc(fmtDay(x.pushed))}</b><em>push(${esc(x.name)}):</em> ${esc(x.desc ? x.desc.slice(0, 70) + (x.desc.length > 70 ? '…' : '') : x.lang || 'update')}</span>`).join('')
      : COMMITS.map(c => { const [type, ...rest] = c.split(':'); return `<span>${dot()}<b>${hex()}</b><em>${type}:</em>${rest.join(':')}</span>`; }).join('');
    document.getElementById('ticker').innerHTML = items + items;
  }
  function applyLang() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = lang === 'pt' ? 'Páblio Sousa · Desenvolvedor de Software' : 'Páblio Sousa · Software Developer';
    document.querySelectorAll('[data-t]').forEach(el => { const s = t(el.dataset.t); if (typeof s === 'string') el.textContent = s; });
    document.querySelectorAll('[data-th]').forEach(el => el.innerHTML = t(el.dataset.th));
    document.querySelectorAll('[data-ta]').forEach(el => el.setAttribute('aria-label', t(el.dataset.ta)));
    document.querySelectorAll('h2.split').forEach(el => split(el));
    split(document.getElementById('role'), t('role'));
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    renderStack(); renderProjects(false); renderTimeline(); renderGraphHead(); renderHeat(); renderGitHub(); renderTicker();
    document.querySelectorAll('[data-count]').forEach(b => { if (b.dataset.done) { const dec = +(b.dataset.dec || 0); b.textContent = parseFloat(b.dataset.count).toLocaleString(loc(), { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (b.dataset.suffix || ''); } });
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { if (lang === b.dataset.lang) return; lang = b.dataset.lang; store.set('pf-lang', lang); applyLang(); }));

  /* ================= clock ================= */
  const clockFmt = new Intl.DateTimeFormat('pt-BR', { hour:'2-digit', minute:'2-digit', timeZone:'America/Sao_Paulo' });
  const tickClock = () => document.getElementById('clock').textContent = clockFmt.format(new Date());
  tickClock(); setInterval(tickClock, 15000);

  /* ================= GitHub (live) ================= */
  let gh = { state: 'loading', profile: null, repos: null, cal: null };
  const esc = x => String(x).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const toDate = x => new Date(x.length === 10 ? x + 'T12:00:00' : x);
  const mon = d => d.toLocaleDateString(loc(), { month: 'short' }).replace('.', '');
  const fmtMonth = x => { if (!x) return ''; const d = toDate(x); return `${mon(d)} ${d.getFullYear()}`; };
  const fmtDay = x => { if (!x) return ''; const d = toDate(x); return `${String(d.getDate()).padStart(2, '0')} ${mon(d)}`; };
  const repoInfo = name => gh.repos?.find(r => r.name.toLowerCase() === name?.toLowerCase()) || null;
  const ownRepos = () => (gh.repos || []).filter(r => !r.fork && !r.archived && r.name.toLowerCase() !== GH_USER);

  // fills a counter as soon as data arrives; animates it if its section is already on screen
  function setCount(id, n) {
    const b = document.getElementById(id); if (!b || n == null) return;
    const was = b.dataset.count; b.dataset.count = n;
    if (was == n && b.dataset.done) return;
    delete b.dataset.done;
    if (b.closest('.in')) countUp(b);
  }

  function renderHeat() {
    const el = document.getElementById('heat'), c = gh.cal;
    if (!c) { el.innerHTML = Array.from({ length: 53 * 7 }, (_, i) => `<i style="--c:${Math.floor(i / 7)}"></i>`).join(''); return; }
    const last = c.cells.findLastIndex(d => d);
    el.innerHTML = c.cells.map((d, i) => {
      const col = Math.floor(i / 7);
      if (!d) return `<i class="${d === undefined ? 'pad' : ''}" style="--c:${col}"></i>`;
      const label = `${t('gh.cell')(d.count)} · ${toDate(d.date).toLocaleDateString(loc())}`;
      return `<i class="l${d.level}${i === last ? ' today' : ''}" style="--c:${col}" title="${esc(label)}"></i>`;
    }).join('');
    const sc = document.getElementById('heat-scroll'); sc.scrollLeft = sc.scrollWidth;
  }

  function renderGitHub() {
    const src = document.getElementById('gh-src'), c = gh.cal;
    src.textContent = t(gh.state === 'ok' ? 'gh.live' : gh.state === 'error' ? 'gh.error' : 'gh.loading');
    document.getElementById('gh-year').textContent = c?.from ? `${fmtMonth(c.from)} — ${fmtMonth(c.to)}` : '';
    document.getElementById('cm-gh').textContent = t('cm.gh')(c?.current || 0);
    const top = document.getElementById('gh-top-l');
    top.textContent = c?.bestDate ? `${t('gh.top')} · ${fmtDay(c.bestDate)}` : t('gh.top');

    const list = ownRepos().slice(0, 4), box = document.getElementById('repos');
    document.getElementById('repos-wrap').hidden = !list.length;
    box.innerHTML = list.map((r, i) => `
      <a class="card hov repo rv in" style="--d:${i * 60}ms" href="${esc(r.url || `https://github.com/${GH_USER}/${encodeURIComponent(r.name)}`)}" target="_blank" rel="noopener">
        <b>${esc(r.name)}</b>
        <p>${esc(r.desc || '')}</p>
        <span class="rmeta">${[r.lang, r.stars ? `★ ${r.stars}` : '', fmtMonth(r.pushed)].filter(Boolean).map(esc).join(' · ')}</span>
      </a>`).join('');
  }

  async function initGitHub() {
    renderHeat();
    try {
      const { profile, repos, calendar, errors } = await loadGitHub(GH_USER);
      errors.forEach(e => console.warn('[github]', e));
      gh = { state: profile || repos || calendar ? 'ok' : 'error', profile, repos, cal: calendar };
    } catch (e) { console.warn('[github]', e); gh.state = 'error'; }
    const c = gh.cal;
    if (c) {
      heroCount = c.total; renderGraphHead();
      ['hs-commits', 'gh-total'].forEach(id => setCount(id, c.total));
      setCount('gh-days', c.active); setCount('gh-streak', c.current); setCount('gh-best', c.longest); setCount('gh-top', c.best);
      const heat = document.getElementById('heat'), shown = heat.classList.contains('in');
      heat.classList.remove('in'); renderHeat();
      if (shown) { void heat.offsetWidth; heat.classList.add('in'); }
    }
    setCount('hs-repos', gh.profile?.public_repos ?? (gh.repos ? ownRepos().length : null));
    renderGitHub(); renderProjects(false); renderTicker();
  }

  /* ================= nav state + progress ================= */
  const sections = [...document.querySelectorAll('main > section')];
  const navLinks = [...document.querySelectorAll('.nav a')];
  const prog = document.getElementById('progress');
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    let cur = 0; sections.forEach((s, k) => { if (s.getBoundingClientRect().top <= innerHeight * 0.5) cur = k; });
    navLinks.forEach((a, k) => a.setAttribute('aria-current', k + 1 === cur ? 'true' : 'false'));
  }
  addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('pointermove', e => {
    const el = e.target.closest?.('.card,.cgrid a,.ptab'); if (!el) return;
    const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ================= pixel shapes ================= */
  const FONT = {
    A:['01110','10001','10001','11111','10001','10001','10001'],
    B:['11110','10001','10001','11110','10001','10001','11110'],
    D:['11110','10001','10001','10001','10001','10001','11110'],
    E:['11111','10000','10000','11110','10000','10000','11111'],
    I:['11111','00100','00100','00100','00100','00100','11111'],
    L:['10000','10000','10000','10000','10000','10000','11111'],
    O:['01110','10001','10001','10001','10001','10001','01110'],
    P:['11110','10001','10001','11110','10000','10000','10000'],
    R:['11110','10001','10001','11110','10100','10010','10001'],
    S:['01111','10000','10000','01110','00001','00001','11110'],
    T:['11111','00100','00100','00100','00100','00100','00100'],
    U:['10001','10001','10001','10001','10001','10001','01110']
  };
  const NAME = 'PABLIO SOUSA';
  function textBitmap(lines) {
    const adv = ch => ch === ' ' ? 3 : 6;
    const widths = lines.map(s => [...s].reduce((a, c) => a + adv(c), 0) - 1);
    const w = Math.max(...widths), h = lines.length * 7 + (lines.length - 1) * 3, bm = new Uint8Array(w * h);
    lines.forEach((s, li) => {
      let x = Math.floor((w - widths[li]) / 2); const y0 = li * 10;
      for (const ch of s) { const g = FONT[ch]; if (g) for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (g[r][c] === '1') bm[(y0 + r) * w + x + c] = 1; x += adv(ch); }
    });
    return { w, h, bm };
  }
  function Art(w, h) {
    const a = new Uint8Array(w * h);
    const set = (x, y, l) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h && a[y * w + x] < l) a[y * w + x] = l; };
    return {
      w, h, a, set,
      rect(x, y, ww, hh, l) { for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) set(i, j, l); },
      frame(x, y, ww, hh, l) { for (let i = x; i < x + ww; i++) { set(i, y, l); set(i, y + hh - 1, l); } for (let j = y; j < y + hh; j++) { set(x, j, l); set(x + ww - 1, j, l); } },
      line(x0, y0, x1, y1, l, th = 1) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 || 1; for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n; for (let i = 0; i < th; i++) for (let j = 0; j < th; j++) set(x + i, y + j, l); } },
      disc(cx, cy, r, l) { for (let j = Math.floor(cy - r); j <= cy + r; j++) for (let i = Math.floor(cx - r); i <= cx + r; i++) if ((i - cx) ** 2 + (j - cy) ** 2 <= r * r) set(i, j, l); }
    };
  }
  const ICONS = {
    layers() {
      const A = Art(31, 25), cx = 15;
      for (let r = 0; r <= 14; r++) { const dy = Math.abs(r - 7), hw = 15 - 2 * dy; for (let x = cx - hw; x <= cx + hw; x++) A.set(x, r, (x <= cx - hw + 1 || x >= cx + hw - 1) ? 4 : 3); }
      [[12, 3], [17, 2]].forEach(([c0, l]) => { for (let r = c0; r <= c0 + 7; r++) { const hw = 15 - 2 * (r - c0); [cx - hw, cx - hw + 1, cx + hw, cx + hw - 1].forEach(x => A.set(x, r, l)); } });
      return A;
    },
    browser() {
      const A = Art(32, 24);
      A.frame(0, 0, 32, 24, 2); A.rect(1, 1, 30, 3, 1);
      A.set(3, 2, 4); A.set(5, 2, 3); A.set(7, 2, 2); A.rect(11, 2, 17, 1, 2);
      A.rect(3, 6, 13, 7, 3); A.rect(3, 6, 13, 1, 4);
      A.rect(18, 6, 11, 1, 4); A.rect(18, 8, 9, 1, 2); A.rect(18, 10, 10, 1, 2); A.rect(18, 12, 5, 1, 4);
      for (let k = 0; k < 3; k++) { const x = 3 + k * 9; A.frame(x, 15, 8, 6, 2); A.rect(x + 1, 16, 6, 1, 4); A.rect(x + 1, 18, 4, 1, 1); }
      return A;
    },
    // activity panel: framed like the browser icon, with a title, a live dot and rising commit bars on a baseline
    bars() {
      const A = Art(32, 24), hs = [5, 7, 6, 9, 8, 11, 10, 12, 13];
      A.frame(0, 0, 32, 24, 2);
      A.rect(3, 3, 10, 1, 4); A.rect(3, 5, 6, 1, 2); A.rect(27, 3, 2, 2, 4);
      hs.forEach((h, k) => { const x = 3 + k * 3; for (let y = 21 - h; y <= 20; y++) A.rect(x, y, 2, 1, y === 21 - h ? 4 : k > 4 ? 3 : 2); });
      A.rect(2, 21, 28, 1, 1);
      return A;
    },
    branch() {
      const A = Art(27, 30);
      A.rect(7, 0, 2, 30, 2);
      A.line(9, 8, 17, 13, 2, 2); A.rect(17, 13, 2, 9, 2); A.line(17, 21, 9, 25, 2, 2);
      A.disc(7.5, 3.5, 3.8, 1); A.disc(7.5, 3.5, 2.6, 4);
      A.disc(7.5, 15.5, 2.3, 3); A.disc(7.5, 27, 2.3, 3); A.disc(17.5, 17, 2.3, 4);
      return A;
    },
    mail() {
      const A = Art(31, 21);
      A.rect(1, 1, 29, 19, 1); A.frame(0, 0, 31, 21, 3);
      A.line(1, 1, 15, 11, 4); A.line(29, 1, 15, 11, 4);
      A.line(1, 19, 11, 11, 2); A.line(29, 19, 19, 11, 2);
      return A;
    }
  };

  /* ================= cell engine ================= */
  // Each slot owns its cells and is clipped to its own frame, so nothing ever crosses the text.
  // Entering: cells fly up from below the frame on springs, in a left-to-right / bottom-up wave, and land with a soft glow.
  // Leaving: they fall back out in reverse. Visibility is smoothed over time so jumpy scrolling still reads as fluid motion.
  const CELLS = ['#161B22', '#0E4429', '#006D32', '#26A641', '#39D353'];
  const HOT = '126,231,135';
  const FX = (() => {
    // every slot draws on its own canvas inside it, so drawings scroll natively with the page
    // (a fixed full-screen canvas lagged behind touch scrolling on phones) and off-screen slots cost nothing
    const slots = [...document.querySelectorAll('.slot')];
    const near = new Set();
    let dpr = 1, shapes = [], mx = -1e4, my = -1e4, ripples = [], built = false, running = false, last = 0, onSlotClick = () => {};
    const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x;
    const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const outCubic = x => 1 - Math.pow(1 - x, 3);
    const WIN = .3;
    const rr = typeof Path2D.prototype.roundRect === 'function';

    function makeShape(slot, cells, cols, rows, pitch, sh) {
      const n = cells.length, f32 = () => new Float32Array(n);
      const S = { slot, n, pitch, s: pitch * .8, hx: f32(), hy: f32(), sx: f32(), sy: f32(), px: f32(), py: f32(), vx: f32(), vy: f32(), heat: f32(), th: f32(), l: new Uint8Array(n), seen: new Uint8Array(n), v: reduce ? 1 : 0, target: 0 };
      let maxT = 0;
      cells.forEach(([c, r, x, y, lv], i) => {
        S.hx[i] = x; S.hy[i] = y; S.l[i] = lv;
        S.sx[i] = x + (Math.random() - .5) * pitch * 7;
        S.sy[i] = sh + pitch * (2 + Math.random() * 7);
        S.px[i] = S.sx[i]; S.py[i] = S.sy[i];
        S.th[i] = (c / cols) * .5 + ((rows - 1 - r) / rows) * .18 + Math.random() * .07;
        maxT = Math.max(maxT, S.th[i]);
      });
      for (let i = 0; i < n; i++) S.th[i] *= (1 - WIN) / maxT;
      if (reduce) { S.px.set(S.hx); S.py.set(S.hy); }
      return S;
    }
    function heroShape(slot, sw, maxH) {
      const words = NAME.split(' ');
      const cfgs = [{ lines: words, s: 2, min: 7.5 }, { lines: [NAME], s: 2, min: 6 }, { lines: words, s: 1, min: 0 }];
      let pick;
      for (const cfg of cfgs) {
        const bm = textBitmap(cfg.lines), m = 2, s = cfg.s;
        const cols = (bm.w + 2 * m) * s, rows = (bm.h + 2 * m) * s, pitch = Math.min(sw / cols, maxH / rows);
        if (pitch >= cfg.min) { pick = { bm, m, s, rows, pitch: Math.max(4, Math.min(16, pitch)) }; break; }
      }
      const { bm, m, s, rows, pitch } = pick, nw = bm.w * s;
      let cols = Math.floor(sw / pitch); if ((cols - nw) % 2) cols--;
      const offC = (cols - nw) / 2, ox = (sw - cols * pitch) / 2, rnd = seeded(11), cells = [];
      for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
        const fx = Math.floor((c - offC) / s), fy = Math.floor((r - m * s) / s);
        const lit = c >= offC && fx < bm.w && fy >= 0 && fy < bm.h && bm.bm[fy * bm.w + fx], q = rnd();
        cells.push([c, r, ox + c * pitch + pitch / 2, r * pitch + pitch / 2, lit ? (q < .15 ? 2 : q < .55 ? 3 : 4) : (q < .06 ? 1 : q < .075 ? 2 : 0)]);
      }
      slot.style.height = rows * pitch + 'px';
      return makeShape(slot, cells, cols, rows, pitch, rows * pitch);
    }
    // crops the art to its drawn pixels and centers it with equal margins on every side
    function iconShape(slot, A, sw, sh) {
      let x0 = A.w, x1 = -1, y0 = A.h, y1 = -1;
      for (let y = 0; y < A.h; y++) for (let x = 0; x < A.w; x++) if (A.a[y * A.w + x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1, pad = 3;
      const E = 6, p0 = Math.max(5, Math.min(20, Math.floor(Math.min(sw / (bw + 2 * pad), sh / (bh + 2 * pad)))));
      let cols = Math.floor((sw - 2 * E) / p0), rows = Math.floor((sh - 2 * E) / p0);
      if ((cols - bw) % 2) cols--; if ((rows - bh) % 2) rows--;
      const pitch = Math.min((sw - 2 * E) / cols, (sh - 2 * E) / rows); // stretch so every frame keeps the same edge gap
      const offC = (cols - bw) / 2, offR = (rows - bh) / 2, ox = (sw - cols * pitch) / 2, oy = (sh - rows * pitch) / 2, cells = [];
      for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
        const ax = c - offC + x0, ay = r - offR + y0;
        const lv = ax >= x0 && ay >= y0 && ax <= x1 && ay <= y1 ? A.a[ay * A.w + ax] : 0;
        cells.push([c, r, ox + c * pitch + pitch / 2, oy + r * pitch + pitch / 2, lv]);
      }
      return makeShape(slot, cells, cols, rows, pitch, sh);
    }

    function canvasFor(slot) {
      let cv = slot.querySelector(':scope > canvas');
      if (!cv) { cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); slot.appendChild(cv); }
      return cv;
    }
    function build() {
      dpr = Math.min(2, devicePixelRatio || 1);
      const prev = shapes.map(s => s.v);
      shapes = slots.map((s, k) => k === 0 ? heroShape(s, s.clientWidth, Math.min(innerHeight * .44, 420)) : iconShape(s, ICONS[s.dataset.shape](), s.clientWidth, s.clientHeight));
      shapes.forEach(sh => {
        const cv = canvasFor(sh.slot);
        sh.w = sh.slot.clientWidth; sh.h = sh.slot.clientHeight;
        cv.width = Math.round(sh.w * dpr); cv.height = Math.round(sh.h * dpr);
        sh.ctx = cv.getContext('2d');
      });
      if (built) shapes.forEach((s, k) => { if (prev[k] > .5) { s.v = prev[k]; s.px.set(s.hx); s.py.set(s.hy); s.seen.fill(1); } });
      built = true;
      if (reduce) shapes.forEach(sh => draw(sh, 0, performance.now()));
    }
    function reset(sh) {
      sh.v = 0; sh.seen.fill(0); sh.px.set(sh.sx); sh.py.set(sh.sy); sh.vx.fill(0); sh.vy.fill(0); sh.heat.fill(0);
      sh.ctx.clearRect(0, 0, sh.ctx.canvas.width, sh.ctx.canvas.height);
    }
    function draw(sh, dt, now) {
      const H = innerHeight, k = 1 - Math.exp(-dt / 320), R = 74, R2 = R * R;
      const r = sh.slot.getBoundingClientRect(), bx = r.left + sh.slot.clientLeft, by = r.top + sh.slot.clientTop;
      const vis = clamp((Math.min(r.bottom, H) - Math.max(r.top, 0)) / Math.max(1, r.height));
      sh.target = smooth(.2, .7, vis);
      sh.v = reduce ? sh.target : sh.v + (sh.target - sh.v) * k;
      if (Math.abs(sh.v - sh.target) < .0005) sh.v = sh.target;
      const ctx = sh.ctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, sh.w, sh.h);
      if (sh.v < .001 && !reduce) return;
      const base = CELLS.map(() => new Path2D()), glow = [0, 1, 2, 3, 4].map(() => new Path2D());
      const add = (path, x, y, s) => { const o = s / 2; if (rr) path.roundRect(x - o, y - o, s, s, s * .22); else path.rect(x - o, y - o, s, s); };
      // ripples live in page coordinates, so they stay put while the page scrolls
      const rising = sh.target >= sh.v, lmx = mx - bx, lmy = my - by, ox = bx + scrollX, oy = by + scrollY;
      for (let i = 0; i < sh.n; i++) {
        const e = reduce ? 1 : clamp((sh.v - sh.th[i]) / WIN), ee = outCubic(e);
        let h = sh.heat[i];
        if (!reduce) {
          if (e > 0 && !sh.seen[i]) { sh.seen[i] = 1; if (rising && sh.l[i] > 0) h = Math.max(h, .7); }
          if (e <= 0) sh.seen[i] = 0;
          const tx = sh.sx[i] + (sh.hx[i] - sh.sx[i]) * ee, ty = sh.sy[i] + (sh.hy[i] - sh.sy[i]) * ee;
          let vx = (sh.vx[i] + (tx - sh.px[i]) * .11) * .8, vy = (sh.vy[i] + (ty - sh.py[i]) * .11) * .8;
          if (e > 0) {
            const dx = sh.px[i] - lmx, dy = sh.py[i] - lmy, d2 = dx * dx + dy * dy;
            if (d2 < R2) { const d = Math.sqrt(d2) || 1, f = 1 - d / R; h += (Math.max(h, .35 + f * .65) - h) * .3; vx += dx / d * f * .8; vy += dy / d * f * .8; }
            for (const rp of ripples) {
              const rad = (now - rp.t) * .85, ex = ox + sh.px[i] - rp.x, ey = oy + sh.py[i] - rp.y, band = rad - Math.sqrt(ex * ex + ey * ey);
              if (band > 0 && band < 50) h = Math.max(h, Math.sin(band / 50 * Math.PI) * rp.p);
            }
          }
          sh.vx[i] = vx; sh.vy[i] = vy; sh.px[i] += vx; sh.py[i] += vy;
          h *= .955; sh.heat[i] = h;
        }
        if (e <= 0) continue;
        const s = sh.s * (.3 + .7 * ee) * (1 + Math.min(h, 1) * .22);
        add(base[sh.l[i]], sh.px[i], sh.py[i], s);
        if (h > .06) add(glow[Math.min(4, h * 5 | 0)], sh.px[i], sh.py[i], s);
      }
      if (!reduce && sh.v > .9) for (let q = 0; q < 2; q++) { const i = Math.random() * sh.n | 0; if (sh.l[i] > 0 && sh.heat[i] < .3) sh.heat[i] = .3; }
      base.forEach((p, b) => { ctx.fillStyle = CELLS[b]; ctx.fill(p); });
      glow.forEach((p, b) => { ctx.fillStyle = `rgba(${HOT},${(b + 1) * .17})`; ctx.fill(p); });
    }
    function frame(now) {
      const dt = Math.min(64, now - (last || now)); last = now;
      if (!document.hidden) {
        const reach = Math.max(innerWidth, innerHeight) * 1.2;
        ripples = ripples.filter(r => (now - r.t) * .85 < reach);
        for (const sh of shapes) if (near.has(sh.slot)) draw(sh, dt, now);
      }
      requestAnimationFrame(frame);
    }
    // click on a drawing: cells burst away from the pointer, spring back home and light up in a ring
    function burst(sh, x, y) {
      const r = sh.slot.getBoundingClientRect(), lx = x - r.left - sh.slot.clientLeft, ly = y - r.top - sh.slot.clientTop, RB = Math.max(160, sh.pitch * 14);
      for (let i = 0; i < sh.n; i++) {
        const dx = sh.px[i] - lx, dy = sh.py[i] - ly, d = Math.sqrt(dx * dx + dy * dy) || 1;
        if (d < RB) { const f = Math.pow(1 - d / RB, 1.5); sh.vx[i] += dx / d * f * 16 + (Math.random() - .5) * f * 4; sh.vy[i] += dy / d * f * 16 + (Math.random() - .5) * f * 4; }
      }
      ripples.push({ x: x + scrollX, y: y + scrollY, t: performance.now(), p: 1 });
    }

    // only slots near the viewport animate; leaving that band snaps a shape back to its start so it re-enters fresh
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) near.add(e.target);
      else { near.delete(e.target); const sh = shapes.find(s => s.slot === e.target); if (sh && !reduce) reset(sh); }
    }), { rootMargin: '40% 0px' });
    slots.forEach(s => io.observe(s));

    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    // a finger leaves no hover behind: forget its position once the touch ends or turns into a scroll
    const forget = e => { if (e.pointerType !== 'mouse') mx = my = -1e4; };
    addEventListener('pointerup', forget, { passive: true });
    addEventListener('pointercancel', forget, { passive: true });
    document.addEventListener('pointerleave', () => { mx = my = -1e4; });
    addEventListener('blur', () => { mx = my = -1e4; });
    addEventListener('pointerdown', e => {
      if (reduce || e.target.closest('a,button,input,.card,.ptab,code,.commit-card,.cgrid')) return;
      const k = shapes.findIndex(sh => { const r = sh.slot.getBoundingClientRect(); return sh.v > .5 && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
      if (k >= 0) { burst(shapes[k], e.clientX, e.clientY); onSlotClick(k); }
      else ripples.push({ x: e.clientX + scrollX, y: e.clientY + scrollY, t: performance.now(), p: .55 });
    });
    // shapes are laid out from their slot's size, so rebuild whenever a slot's box changes:
    // late CSS/fonts, rotation, breakpoints. The hero sets its own height, so only its width counts.
    const seen = new Map(); let rt;
    const ro = new ResizeObserver(es => {
      let changed = false;
      for (const e of es) {
        const w = Math.round(e.contentRect.width), h = e.target === slots[0] ? 0 : Math.round(e.contentRect.height), key = `${w}x${h}`;
        if (seen.get(e.target) !== key) { seen.set(e.target, key); changed = true; }
      }
      if (changed && built) { clearTimeout(rt); rt = setTimeout(build, 120); }
    });
    slots.forEach(s => ro.observe(s));

    return {
      start() { build(); if (!reduce && !running) { running = true; requestAnimationFrame(frame); } },
      onClick(fn) { onSlotClick = fn; },
      pulse() {
        if (reduce || !built) return;
        const H = innerHeight, sh = shapes.find(s => { const r = s.slot.getBoundingClientRect(); return r.top < H * .7 && r.bottom > H * .3; });
        if (sh) { const r = sh.slot.getBoundingClientRect(); ripples.push({ x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY, t: performance.now(), p: .8 }); }
      }
    };
  })();

  /* ================= commit feedback when a drawing is clicked ================= */
  const hexChars = '0123456789abcdef';
  function renderGraphHead() { document.getElementById('ghead').innerHTML = t('graph.head')(heroCount == null ? '—' : heroCount.toLocaleString(loc())); }
  FX.onClick(k => {
    if (k === 0) {
      if (heroCount == null) return;
      heroCount++; renderGraphHead();
      const b = document.querySelector('#ghead b'); b.classList.add('bump');
      return;
    }
    const card = document.querySelectorAll('.slot')[k].parentElement.querySelector('.commit-card');
    const hash = card.querySelector('.ch b'), final = Array.from({ length: 7 }, () => hexChars[Math.random() * 16 | 0]).join('');
    let f = 0; const id = setInterval(() => { f++; hash.textContent = f >= 8 ? final : Array.from({ length: 7 }, (_, i) => i < f - 1 ? final[i] : hexChars[Math.random() * 16 | 0]).join(''); if (f >= 8) clearInterval(id); }, 40);
    const plus = document.createElement('span'); plus.className = 'plus'; plus.textContent = '+1 commit';
    card.appendChild(plus); setTimeout(() => plus.remove(), 1200);
  });

  if (touch) document.querySelector('[data-t="graph.hint"]').dataset.t = 'graph.hintTouch';
  applyLang();
  document.querySelectorAll('.rv, .split, .commits, .heat, .hstats').forEach(watch);
  onScroll();
  FX.start();
  initGitHub();
})();
