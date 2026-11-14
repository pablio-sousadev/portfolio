# Design Doc: Portfólio Pessoal (Páblio de Sousa)

- **Data:** 2026-11-14
- **Autor:** Páblio de Sousa Lourenço (com assistência de IA)
- **Status:** Proposto para aprovação
- **Base de Referência:** [eduardo-toste/portfolio](https://github.com/eduardo-toste/portfolio)

---

## 1. Contexto e Motivação

Páblio de Sousa é estudante de Análise e Desenvolvimento de Sistemas (Universidade Católica de Brasília, previsão de formatura em dez/2026) e Estagiário de TI no Ministério da Gestão e Inovação em Serviços Públicos (MGI). Possui projetos práticos com IA Generativa (Google Gemini), automação de processos, APIs REST e desenvolvimento web moderno.

O objetivo deste projeto é construir seu portfólio profissional moderno, performático e visualmente marcante, replicando a base arquitetural e a estética interativa do portfólio de Eduardo Toste, adaptado com as informações, projetos reais e identidade profissional de Páblio.

---

## 2. Objetivos, Não-Objetivos e Anti-Objetivos

### Objetivos
- **Fidelidade estética e técnica:** Replicar a interface limpa, o tema dark e o cabeçalho interativo em estilo GitHub commit/pixel art.
- **Identidade e customização de fonte:** Adaptar o motor de desenho de fontes bitmap para suportar as letras necessárias (`P`, `B`, `L`, `I`) e desenhar **PABLIO SOUSA**.
- **Integração em tempo real com GitHub:** Conectar o script de dados (`github.js`) ao usuário `pablio-sousadev`, exibindo contagem de contribuições, sequência (streak) e repositórios atualizados.
- **3 Projetos de destaque selecionados:**
  1. **Delivery Açaí Web & WhatsApp com IA:** Automação com Gemini Flash, Fastify, Supabase e Telegram.
  2. **Prompts Manager:** Aplicação web para organização, busca e categorização de prompts de IA.
  3. **Happy Web:** Plataforma web inspirada no Figma com mapas Leaflet e Bootstrap 5.
- **Trajetória e Formação:** Exibir experiência real no MGI, vivência na Elevadores OTIS e graduação na UCB.
- **Suporte Bilíngue (PT-BR / EN):** Chaveamento instantâneo de idioma no cliente.
- **Hospedagem e CI/CD:** Publicação automatizada no GitHub Pages via GitHub Actions.

### Não-Objetivos
- Não criar backends dedicados ou formulários de envio de email pesados (contato direto via LinkedIn, GitHub e email).
- Não utilizar bibliotecas externas de animação pesadas (manter JavaScript e CSS puros).

### Anti-Objetivos
- **Over-engineering:** Não reescrever em frameworks complexos (como Next.js ou Remix) para uma landing page de apresentação estática.
- **Inclusão de projetos obsoletos:** Não incluir projetos descontinuados ou removidos pelo usuário (ex: extensão do YouTube).

---

## 3. Abordagens Consideradas

1. **Abordagem 1 (Escolhida): Adaptar a base Astro do projeto de referência**
   - Estrutura baseada em Astro 7 com zero dependências pesadas de frontend.
   - Preserva o motor de animação em canvas com física de partículas/bursts e grade de contribuições.
   - Permite build estático ultrarrápido (`npm run build` -> `dist/`) publicado no GitHub Pages.
2. **Abordagem 2: Reconstrução em HTML/CSS estático puro**
   - *Descartada:* Dificulta gerenciamento de layouts, metadados de SEO e scripts modulares sem ganho significativo.
3. **Abordagem 3: Reescrita em React/Next.js**
   - *Descartada:* Aumenta desnecessariamente o tamanho do bundle e a complexidade de deploy para um portfólio estático.

---

## 4. Detalhes de Arquitetura e Decisões Técnicas

### 4.1 Estrutura do Repositório
```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions para build e deploy no gh-pages
├── public/
│   └── favicon.svg             # Favicon personalizado
├── src/
│   ├── layouts/
│   │   └── Base.astro          # Head, SEO, OpenGraph e CSP
│   ├── pages/
│   │   └── index.astro         # Estrutura semântica principal
│   ├── scripts/
│   │   ├── github.js           # Fetch e cache com localStorage da API do GitHub
│   │   └── main.js             # Dicionário PT/EN, projetos, trajetória e canvas engine
│   └── styles/
│       └── global.css          # Variáveis CSS, grid, tipografia e temas
├── astro.config.mjs            # Configuração Astro (site e base para GitHub Pages)
└── package.json
```

### 4.2 Motor de Fontes Bitmap (Canvas)
No original, o dicionário `FONT` em `main.js` continha apenas as letras de `EDUARDO TOSTE` (`A, D, E, O, R, S, T, U`). Para desenhar `PABLIO SOUSA`, estendemos a matriz 5x7 com:
- `P`: `['11110', '10001', '10001', '11110', '10000', '10000', '10000']`
- `B`: `['11110', '10001', '10001', '11110', '10001', '10001', '11110']`
- `L`: `['10000', '10000', '10000', '10000', '10000', '10000', '11111']`
- `I`: `['11111', '00100', '00100', '00100', '00100', '00100', '11111']`
A constante `NAME` será ajustada para `'PABLIO SOUSA'`.

### 4.3 Dados dos Projetos em Destaque
- **Projeto 1: Delivery Açaí Web (Cardápio Digital & Pedidos)**
  - *Destaque:* Aplicação web mobile-first de cardápio digital e montagem de pedidos para delivery de açaí e polpas, com cálculo de valores, seleção de adicionais e integração de fluxo para comprovante PIX.
  - *Tags / Badges:* `React`, `TypeScript`, `Vite`, `CSS3`.
  - *Links:* Código do Front-end ([pablio-sousadev/delivery-acai-web](https://github.com/pablio-sousadev/delivery-acai-web)).
- **Projeto 2: Prompts Manager**
  - *Destaque:* Aplicação web intuitiva para armazenamento, organização por categorias e busca rápida de prompts para modelos de IA.
  - *Tags / Badges:* `HTML5`, `CSS3`, `JavaScript`.
  - *Links:* Repositório GitHub ([pablio-sousadev/Prompts-Manager](https://github.com/pablio-sousadev/Prompts-Manager)).
- **Projeto 3: Happy Web**
  - *Destaque:* Plataforma web para catálogo e agendamento de visitas a orfanatos, implementada a partir de especificação Figma com design responsivo, mapas interativos Leaflet e Bootstrap 5.
  - *Tags / Badges:* `HTML5`, `CSS3`, `Bootstrap 5`, `JavaScript`, `Leaflet`.
  - *Links:* Repositório GitHub ([pablio-sousadev/Happy_Web](https://github.com/pablio-sousadev/Happy_Web)).

### 4.4 Métricas em Destaque no Hero (.hstats)
As 4 métricas do Hero serão:
1. `repos` (Dinâmico GitHub): Repositórios públicos no GitHub.
2. `commits` (Dinâmico GitHub): Contribuições no último ano.
3. `1+`: Ano de vivência em TI & IA (MGI).
4. `100%`: Foco em código limpo, testes e usabilidade.

### 4.5 Estrutura de Seções (Preservando as 5 seções do original)
Mantém-se rigorosamente a arquitetura de 5 seções do template (`01 / stack`, `02 / projetos`, `03 / github`, `04 / trajetória`, `05 / contato`), preservando os 5 slots de desenho interativo em canvas (`layers`, `browser`, `bars`, `branch`, `mail`):
1. **01 / Stack:** Adaptada para o perfil do Páblio:
   - *Backend & Linguagens:* TypeScript, Node.js (Fastify), Java, Python, SQL.
   - *IA & Automação:* Google Gemini Flash, Prompt Engineering, Curadoria de Chatbots, Telegram Bot API.
   - *Web & Interfaces:* HTML5, CSS3, JavaScript, Bootstrap 5.
   - *Práticas & Ferramentas:* Git, GitHub, REST APIs, Testes/QA, Scrum/Kanban.
2. **02 / Projetos:** Os 3 projetos em destaque, onde os "detalhes de arquitetura" são renderizados como badges técnicos diretamente dentro dos cards (sem necessidade de novas rotas ou páginas extras). Se um projeto não tiver URL ao vivo (`live`), o botão correspondente é omitido de forma segura.
3. **03 / GitHub:** Atividade ao vivo via API (`pablio-sousadev`).
4. **04 / Trajetória:** Experiência no MGI, vivência na OTIS e graduação na UCB.
5. **05 / Contato:** Links diretos para LinkedIn, GitHub e E-mail.

### 4.5 Trajetória Profissional e Acadêmica
- **Estagiário de TI (2025 – atual)** — Ministério da Gestão e Inovação em Serviços Públicos (MGI): Curadoria de IA, QA em chatbot institucional, suporte técnico a integrações e documentação técnica de APIs públicas.
- **Jovem Aprendiz (2024 – 2025)** — Elevadores OTIS: Controle operacional e gestão de estoques.
- **Graduação em ADS (2024 – 2026)** — Universidade Católica de Brasília (UCB).

---

## 5. Decisões do Construtor (Builder Calls)
- **Badges de Arquitetura nos Cards:** O campo `arch` em `main.js` conterá os destaques arquiteturais (ex: `['Fastify', 'Gemini Flash', 'Supabase', 'Telegram']` para o Delivery Açaí), renderizados diretamente nos cards de projeto.
- **Links de Demonstração / Live:** Para o Prompts Manager, o link de live será incluído apenas se houver uma URL ativa; caso contrário, exibe-se apenas o link do GitHub.
- **Redação Bilíngue:** Tradução dos títulos, descrições e badges para o inglês mantendo o tom técnico e direto.

