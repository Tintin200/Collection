const SPORTS = ['football', 'f1', 'baseball'];
const sportName = key => t(`${key}Label`);
const SHOTS = 4; // emplacements de capture par rencontre
const CAPTURES = '../captures';
const { items, errors } = parseCollection(COLLECTION);
const page = document.getElementById('page');
const zoom = document.getElementById('zoom');

// Tout le texte passe par textContent : rien de data.js n'est interprété comme du HTML.
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(c => c !== null));
  return node;
}

// Dessins au trait en perspective isométrique (constantes du code, jamais des données).
const DRAWINGS = {
  football: '<rect x="-120" y="-80" width="240" height="160"/><path d="M0-80V80M-120-40h40v80h-40M120-40H80v80h40M-120-18h14v36h-14M120-18h-14v36h14"/><circle r="28"/><path class="run" d="M-70 40L-20-45 35 20 100 0 40-55-60-20Z"/><circle class="ball" r="6"/>',
  // Un seul tracé, dessiné deux fois (large puis fin) : les deux bords de piste restent parallèles.
  f1: '<path class="edge" d="M-105 70H55C90 70 115 55 112 28S85 5 68-6 55-32 80-46 105-88 68-88H-15C-45-88-35-45-62-40S-88-78-112-64-140 70-105 70Z"/><path class="asphalt" d="M-105 70H55C90 70 115 55 112 28S85 5 68-6 55-32 80-46 105-88 68-88H-15C-45-88-35-45-62-40S-88-78-112-64-140 70-105 70Z"/><path d="M-20 58V82"/><path class="run" d="M-105 70H55C90 70 115 55 112 28S85 5 68-6 55-32 80-46 105-88 68-88H-15C-45-88-35-45-62-40S-88-78-112-64-140 70-105 70Z"/><circle class="ball" r="6"/>',
  baseball: '<path d="M-80 80V-80A160 160 0 0 1 80 80Z"/><path d="M-80 80V0H0V80Z"/><circle cx="-40" cy="40" r="9"/><path d="M-86 74h12v12h-12zM-86-6h12V6h-12zM-6-6H6V6H-6zM-6 74H6v12H-6z"/><path class="run" d="M-80 80H0V0H-80Z"/><circle class="ball" r="6"/>',
};
function drawing(sport) {
  const box = el('div', { className: 'drawing', ariaHidden: 'true' });
  box.innerHTML = `<svg viewBox="-200 -130 400 260"><g transform="scale(1 .58) rotate(-45)">${DRAWINGS[sport]}</g></svg>`;
  return box;
}

const when = i => i.date.length !== 10 ? `${t('season')} ${i.date}`
  : new Date(i.date).toLocaleDateString(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Logo officiel de l'édition s'il existe, sinon celui de la compétition (voir logos.js).
const slug = text => normalize(text).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function emblem(family, edition = '') {
  const file = LOGOS[`${slug(family)}-${slug(edition)}`] || LOGOS[slug(family)];
  return file ? el('div', { className: 'emblem' }, el('img', { src: `logos/${file}`, alt: '', loading: 'lazy' })) : null;
}

// Emplacement de capture : essaie captures/<id>/<n>.jpg, .png puis .webp, sinon reste en dessin.
function shot(item, n) {
  const box = el('div', { className: 'shot' }, drawing(item.sport),
    el('span', {}, t('soon'), el('code', {}, `captures/${item.id}/${n}.jpg`)));
  const exts = ['jpg', 'png', 'webp'];
  const img = el('img', { alt: t('capture', n, trTitle(item.title)), loading: 'lazy' });
  const next = () => exts.length ? (img.src = `${CAPTURES}/${item.id}/${n}.${exts.shift()}`) : img.remove();
  img.onerror = next;
  img.onload = () => {
    box.classList.add('filled');
    box.append(el('button', { type: 'button', ariaLabel: t('enlarge', n), onclick: () => {
      Object.assign(zoom.querySelector('img'), { src: img.src, alt: img.alt });
      zoom.showModal();
    } }));
  };
  next();
  box.append(img);
  return box;
}

const card = i => el('a', { className: 'card', href: `#/match/${i.id}` },
  // Vignette : toujours l'image de la compétition, jamais une capture.
  el('div', { className: 'shot' }, emblem(i.family, i.edition) || drawing(i.sport)),
  el('small', {}, `${trCompetition(i.family)} · ${when(i)}`),
  el('strong', {}, trTitle(i.title)),
  i.note ? el('span', {}, trNote(i.note)) : null);

const grid = list => el('div', { className: 'grid' }, ...list.map(card));
const arrowLink = (href, text) => el('a', { className: 'pill dark', href }, `${text} ↗`);
const families = list => [...Map.groupBy(list, i => i.family)].sort((a, b) => b[1].length - a[1].length);

function home() {
  const word = el('h1', { className: 'wordmark', ariaLabel: 'Archives' }, 'ARCH', el('i', {}, '▶'), 'VES');
  const hero = el('section', { className: 'hero' },
    el('p', { className: 'serif' }, t('heroStart'), el('em', {}, t('heroEm'))),
    el('p', { className: 'serif' }, t('heroCount', items.length)),
    word);

  const football = items.filter(i => i.sport === 'football');
  const competitions = el('section', { className: 'block dark' },
    el('h2', { className: 'kicker' }, t('competitions')),
    el('ul', { className: 'stagger' }, ...families(football).slice(0, 6).map(([name, list]) =>
      el('li', {}, el('a', { href: `#/football/${encodeURIComponent(name)}` }, trCompetition(name), el('sup', {}, String(list.length)))))));

  const layers = SPORTS.map((key, k) =>
    el('section', { className: `block layer${k === 1 ? ' dark' : ''}` },
      el('h2', {}, sportName(key)),
      el('div', { className: 'orbit' }, drawing(key), el('b', {}, String(items.filter(i => i.sport === key).length))),
      el('p', { className: 'lead' }, t(`${key}Title`)),
      el('div', { className: 'foot' }, el('p', {}, t(`${key}Text`)), arrowLink(`#/${key}`, t('see')))));

  // Sélection tirée au hasard à chaque visite, disposée en mosaïque flottante.
  const pool = [...items];
  const picks = Array.from({ length: Math.min(9, pool.length) }, () => pool.splice(Math.random() * pool.length | 0, 1)[0]);
  const scatter = el('section', { className: 'block' },
    el('h2', { className: 'kicker' }, t('random')),
    el('div', { className: 'scatter' }, ...picks.map(card)));

  return [hero, competitions, ...layers, scatter];
}

const head = (title, intro) => el('div', { className: 'head' },
  el('p', { className: 'serif' }, intro), el('h1', {}, title), el('hr'));

const editionLink = (sport, family, edition = '') =>
  `#/${sport}/${encodeURIComponent(family)}${edition ? `/${encodeURIComponent(edition)}` : ''}`;
const tile = (href, title, count, image) => el('a', { className: 'tile', href }, image, el('strong', {}, title), el('span', {}, t('records', count)));

// Trois niveaux pour ne pas surcharger : compétitions, puis éditions, puis rencontres.
function sportPage(key, wantedFamily, wantedEdition) {
  const all = items.filter(i => i.sport === key);
  const names = families(all).map(([name]) => name);
  const single = names.length === 1;
  const family = single ? names[0] : names.includes(wantedFamily) ? wantedFamily : '';
  const inFamily = family ? all.filter(i => i.family === family) : [];
  const editions = [...Map.groupBy(inFamily, i => i.edition)].sort(([a], [b]) => b.localeCompare(a));
  const edition = editions.length === 1 ? editions[0][0] : editions.some(([e]) => e === wantedEdition) ? wantedEdition : '';

  const chip = (name, label) => el('a', { className: 'pill', href: name ? editionLink(key, name) : `#/${key}`, ariaCurrent: family === name ? 'true' : null }, label);
  const chips = single ? null : el('nav', { className: 'chips', ariaLabel: t('competitions') },
    chip('', t('all')), ...names.map(name => chip(name, trCompetition(name))));

  let content;
  if (!family) {
    content = [el('div', { className: 'tiles' }, ...families(all).map(([name, list]) => tile(editionLink(key, name), trCompetition(name), list.length, emblem(name))))];
  } else if (!edition) {
    content = [el('h2', { className: 'kicker' }, trCompetition(family)),
      el('div', { className: 'tiles years' }, ...editions.map(([e, list]) => tile(editionLink(key, family, e), e, list.length, emblem(family, e))))];
  } else {
    const list = inFamily.filter(i => i.edition === edition);
    content = [el('h2', { className: 'kicker' }, `${trCompetition(family)} · ${edition}`),
      editions.length > 1 ? el('a', { className: 'pill', href: editionLink(key, family) }, `← ${trCompetition(family)}`) : null,
      el('p', { className: 'count' }, t('records', list.length)), grid(list)];
  }
  return [head(sportName(key), t(`${key}Text`)), el('div', { className: 'block tight' }, ...[chips, ...content].filter(Boolean))];
}

function matchPage(item) {
  const same = items.filter(i => i.sport === item.sport);
  const at = same.indexOf(item);
  const result = el('button', { type: 'button', className: 'pill dark', onclick: () => result.replaceWith(el('output', {}, trResult(item.result))) }, t('showResult'));
  const link = (i, text) => i ? el('a', { href: `#/match/${i.id}` }, el('small', {}, text), trTitle(i.title)) : el('span');
  return [
    el('article', { className: 'block match' },
      el('a', { href: editionLink(item.sport, item.family, item.edition), className: 'pill' }, `← ${trCompetition(item.family)} ${item.edition}`),
      el('p', { className: 'kicker' }, `${String(same.length - at).padStart(3, '0')} / ${trCompetition(item.competition)}`),
      el('h1', {}, trTitle(item.title)),
      el('p', { className: 'facts' }, el('b', {}, when(item)), item.note ? ` ${trNote(item.note)}` : ''),
      item.result ? result : null,
      el('div', { className: 'gallery' }, ...Array.from({ length: SHOTS }, (_, k) => shot(item, k + 1))),
      el('nav', { className: 'pager', ariaLabel: t('others') }, link(same[at + 1], t('previous')), link(same[at - 1], t('next')))),
  ];
}

function searchPage(query) {
  const results = el('div');
  const input = el('input', { type: 'search', value: query, placeholder: t('placeholder'), ariaLabel: t('search'), oninput: update });
  function update() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    const list = words.length ? items.filter(i => {
      const text = normalize(`${i.title} ${i.competition} ${i.note} ${i.date} ${trTitle(i.title)} ${trCompetition(i.competition)} ${trNote(i.note)} ${sportName(i.sport)}`);
      return words.every(w => text.includes(w));
    }) : [];
    results.replaceChildren(el('p', { className: 'count' },
      !words.length ? '' : list.length ? t('records', list.length) : t('none')), grid(list));
  }
  update();
  return [head(t('search'), t('searchIntro')), el('div', { className: 'block tight' }, input, results)];
}

function route() {
  const [, name = '', ...rest] = location.hash.split('/');
  const parts = rest.map(part => {
    try { return decodeURIComponent(part); } catch { return part; } // adresse mal formée : utilisée telle quelle
  });
  const arg = parts.join('/');
  const match = name === 'match' && items.find(i => i.id === arg);
  const content = !name ? home()
    : SPORTS.includes(name) ? sportPage(name, ...parts)
    : match ? matchPage(match)
    : name === 'recherche' ? searchPage(arg)
    : [head(t('notFound'), t('notFoundText')), el('div', { className: 'block tight' }, arrowLink('#/', t('backHome')))];
  zoom.close();
  document.body.classList.toggle('home', !name);
  page.replaceChildren(...content);
  for (const a of document.querySelectorAll('.top nav a')) {
    a.ariaCurrent = a.getAttribute('href') === `#/${match ? match.sport : name}` ? 'page' : null;
  }
  animate(page);
  document.title = !name ? 'Les Archives du direct' : `${page.querySelector('h1').textContent} — Les Archives du direct`;
}

// Textes fixes de index.html, puis page courante, dans la langue choisie.
const picker = document.getElementById('lang');
const themeButton = document.getElementById('theme');
function translate(code) {
  setLanguage(code);
  picker.value = document.documentElement.lang = lang;
  for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = t(node.dataset.i18n);
  for (const node of document.querySelectorAll('[data-i18n-label]')) node.ariaLabel = t(node.dataset.i18nLabel);
  if (errors.length) {
    const box = document.getElementById('errors');
    box.hidden = false;
    box.textContent = `${t('fix')} ${errors.join(' | ')}`;
  }
  route();
}
picker.onchange = () => { prefs.set('lang', picker.value); translate(picker.value); };

function showTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.textContent = dark ? '☀' : '☾';
  themeButton.ariaPressed = String(dark);
}
themeButton.onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  prefs.set('theme', next);
  showTheme();
};

addEventListener('hashchange', () => { route(); scrollTo(0, 0); page.focus({ preventScroll: true }); });
// Simple raccourci : la protection est la clé GitHub, pas la discrétion du bouton.
document.getElementById('admin-link').hidden = !(prefs.get('github') || ['localhost', '127.0.0.1'].includes(location.hostname));
showTheme();
translate(prefs.get('lang') || navigator.language.slice(0, 2));
