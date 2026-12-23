const { items } = parseCollection(COLLECTION);
const $ = selector => document.querySelector(selector);
// Sur l'ordinateur (serveur.js) on écrit sur le disque ; ailleurs, dans le dépôt GitHub.
const local = ['localhost', '127.0.0.1'].includes(location.hostname) && location.port === '4310';
let config = null;
try { config = JSON.parse(prefs.get('github')); } catch { /* réglage illisible : on redemande */ }

function showSession() {
  const ready = local || Boolean(config);
  $('#dashboard').hidden = !ready;
  $('#login').hidden = ready;
  $('#session').hidden = local || !config;
  if (config) $('#session span').textContent = `Connecté à ${config.repo} (${config.branch}).`;
}
$('#login').onsubmit = async e => {
  e.preventDefault();
  const next = Object.fromEntries([...new FormData(e.target)].map(([key, value]) => [key, value.trim()]));
  $('#login-message').textContent = 'Vérification…';
  try {
    const repo = await github(next, '');
    if (!repo.permissions?.push) throw new Error('Cette clé ne permet pas d’écrire dans ce dépôt.');
    await github(next, `/git/ref/heads/${next.branch}`);
    config = next;
    prefs.set('github', JSON.stringify(config));
    e.target.reset();
    $('#login-message').textContent = '';
    showSession();
  } catch (error) {
    $('#login-message').textContent = error.message;
  }
};
$('#logout').onclick = () => { config = null; prefs.set('github', ''); showSession(); };
showSession();

const gigas = items.reduce((sum, i) => {
  const size = i.note.match(/(\d+(?:,\d+)?) (Go|Mo)/);
  return sum + (size ? Number(size[1].replace(',', '.')) / (size[2] === 'Mo' ? 1024 : 1) : 0);
}, 0);
for (const [label, value] of [
  ['Rencontres', items.length],
  ['Football', items.filter(i => i.sport === 'football').length],
  ['Formule 1', items.filter(i => i.sport === 'f1').length],
  ['Baseball', items.filter(i => i.sport === 'baseball').length],
  ['Go enregistrés', Math.round(gigas)],
]) {
  const box = document.createElement('div');
  box.append(Object.assign(document.createElement('dt'), { textContent: label }), Object.assign(document.createElement('dd'), { textContent: value }));
  $('#stats').append(box);
}

const option = value => Object.assign(document.createElement('option'), { value });
$('#competitions').append(...[...new Set(items.map(i => i.competition))].sort().map(option));
// Libellé unique par rencontre, pour retrouver son identifiant.
const labels = new Map();
for (const i of items) {
  let label = `${i.title} · ${i.competition} · ${i.date}${i.note ? ` · ${i.note}` : ''}`;
  while (labels.has(label)) label += ' (bis)';
  labels.set(label, i.id);
}
$('#matches').append(...[...labels.keys()].map(option));

// Le champ logo n'apparaît que pour une compétition (ou édition) sans logo, avec les mêmes règles que le site.
const hasLogo = (competition, date) => {
  const probe = parseCollection({ x: `${date};${competition};x` }).items[0];
  const family = slug(familyOf(competition));
  return Boolean(LOGOS[family] || (probe && LOGOS[`${family}-${slug(probe.edition)}`]));
};
function toggleLogo() {
  const { competition, date } = $('#add').elements;
  $('#add .logo').hidden = !competition.value.trim() || hasLogo(competition.value.trim(), date.value.trim());
}
$('#add').elements.competition.addEventListener('input', toggleLogo);
$('#add').elements.date.addEventListener('input', toggleLogo);

// Le formulaire de modification reprend les champs de l'ajout, sans les captures.
for (const field of $('#add').querySelectorAll(':scope > label:not(.logo)')) $('#edit > button').before(field.cloneNode(true));
$('#edit').elements.match.oninput = e => {
  const item = items.find(i => i.id === labels.get(e.target.value));
  if (!item) return;
  // La note a été écrite « chaîne · taille · remarques » par l'ajout ; chaque partie est facultative.
  const parts = item.note ? item.note.split(' · ') : [];
  const s = parts.findIndex(p => /^\d+(,\d+)? (Go|Mo)$/.test(p));
  const [size, unit] = s >= 0 ? parts[s].split(' ') : ['', 'Go'];
  const values = {
    sport: item.sport, competition: item.competition, date: item.date, title: item.title, result: item.result, size, unit,
    channel: s >= 0 ? parts.slice(0, s).join(' · ') : parts[0] || '',
    remark: parts.slice(s >= 0 ? s + 1 : 1).join(' · '),
  };
  for (const [name, value] of Object.entries(values)) e.target.form.elements[name].value = value;
};

for (const fieldset of document.querySelectorAll('fieldset')) {
  for (let n = 1; n <= 4; n++) {
    const label = document.createElement('label');
    label.append(`Capture ${n}`, Object.assign(document.createElement('input'), { type: 'file', name: `shot${n}`, accept: 'image/jpeg,image/png,image/webp' }));
    fieldset.append(label);
  }
}

const toBase64 = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result.split(',')[1]);
  reader.onerror = () => reject(new Error(`Lecture impossible : ${file.name}`));
  reader.readAsDataURL(file);
});

async function send(form, kind, fields) {
  const message = $('#message');
  const button = form.querySelector('button');
  button.disabled = true;
  message.textContent = 'Enregistrement…';
  try {
    const images = {};
    for (let n = 1; n <= 4; n++) {
      const file = form.elements[`shot${n}`]?.files[0];
      if (file) images[n] = await toBase64(file);
    }
    const body = { ...fields, images };
    const logo = form.elements.logo?.files[0];
    let found = null;
    if (logo) body.logo = await toBase64(logo);
    else if (kind === 'match' && !hasLogo(fields.competition, fields.date)) {
      // Compétition sans logo : on le cherche nous-mêmes, sans bloquer l'ajout si rien n'est trouvé.
      message.textContent = 'Recherche du logo…';
      found = await findLogo(familyOf(fields.competition));
      if (found) body.logo = found.base64;
    }
    const save = async () => {
      if (!local) return publish(config, kind, body);
      const response = await fetch(`/api/${kind}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const answer = await response.json();
      if (!response.ok) throw new Error(answer.error || 'Enregistrement refusé.');
      return answer;
    };
    let result;
    try {
      result = await save();
    } catch (error) {
      // Un logo trouvé automatiquement ne doit jamais empêcher d'enregistrer la rencontre.
      if (!found || !/logo/i.test(error.message)) throw error;
      delete body.logo;
      found = null;
      result = await save();
    }
    message.textContent = local ? 'Enregistré. ' : 'Enregistré. En ligne dans une à deux minutes. ';
    message.append(Object.assign(document.createElement('a'), { href: `index.html#/match/${result.id}`, textContent: 'Voir la fiche ↗' }));
    if (found) {
      // Aperçu pour repérer tout de suite un mauvais logo (à remplacer par le champ « Logo »).
      message.append(document.createElement('br'), `Logo ajouté (source : article « ${found.title} »). Ce n’est pas le bon ? Remplacez le fichier dans site/logos/.`,
        document.createElement('br'), Object.assign(document.createElement('img'), { src: `data:image/png;base64,${found.base64}`, alt: 'Logo ajouté', className: 'logo-preview' }));
    } else if (kind === 'match' && !body.logo && !hasLogo(fields.competition, fields.date)) {
      message.append(document.createElement('br'), 'Aucun logo trouvé automatiquement : ajoutez-le avec le champ « Logo ».');
    }
    // La saisie reste en cas d'erreur ; elle n'est vidée qu'après réussite.
    // La nouvelle compétition est proposée tout de suite, sans recharger la page.
    if (fields.competition && ![...$('#competitions').options].some(o => o.value === fields.competition)) $('#competitions').append(option(fields.competition));
    if (body.logo) LOGOS[slug(familyOf(fields.competition))] = 'envoyé';
    if (kind === 'edit') form.reset();
    else for (const input of form.querySelectorAll('input')) if (!['competition', 'date', 'channel'].includes(input.name)) input.value = '';
    toggleLogo();
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
    message.scrollIntoView({ block: 'nearest' });
  }
}

$('#add').onsubmit = e => {
  e.preventDefault();
  const fields = Object.fromEntries([...new FormData(e.target)].filter(([name]) => !name.startsWith('shot') && name !== 'logo'));
  send(e.target, 'match', fields);
};
$('#edit').onsubmit = e => {
  e.preventDefault();
  const { match, ...fields } = Object.fromEntries(new FormData(e.target));
  const id = labels.get(match);
  if (!id) $('#message').textContent = 'Choisissez une rencontre dans la liste.';
  else send(e.target, 'edit', { ...fields, id });
};
$('#shots').onsubmit = e => {
  e.preventDefault();
  const id = labels.get(e.target.elements.match.value);
  if (!id) $('#message').textContent = 'Choisissez une rencontre dans la liste.';
  else send(e.target, 'captures', { id });
};
