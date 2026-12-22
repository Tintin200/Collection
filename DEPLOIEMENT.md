# Mettre le site en ligne (GitHub + Netlify)

## 1. Envoyer le site sur GitHub
1. Créer un compte sur https://github.com puis un dépôt **privé** vide (sans README).
2. Dans un terminal ouvert dans ce dossier, en remplaçant COMPTE/DEPOT :

       git init -b main
       git add .
       git status          (vérifier : ni Excel, ni _ancien)
       git commit -m "Mise en ligne"
       git remote add origin https://github.com/COMPTE/DEPOT.git
       git push -u origin main

## 2. Héberger
1. Sur https://app.netlify.com : « Add new project » puis « Import an existing project » puis GitHub.
2. N'autoriser que ce dépôt. Laisser « Build command » vide et « Publish directory » vide (racine).
3. Déployer : l'adresse du site s'affiche.

## 3. Créer la clé d'administration
1. GitHub : Settings, Developer settings, Personal access tokens, **Fine-grained tokens**, Generate new token.
2. Repository access : **Only select repositories**, ce dépôt uniquement.
3. Permissions, Repository : **Contents = Read and write**. Rien d'autre.
4. Choisir une date d'expiration, générer, copier la clé (elle ne s'affiche qu'une fois).

## 4. Se connecter
Ouvrir `https://VOTRE-SITE/site/admin.html`, saisir `COMPTE/DEPOT`, la branche `main` et la clé.
Le bouton « Admin » apparaît alors sur l'accueil, dans ce navigateur uniquement.

## À retenir
- Ne jamais saisir la clé sur un ordinateur partagé. En cas de doute, la révoquer sur GitHub et en créer une autre.
- Après un ajout fait en ligne, lancer `git pull` avant de travailler sur la copie locale.
- Après un ajout fait avec `Admin.cmd` : `git add .`, `git commit -m "Ajouts"`, `git push`.
