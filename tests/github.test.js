import { summarizeCalendar } from '../src/scripts/github.js';

console.log('Testando summarizeCalendar com dados sintéticos...');

const mockDays = [
  { date: '2026-11-10', count: 2, level: 1 },
  { date: '2026-11-11', count: 5, level: 3 },
  { date: '2026-11-12', count: 0, level: 0 },
  { date: '2026-11-13', count: 3, level: 2 },
  { date: '2026-11-14', count: 1, level: 1 }
];

const today = new Date('2026-11-14T12:00:00Z');
const cal = summarizeCalendar(mockDays, today);

if (cal.total !== 11) {
  throw new Error(`Total de contribuições incorreto: esperado 11, obteve ${cal.total}`);
}

if (cal.active !== 4) {
  throw new Error(`Dias ativos incorreto: esperado 4, obteve ${cal.active}`);
}

if (cal.current !== 2) {
  throw new Error(`Sequência atual incorreta: esperado 2 (dias 13 e 14), obteve ${cal.current}`);
}

if (cal.best !== 5) {
  throw new Error(`Melhor dia incorreto: esperado 5, obteve ${cal.best}`);
}

console.log('✅ summarizeCalendar validado com sucesso!');
