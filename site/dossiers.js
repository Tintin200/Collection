// node dossiers.js — crée le dossier de captures de chaque rencontre (n'efface rien).
const fs = require('fs');
const { parseCollection } = require('./parse.js');
const data = new Function(fs.readFileSync(__dirname + '/data.js', 'utf8') + ';return COLLECTION')();
const { items } = parseCollection(data);
for (const { id } of items) fs.mkdirSync(`${__dirname}/../captures/${id}`, { recursive: true });
console.log(`${items.length} dossiers prêts dans ../captures/`);
