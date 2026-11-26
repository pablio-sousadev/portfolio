import fs from 'node:fs';
import path from 'node:path';

const mainJsPath = path.resolve('src/scripts/main.js');
const content = fs.readFileSync(mainJsPath, 'utf8');

// Extrai GH_USER
const ghUserMatch = content.match(/const GH_USER = ['"]([^'"]+)['"]/);
if (!ghUserMatch || ghUserMatch[1] !== 'pablio-sousadev') {
  throw new Error(`GH_USER deve ser 'pablio-sousadev', encontrado: ${ghUserMatch?.[1]}`);
}

// Extrai PROJECTS
const projMatch = content.match(/const PROJECTS = (\[[\s\S]*?\]);\s*const TIMELINE/);
if (!projMatch) throw new Error('PROJECTS não encontrado');
const PROJECTS = new Function(`return ${projMatch[1]};`)();

if (PROJECTS.length !== 5) {
  throw new Error(`Esperado 5 projetos, encontrado ${PROJECTS.length}`);
}

const projRepos = PROJECTS.map(p => p.repo);
if (!projRepos.includes('delivery-acai-web') && !projRepos.includes('delivery-acai')) {
  throw new Error('Projeto Delivery Açaí não encontrado em PROJECTS');
}
if (!projRepos.includes('pixel-domino-aws')) {
  throw new Error('Projeto pixel-domino-aws não encontrado em PROJECTS');
}
if (!projRepos.includes('tropical-fit-web')) {
  throw new Error('Projeto tropical-fit-web não encontrado em PROJECTS');
}
if (!projRepos.includes('Prompts-Manager')) {
  throw new Error('Projeto Prompts-Manager não encontrado em PROJECTS');
}
if (!projRepos.includes('Happy_Web')) {
  throw new Error('Projeto Happy_Web não encontrado em PROJECTS');
}

// Extrai TIMELINE
const timeMatch = content.match(/const TIMELINE = (\[[\s\S]*?\]);\s*\/\//);
if (!timeMatch) throw new Error('TIMELINE não encontrado');
const TIMELINE = new Function(`return ${timeMatch[1]};`)();

const orgs = TIMELINE.map(t => t.org).join(' ');
if (!orgs.includes('Ministério da Gestão') && !orgs.includes('MGI')) {
  throw new Error('Experiência no MGI não encontrada em TIMELINE');
}
if (orgs.includes('OTIS')) {
  throw new Error('Experiência na OTIS não deve estar presente em TIMELINE');
}
if (!orgs.includes('Católica de Brasília') && !orgs.includes('UCB')) {
  throw new Error('Formação na UCB não encontrada em TIMELINE');
}

console.log('✅ Conteúdo de projetos, trajetória e GH_USER validados com sucesso!');
