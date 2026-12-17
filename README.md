# Présidentielle 2027

Guide non partisan de l'élection présidentielle française de 2027, écrit simplement, avec une veille d'actualité mise à jour chaque matin.

Site : https://camillegasch-web.github.io/presidentielle-2027/

## Rubriques
Cinq onglets, pensés comme les questions qu'on se pose (avec un fil d'Ariane en haut de chaque page) :
- **Accueil** : « Que voulez-vous savoir ? ». Une recherche (un nom, un sujet, un mot), le calendrier jusqu'au vote, **l'info et la mesure de la semaine**, et des entrées par question.
- **Les candidats** : les principaux, regroupés de la gauche à la droite (les candidats « hors des grands blocs » à part), et toutes les autres candidatures avec leur statut ; « Les camps politiques ». Chaque fiche : « L'essentiel pour vous » (écologie, pouvoir d'achat, économie, justice sociale, retraite avec âge, durée de cotisation et capitalisation, et ce qui changerait au quotidien ; données : `docs/data/essentiel.js`), photo libre de droits, parcours politique et frise, mesures clés développées (le raisonnement du candidat et, à côté, ce que lui opposent ses critiques ; difficulté, délai, qui décide, ce que ça change), toutes les propositions par thème, vidéos et interviews.
- **Qui veut quoi ?** : le tableau, une question à la fois, avec la réponse de chaque candidat en une ligne puis expliquée en deux phrases (`docs/data/apercu.js`) ; « Un sujet en détail » (de quoi parle-t-on, où en est-on aujourd'hui, ce qui divise, l'éventail des réponses, les mots à connaître, puis chaque candidat avec sa position expliquée, ses propositions et ses mesures détaillées) ; deux candidats face à face ; « Débattre » (pour chaque sujet : le cœur du désaccord, les arguments de chaque camp, les questions à poser, les chiffres et les pièges) ; « Combien ça coûte ? » (ce que chaque candidat annonce et qui paierait ; les chiffrages indépendants seront ajoutés à leur parution). Données : `docs/data/debat.js`.
- **L'actu de la campagne** : « Ce qui a changé » (le journal des candidatures, programmes, alliances et changements de position, aussi repris dans chaque fiche) ; cette semaine (info et mesure de la semaine), où en est la course, les interviews, l'actu, les podcasts.
- **Comprendre l'élection** : gauche et droite, le vote, les pouvoirs du président, le calendrier, le lexique (105 mots classés par thème), où s'informer.

Partout, les sigles et mots techniques sont soulignés en pointillé : on les touche pour avoir l'explication du lexique.

Et aussi **Mon carnet** (en haut à droite), le **Baromètre médiatique** et la **Méthode** (en bas de page).

## Fonctionnement
- `docs/` est publié tel quel par GitHub Pages.
- `docs/data/guide.js` (dont `WEEK` : l'info et la mesure de la semaine, mises à jour chaque lundi), `fiches.js`, `apercu.js` et `mesures.js` sont **rédigés à la main** à partir de la presse nationale (France 24, franceinfo, LCP, Public Sénat, Ouest-France…) et des sites officiels, chaque mesure avec sa source. À mettre à jour quand les programmes évoluent (date en tête de fichier).
- `scripts/fetch_photos.py` récupère une photo libre de droits par candidat (image principale de Wikipédia, hébergée sur Wikimedia Commons), avec l'auteur et la licence affichés sous la photo.
- `scripts/update_presidentielles.py` collecte chaque jour (Google News RSS, flux de médias, podcasts via iTunes, chaînes YouTube) et écrit `docs/data/news`, `mentions` et `media` (`.json` et `.js`). Seuls le titre, le lien, le média et la date sont conservés.
- `scripts/test_presidentielles.py` vérifie hors ligne les règles de classement.
- `.github/workflows/veille-quotidienne.yml` lance tests, collecte et publication chaque matin (7h15 UTC), et à chaque modification du site.

## Limites
Aucune consigne de vote. Le classement automatique de l'actualité se base sur les titres et peut se tromper. Les réseaux sociaux ne sont pas collectés.
