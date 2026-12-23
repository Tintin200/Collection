# Les Archives du direct

Le catalogue de ma collection d'enregistrements de matchs : football, Formule 1 et baseball.

- Site : https://collectiontintin200.vercel.app
- Tableau de bord : https://collectiontintin200.vercel.app/site/admin.html
- Dépôt : https://github.com/Tintin200/Collection (branche `main`)

## Aperçu

<!-- Pour ajouter une capture : enregistrer l'image dans docs/ sous le nom indiqué, puis remplacer
     « capture à venir » par ![Texte court](docs/nom-du-fichier.png). -->

| Écran | Capture |
|---|---|
| Accueil | _capture à venir_ (`docs/accueil.png`) |
| Une compétition et ses éditions | _capture à venir_ (`docs/competition.png`) |
| Fiche d'un match | _capture à venir_ (`docs/match.png`) |
| Tableau de bord : ajout d'un match | _capture à venir_ (`docs/admin-ajout.png`) |
| Tableau de bord : modification d'un match | _capture à venir_ (`docs/admin-modification.png`) |

## Comment ça marche

```
Tableau de bord en ligne ──commit──▶ GitHub (Tintin200/Collection) ──▶ Vercel republie ──▶ site à jour
```

Le site n'a pas de base de données : toute la collection tient dans `site/data.js`, à raison d'une ligne par match. Quand j'enregistre quelque chose dans le tableau de bord en ligne, il crée lui-même un commit dans le dépôt GitHub. Vercel voit ce commit et republie le site. Le changement est visible en une à deux minutes (Ctrl+F5 pour recharger). Je n'ai aucun commit à faire moi-même.

## Le tableau de bord

| Section | Ce qu'elle fait |
|---|---|
| Ajouter une rencontre | Sport, compétition, date ou saison, affiche, chaîne, taille, résultat, remarques, et jusqu'à 4 captures. |
| Logo de la compétition | Rien à faire : à l'ajout d'un match, si la compétition n'a pas de logo, il est cherché sur Wikipédia et sert ensuite à tous ses matchs. |
| Modifier une rencontre | Je choisis un match : ses informations se remplissent, je corrige et j'enregistre. Si la date ou l'affiche change, ses captures sont déplacées avec lui. |
| Ajouter des captures | Remplace les captures d'un match existant. |

Formats d'image acceptés : JPG, PNG et WebP.

Le tableau de bord refuse, avec un message et sans rien enregistrer :
- les caractères `;`, `` ` ``, `\` et `${` (ils casseraient `data.js`) ;
- une date mal écrite (formats acceptés : `2026`, `2025-2026` ou `2026-06-14`) ;
- une modification qui changerait l'identifiant d'un autre match, ou une ligne présente en double dans `data.js` ;
- un logo pour une compétition qui en a déjà un.

Après un enregistrement, je recharge la page avant de modifier à nouveau le même match.

## La clé d'accès

Pour se connecter, le tableau de bord demande le dépôt (`Tintin200/Collection`), la branche (`main`) et une clé GitHub :

1. Je la crée sur https://github.com/settings/personal-access-tokens/new (jeton « Fine-grained »).
2. Repository access : **Only select repositories**, puis **Tintin200/Collection**. La section des permissions du dépôt n'apparaît qu'une fois le dépôt choisi.
3. Permissions : **Contents → Read and write** (avec la nouvelle présentation, via « Add permissions »). Rien d'autre.
4. Je copie la clé `github_pat_…` tout de suite : elle ne s'affiche qu'une fois.

La clé reste enregistrée dans ce navigateur uniquement. Je ne la saisis jamais sur un ordinateur partagé. En cas de doute, je la supprime sur GitHub et j'en crée une autre.

## Hébergement Vercel

Le projet Vercel **collection_tintin200** doit être relié à **Tintin200/Collection** (Vercel → projet → Settings → Git), avec la branche de production `main`. Framework : Other, aucune commande de build, dossier de sortie : la racine.

Pour vérifier : chaque enregistrement fait depuis le tableau de bord doit faire apparaître une ligne « Ajout : … » ou « Modification : … » dans l'onglet **Deployments** de Vercel.

## Travailler sur l'ordinateur

- `Admin.cmd` ouvre un tableau de bord local qui écrit **seulement sur le disque**. Ce que j'y fais n'apparaît en ligne qu'après `git add .`, `git commit` et `git push`. En temps normal, j'utilise le tableau de bord en ligne.
- Avant de travailler sur la copie locale, je récupère d'abord les ajouts faits en ligne : `git pull`.
- `node site/test.js` vérifie les données et les règles du tableau de bord. Il doit afficher `OK`.
- Le reste du fonctionnement du site (format de `data.js`, captures, langues, logos) est décrit dans [site/README.md](site/README.md).
- Le `.gitignore` n'envoie sur GitHub que le site. L'Excel et les brouillons restent sur l'ordinateur. Un nouveau fichier à la racine doit y être ajouté pour être publié.

## Problèmes déjà rencontrés

| Symptôme | Cause | Solution |
|---|---|---|
| `git push` : `src refspec main does not match any` | Aucun commit dans le dépôt | Faire un premier commit, puis pousser. |
| Je ne trouve pas la clé d'accès | Elle n'existe pas tant que je ne l'ai pas créée | Voir « La clé d'accès ». |
| Pas de permission « Contents » sur GitHub | Aucun dépôt choisi, ou nouvelle présentation | Choisir le dépôt, puis « Add permissions ». |
| Un match ajouté n'apparaît pas sur le site | Vercel était relié à un autre dépôt (`collection_tintin200`) | Relier Vercel à `Tintin200/Collection`, puis lancer une publication de `main`. |
| Un match ajouté n'apparaît pas en local | L'ajout en ligne est dans GitHub, pas sur le disque | `git pull`. |

## Ce qui a été fait

- Mise en ligne du dépôt sur GitHub, sans aucune mention d'assistant dans les commits.
- Vercel relié au bon dépôt : les ajouts faits en ligne se publient tout seuls.
- Tableau de bord : modification d'un match existant, avec déplacement de ses captures.
- Tableau de bord : logo cherché tout seul pour chaque nouvelle compétition, affiché automatiquement sur le site.
- Tests ajoutés pour la modification, les logos et la publication sur GitHub (`node site/test.js`).

## À faire

- Envoyer sur GitHub les nouveautés du tableau de bord (modification des matchs, logos) et ce README. Avant cela, le tableau de bord en ligne ne les a pas.
- Mettre à jour `DEPLOIEMENT.md`, qui décrit encore Netlify au lieu de Vercel.
- Le dépôt est public. Si je le veux privé : GitHub → Settings → Change visibility (Vercel fonctionne aussi avec un dépôt privé).
- Ce qui n'est pas encore possible : remplacer un logo existant, ou en ajouter un depuis « Modifier une rencontre ».
- Après la publication de `main`, je pourrai supprimer le dépôt `Tintin200/collection_tintin200`, devenu inutile.
