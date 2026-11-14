# Implementação do Portfólio Pessoal (Páblio Sousa)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir e publicar o portfólio pessoal estático de Páblio de Sousa Lourenço no GitHub Pages, adaptando a base arquitetural em Astro de Eduardo Toste com desenho bitmap customizado ("PABLIO SOUSA"), integração dinâmica com a API do GitHub, 3 projetos em destaque e suporte bilíngue PT/EN.

**Architecture:** O site opera como uma Single-Page Application (SPA) ultra-leve gerada estaticamente com Astro 7. O topo renderiza um canvas interativo estilizado como a grade de contribuições do GitHub desenhando o nome através de matrizes bitmap 5x7. Os scripts em JavaScript puro manipulam o DOM sem frameworks pesados no cliente, integrando dados em tempo real da API pública do GitHub (`pablio-sousadev`) com cache em `localStorage`.

**Tech Stack:** Astro 7, JavaScript (ES Modules), CSS3 moderno (Custom Properties, Grid, Flexbox), GitHub Actions, GitHub Pages.

**Spec:** `/home/pablio_sousadev/Documentos/portfolio/docs/superpowers/specs/2026-11-14-portfolio-design.md`

## Global Constraints

- Repositório local em `/home/pablio_sousadev/Documentos/portfolio`.
- Base path no `astro.config.mjs`: `base: '/portfolio'` (alinhado com o nome do repositório no GitHub Pages) e `site: 'https://pablio-sousadev.github.io'`.
- Nenhuma dependência externa pesada de frontend (zero React/Vue/Tailwind em tempo de execução no cliente; usar JS/CSS nativos).
- Estrutura fixa de 5 seções preservada (`01 / stack`, `02 / projetos`, `03 / github`, `04 / trajetória`, `05 / contato`).
- Suporte bilíngue completo (PT-BR / EN) com persistência de preferência via `localStorage`.

## Review Focus

1. **Falha da API do GitHub:** Se a API pública do GitHub estiver sem conectividade ou atingir rate limit (60 req/h), a aplicação deve exibir os dados de fallback elegantes sem quebrar o layout.
2. **Responsividade do Canvas Bitmap:** A grade do nome "PABLIO SOUSA" (12 caracteres) deve ajustar o pitch e espaçamento em telas menores (mobile) sem estourar o container horizontal.
3. **Chaveamento de Idioma:** A troca de idioma entre PT e EN deve atualizar todos os textos do Hero, Stack, Projetos, Métricas e Trajetória sem dessincronizar com o estado dos cards.
4. **Resolução de Links dos Projetos:** Projetos sem link de demonstração (`live`) devem ocultar o botão "Ver ao vivo" sem gerar links vazios ou erros no DOM.
5. **Assets e Build Estático:** `npm run build` deve gerar a pasta `dist/` perfeitamente limpa sem erros de tipagem ou imports órfãos.

---

### Task 1: Scaffolding e Base Inicial do Repositório

**Files:**
- Create: `/home/pablio_sousadev/Documentos/portfolio/package.json`
- Create: `/home/pablio_sousadev/Documentos/portfolio/astro.config.mjs`
- Create: `/home/pablio_sousadev/Documentos/portfolio/.gitignore`
- Create: `/home/pablio_sousadev/Documentos/portfolio/src/layouts/Base.astro`
- Create: `/home/pablio_sousadev/Documentos/portfolio/src/pages/index.astro`
- Create: `/home/pablio_sousadev/Documentos/portfolio/src/styles/global.css`
- Create: `/home/pablio_sousadev/Documentos/portfolio/src/scripts/github.js`
- Create: `/home/pablio_sousadev/Documentos/portfolio/src/scripts/main.js`

**Interfaces:**
- Consumes: Código-fonte base do repositório de referência `eduardo-toste/portfolio`.
- Produces: Ambiente Node.js/Astro configurado pronto para build e execução local.

- [ ] **Step 1: Inicializar o repositório git e clonar os arquivos base**
  Clonar os arquivos do repositório `https://github.com/eduardo-toste/portfolio.git` para `/home/pablio_sousadev/Documentos/portfolio` preservando o código fonte original.
- [ ] **Step 2: Ajustar a configuração do Astro em `astro.config.mjs`**
  Configurar `site: 'https://pablio-sousadev.github.io'` e `base: '/portfolio'`.
- [ ] **Step 3: Instalar as dependências do projeto**
  Executar `npm install` no diretório e verificar a integridade do `package-lock.json`.
- [ ] **Step 4: Executar build inicial de verificação**
  Executar `npm run build` e confirmar que a pasta `dist/` é gerada com sucesso.
- [ ] **Step 5: Commit inicial**
  Criar commit inicial da estrutura base no repositório local.

---

### Task 2: Implementação do Motor de Fontes Bitmap (PABLIO SOUSA)

**Files:**
- Modify: `src/scripts/main.js`
- Test: `tests/bitmap.test.js` (ou script de validação de matrizes de caracteres)

**Interfaces:**
- Consumes: `textBitmap(lines)` em `main.js`.
- Produces: Matrizes binárias 5x7 para as letras `P`, `B`, `L`, `I` desenhando `'PABLIO SOUSA'`.

- [ ] **Step 1: Escrever teste de asserção para os glifos de fonte**
  Criar um script de teste unitário verificando que todas as letras de `'PABLIO SOUSA'` existem no dicionário `FONT` e possuem dimensões 5x7 válidas:
  ```javascript
  import { FONT, NAME } from '../src/scripts/font-data.js'; // ou teste direto em script
  const letters = new Set(NAME.replace(/\s+/g, ''));
  for (const ch of letters) {
    if (!FONT[ch]) throw new Error(`Letra faltante: ${ch}`);
    if (FONT[ch].length !== 7) throw new Error(`Altura inválida para ${ch}`);
    for (const row of FONT[ch]) {
      if (row.length !== 5) throw new Error(`Largura inválida para ${ch}: ${row}`);
    }
  }
  ```
- [ ] **Step 2: Executar teste e validar falha**
  Executar o teste com `node` e confirmar erro indicando ausência das letras `P`, `B`, `L`, `I`.
- [ ] **Step 3: Implementar os glifos faltantes no `FONT` em `src/scripts/main.js`**
  Adicionar no objeto `FONT`:
  - `P`: `['11110','10001','10001','11110','10000','10000','10000']`
  - `B`: `['11110','10001','10001','11110','10001','10001','11110']`
  - `L`: `['10000','10000','10000','10000','10000','10000','11111']`
  - `I`: `['11111','00100','00100','00100','00100','00100','11111']`
  Alterar `const NAME = 'PABLIO SOUSA';`.
- [ ] **Step 4: Executar teste e validar sucesso**
  Rodar a validação e confirmar que todas as letras passam no teste de integridade 5x7.
- [ ] **Step 5: Commit**
  `git commit -m "feat(canvas): adicionar glifos bitmap para PABLIO SOUSA"`

---

### Task 3: Adaptação de Conteúdo, Projetos e Trajetória (PT / EN)

**Files:**
- Modify: `src/scripts/main.js`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: Dados de projetos e carreira de `curriculo_base.md` e da especificação técnica.
- Produces: Dicionários bilíngues `T.pt` e `T.en`, array `PROJECTS` com 3 projetos reais e array `TRAJECTORY`.

- [ ] **Step 1: Configurar os 3 projetos em destaque no array `PROJECTS`**
  - **Projeto 1: Delivery Açaí Web (Cardápio Digital)**
    - Repo: `pablio-sousadev/delivery-acai-web`
    - Badges: `React`, `TypeScript`, `Vite`, `CSS3`
    - Destaques (PT/EN): Montagem interativa de copos de açaí, cálculo em tempo real de taxas e adicionais, fluxo otimizado para mobile com comprovante PIX.
  - **Projeto 2: Prompts Manager**
    - Repo: `pablio-sousadev/Prompts-Manager`
    - Badges: `HTML5`, `CSS3`, `JavaScript`
    - Destaques (PT/EN): Organização, busca e categorização de prompts para produtividade com IA.
  - **Projeto 3: Happy Web**
    - Repo: `pablio-sousadev/Happy_Web`
    - Badges: `HTML5`, `CSS3`, `Bootstrap 5`, `JavaScript`, `Leaflet`
    - Destaques (PT/EN): Plataforma para orfanatos, mapas Leaflet interativos e design responsivo alinhado ao Figma.
- [ ] **Step 2: Configurar a seção de Trajetória (`TRAJECTORY`)**
  - Estagiário de TI no Ministério da Gestão e Inovação em Serviços Públicos (MGI) — 2025 – atual.
  - Jovem Aprendiz na Elevadores OTIS — 2024 – 2025.
  - Graduação em ADS na Universidade Católica de Brasília — 2024 – 2026.
- [ ] **Step 3: Adaptar as categorias da seção Stack (`01 / stack`)**
  - Backend & Linguagens: TypeScript, Node.js (Fastify), Java, Python, SQL.
  - IA & Automação: Google Gemini, Prompt Engineering, Curadoria de Chatbots.
  - Web & Interfaces: HTML5, CSS3, JavaScript, Bootstrap 5, React.
  - Práticas & Ferramentas: Git, GitHub, REST APIs, QA / Testes, Scrum, Kanban.
- [ ] **Step 4: Adaptar os textos do Hero e dicionário bilíngue (`T.pt` e `T.en`)**
  - Atualizar títulos, lead profissional ("Estudante de ADS e Estagiário de TI no MGI focado em back-end, IA e desenvolvimento web"), acessibilidade e labels.
- [ ] **Step 5: Testar build estático e consistência**
  Rodar `npm run build` e verificar que não há referências quebradas.
- [ ] **Step 6: Commit**
  `git commit -m "feat(content): adaptar projetos, stack e trajetória para o perfil de Páblio Sousa"`

---

### Task 4: Integração com GitHub e Métricas do Hero

**Files:**
- Modify: `src/scripts/github.js`
- Modify: `src/scripts/main.js`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: API REST pública do GitHub (`https://api.github.com/users/pablio-sousadev`).
- Produces: Contadores reativos no Hero (`.hstats`), ticker de commits e lista de repositórios recentes.

- [ ] **Step 1: Ajustar o usuário do GitHub em `main.js` e `github.js`**
  Alterar `const GH_USER = 'pablio-sousadev';`.
- [ ] **Step 2: Configurar as métricas do Hero no HTML e no JS**
  Configurar os 4 blocos de estatísticas:
  1. Repositórios públicos no GitHub (dinâmico)
  2. Contribuições no último ano (dinâmico)
  3. `1+`: Ano de vivência em TI & IA no MGI (`data-count="1"`)
  4. `100%`: Foco em qualidade e engenharia de software (`data-count="100"`)
- [ ] **Step 3: Ajustar mensagens de fallback do ticker de commits**
  Atualizar a constante `COMMITS` com commits reais dos projetos de Páblio (ex: `feat(acai-web): montagem de copo interativa`, `feat(prompts): categorizacao de prompts`, `feat(happy): integracao de mapa com leaflet`).
- [ ] **Step 4: Verificar comportamento de fallback offline**
  Testar a renderização simulando falha de rede da API do GitHub para garantir que as métricas padrão e os fallbacks funcionam sem erros de console.
- [ ] **Step 5: Commit**
  `git commit -m "feat(github): apontar integracao para pablio-sousadev e configurar metricas do hero"`

---

### Task 5: Metadados, SEO, Favicon e Polimento de Layout

**Files:**
- Modify: `src/layouts/Base.astro`
- Modify: `public/favicon.svg` (ou ícone correspondente)
- Modify: `src/styles/global.css`

**Interfaces:**
- Consumes: Identidade visual de Páblio Sousa.
- Produces: Tags de SEO/OpenGraph completas, favicon personalizado e estilos responsivos ajustados.

- [ ] **Step 1: Atualizar metadados de SEO em `src/layouts/Base.astro`**
  - Título: `Páblio Sousa | Desenvolvedor de Software`
  - Descrição: `Portfólio de Páblio Sousa — Estudante de ADS na UCB e Estagiário de TI no MGI. Focado em desenvolvimento backend, IA e web.`
  - OpenGraph / Twitter Cards apontando para `https://pablio-sousadev.github.io/portfolio/`.
  - Links sociais: GitHub (`pablio-sousadev`), LinkedIn (`páblio-de-sousa`), e E-mail (`pabliosousa1990@gmail.com`).
- [ ] **Step 2: Personalizar o favicon em `public/favicon.svg`**
  Criar um favicon em SVG limpo com a letra **P** em estilo pixel art compatível com o tema dark.
- [ ] **Step 3: Ajustar estilos de responsividade em `global.css` se necessário**
  Garantir que a renderização da matriz de 12 caracteres no canvas mantém padding confortável em telas mobile (< 480px).
- [ ] **Step 4: Executar build e validação de produção**
  Rodar `npm run build` seguido de `npm run preview` para inspecionar localmente o HTML e metadados gerados.
- [ ] **Step 5: Commit**
  `git commit -m "chore(seo): atualizar metadados, links sociais e favicon"`

---

### Task 6: Configuração de Deploy Automatizado (GitHub Actions)

**Files:**
- Create: `.github/workflows/deploy.yml`
- Modify: `README.md`

**Interfaces:**
- Consumes: Código na branch `main`.
- Produces: Deploy automático no GitHub Pages (branch `gh-pages` ou Pages Artifact).

- [ ] **Step 1: Criar o workflow do GitHub Actions em `.github/workflows/deploy.yml`**
  Configurar workflow padrão e seguro com Node.js 20+, checkout, `npm ci`, `npm run build` e upload do artefato para o GitHub Pages:
  ```yaml
  name: Deploy to GitHub Pages

  on:
    push:
      branches: [ main ]
    workflow_dispatch:

  permissions:
    contents: read
    pages: write
    id-token: write

  concurrency:
    group: "pages"
    cancel-in-progress: false

  jobs:
    build:
      runs-on: ubuntu-latest
      steps:
        - name: Checkout
          uses: actions/checkout@v4
        - name: Setup Node
          uses: actions/setup-node@v4
          with:
            node-version: 20
            cache: npm
        - name: Install dependencies
          run: npm ci
        - name: Build site
          run: npm run build
        - name: Upload artifact
          uses: actions/upload-pages-artifact@v3
          with:
            path: ./dist

    deploy:
      environment:
        name: github-pages
        url: ${{ steps.deployment.outputs.page_url }}
      runs-on: ubuntu-latest
      needs: build
      steps:
        - name: Deploy to GitHub Pages
          id: deployment
          uses: actions/deploy-pages@v4
  ```
- [ ] **Step 2: Atualizar a documentação do projeto em `README.md`**
  Documentar instruções de execução local (`npm run dev`), build (`npm run build`) e configuração do GitHub Pages (Settings → Pages → Source: GitHub Actions).
- [ ] **Step 3: Commit**
  `git commit -m "ci: adicionar workflow do GitHub Actions para deploy no GitHub Pages"`
- [ ] **Step 4: Verificação final de integridade da suíte**
  Executar `npm run build` localmente para garantir 0 erros de build antes da publicação.
