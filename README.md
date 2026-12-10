# Présidentielle 2027, enfin claire

Guide non partisan de l'élection présidentielle française de 2027, écrit simplement, avec une veille d'actualité mise à jour chaque matin.

Site : https://camillegasch-web.github.io/presidentielle-2027/

## Rubriques
- **L'essentiel** : comment marche l'élection, les camps en une phrase, l'âge de départ à la retraite proposé par chaque candidat, l'état de la course, les prochaines dates.
- **Les camps** : de l'extrême gauche aux souverainistes : l'idée, les conséquences concrètes, ce qu'en disent partisans et critiques, les mesures sourcées de chaque candidat.
- **Ce qui changerait** : les grandes mesures une par une : comment elles seraient mises en place (décret, loi, budget, référendum, Constitution, Europe), ce qu'elles changeraient au quotidien, pourquoi elles font débat.
- **Les grandes questions** : comparaison des candidats sur 9 thèmes.
- **Écouter & regarder**, **L'actu**, **Mon carnet**, **Lexique & calendrier**, **Baromètre médiatique**, **Méthode**.

## Fonctionnement
- `docs/` est publié tel quel par GitHub Pages.
- `docs/data/guide.js` et `docs/data/mesures.js` sont **rédigés à la main** à partir de la presse nationale (France 24, franceinfo, LCP, Public Sénat, Ouest-France…) et des sites officiels, chaque mesure avec sa source. À mettre à jour quand les programmes évoluent (date en tête de fichier).
- `scripts/update_presidentielles.py` collecte chaque jour (Google News RSS, flux de médias, podcasts via iTunes, chaînes YouTube) et écrit `docs/data/news`, `mentions` et `media` (`.json` et `.js`). Seuls le titre, le lien, le média et la date sont conservés.
- `scripts/test_presidentielles.py` vérifie hors ligne les règles de classement.
- `.github/workflows/veille-quotidienne.yml` lance tests, collecte et publication chaque matin (7h15 UTC), et à chaque modification du site.

## Limites
Aucune consigne de vote. Le classement automatique de l'actualité se base sur les titres et peut se tromper. Les réseaux sociaux ne sont pas collectés.
