// Ajoute le point du jour au graphique (heure de Montevideo) s'il n'existe pas encore.
import { readFileSync, writeFileSync } from 'node:fs';
const data = JSON.parse(readFileSync('data.json', 'utf8'));
const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Montevideo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
data.history = data.history || [];
if (data.history.some(h => h.date === day) || !data.members?.length) { console.log('Rien à faire pour', day); process.exit(0); }
const levels = Object.fromEntries(data.members.map(m => [m.id, Number(m.level) || 0]));
const avg = Math.round(Object.values(levels).reduce((a, b) => a + b, 0) / data.members.length);
data.history.push({ date: day, avg, levels });
data.history.sort((a, b) => (a.date < b.date ? -1 : 1));
writeFileSync('data.json', JSON.stringify(data, null, 2) + '\n');
console.log('Point ajouté :', day, avg + '%');
