import fs from 'node:fs';
import path from 'node:path';

const mainJsPath = path.resolve('src/scripts/main.js');
const content = fs.readFileSync(mainJsPath, 'utf8');

// Extrai NAME
const nameMatch = content.match(/const NAME = ['"]([^'"]+)['"]/);
if (!nameMatch) {
  throw new Error('NAME não encontrado em main.js');
}
const NAME = nameMatch[1];

// Extrai FONT
const fontMatch = content.match(/const FONT = \{([\s\S]*?)\};/);
if (!fontMatch) {
  throw new Error('FONT não encontrado em main.js');
}

// Avalia FONT com segurança
const FONT = new Function(`return {${fontMatch[1]}};`)();

console.log(`Verificando NAME: "${NAME}"...`);
if (NAME !== 'PABLIO SOUSA') {
  throw new Error(`Esperado NAME ser "PABLIO SOUSA", mas foi "${NAME}"`);
}

const requiredChars = new Set(NAME.replace(/\s+/g, ''));
console.log(`Caracteres necessários:`, [...requiredChars].sort().join(', '));

for (const ch of requiredChars) {
  if (!FONT[ch]) {
    throw new Error(`Glifo faltante no FONT: '${ch}'`);
  }
  const glyph = FONT[ch];
  if (!Array.isArray(glyph) || glyph.length !== 7) {
    throw new Error(`Glifo '${ch}' deve ter exatamente 7 linhas (5x7)`);
  }
  for (let r = 0; r < 7; r++) {
    const row = glyph[r];
    if (typeof row !== 'string' || row.length !== 5 || !/^[01]{5}$/.test(row)) {
      throw new Error(`Linha ${r} do glifo '${ch}' inválida: "${row}" (esperado string de 5 bits)`);
    }
  }
}

console.log('✅ Todos os glifos 5x7 de PABLIO SOUSA foram validados com sucesso!');
