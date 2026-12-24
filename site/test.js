// node test.js — vérifie aussi que toutes les lignes de data.js sont valides.
const assert = require('assert');
const fs = require('fs');
const { parseCollection, normalize, slug } = require('./parse.js');
const { readBlocks } = require('./ajout.js');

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
assert.strictEqual(i18n.trResult('2-1 a.p.'), '2-1 aet');
i18n.setLanguage('xx');
assert.strictEqual(i18n.trTitle('Brésil'), 'Brésil');
// Liste ce qui reste non traduit : à relire après un ajout dans data.js.
const left = new Set(parseCollection(data).items.flatMap(x => x.title.split(' – ')).filter(x => !i18n.WORDS[x]));
console.log('Noms gardés tels quels :', [...left].sort().join(', '));
const LOGOS = new Function(fs.readFileSync(__dirname + '/logos.js', 'utf8') + ';return LOGOS')();
for (const i of parseCollection(data).items) assert.ok(LOGOS[`${slug(i.family)}-${slug(i.edition)}`] || LOGOS[slug(i.family)], `Logo manquant : ${i.competition}`);
for (const file of Object.values(LOGOS)) assert.ok(fs.existsSync(`${__dirname}/logos/${file}`), file);

// Édition et ajout depuis le tableau de bord, sur une copie temporaire.
const ed = parseCollection({ football: '2025;Qualifiers African WC 2026;A – B\n2024-2025;Ligue des Champions, finale;C – D' }).items;
assert.deepStrictEqual(ed.map(i => i.edition), ['2026', '2024-2025']);

const os = require('os'), path = require('path');
const { addMatch, editMatch } = require('./serveur.js');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archives-'));
fs.mkdirSync(path.join(root, 'site'));
fs.copyFileSync(__dirname + '/data.js', path.join(root, 'site/data.js'));
fs.copyFileSync(__dirname + '/logos.js', path.join(root, 'site/logos.js'));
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

// Modification : deux lignes identiques sont refusées, une autre ligne est remplacée sur place.
assert.throws(() => editMatch(root, { ...entry, id: '2026-france-bresil', title: 'France - Italie' }), /double/);
addMatch(root, { ...entry, title: 'Espagne - Italie' });
assert.strictEqual(editMatch(root, { ...entry, id: '2026-espagne-italie', title: 'Espagne - Italie', channel: 'M6' }).id, '2026-espagne-italie');
assert.ok(fs.readFileSync(path.join(root, 'site/data.js'), 'utf8').includes('\n2026;Coupe du Monde 2026;Espagne – Italie;;M6 · 2,5 Go\n'));
// Nouvelle affiche et nouveau sport : la ligne change de bloc, les captures suivent.
assert.strictEqual(editMatch(root, { ...entry, id: '2026-espagne-italie', sport: 'f1', title: 'Espagne - Portugal' }).id, '2026-espagne-portugal');
assert.ok(fs.existsSync(path.join(root, 'captures/2026-espagne-portugal/1.png')) && !fs.existsSync(path.join(root, 'captures/2026-espagne-italie')));
const edited = parseCollection(readBlocks(fs.readFileSync(path.join(root, 'site/data.js'), 'utf8'))).items.find(i => i.id === '2026-espagne-portugal');
assert.strictEqual(edited.sport, 'f1');
// Renommer A – B décalerait l'identifiant de son homonyme A – B-2 : refusé, rien n'est écrit.
addMatch(root, { ...entry, title: 'A - B', images: {} });
addMatch(root, { ...entry, title: 'A - B', channel: 'M6', images: {} });
const beforeRefusal = fs.readFileSync(path.join(root, 'site/data.js'), 'utf8');
assert.throws(() => editMatch(root, { ...entry, id: '2026-a-b', title: 'C - D' }), /autre rencontre/);
assert.throws(() => editMatch(root, { ...entry, id: 'inconnu' }), /inconnue/);
assert.strictEqual(fs.readFileSync(path.join(root, 'site/data.js'), 'utf8'), beforeRefusal);

// Les blocs F1 et baseball peuvent être vides : l'ajout y fonctionne quand même.
for (const sport of ['f1', 'baseball']) assert.strictEqual(addMatch(root, { ...entry, sport, title: `Test ${sport}`, images: {} }).id, `2026-test-${sport}`);

// Logo d'une nouvelle compétition : fichier et ligne de logos.js, puis refusé si la compétition en a déjà un.
addMatch(root, { ...entry, competition: 'Coupe Test 2027, finale', logo: png });
const logosAfter = new Function(fs.readFileSync(path.join(root, 'site/logos.js'), 'utf8') + ';return LOGOS')();
assert.strictEqual(logosAfter['coupe-test'], 'coupe-test.png');
assert.ok(fs.existsSync(path.join(root, 'site/logos/coupe-test.png')));
for (const bad of [{ competition: 'Coupe Test 2028' }, { competition: 'Ligue 1' }, { competition: 'Autre Coupe', logo: 'aGVsbG8=' }]) {
  assert.throws(() => addMatch(root, { ...entry, logo: png, ...bad }), /logo|Logo/);
}
// Recherche automatique du logo, avec une fausse API Wikipédia (aucun accès réseau).
const { findLogo } = require('./logo-auto.js');
const pngBytes = Buffer.from('89504e470d0a1a0a00', 'hex');
const fakeWiki = pages => async url => /(upload|thumb)\.wikimedia\.org/.test(url)
  ? { ok: true, arrayBuffer: async () => pngBytes }
  : { ok: true, json: async () => ({ query: { pages } }) };
const thumb = (pageimage, source = 'https://upload.wikimedia.org/x/500px-x.svg.png') => ({ 1: { title: 'Bundesliga', pageimage, thumbnail: { source } } });
(async () => {
  assert.strictEqual((await findLogo('Bundesliga', { fetcher: fakeWiki(thumb('Bundesliga_logo.svg')) })).title, 'Bundesliga');
  assert.ok(await findLogo('Bundesliga', { fetcher: fakeWiki(thumb('Logo.svg', 'https://thumb.wikimedia.org/x.png')) }), 'adresse actuelle des vignettes');
  // Cas réel « Supercoupe d'Europe » : page d'homonymie en tête, puis un logo dont le nom ne contient pas « logo ».
  const superCup = host => ({
    7: { index: 3, title: 'Autre', pageimage: 'Autre_logo.svg', thumbnail: { source: 'https://upload.wikimedia.org/wikipedia/fr/a.png' } },
    8: { index: 2, title: 'Supercoupe de l’UEFA', pageimage: 'UEFA_Super_Cup_2013.png', thumbnail: { source: `https://upload.wikimedia.org/wikipedia/${host}/b.png` } },
    9: { index: 1, title: 'Supercoupe d’Europe', pageprops: { disambiguation: '' } },
  });
  assert.strictEqual((await findLogo('Supercoupe d’Europe', { fetcher: fakeWiki(superCup('fr')) })).title, 'Supercoupe de l’UEFA');
  assert.strictEqual(await findLogo('Supercoupe d’Europe', { fetcher: fakeWiki(superCup('commons')) }), null, 'photo PNG de Commons');
  assert.strictEqual(await findLogo('Bundesliga', { fetcher: fakeWiki(thumb('Stade_photo.jpg')) }), null, 'une photo n’est pas un logo');
  assert.strictEqual(await findLogo('Bundesliga', { fetcher: fakeWiki(thumb('Logo.svg', 'https://evil.example/x.png')) }), null, 'hôte inattendu');
  assert.strictEqual(await findLogo('Bundesliga', { fetcher: async () => { throw new Error('hors ligne'); } }), null);
  assert.strictEqual(await findLogo('Bundesliga', { fetcher: async () => ({ ok: false }) }), null);
})().catch(error => { console.error(error); process.exit(1); });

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
  if (route.startsWith('GET /contents/site/logos.js')) return answer(200, fs.readFileSync(__dirname + '/logos.js', 'utf8'));
  if (route.startsWith('GET /contents/site/data.js')) return answer(200, fs.readFileSync(__dirname + '/data.js', 'utf8'));
  if (route.includes('quart')) return answer(404, {});
  if (route.startsWith('GET /contents/captures/')) return answer(200, [{ name: '1.jpg', sha: 'a' }, { name: '2.jpg', sha: 'b' }]);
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
  // Logo envoyé avec la rencontre, dans le même commit.
  calls.length = 0;
  await publish(config, 'match', { ...entry, competition: 'Coupe Test', logo: png });
  const withLogo = calls.find(([route]) => route === 'POST /git/trees')[1].tree;
  assert.ok(withLogo.some(f => f.path === 'site/logos.js' && f.content.includes('"coupe-test": "coupe-test.png"')));
  assert.ok(withLogo.some(f => f.path === 'site/logos/coupe-test.png' && f.sha === 'new'));
  // Modification qui change l'identifiant : les captures sont déplacées dans le même commit.
  calls.length = 0;
  const quart = { sport: 'football', competition: 'Coupe du Monde 2014', date: '2014', title: 'Pays Bas - Costa Rica (quart)', channel: 'Bein Sports 1', size: '6,07', unit: 'Go' };
  assert.strictEqual((await publish(config, 'edit', { ...quart, id: '2014-pays-bas-costa-rica' })).id, '2014-pays-bas-costa-rica-quart');
  const moves = calls.find(([route]) => route === 'POST /git/trees')[1].tree;
  assert.match(moves[0].content, /\n2014;Coupe du Monde 2014;Pays Bas – Costa Rica \(quart\);;Bein Sports 1 · 6,07 Go\r?\n/);
  assert.deepStrictEqual(moves.slice(1).map(f => [f.path, f.sha]), [
    ['captures/2014-pays-bas-costa-rica-quart/1.jpg', 'a'], ['captures/2014-pays-bas-costa-rica/1.jpg', null],
    ['captures/2014-pays-bas-costa-rica-quart/2.jpg', 'b'], ['captures/2014-pays-bas-costa-rica/2.jpg', null]]);
  refStatus = 422;
  await assert.rejects(publish(config, 'match', entry), /a changé/);
  console.log('OK');
})().catch(error => { console.error(error); process.exit(1); });
