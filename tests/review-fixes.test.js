import fs from 'node:fs';
import path from 'node:path';

console.log('Testando correções apontadas no Code Review...');

// 1. Verifica deploy.sh
const deploySh = fs.readFileSync(path.resolve('scripts/deploy.sh'), 'utf8');
if (deploySh.includes('eduardo-toste')) {
  throw new Error('deploy.sh ainda contém referências a eduardo-toste');
}

// 2. Verifica main.js
const mainJs = fs.readFileSync(path.resolve('src/scripts/main.js'), 'utf8');

// Verifica prioridade de descrição do projeto (não deve sobrescrever p.desc[lang] com r.desc)
if (mainJs.includes('r?.desc && lang === \'pt\' ? esc(r.desc) : p.desc[lang]')) {
  throw new Error('renderProjects ainda sobrescreve p.desc[lang] com r.desc');
}

// Verifica tradução em STACK
const stackMatch = mainJs.match(/const STACK = (\[[\s\S]*?\]);\s*const PROJECTS/);
if (!stackMatch) throw new Error('STACK não encontrado');
const STACK = new Function(`return ${stackMatch[1]};`)();

for (const cat of STACK) {
  if (Array.isArray(cat.items)) {
    for (const item of cat.items) {
      if (typeof item === 'string' && (item.includes('Modelagem') || item.includes('Consultas') || item.includes('Documentação'))) {
        throw new Error(`Item em STACK[${cat.name}] não possui tradução para inglês: "${item}"`);
      }
    }
  }
}

console.log('✅ Todas as asserções do Code Review foram satisfeitas!');
