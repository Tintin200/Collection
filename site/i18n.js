// Textes de l'interface et traduction des données. data.js reste en français : c'est la source.
const LOCALES = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES' };
let lang = 'fr';
const setLanguage = code => { lang = Object.hasOwn(LOCALES, code) ? code : 'fr'; };

const UI = {
  fr: {
    search: 'Recherche', home: 'Accueil', mainNav: 'Navigation principale', language: 'Langue', darkMode: 'Mode sombre', close: 'Fermer', zoomed: 'Capture agrandie',
    footerBig: 'Revoir, c’est\nencore du direct.', footerSmall: 'Collection personnelle d’enregistrements — football, Formule 1, baseball.',
    heroStart: 'Chaque match a ', heroEm: 'une histoire.', heroCount: n => `${n} rencontres et courses enregistrées, à retrouver en quelques secondes.`,
    competitions: 'Les compétitions', see: 'Voir le rayon', random: 'Au hasard de la collection',
    footballLabel: 'Football', footballTitle: 'Des soirées qu’on rejoue', footballText: 'Coupes du monde, Euros, soirées européennes et clasicos, gardés avec leur chaîne d’origine.',
    f1Label: 'Formule 1', f1Title: 'Des courses jusqu’au drapeau', f1Text: 'Les Grands Prix qui se décident sur un freinage, une averse ou un arrêt aux stands.',
    baseballLabel: 'Baseball', baseballTitle: 'Des manches sans chrono', baseballText: 'Pas de temps mort imposé : la patience d’un lanceur, puis un coup de batte.',
    season: 'Saison', all: 'Tout', records: n => `${n} enregistrement${n > 1 ? 's' : ''}`, none: 'Aucun enregistrement ne correspond.',
    showResult: 'Afficher le résultat', previous: '← Précédent', next: 'Suivant →', others: 'Autres rencontres',
    soon: 'Capture à venir', capture: (n, title) => `Capture ${n} : ${title}`, enlarge: n => `Agrandir la capture ${n}`,
    placeholder: 'Équipe, compétition, chaîne, année…', searchIntro: 'Une équipe, une année, une chaîne : tapez, les résultats suivent.',
    notFound: 'Introuvable', notFoundText: 'Cette page n’existe pas.', backHome: 'Retour à l’accueil', fix: 'Lignes à corriger dans data.js :',
  },
  en: {
    search: 'Search', home: 'Home', mainNav: 'Main navigation', language: 'Language', darkMode: 'Dark mode', close: 'Close', zoomed: 'Enlarged screenshot',
    footerBig: 'Watching again\nis still live.', footerSmall: 'A personal collection of recordings — football, Formula 1, baseball.',
    heroStart: 'Every match has ', heroEm: 'a story.', heroCount: n => `${n} recorded matches and races, found in a few seconds.`,
    competitions: 'Competitions', see: 'Browse the shelf', random: 'Random picks from the collection',
    footballLabel: 'Football', footballTitle: 'Nights worth replaying', footballText: 'World Cups, Euros, European nights and clasicos, kept with their original broadcaster.',
    f1Label: 'Formula 1', f1Title: 'Races to the flag', f1Text: 'Grands Prix decided by a braking point, a downpour or a pit stop.',
    baseballLabel: 'Baseball', baseballTitle: 'Innings with no clock', baseballText: 'No forced stoppage: a pitcher’s patience, then one swing of the bat.',
    season: 'Season', all: 'All', records: n => `${n} recording${n > 1 ? 's' : ''}`, none: 'No recording matches.',
    showResult: 'Show the result', previous: '← Previous', next: 'Next →', others: 'Other matches',
    soon: 'Screenshot coming soon', capture: (n, title) => `Screenshot ${n}: ${title}`, enlarge: n => `Enlarge screenshot ${n}`,
    placeholder: 'Team, competition, channel, year…', searchIntro: 'A team, a year, a channel: start typing and results follow.',
    notFound: 'Not found', notFoundText: 'This page does not exist.', backHome: 'Back to home', fix: 'Lines to fix in data.js:',
  },
  es: {
    search: 'Buscar', home: 'Inicio', mainNav: 'Navegación principal', language: 'Idioma', darkMode: 'Modo oscuro', close: 'Cerrar', zoomed: 'Captura ampliada',
    footerBig: 'Volver a verlo\nsigue siendo directo.', footerSmall: 'Colección personal de grabaciones: fútbol, Fórmula 1 y béisbol.',
    heroStart: 'Cada partido tiene ', heroEm: 'una historia.', heroCount: n => `${n} partidos y carreras grabados, para encontrarlos en segundos.`,
    competitions: 'Las competiciones', see: 'Ver la sección', random: 'Al azar de la colección',
    footballLabel: 'Fútbol', footballTitle: 'Noches para repetir', footballText: 'Mundiales, Eurocopas, noches europeas y clásicos, con su cadena original.',
    f1Label: 'Fórmula 1', f1Title: 'Carreras hasta la bandera', f1Text: 'Grandes Premios que se deciden en una frenada, un chaparrón o una parada en boxes.',
    baseballLabel: 'Béisbol', baseballTitle: 'Entradas sin reloj', baseballText: 'Sin cronómetro: la paciencia de un lanzador y luego un batazo.',
    season: 'Temporada', all: 'Todo', records: n => `${n} grabaci${n > 1 ? 'ones' : 'ón'}`, none: 'Ninguna grabación coincide.',
    showResult: 'Mostrar el resultado', previous: '← Anterior', next: 'Siguiente →', others: 'Otros partidos',
    soon: 'Captura próximamente', capture: (n, title) => `Captura ${n}: ${title}`, enlarge: n => `Ampliar la captura ${n}`,
    placeholder: 'Equipo, competición, cadena, año…', searchIntro: 'Un equipo, un año, una cadena: escribe y aparecen los resultados.',
    notFound: 'No encontrado', notFoundText: 'Esta página no existe.', backHome: 'Volver al inicio', fix: 'Líneas que corregir en data.js:',
  },
};
const t = (key, ...args) => typeof UI[lang][key] === 'function' ? UI[lang][key](...args) : UI[lang][key];

// Données : texte de data.js → [anglais, espagnol]. Un nom absent (clubs, chaînes) reste tel quel.
const WORDS = {
  'Afrique du Sud': ['South Africa', 'Sudáfrica'], 'Algérie': ['Algeria', 'Argelia'], 'Allemagne': ['Germany', 'Alemania'], 'Angleterre': ['England', 'Inglaterra'],
  'Arabie Saoudite': ['Saudi Arabia', 'Arabia Saudí'], 'Argentine': ['Argentina', 'Argentina'], 'Autriche': ['Austria', 'Austria'], 'Bahrein': ['Bahrain', 'Baréin'],
  'Belgique': ['Belgium', 'Bélgica'], 'Brésil': ['Brazil', 'Brasil'], 'Bulgarie': ['Bulgaria', 'Bulgaria'], 'Cameroun': ['Cameroon', 'Camerún'], 'Cap Vert': ['Cape Verde', 'Cabo Verde'],
  'Comores': ['Comoros', 'Comoras'], 'Corée du Sud': ['South Korea', 'Corea del Sur'], 'Croatie': ['Croatia', 'Croacia'], 'Curacao': ['Curaçao', 'Curazao'], 'Danemark': ['Denmark', 'Dinamarca'],
  'Egypte': ['Egypt', 'Egipto'], 'Emirats Arabes Unis': ['United Arab Emirates', 'Emiratos Árabes Unidos'], 'Equateur': ['Ecuador', 'Ecuador'], 'Espagne': ['Spain', 'España'],
  'France': ['France', 'Francia'], 'Grèce': ['Greece', 'Grecia'], 'Géorgie': ['Georgia', 'Georgia'], 'Haiti': ['Haiti', 'Haití'], 'Irak': ['Iraq', 'Irak'], 'Irlande': ['Ireland', 'Irlanda'],
  'Italie': ['Italy', 'Italia'], 'Jamaique': ['Jamaica', 'Jamaica'], 'Japon': ['Japan', 'Japón'], 'Jordanie': ['Jordan', 'Jordania'], 'Koweit': ['Kuwait', 'Kuwait'], 'Maroc': ['Morocco', 'Marruecos'],
  'Mexique': ['Mexico', 'México'], 'Nicaragua': ['Nicaragua', 'Nicaragua'], 'Oman': ['Oman', 'Omán'], 'Palestine': ['Palestine', 'Palestina'], 'Pays Bas': ['Netherlands', 'Países Bajos'],
  'Pays-Bas': ['Netherlands', 'Países Bajos'], 'Pologne': ['Poland', 'Polonia'], 'Roumanie': ['Romania', 'Rumanía'], 'Russie': ['Russia', 'Rusia'], 'République Tchèque': ['Czech Republic', 'República Checa'],
  'Serbie': ['Serbia', 'Serbia'], 'Slovaquie': ['Slovakia', 'Eslovaquia'], 'Slovénie': ['Slovenia', 'Eslovenia'], 'Soudan': ['Sudan', 'Sudán'], 'Suisse': ['Switzerland', 'Suiza'],
  'Suède': ['Sweden', 'Suecia'], 'Syria': ['Syria', 'Siria'], 'Syrie': ['Syria', 'Siria'], 'Sénégal': ['Senegal', 'Senegal'], 'Tunisia': ['Tunisia', 'Túnez'], 'Turquie': ['Turkey', 'Turquía'],
  'FC Barcelone': ['FC Barcelona', 'FC Barcelona'], 'Fc Barcelone': ['FC Barcelona', 'FC Barcelona'], 'Atletico de Madrid': ['Atletico Madrid', 'Atlético de Madrid'],
  'Ukraine': ['Ukraine', 'Ucrania'], 'Gérone': ['Girona', 'Girona'], 'Qatar': ['Qatar', 'Catar'],
  'Finlande': ['Finland', 'Finlandia'], 'Hongrie': ['Hungary', 'Hungría'], 'Islande': ['Iceland', 'Islandia'], 'Zambie': ['Zambia', 'Zambia'],
  'AEK Athènes': ['AEK Athens', 'AEK Atenas'], 'APOEL Nicosie': ['APOEL Nicosia', 'APOEL Nicosia'], 'Bologne': ['Bologna', 'Bolonia'], 'Parme': ['Parma', 'Parma'], 'Rapid Vienne': ['Rapid Vienna', 'Rapid de Viena'],
  'Steaua Bucarest': ['Steaua Bucharest', 'Steaua de Bucarest'], 'Valence': ['Valencia', 'Valencia'], 'Vérone': ['Verona', 'Verona'],
  'Multiplex (37e journée)': ['Multi-match broadcast (matchday 37)', 'Multipartido (jornada 37)'], 'Multiplex (1re journée)': ['Multi-match broadcast (matchday 1)', 'Multipartido (jornada 1)'],
  'Coupe d\'Afrique des Nations': ['Africa Cup of Nations', 'Copa África'], 'Euro Féminin': ['Women\'s Euro', 'Eurocopa Femenina'], 'Ligue des Champions Féminine': ['Women\'s Champions League', 'Liga de Campeones Femenina'],
  'Coupe UEFA': ['UEFA Cup', 'Copa de la UEFA'], 'Coupe des Coupes': ['Cup Winners\' Cup', 'Recopa de Europa'],
  'Cérémonie d\'Ouverture': ['Opening Ceremony', 'Ceremonia inaugural'],
  'Coupe du Monde': ['World Cup', 'Mundial'], 'Euro': ['Euro', 'Eurocopa'], 'Ligue des Champions': ['Champions League', 'Liga de Campeones'],
  'Europa League': ['Europa League', 'Liga Europa'], 'Europa Conference League': ['Europa Conference League', 'Liga Conferencia'], 'Friendly': ['Friendly', 'Amistoso'], 'Arab Cup': ['Arab Cup', 'Copa Árabe'],
  'Qualifiers South American WC': ['World Cup Qualifiers, South America', 'Clasificación Mundial, Sudamérica'], 'Qualifiers African WC': ['World Cup Qualifiers, Africa', 'Clasificación Mundial, África'],
  'Concacaf Qualifiers WC': ['World Cup Qualifiers, Concacaf', 'Clasificación Mundial, Concacaf'], 'Championnat du monde': ['World Championship', 'Campeonato del mundo'],
  'Grand Prix d\'Europe (Donington)': ['European Grand Prix (Donington)', 'Gran Premio de Europa (Donington)'], 'Grand Prix de Monaco': ['Monaco Grand Prix', 'Gran Premio de Mónaco'],
  'Grand Prix du Brésil': ['Brazilian Grand Prix', 'Gran Premio de Brasil'], 'Grand Prix du Canada': ['Canadian Grand Prix', 'Gran Premio de Canadá'],
  'Grand Prix d\'Italie': ['Italian Grand Prix', 'Gran Premio de Italia'], 'Grand Prix d\'Abou Dabi': ['Abu Dhabi Grand Prix', 'Gran Premio de Abu Dabi'],
  'Multi-Langue': ['Multi-language', 'Multiidioma'], 'Après Match Inclus': ['Post-match included', 'Incluye pospartido'], 'Français + Sound Stadium': ['French + stadium sound', 'Francés + sonido ambiente'],
  'Commence à partir de la 2ème minute de Jeu': ['Starts from the 2nd minute', 'Empieza en el minuto 2'], 'Commence à partir de la 7ème minute de Jeu': ['Starts from the 7th minute', 'Empieza en el minuto 7'],
  'Commence à la 25ème Minutes': ['Starts at the 25th minute', 'Empieza en el minuto 25'], 'Manque la deuxième mi-temps': ['Second half missing', 'Falta la segunda parte'],
  'Manque les 10 dernières minutes': ['Last 10 minutes missing', 'Faltan los últimos 10 minutos'], 'Manque les 20 dernières minutes': ['Last 20 minutes missing', 'Faltan los últimos 20 minutos'],
  'Manque les Prolongations + Penalty': ['Extra time and penalties missing', 'Faltan la prórroga y los penaltis'],
  'Manque la première mi-temps': ['First half missing', 'Falta la primera parte'], 'Coupe des Clubs Champions': ['European Cup', 'Copa de Europa'],
  'Rediffusion coupée en première mi-temps': ['Rerun, cut off in the first half', 'Redifusión cortada en la primera parte'],
  'Quelques Glitchs sur l\'Enregistrement': ['A few glitches in the recording', 'Algunos fallos en la grabación'], 'Beaucoup de Glitchs sur l\'Enregistrement': ['Many glitches in the recording', 'Muchos fallos en la grabación'],
};
const word = text => lang !== 'fr' && Object.hasOwn(WORDS, text) ? WORDS[text][lang === 'en' ? 0 : 1] : text;

const trTitle = title => title.split(' – ').map(word).join(' – ');
function trCompetition(text) {
  const [, name, year = '', game] = text.match(/^(.*?)( \d{4})?(?:, match (\d+))?$/);
  return word(name) + year + (game ? `, ${{ fr: 'match', en: 'game', es: 'partido' }[lang]} ${game}` : '');
}
const trNote = note => note.split(' · ').map(part => {
  const size = part.match(/^([\d,]+) (Go|Mo)$/);
  if (!size || lang === 'fr') return word(part);
  return `${lang === 'en' ? size[1].replace(',', '.') : size[1]} ${size[2] === 'Go' ? 'GB' : 'MB'}`;
}).join(' · ');
const trResult = result => lang === 'fr' ? result
  : result.replace(/^Vainqueur : /, lang === 'en' ? 'Winner: ' : 'Ganador: ').replace('t.a.b.', lang === 'en' ? 'pens' : 'pen.').replace('a.p.', lang === 'en' ? 'aet' : 'pró.');

if (typeof module !== 'undefined') module.exports = { UI, WORDS, setLanguage, trTitle, trCompetition, trNote, trResult };
