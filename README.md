# La Cité des Ombres

Un mini-jeu web de progression et de personnalisation dans un univers urbain mystérieux. Cette première version fonctionne sans serveur et sauvegarde la progression dans le stockage local du navigateur.

## Fonctionnalités

- Personnage personnalisable : nom, tenue, coiffure et aura.
- Quêtes quotidiennes avec récompenses en XP, pièces et réputation.
- Progression par niveaux avec bonus de pièces à chaque niveau gagné.
- Petite boutique avec objets à débloquer.
- Sauvegarde automatique dans `localStorage`.
- Interface responsive pour ordinateur et mobile.

## Lancer le jeu en local

Aucune installation n'est nécessaire : ouvre simplement `index.html` dans ton navigateur.

Pour un serveur local, tu peux aussi lancer :

```bash
python -m http.server 8000
```

Puis ouvre http://localhost:8000.

## Publier sur GitHub Pages

1. Crée un nouveau dépôt GitHub, par exemple `la-cite-des-ombres`.
2. Ajoute les fichiers `index.html`, `style.css`, `app.js` et `README.md` à la racine du dépôt.
3. Dans GitHub, ouvre **Settings → Pages**.
4. Dans **Build and deployment**, choisis **Deploy from a branch**.
5. Sélectionne la branche `main` et le dossier `/ (root)`, puis sauvegarde.
6. Après quelques instants, GitHub affichera l'adresse publique du jeu dans la section Pages.

## Réinitialiser sa partie

Dans la console du navigateur, exécute :

```js
localStorage.removeItem('cite-des-ombres-save-v1');
location.reload();
```

## À savoir

C'est un prototype front-end : la sauvegarde est liée au navigateur et à l'appareil utilisés. Il n'y a pas encore de compte joueur, de synchronisation entre appareils, de multijoueur ni de classement en ligne. Les quêtes quotidiennes se renouvellent selon la date locale de l'appareil.
