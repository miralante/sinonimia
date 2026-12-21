const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const progress = JSON.parse(read('scripts/content/easy-read-progress.json'));
const groups = new Map();
const failures = [];
let checked = 0;
for (const batch of progress.batches.filter(b => b.language === 'es')) {
  const group = Math.ceil(batch.batch / 2);
  if (!groups.has(group)) {
    const file = 'scripts/content/easy-read-group-' + String(group).padStart(3, '0') + '.json';
    groups.set(group, JSON.parse(read(file)));
  }
  const entries = groups.get(group);
  const lines = read(batch.file).trim().split(/\r?\n/);
  const ids = lines.map(line => line.split('|')[0]);
  if (JSON.stringify(ids) !== JSON.stringify(batch.ids)) failures.push({batch: batch.batch, reason: 'ids'});
  for (const line of lines) {
    const [id, definition, synonym, example, synonymExample] = line.split('|');
    const entry = entries[id];
    if (!entry || definition !== entry.definition ||
        !(entry.synonyms.includes(synonym) || synonym === entry.exampleSynonym.word) ||
        example !== entry.example.text || synonymExample !== entry.exampleSynonym.text) {
      failures.push({batch: batch.batch, id, reason: 'fields'});
    }
    if (entry && (
      !entry.example.text.toLocaleLowerCase('es').includes(entry.example.word.toLocaleLowerCase('es')) ||
      !entry.exampleSynonym.text.toLocaleLowerCase('es').includes(entry.exampleSynonym.word.toLocaleLowerCase('es'))
    )) failures.push({batch: batch.batch, id, reason: 'example word'});
    checked++;
  }
}
console.log(JSON.stringify({checked, failures}, null, 2));
if (failures.length) process.exitCode = 1;
