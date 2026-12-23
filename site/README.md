# Les Archives du direct

Ouvrir `index.html` dans un navigateur (les polices viennent de Google Fonts ; hors ligne, des polices système les remplacent).

- Ajouter une rencontre : une ligne dans `data.js` — `date ou saison;compétition;affiche;résultat;note`
- Captures : `node dossiers.js`, puis `1.jpg` à `4.jpg` dans `../captures/<rencontre>/`
- Photo d'accueil : `../captures/accueil.jpg`
- Langues (français, anglais, espagnol) : `i18n.js`. Un nouveau pays ou une nouvelle remarque s'ajoute à `WORDS`, sinon il reste en français.
- Tableau de bord : double-cliquer sur `../Admin.cmd` (ajout et modification de rencontres, captures). `data.js.bak` garde la version précédente.
- Logo d'une nouvelle compétition : cherché tout seul sur Wikipédia à l'ajout d'un match (premier résultat seulement). L'admin affiche le logo trouvé ; pour le corriger, remplacer le fichier dans `logos/` ou utiliser le champ « Logo ».
- Logos : images dans `logos/`, déclarées dans `logos.js` (clé = compétition, ou compétition-année). Sans logo, un dessin les remplace. Ce sont des marques de leurs propriétaires.
- Vérifier les données : `node test.js`
