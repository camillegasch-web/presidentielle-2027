# Présidentielle 2027, enfin claire

Guide non partisan de l'élection présidentielle française de 2027, écrit simplement, avec une veille d'actualité mise à jour chaque matin.

Site : https://camillegasch-web.github.io/presidentielle-2027/

## Rubriques
Cinq onglets, chacun découpé en sous-onglets courts :
- **Le guide** (page d'accueil) : un parcours en 6 étapes courtes pour partir de zéro : comment on vote, gauche et droite, les forces en présence, les candidats sur une ligne, qui veut quoi, à vous de jouer. Chaque étape finit par un encadré « À retenir » ; la progression est gardée dans le navigateur. Le paysage politique détaillé (camps, carte) s'ouvre depuis le guide.
- **Les candidats** : une fiche par candidat ; sous-onglets « Où en est la course », « À venir », « Se faire son avis ». Chaque fiche : chaque grande mesure dit ce qu'elle changerait pour vous ; en un clic, le détail : difficulté à l'appliquer (selon le chemin juridique), étapes, ce qui peut bloquer, effets concrets, arguments pour et contre.
- **Comparer** : « En un coup d'œil » (tableau des principaux candidats sur 8 grandes questions, une réponse courte et sourcée par case, `docs/data/apercu.js`), « Sujet par sujet », ou deux candidats côte à côte.
- **Actu & interviews** : les candidats en interview, l'actu de la semaine, les podcasts et émissions conseillés.
- **Comprendre l'élection** : le vote, les pouvoirs du président, le calendrier, le lexique, où s'informer.

Et aussi **Mon carnet** (en haut à droite), le **Baromètre médiatique** et la **Méthode** (en bas de page).

## Fonctionnement
- `docs/` est publié tel quel par GitHub Pages.
- `docs/data/guide.js` et `docs/data/mesures.js` sont **rédigés à la main** à partir de la presse nationale (France 24, franceinfo, LCP, Public Sénat, Ouest-France…) et des sites officiels, chaque mesure avec sa source. À mettre à jour quand les programmes évoluent (date en tête de fichier).
- `scripts/update_presidentielles.py` collecte chaque jour (Google News RSS, flux de médias, podcasts via iTunes, chaînes YouTube) et écrit `docs/data/news`, `mentions` et `media` (`.json` et `.js`). Seuls le titre, le lien, le média et la date sont conservés.
- `scripts/test_presidentielles.py` vérifie hors ligne les règles de classement.
- `.github/workflows/veille-quotidienne.yml` lance tests, collecte et publication chaque matin (7h15 UTC), et à chaque modification du site.

## Limites
Aucune consigne de vote. Le classement automatique de l'actualité se base sur les titres et peut se tromper. Les réseaux sociaux ne sont pas collectés.
