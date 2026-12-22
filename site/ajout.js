// Règles d'ajout communes au serveur local et au tableau de bord en ligne. Aucune écriture ici.
const parse = typeof require === 'function' ? require('./parse.js').parseCollection : parseCollection;
const toSlug = typeof require === 'function' ? require('./parse.js').slug : slug;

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

// Vérifie les champs du formulaire et les met en ligne de data.js.
function buildLine(body) {
  const { sport } = body;
  if (!['football', 'f1', 'baseball'].includes(sport)) refuse('Sport inconnu.');
  const date = clean(body.date, 'Saison ou date', true);
  const competition = clean(body.competition, 'Compétition', true);
  const title = clean(body.title, 'Affiche', true).replace(/\s+-\s*|\s*-\s+/g, ' – ');
  const size = clean(body.size, 'Taille');
  if (size && !/^\d+([.,]\d+)?$/.test(size)) refuse('Taille : un nombre, par exemple 2,74.');
  const note = [clean(body.channel, 'Chaîne'), size && `${size.replace('.', ',')} ${body.unit === 'Mo' ? 'Mo' : 'Go'}`, clean(body.remark, 'Remarques')].filter(Boolean).join(' · ');
  const line = [date, competition, title, clean(body.result, 'Résultat'), note].join(';');
  if (parse({ [sport]: line }).errors.length) refuse('Saison ou date invalide : 2026, 2025-2026 ou 2026-06-14.');
  return { sport, line, title, date };
}

// Logo d'une compétition qui n'en a pas : nouveau fichier logos/<compétition>.<ext> et nouvelle ligne de logos.js.
function planLogo(logos, { family, edition }, base64) {
  const ext = imageType(base64);
  if (!ext) refuse('Logo : seuls les formats JPG, PNG et WebP sont acceptés.');
  const key = toSlug(family);
  if (!key) refuse('Logo : le nom de la compétition doit contenir des lettres ou des chiffres.');
  if ([key, `${key}-${toSlug(edition)}`].some(k => logos.includes(`"${k}":`))) refuse('Cette compétition a déjà un logo.');
  const end = /\r?\n\};\s*$/;
  if (!end.test(logos)) refuse('logos.js illisible : ajoutez le logo à la main.');
  const file = `${key}.${ext}`;
  return { file, base64, source: logos.replace(end, last => `,\n  "${key}": "${file}"${last}`) };
}

// Renvoie le nouveau contenu de data.js, l'identifiant de la rencontre et ses captures vérifiées.
// logos : contenu de logos.js, utile seulement si body.logo est fourni.
function planMatch(source, body, logos = '') {
  const { sport, line, title, date } = buildLine(body);
  const images = checkImages(body.images);

  const block = new RegExp(`(\\n\\s*${sport}: \`[^\`]*?)\\r?\\n\``);
  if (!block.test(source)) refuse(`Bloc « ${sport} » introuvable dans data.js.`);
  const next = source.replace(block, (_, start) => `${start}\n${line}\n\``);
  const known = new Set(parse(readBlocks(source)).items.map(i => i.id));
  const item = parse(readBlocks(next)).items.find(i => !known.has(i.id));
  const logo = body.logo ? planLogo(logos, item, body.logo) : null;
  return { source: next, id: item.id, images, logo, message: `Ajout : ${title} (${date})` };
}

// Remplace la ligne d'une rencontre. Si son identifiant change, oldId dit d'où déplacer ses captures.
function planEdit(source, body) {
  const before = parse(readBlocks(source)).items;
  const old = before.find(i => i.id === body.id);
  if (!old) refuse('Rencontre inconnue : rechargez la page.');
  const lines = source.split('\n');
  const at = lines.flatMap((l, n) => l.trim() === old.line ? [n] : []);
  if (at.length !== 1) refuse('Cette ligne existe en double dans data.js : modifiez-la à la main.');
  let next;
  if (body.sport === old.sport) {
    lines[at[0]] = buildLine(body).line + (lines[at[0]].endsWith('\r') ? '\r' : '');
    next = lines.join('\n');
  } else {
    lines.splice(at[0], 1);
    next = planMatch(lines.join('\n'), body).source;
  }
  // Les autres identifiants (dossiers de captures) ne doivent pas bouger.
  const others = new Set(before.map(i => i.id).filter(id => id !== old.id));
  const after = parse(readBlocks(next)).items.map(i => i.id);
  const fresh = after.filter(id => !others.has(id));
  if (after.length !== before.length || fresh.length !== 1) refuse('Cette modification changerait l’identifiant d’une autre rencontre : modifiez data.js à la main.');
  return { source: next, id: fresh[0], oldId: old.id, images: [], message: `Modification : ${old.id}` };
}

function planCaptures(source, { id, images }) {
  if (!parse(readBlocks(source)).items.some(i => i.id === id)) refuse('Rencontre inconnue.');
  const checked = checkImages(images);
  if (!checked.length) refuse('Aucune capture choisie.');
  return { id, images: checked, message: `Captures : ${id}` };
}

if (typeof module !== 'undefined') module.exports = { readBlocks, planMatch, planCaptures, planEdit };
