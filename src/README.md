# A propos de ce projet

J’ai lancé ce projet parce que j’ai besoin d’un portfolio pour ma rentrée à Piktura. L’idée, c’est aussi d’avoir un CV en ligne et de pouvoir répertorier mes projets. Le but principal, c’est surtout de mettre en avant mes réalisations et mon parcours à travers la partie portfolio et projets.

## Les fonctionnalitées

### Portfolio

Les projets sont stockés dans un fichier JSON avec toutes leurs infos, y compris les chemins vers les images. Ça permet de les charger facilement et de les trier en fonction du type de projet (3D, Pixel art...), d'afficher correctement les images ainsi que de voir plus de détails

### Projets avec API GitHub

Avec l'API de github, permet de récupérer la liste des projets (repositories) et afficher les infos de ces derniers (nom, description, date, etc.), voir les collaborateurs associés et il est possible de trier en fonction des languages utliser dans les projets.

### Page de contact

Une page dédiée pour que les visiteurs puissent envoyer des mails directement via un formulaire.

## Les difficultées

- Récupérer les infos via GitHub : Surtout pour obtenir la liste des collaborateurs sur un projet, car l’API GitHub nécessite une authentification et peut avoir des limitations.
    - Lire la documentation m'a aidé a comprendre comment récupérer les collaborateurs

- Afficher les images en grand : Gérer un affichage en plein écran du portfolio.
    - Créer un component qui s'active et se ferme grace à un v-model et emit

- Faire le tri avec les tags : Mettre en place un système efficace pour filtrer les projets selon plusieurs tags.
    - Les tags apparaissait plusieurs fois, si deux projets avaient de HTML, il y avait deux HTML, j'ai du séparer la création de la liste des tags

- Rechargement des pages et chargement des données : Les données de l'API et du JSON disparaissaient après un rafraichissement de la page.
    - Il fallait recharger tout les projets puis choisir celui que l'on voulais dans portolioItem/ProjetView, puis utliser un computed

## Installation  du projet

1. **Dézipper le projet** dans le dossier de votre choix.  
2. **Installer Node.js** si ce n'est pas déjà fait 
3. Ouvrir un terminal dans le dossier du projet et exécuter pour les dépendances :  
   ```npm install```
4. Executer ```npm run dev```

