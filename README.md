# Portfólio Pessoal — Páblio Sousa

Portfólio pessoal e profissional de Páblio de Sousa Lourenço, construído com [Astro](https://astro.build) e publicado via GitHub Pages em:
👉 **[https://pablio-sousadev.github.io/portfolio/](https://pablio-sousadev.github.io/portfolio/)**

---

## 🚀 Como rodar localmente

```sh
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento (http://localhost:4321/portfolio/)
npm run dev

# Gerar build estático de produção (em dist/)
npm run build

# Pré-visualizar o build localmente
npm run preview
```

---

## 🧱 Estrutura do Projeto

- `src/pages/index.astro`: Estrutura semântica principal e seções (Hero, Stack, Projetos, GitHub, Trajetória e Contato).
- `src/layouts/Base.astro`: Configurações de `<head>`, metadados OpenGraph/SEO, fontes e Content Security Policy (CSP).
- `src/styles/global.css`: Tokens de design, tema escuro, tipografia e animações de interface.
- `src/scripts/main.js`: Dicionários de tradução (PT/EN), motor de canvas com desenho bitmap (`PABLIO SOUSA`), projetos e histórico profissional.
- `src/scripts/github.js`: Integração com a API pública do GitHub (`pablio-sousadev`) com cache local para commits, streak e repositórios.
- `public/`: Favicon pixel art e assets estáticos.
- `.github/workflows/deploy.yml`: Automação de CI/CD para deploy no GitHub Pages via GitHub Actions.

---

## 📦 Deploy no GitHub Pages

O deploy é executado automaticamente a cada push na branch `main` pelo GitHub Actions:
1. No repositório do GitHub, vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` fará o build do Astro e a publicação no endereço `https://pablio-sousadev.github.io/portfolio/`.
