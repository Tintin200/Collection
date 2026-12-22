// node test.js — vérifie aussi que toutes les lignes de data.js sont valides.
const assert = require('assert');
const fs = require('fs');
const { parseCollection, normalize } = require('./parse.js');

const r = parseCollection({ f1: '2000-01-02;C;A;R\n\n2001-02-30;C;A\nabc;C;A\n2002-01-01;C;B;R;n1;n2' });
assert.deepStrictEqual(r.items.map(i => i.date), ['2002-01-01', '2000-01-02']);
assert.strictEqual(r.items[0].note, 'n1 ; n2');
assert.strictEqual(r.errors.length, 2);
assert.strictEqual(normalize('Brésil É'), 'bresil e');

const d = parseCollection({ baseball: '2000-01-01;World Series, match 1;Équipe A – B\n2000-01-01;Mondial 1996;Équipe A – B' }).items;
assert.deepStrictEqual(d.map(i => i.id), ['2000-01-01-equipe-a-b', '2000-01-01-equipe-a-b-2']);
assert.deepStrictEqual(d.map(i => i.family), ['World Series', 'Mondial']);

const s = parseCollection({ football: '2008;C;A\n2008-2009;C;B\n08-09;C;A' });
assert.deepStrictEqual(s.items.map(i => i.season), ['2008-2009', '2008']);
assert.strictEqual(s.errors.length, 1);

const data = new Function(fs.readFileSync(__dirname + '/data.js', 'utf8') + ';return COLLECTION')();
assert.deepStrictEqual(parseCollection(data).errors, []);
const i18n = require('./i18n.js');
const keys = Object.keys(i18n.UI.fr).sort();
for (const code of ['en', 'es']) assert.deepStrictEqual(Object.keys(i18n.UI[code]).sort(), keys);
i18n.setLanguage('en');
assert.strictEqual(i18n.trTitle('France – Brésil'), 'France – Brazil');
assert.strictEqual(i18n.trCompetition('Coupe du Monde 2014'), 'World Cup 2014');
assert.strictEqual(i18n.trCompetition('World Series, match 7'), 'World Series, game 7');
assert.strictEqual(i18n.trNote('TF1 · 1,21 Go'), 'TF1 · 1.21 GB');
assert.strictEqual(i18n.trResult('Vainqueur : Senna'), 'Winner: Senna');
i18n.setLanguage('xx');
assert.strictEqual(i18n.trTitle('Brésil'), 'Brésil');
// Liste ce qui reste non traduit : à relire après un ajout dans data.js.
const left = new Set(parseCollection(data).items.flatMap(x => x.title.split(' – ')).filter(x => !i18n.WORDS[x]));
console.log('Noms gardés tels quels :', [...left].sort().join(', '));
const LOGOS = new Function(fs.readFileSync(__dirname + '/logos.js', 'utf8') + ';return LOGOS')();
for (const file of Object.values(LOGOS)) assert.ok(fs.existsSync(`${__dirname}/logos/${file}`), file);

// Édition et ajout depuis le tableau de bord, sur une copie temporaire.
const ed = parseCollection({ football: '2025;Qualifiers African WC 2026;A – B\n2024-2025;Ligue des Champions, finale;C – D' }).items;
assert.deepStrictEqual(ed.map(i => i.edition), ['2026', '2024-2025']);

const os = require('os'), path = require('path');
const { addMatch } = require('./serveur.js');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archives-'));
fs.mkdirSync(path.join(root, 'site'));
fs.copyFileSync(__dirname + '/data.js', path.join(root, 'site/data.js'));
const png = Buffer.from('89504e470d0a1a0a00', 'hex').toString('base64');
const entry = { sport: 'football', competition: 'Coupe du Monde 2026', date: '2026', title: 'France - Brésil', channel: 'TF1', size: '2.5', unit: 'Go', images: { 1: png } };
const { id } = addMatch(root, entry);
assert.strictEqual(id, '2026-france-bresil');
assert.ok(fs.existsSync(path.join(root, 'captures', id, '1.png')));
assert.strictEqual(addMatch(root, entry).id, '2026-france-bresil-2');
const saved = fs.readFileSync(path.join(root, 'site/data.js'), 'utf8');
assert.ok(saved.includes('2026;Coupe du Monde 2026;France – Brésil;;TF1 · 2,5 Go'));
for (const bad of [{ title: 'a`+process.exit()+`' }, { title: '${1}' }, { channel: 'a;b' }, { date: '26' }, { sport: '__proto__' }, { images: { 1: 'aGVsbG8=' } }, { images: { '../x': png } }]) {
  assert.throws(() => addMatch(root, { ...entry, ...bad }));
}
assert.strictEqual(fs.readFileSync(path.join(root, 'site/data.js'), 'utf8'), saved);
fs.rmSync(root, { recursive: true, force: true });

// Publication GitHub, avec une fausse API : rien ne sort sur le réseau.
const { publish } = require('./github.js');
const calls = [];
const answer = (status, value) => ({ ok: status < 300, status, json: async () => value, text: async () => value });
let refStatus = 200;
global.fetch = async (url, { method, body }) => {
  const route = `${method} ${url.replace('https://api.github.com/repos/moi/site', '')}`;
  calls.push([route, body && JSON.parse(body)]);
  if (route.startsWith('GET /git/ref/')) return answer(200, { object: { sha: 'head' } });
  if (route.startsWith('GET /git/commits/')) return answer(200, { tree: { sha: 'base' } });
  if (route.startsWith('GET /contents/site/data.js')) return answer(200, fs.readFileSync(__dirname + '/data.js', 'utf8'));
  if (route.startsWith('GET /contents/captures/')) return answer(200, [{ name: '1.jpg' }, { name: '2.jpg' }]);
  if (route.startsWith('PATCH')) return answer(refStatus, {});
  return answer(201, { sha: 'new' });
};
(async () => {
  const config = { repo: 'moi/site', branch: 'main', token: 'x' };
  assert.strictEqual((await publish(config, 'match', entry)).id, '2026-france-bresil');
  const { tree } = calls.find(([route]) => route === 'POST /git/trees')[1];
  assert.deepStrictEqual(tree.map(f => [f.path, f.sha]), [
    ['site/data.js', undefined], ['captures/2026-france-bresil/1.png', 'new'], ['captures/2026-france-bresil/1.jpg', null]]);
  assert.deepStrictEqual(calls.at(-1), ['PATCH /git/refs/heads/main', { sha: 'new' }]);
  calls.length = 0;
  await assert.rejects(publish(config, 'match', { ...entry, title: 'a`b' }));
  assert.ok(calls.every(([route]) => route.startsWith('GET')));
  refStatus = 422;
  await assert.rejects(publish(config, 'match', entry), /a changé/);
  console.log('OK');
})().catch(error => { console.error(error); process.exit(1); });
