// Chargé avant l'affichage pour éviter un flash clair en mode sombre.
const prefs = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* stockage bloqué : le choix vaut pour la visite */ } },
};
document.documentElement.dataset.theme = prefs.get('theme')
  || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
