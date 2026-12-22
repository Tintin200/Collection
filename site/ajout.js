// Règles d'ajout communes au serveur local et au tableau de bord en ligne. Aucune écriture ici.
const parse = typeof require === 'function' ? require('./parse.js').parseCollection : parseCollection;

const refuse = message => { throw Object.assign(new Error(message), { status: 400 }); };

// Lit data.js comme du texte, sans l'exécuter.
const readBlocks = source => Object.fromEntries(
  [...source.matchAll(/\b(football|f1|baseball): `([^`]*)`/g)].map(([, sport, text]) => [sport, text]));

// Ces caractères casseraient data.js (du JavaScript) ou le découpage des colonnes.
function clean(value, label, required) {
  const text = String(value ?? '').trim().replace(/\s+/g, ' ');
  if (/[;`\\]|\$\{/.test(text)) refuse(`${label} : les caractères ; \` \\ et \${ sont interdits.`);
  if (required && !text) refuse(`${label} : champ obligatoire.`);
  return text;
}

// Le type vient du contenu du fichier, jamais de son nom.
function imageType(base64) {
  let head;
  try { head = atob(String(base64).slice(0, 16)); } catch { return null; }
  if (head.startsWith('\xFF\xD8\xFF')) return 'jpg';
  if (head.startsWith('\x89PNG\r\n\x1A\n')) return 'png';
  if (head.startsWith('RIFF') && head.slice(8, 12) === 'WEBP') return 'webp';
  return null;
}

// images : { "1": "<base64>", … }
const checkImages = (images = {}) => Object.entries(images).map(([slot, base64]) => {
  if (!/^[1-4]$/.test(slot)) refuse('Emplacement de capture invalide.');
  const ext = imageType(base64);
  if (!ext) refuse(`Capture ${slot} : seuls les formats JPG, PNG et WebP sont acceptés.`);
  return { slot, base64, ext };
});

// Renvoie le nouveau contenu de data.js, l'identifiant de la rencontre et ses captures vérifiées.
function planMatch(source, body) {
  const { sport } = body;
  if (!['football', 'f1', 'baseball'].includes(sport)) refuse('Sport inconnu.');
  const date = clean(body.date, 'Saison ou date', true);
  const competition = clean(body.competition, 'Compétition', true);
  const title = clean(body.title, 'Affiche', true).replace(/\s+-\s*|\s*-\s+/g, ' – ');
  const size = clean(body.size, 'Taille');
  if (size && !/^\d+([.,]\d+)?$/.test(size)) refuse('Taille : un nombre, par exemple 2,74.');
  const note = [clean(body.channel, 'Chaîne'), size && `${size.replace('.', ',')} ${body.unit === 'Mo' ? 'Mo' : 'Go'}`, clean(body.remark, 'Remarques')].filter(Boolean).join(' · ');
  const line = [date, competition, title, clean(body.result, 'Résultat'), note].join(';');
  const images = checkImages(body.images);
  if (parse({ [sport]: line }).errors.length) refuse('Saison ou date invalide : 2026, 2025-2026 ou 2026-06-14.');

  const block = new RegExp(`(\\n\\s*${sport}: \`[^\`]*?)\\r?\\n\``);
  if (!block.test(source)) refuse(`Bloc « ${sport} » introuvable dans data.js.`);
  const next = source.replace(block, (_, start) => `${start}\n${line}\n\``);
  const known = new Set(parse(readBlocks(source)).items.map(i => i.id));
  const { id } = parse(readBlocks(next)).items.find(i => !known.has(i.id));
  return { source: next, id, images, message: `Ajout : ${title} (${date})` };
}

function planCaptures(source, { id, images }) {
  if (!parse(readBlocks(source)).items.some(i => i.id === id)) refuse('Rencontre inconnue.');
  const checked = checkImages(images);
  if (!checked.length) refuse('Aucune capture choisie.');
  return { id, images: checked, message: `Captures : ${id}` };
}

if (typeof module !== 'undefined') module.exports = { readBlocks, planMatch, planCaptures };
