# Présidentielle 2027, enfin claire

Guide non partisan de l'élection présidentielle française de 2027, écrit simplement, avec une veille d'actualité mise à jour chaque matin.

Site : https://camillegasch-web.github.io/presidentielle-2027/

## Rubriques
Cinq onglets, pensés comme les questions qu'on se pose :
- **Accueil** : « Que voulez-vous savoir ? ». Une recherche (un nom, un sujet, un mot : « Attal », « retraite », « 49.3 »), **l'info politique de la semaine** expliquée (ce qui s'est passé, pourquoi ça compte), **la mesure de la semaine** (une proposition expliquée à fond : comment l'appliquer, ce qui peut bloquer, le débat, et ce que proposent les autres), et des entrées par question.
- **Les candidats** : les principaux (au moins ~2 % dans les sondages ou présentés par un grand parti) et toutes les autres candidatures annoncées, avec leur statut ; une fiche par candidat, et « Les camps politiques » (les forces en présence, la carte des camps, puis chaque camp en détail). Chaque fiche : chaque grande mesure dit ce qu'elle changerait pour vous ; en un clic, le détail : difficulté à l'appliquer, étapes, ce qui peut bloquer, effets concrets, arguments pour et contre.
- **Qui veut quoi ?** : une question à la fois (retraite, salaires, immigration…), avec la réponse de chaque candidat en une phrase, regroupés de la gauche à la droite (`docs/data/apercu.js`) ; aussi un sujet en détail, ou deux candidats face à face.
- **L'actu de la campagne** : l'info de la semaine et les autres faits marquants, où en est la course (sondages, alliances, prochaines dates), les interviews, l'actu, les podcasts.
- **Comprendre l'élection** : gauche et droite, le vote, les pouvoirs du président, le calendrier, le lexique, où s'informer.

Partout, les sigles et mots techniques (RN, LFI, primaire, 49.3, CSG…) sont soulignés en pointillé : on les touche pour avoir l'explication.

Et aussi **Mon carnet** (en haut à droite), le **Baromètre médiatique** et la **Méthode** (en bas de page).

## Fonctionnement
- `docs/` est publié tel quel par GitHub Pages.
- `docs/data/guide.js` (dont `WEEK` : l'info et la mesure de la semaine, mises à jour chaque lundi), `fiches.js`, `apercu.js` et `mesures.js` sont **rédigés à la main** à partir de la presse nationale (France 24, franceinfo, LCP, Public Sénat, Ouest-France…) et des sites officiels, chaque mesure avec sa source. À mettre à jour quand les programmes évoluent (date en tête de fichier).
- `scripts/update_presidentielles.py` collecte chaque jour (Google News RSS, flux de médias, podcasts via iTunes, chaînes YouTube) et écrit `docs/data/news`, `mentions` et `media` (`.json` et `.js`). Seuls le titre, le lien, le média et la date sont conservés.
- `scripts/test_presidentielles.py` vérifie hors ligne les règles de classement.
- `.github/workflows/veille-quotidienne.yml` lance tests, collecte et publication chaque matin (7h15 UTC), et à chaque modification du site.

## Limites
Aucune consigne de vote. Le classement automatique de l'actualité se base sur les titres et peut se tromper. Les réseaux sociaux ne sont pas collectés.
