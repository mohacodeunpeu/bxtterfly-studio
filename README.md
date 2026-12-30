# BXTTERFLY Studio

L’atelier indépendant d’Amine Ben Mansour à Paris. Sur la table, la caméra ouvre trois projets, le clavier prépare un brief et la lampe change la lumière. Sur mobile, déplacer le décor au doigt ou utiliser les liens directs.

![Atelier](screenshots/atelier1440.png)

[Visiter le studio](https://bxtterfly-studio-2027.netlify.app/) · [Voir les réalisations](https://bxtterfly-studio-2027.netlify.app/#projets) · [Préparer un brief](https://bxtterfly-studio-2027.netlify.app/#lab)

## Lancement

HTML, CSS, SVG et JavaScript natif. Aucun outil de compilation. Avec Python 3, depuis la racine du dépôt, lancer `python -m http.server 4280 --bind 127.0.0.1 --directory site` puis ouvrir [l’atelier](http://127.0.0.1:4280/).

Les pages sont en français et en anglais. Le laboratoire prépare un fichier local avec des règles par type de prestation. Aucune saisie ne part sur le réseau. Les prises de rendez-vous passent par l’agenda public du studio.

## Vérification

Installer Playwright Python et Chromium dans un environnement de test. Lancer `python qa.py http://127.0.0.1:4280/`. Les captures sont produites dans `checks/`. Les tests parcourent six formats, les commandes tactiles, trois projets et les exports.

Publier uniquement `site/` sur un hébergement statique. Le décor est une image originale générée pour ce projet. Le papillon et les illustrations des études de cas sont dessinés en SVG.

<img width="300" src="screenshots/atelier390.png" alt="Atelier tactile"> <img width="300" src="screenshots/case390.png" alt="Étude de cas sur mobile">

