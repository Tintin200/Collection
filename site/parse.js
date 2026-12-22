// Transforme le texte de data.js en objets ; les lignes invalides sont signalées, jamais ignorées en silence.
function parseCollection(collection) {
  const items = [], errors = [], seen = {};
  for (const [sport, text] of Object.entries(collection)) {
    for (const line of text.split('\n').map(l => l.trim()).filter(Boolean)) {
      const [date, competition, title, result, ...note] = line.split(';').map(s => s.trim());
      const d = new Date(date);
      // date exacte, ou seulement l'année / la saison (2024, 2024-2025).
      const validDate = /^\d{4}(-\d{4})?$/.test(date)
        || (/^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(d) && d.toISOString().startsWith(date));
      if (!validDate || !competition || !title) errors.push(`${sport} : ${line}`);
      else {
        // id = nom du dossier de captures ; suffixe -2, -3… si même date et même affiche.
        const base = `${date}-${slug(title)}`;
        const n = seen[base] = (seen[base] || 0) + 1;
        const family = familyOf(competition);
        // Édition : l'année du nom (« Euro 2008 »), sinon la saison.
        const edition = competition.split(',')[0].match(/\d{4}$/)?.[0] || (date.length === 10 ? date.slice(0, 4) : date);
        items.push({ id: n > 1 ? `${base}-${n}` : base, sport, date, year: +date.slice(0, 4), season: date.length === 10 ? date.slice(0, 4) : date, competition, family, edition, title, result: result || '', note: note.join(' ; '), line });
      }
    }
  }
  items.sort((a, b) => b.date.localeCompare(a.date));
  return { items, errors };
}

// Recherche sans accents ni majuscules.
const normalize = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const slug = text => normalize(text).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// « Ligue des Champions, finale » et « Euro 2008 » → « Ligue des Champions », « Euro ».
const familyOf = competition => competition.split(',')[0].replace(/\s+\d{4}$/, '');

if (typeof module !== 'undefined') module.exports = { parseCollection, normalize, slug, familyOf };
