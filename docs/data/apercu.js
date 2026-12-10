/* « Qui veut quoi, en un coup d'œil » : une réponse très courte par candidat et par grande question.
   Chaque case résume une position de guide.js (même source). null = rien de précis dans nos sources.
   Mettre à jour en même temps que guide.js. */
window.PRESI_APERCU = {
  updated: "2026-12-10",
  QUESTIONS: [
    {id:"retraite", theme:"retraites", q:"À quel âge partir à la retraite ?"},
    {id:"salaire", theme:"salaires", q:"Comment augmenter les salaires ?"},
    {id:"immigration", theme:"immigration", q:"Que faire de l'immigration ?"},
    {id:"energie", theme:"ecologie", q:"Quelle énergie ?"},
    {id:"budget", theme:"finances", q:"Impôts et dépenses publiques"},
    {id:"securite", theme:"securite", q:"Sécurité et justice"},
    {id:"ecole", theme:"ecole", q:"École"},
    {id:"institutions", theme:"institutions", q:"Changer les institutions ?"},
  ],
  CELLS: {
    melenchon: {
      retraite:["60 ans (après 40 ans de cotisation)",["lfi_lcp"]],
      salaire:["SMIC à 1 700 € nets ; salaires indexés sur les prix",["lfi_lcp"]],
      immigration:["Régularisations ; droit du sol rétabli partout",["e1_lfi"]],
      energie:["Sortie du nucléaire ; planification écologique",["lfi_ps"]],
      budget:["Retour de l'ISF ; plus d'impôts pour les plus riches",["lfi_of"]],
      securite:["Démanteler les BAC ; désarmer les polices municipales",["e1_lfi"]],
      ecole:["École gratuite (cantine, transports)",["lfi_of"]],
      institutions:["VIe République",["lfi_f24"]]},
    roussel: {
      retraite:["60 ans",["pcf_f24"]],
      salaire:["SMIC à 2 200 € bruts ; salaires indexés sur les prix",["pcf_f24"]],
      immigration:null,
      energie:["Relance du nucléaire ; nationaliser TotalEnergies",["pcf_f24"]],
      budget:["+80 milliards € de recettes (ISF, fin de la « flat tax »)",["pcf_f24"]],
      securite:["60 000 policiers et gendarmes de proximité",["pcf_police"]],
      ecole:["90 000 enseignants en plus",["pcf_f24"]],
      institutions:null},
    tondelier: {
      retraite:["62 ans ; 60 ans pour les métiers pénibles",["retraites_cmp"]],
      salaire:["SMIC à 2 000 € bruts",["tond_mif"]],
      immigration:null,
      energie:["Sortir des énergies fossiles ; nucléaire « pas d'avenir »",["eco_f24","of_nucleaire"]],
      budget:null,
      securite:null,
      ecole:["19 élèves par classe d'ici 2032",["ecole_ps"]],
      institutions:["« République écologique », moins de pouvoir présidentiel",["eco_f24"]]},
    glucksmann: {
      retraite:["Pas d'âge « totem » : durée de cotisation et pénibilité",["retraites_cmp"]],
      salaire:["+80 à 150 € nets/mois via une baisse de la CSG",["ps_meeting"]],
      immigration:["Régulariser 250 000 à 300 000 travailleurs ; convention citoyenne",["ps_immig"]],
      energie:["200 milliards € pour l'écologie",["ps_200"]],
      budget:["Taxer les très grands héritages et patrimoines",["ps_meeting"]],
      securite:["Police présente en continu dans les quartiers",["glu_narco"]],
      ecole:["Profs +10 à 25 % ; remplacer Parcoursup",["ps_meeting","ecole_ps"]],
      institutions:["Proportionnelle ; fin du 49.3",["ps_prop"]]},
    attal: {
      retraite:["Plus d'âge légal : décote si tôt, surcote si tard",["attal_ret"]],
      salaire:["Baisser les cotisations pour augmenter le net",["ps_salaires"]],
      immigration:["Moins d'immigration, choisie selon le travail (quotas)",["attal_imm"]],
      energie:["Nucléaire et renouvelables",["attal_eco"]],
      budget:["Budget à l'équilibre en dix ans",["attal_fp"]],
      securite:["Comparution immédiate pour les mineurs",["attal_mineurs"]],
      ecole:["Certificat d'études en 6e ; profs +200 à 500 €",["attal_ecole"]],
      institutions:["Plus de pouvoir aux régions et aux villes",["attal_const"]]},
    villepin: {
      retraite:["Retraite à points, âge au choix ; référendum en 2028",["vil_258"]],
      salaire:null,
      immigration:null,
      energie:["Objectif de neutralité carbone",["vil_jeunes"]],
      budget:["Supprimer toutes les niches fiscales et neuf impôts ; déficit sous 3 % en 2031",["vil_fisc","vil_258"]],
      securite:null,
      ecole:null,
      institutions:["Référendums réguliers ; vote à 16 ans",["vil_258","vil_jeunes"]],
    },
    riner: {
      retraite:["Garder la répartition, avec la pénibilité ; un peu de capitalisation possible",["rin_prog"]],
      salaire:["Plus de net en baissant les charges sociales",["rin_prog"]],
      immigration:null, energie:null, budget:null, securite:null, ecole:null, institutions:null,
    },
    philippe: {
      retraite:["65 ans, avec une part de capitalisation",["phil_lcp"]],
      salaire:["Fin des 35 heures",["phil_lcp"]],
      immigration:["Divisée par deux en cinq ans",["phil_f24"]],
      energie:null,
      budget:["Baisse massive des dépenses ; 250 000 postes publics en moins",["phil_lcp","phil_projet"]],
      securite:["« État d'urgence narcotrafic » ; 30 000 places de prison",["phil_hdv","phil_f24"]],
      ecole:["Profs +20 % ; écoles plus autonomes",["phil_lcp"]],
      institutions:["Référendum pour une « règle d'or » budgétaire",["phil_verite"]]},
    retailleau: {
      retraite:["63 ans minimum, taux plein à 65 ans",["ret_63"]],
      salaire:null,
      immigration:["Plafonds migratoires inscrits dans la Constitution",["ret_const"]],
      energie:null,
      budget:["197 milliards € d'économies d'ici 2032",["ret_197"]],
      securite:["Peines appliquées sans aménagement ; 40 000 places de prison",["ret_ia"]],
      ecole:["Examen d'entrée en 6e ; notes chiffrées",["ret_ecole"]],
      institutions:["Nouvelle Constitution par référendum",["ret_const"]]},
    lisnard: {
      retraite:["65 ans et 45 ans de cotisation",["lis_f24"]],
      salaire:["Forte baisse des cotisations salariales",["lis_sal"]],
      immigration:["100 000 entrées par an ; fin de l'AME",["lis_imm","lis_f24"]],
      energie:["Priorité au nucléaire",["lis_f24"]],
      budget:["200 à 300 milliards € d'économies",["lis_f24"]],
      securite:["Détenus transférés dans des prisons à l'étranger",["lis_imm"]],
      ecole:["Chèque-éducation à la place de la carte scolaire",["lis_of"]],
      institutions:["Régions et départements remplacés par des « provinces »",["lis_f24"]]},
    "le-pen": {
      retraite:["60 à 62 ans selon le début de carrière",["rn_retraites"]],
      salaire:["Moins de TVA sur l'énergie ; +10 % de salaire exonéré",["rn_eco","ps_salaires"]],
      immigration:["Fin du droit du sol à Mayotte et en Guyane",["rn_om"]],
      energie:["Nucléaire ; contre l'éolien",["rn_energie"]],
      budget:["Déficit divisé par deux",["rn_eco"]],
      securite:["Peines minimales ; majorité pénale à 16 ans",["rn_congres"]],
      ecole:["Retour des séries au bac ; « récit national »",["ecole_ps"]],
      institutions:null},
    zemmour: {
      retraite:["64 puis 65 ans ; vers la capitalisation",["zem_ret"]],
      salaire:["Supprimer la CSG sur les salaires",["zem_fisc"]],
      immigration:["« Remigration » de deux millions de personnes ; référendum",["zem_e1"]],
      energie:["Nucléaire : 14 EPR d'ici 2045",["zem_e1"]],
      budget:["Moins d'impôts (CSG, IFI) financés par des économies",["zem_fisc"]],
      securite:null,
      ecole:["Fin du collège unique",["ecole_ps"]],
      institutions:null},
  },
  /* Le détail de chaque case, en deux phrases, à partir des positions sourcées de guide.js et mesures.js (mêmes sources que la case). */
  DETAILS: {
   "melenchon": {
    "retraite": "Il veut annuler la réforme de 2023, revenir d'abord à 62 ans, puis permettre de partir à 60 ans avec une retraite complète après 40 ans de cotisation. Quelqu'un qui a commencé à travailler à 20 ans pourrait partir à 60 ans ; après de longues études, il faudrait toujours réunir ces 40 années.",
    "salaire": "Le salaire minimum passerait à 1 700 € nets par mois pour un temps plein, par décret dès la victoire, soit environ 250 € de plus. Les salaires suivraient ensuite automatiquement la hausse des prix, et le point d'indice des fonctionnaires augmenterait de 10 %.",
    "immigration": "Les sans-papiers seraient régularisés, et tout enfant né en France pourrait de nouveau devenir français grâce au droit du sol, y compris à Mayotte. L'aide médicale d'État serait étendue et les centres de rétention fermés.",
    "energie": "La « planification écologique » est en tête de son programme : l'État organiserait, secteur par secteur, la baisse des émissions de gaz à effet de serre. La France sortirait du nucléaire ; il propose aussi une « conscription citoyenne écologique » de 9 mois, payée au SMIC.",
    "budget": "L'impôt sur la fortune (ISF), remplacé en 2018 par un impôt sur la seule fortune immobilière, serait rétabli avec un volet climatique, et une taxe de 2 % viserait les multimillionnaires (taxe « Zucman »). L'impôt sur le revenu aurait 14 tranches, pour faire davantage payer les plus hauts revenus.",
    "securite": "Les brigades anticriminalité (BAC), des unités de police en civil, seraient démantelées et les polices municipales désarmées. Il refuse d'élargir la présomption de légitime défense des policiers.",
    "ecole": "L'école deviendrait entièrement gratuite pour les familles, y compris la cantine et les transports scolaires. Il prévoit aussi des crèches publiques.",
    "institutions": "Une assemblée élue écrirait une nouvelle Constitution, qui serait ensuite soumise à référendum. Le projet vise à réduire les pouvoirs du président au profit du Parlement et des citoyens."
   },
   "roussel": {
    "social": "Il veut recruter 500 000 fonctionnaires, dont 90 000 enseignants, pour renforcer les services publics partout sur le territoire. Le calendrier et le financement ne sont pas détaillés dans nos sources.",
    "retraite": "Il veut ramener l'âge légal à 60 ans, avec une retraite complète, sans décote. Ce départ plus tôt serait financé par des cotisations ou d'autres recettes en hausse.",
    "salaire": "Le salaire minimum passerait à 2 200 € bruts par mois, soit près de 400 € bruts de plus, et les salaires suivraient automatiquement les prix. Il propose aussi +5 % pour les salaires et pensions sous 2 500 € nets, et un blocage du prix des carburants.",
    "energie": "Il veut relancer massivement le nucléaire, en complément des énergies renouvelables. Le groupe TotalEnergies passerait sous le contrôle de l'État, pour peser sur les prix de l'énergie et des carburants.",
    "budget": "Il veut 80 milliards d'euros de recettes publiques en plus chaque année. Cela passerait notamment par le retour de l'ISF et la fin de la « flat tax », le taux unique d'environ 30 % sur les revenus du capital.",
    "securite": "Il veut recruter 60 000 policiers, gendarmes et douaniers « de proximité », présents au quotidien sur le terrain. Il propose aussi d'interdire les lanceurs de balles de défense (LBD) et refuse que les polices municipales remplacent la police nationale.",
    "ecole": "Il propose de recruter 90 000 enseignants supplémentaires. Le calendrier et le coût ne sont pas encore précisés dans nos sources."
   },
   "tondelier": {
    "social": "Elle veut ouvrir 2 000 centres de santé d'ici 2030 pour faciliter l'accès aux soins. Dans ces centres, les soignants sont salariés et pratiquent en général le tiers payant, sans dépassement d'honoraires.",
    "retraite": "Elle veut revenir sur la réforme de 2023, avec un départ à 62 ans en général. Ceux qui ont un métier pénible ou ont commencé à travailler avant 20 ans pourraient partir dès 60 ans.",
    "salaire": "Le salaire minimum passerait à 2 000 € bruts par mois dès 2027, soit environ 7 % de plus. Les aides publiques aux entreprises seraient accordées seulement en échange de hausses de salaires.",
    "energie": "Elle propose un plan pour sortir du pétrole, du gaz et du charbon, et pour adapter les territoires aux canicules et aux sécheresses. Sur le nucléaire, elle rejoint LFI : ce n'est « pas une solution d'avenir » selon elle.",
    "ecole": "Les classes passeraient à 19 élèves au maximum d'ici 2032, et à 12 en éducation prioritaire. Les enseignants seraient augmentés de 15 % en cinq ans.",
    "institutions": "Elle veut une « première République écologique et citoyenne » qui mette fin au « présidentialisme », c'est-à-dire à la concentration du pouvoir entre les mains du président. Le Parlement et les citoyens (conventions, consultations) auraient plus de place."
   },
   "glucksmann": {
    "retraite": "Il ne veut pas faire de l'âge de départ « le totem absolu » : il mettrait l'accent sur la durée de cotisation et la pénibilité des métiers. Son programme complet, annoncé pour janvier 2027, doit préciser ces règles.",
    "salaire": "Les salariés gagnant moins de 4 000 € toucheraient 80 à 150 € nets de plus par mois dès septembre 2027, grâce à une baisse de la CSG, un prélèvement sur le salaire qui finance la Sécurité sociale. L'employeur ne paierait pas plus ; il évoque aussi un SMIC à 1 700 € nets.",
    "immigration": "Il propose de régulariser 250 000 à 300 000 travailleurs sans papiers et de confier la question à une convention citoyenne tirée au sort. Il veut aussi contrôler l'immigration irrégulière et faire appliquer les obligations de quitter le territoire (OQTF).",
    "energie": "Il prévoit 200 milliards d'euros d'investissements dans la transition écologique (rénovation des logements, transports, énergie), lancés dès les « 100 premiers jours ». La « République écologique » serait inscrite à l'article 1er de la Constitution.",
    "budget": "Les très grands héritages seraient davantage taxés, et les patrimoines de plus de 100 millions d'euros paieraient une contribution exceptionnelle de 5 %, une seule année. Pour la plupart des familles, rien ne changerait.",
    "securite": "Il veut une présence policière continue dans les quartiers touchés par le trafic de drogue. Il mise aussi sur la lutte contre le blanchiment de l'argent des trafiquants, y compris en cryptomonnaies.",
    "ecole": "Les enseignants seraient augmentés d'au moins 10 %, et jusqu'à 25 % en milieu de carrière, pour un coût estimé à 6 milliards d'euros. Il veut aussi remplacer Parcoursup, la plateforme d'admission dans l'enseignement supérieur.",
    "institutions": "Les députés seraient élus à la proportionnelle, puis l'Assemblée dissoute pour de nouvelles élections ; le 49.3, qui permet d'adopter un texte sans vote, serait supprimé. Une motion de censure devrait proposer en même temps un gouvernement de remplacement (censure « constructive »)."
   },
   "attal": {
    "retraite": "Il n'y aurait plus d'âge minimum : la pension dépendrait de la durée de cotisation, avec une décote si l'on part tôt et une surcote si l'on part tard. Une partie de la retraite viendrait d'une épargne placée (capitalisation).",
    "salaire": "Le salaire net augmenterait grâce à une baisse des cotisations prélevées sur la fiche de paie. Cette baisse serait compensée par une « TVA sociale » ou par des règles d'assurance chômage plus strictes, comme 12 mois d'indemnisation au maximum avant 50 ans.",
    "immigration": "Il veut une immigration plus faible, choisie surtout pour le travail : des quotas par secteur votés par le Parlement et un permis à points inspiré du Canada. Le regroupement familial serait durci.",
    "energie": "Il veut concilier écologie et économie en misant à la fois sur le nucléaire et sur les énergies renouvelables. Objectif affiché : produire en France les trois quarts de l'énergie consommée.",
    "budget": "Il vise un budget sans déficit en dix ans, notamment grâce à 100 000 départs volontaires de fonctionnaires et à une « impunité budgétaire zéro ». Il veut aussi revenir sur les hausses du coût du travail décidées depuis 2024.",
    "securite": "Les mineurs délinquants pourraient être jugés en comparution immédiate, c'est-à-dire très vite après les faits. L'« excuse de minorité », qui réduit la peine des mineurs, ne serait plus automatique.",
    "ecole": "Les élèves passeraient un certificat d'études à l'entrée en 6e, et le brevet deviendrait obligatoire pour aller en seconde. Les enseignants gagneraient 200 à 500 € nets de plus par mois, et les classes de primaire auraient moins de 20 élèves.",
    "institutions": "Il propose de réformer la Constitution pour « mieux partager le pouvoir », en donnant plus de décisions et de moyens aux régions et aux villes. Les services publics pourraient alors varier davantage d'une région à l'autre."
   },
   "philippe": {
    "social": "Il prévoit 4 millions de logements supplémentaires en dix ans pour répondre à la crise du logement. Les moins de 35 ans ne paieraient plus de « frais de notaire » (surtout des taxes) pour acheter leur logement.",
    "retraite": "L'âge de départ passerait à 65 ans. Une partie des cotisations serait placée en épargne, dont le rendement dépendrait des marchés financiers (capitalisation).",
    "salaire": "Il veut supprimer la durée légale de 35 heures : au-delà, les heures ne seraient plus forcément payées en heures supplémentaires, et les accords d'entreprise fixeraient davantage les règles. L'indemnisation chômage serait limitée à 12 mois pour les moins de 50 ans.",
    "immigration": "Il veut diviser par deux le nombre d'étrangers admis chaque année en France. Cela passerait par des conditions plus strictes pour obtenir un visa ou un titre de séjour.",
    "budget": "Il prévoit une baisse massive des dépenses publiques, avec 250 000 postes de fonctionnaires en moins et seulement deux départs sur trois remplacés. Le statut de fonctionnaire serait réservé aux missions régaliennes (police, justice, armée…) et aux enseignants ; objectif : un déficit sous 2,5 % en 2032.",
    "securite": "Il propose un « état d'urgence narcotrafic » (perquisitions administratives, reconnaissance faciale ciblée) et le retour des peines plancher, des peines minimales automatiques. Il prévoit aussi 30 000 places de prison en plus et la suspension du RSA pour les délinquants condamnés.",
    "ecole": "Les enseignants seraient payés 20 % de plus en moyenne sur le quinquennat. Les établissements auraient plus d'autonomie pour s'organiser.",
    "institutions": "Un référendum inscrirait dans la Constitution une « règle d'or » budgétaire, qui limite les déficits. Il prévoit aussi des « votations » chaque année et une vingtaine d'ordonnances (des mesures prises par le gouvernement avec l'accord du Parlement) après les législatives."
   },
   "villepin": {
    "retraite": "Il veut une retraite à points : chacun choisirait son âge de départ, et la pension dépendrait des points accumulés, avec une exigence d'équilibre des comptes. La réforme serait préparée avec des experts, les partenaires sociaux et une convention citoyenne, puis tranchée par référendum vers avril 2028.",
    "energie": "Il fixe un objectif de neutralité carbone : ne pas émettre plus de gaz à effet de serre que ce qui est absorbé. Les moyens (nucléaire, renouvelables) ne sont pas précisés dans nos sources.",
    "budget": "Il propose un « big bang » fiscal : supprimer toutes les niches fiscales et sociales (réductions et crédits d'impôt) et neuf grands impôts, avec une CSG entièrement refondue. Le déficit public repasserait sous 3 % du PIB d'ici 2031.",
    "institutions": "Des référendums seraient organisés régulièrement, chacun préparé pendant un an. Les jeunes pourraient voter dès 16 ans, ce qui demanderait de modifier la Constitution."
   },
   "riner": {
    "social": "Il veut mettre la santé au centre des priorités nationales, un volet préparé avec l'ancien ministre de la Santé François Braun. Les mesures précises ne sont pas encore publiées.",
    "retraite": "Il veut garder le système par répartition (les actifs paient les pensions des retraités), réformé selon la démographie et la pénibilité des métiers. Une petite part de capitalisation (épargne) n'est pas exclue ; son programme est encore en cours d'écriture.",
    "salaire": "Il veut augmenter le salaire net en baissant les charges sociales prélevées sur la fiche de paie, pour réduire l'écart entre brut et net. Comment compenser cette baisse n'est pas encore précisé dans nos sources."
   },
   "retailleau": {
    "retraite": "On pourrait partir à 63 ans au plus tôt, avec une décote de 7 % par année manquante, et avoir une retraite complète à 65 ans. Pour les jeunes actifs, 25 à 30 % de la retraite passerait par la capitalisation (épargne).",
    "immigration": "Un « bouclier constitutionnel » ferait primer la loi française sur le droit européen en matière d'immigration, avec un nombre maximum d'entrées fixé chaque année. Devenir français demanderait une condition d'« assimilation » renforcée ; le tout serait soumis à référendum dès la rentrée 2027.",
    "budget": "Il prévoit 197 milliards d'euros d'économies d'ici 2032, dont le non-remplacement de 400 000 fonctionnaires partant à la retraite. Il compte aussi sur l'intelligence artificielle pour économiser 300 000 postes.",
    "securite": "Il veut supprimer le juge de l'application des peines, qui peut aujourd'hui aménager une peine (bracelet électronique, semi-liberté) : les peines seraient plus souvent faites en entier. Il prévoit 40 000 places de prison et un référendum sur la politique pénale.",
    "ecole": "Les élèves passeraient un examen à l'entrée en 6e, les notes chiffrées reviendraient et 1 000 établissements publics deviendraient « libres » de s'organiser. Les enseignants gagneraient environ 300 € nets de plus en milieu de carrière et 135 € en début.",
    "institutions": "Il veut réviser la Constitution par référendum dès la rentrée 2027, et permettre des référendums sur tous les sujets de loi. Des juristes y voient un affaiblissement de la protection des droits fondamentaux."
   },
   "lisnard": {
    "social": "Il veut mettre l'assurance maladie en concurrence, sur le modèle néerlandais où chacun choisit son assureur dans un cadre réglementé ; ses opposants y voient une privatisation, ce qu'il conteste. Il veut aussi supprimer les quotas de logements sociaux imposés aux communes par la loi SRU.",
    "retraite": "L'âge de départ passerait à 65 ans, avec 45 ans de cotisation pour une retraite complète. Une part d'épargne retraite (capitalisation) deviendrait obligatoire.",
    "salaire": "Il veut baisser fortement les cotisations prélevées sur le salaire, notamment la CSG, pour que le net se rapproche du brut. À salaire brut égal, le salarié toucherait donc plus.",
    "immigration": "Les entrées légales d'étrangers seraient ramenées à 100 000 par an, avec un référendum sur le sujet. L'aide médicale d'État (AME), qui prend en charge les soins des sans-papiers, serait supprimée et les aides non contributives aux étrangers restreintes.",
    "energie": "Il donne la priorité au nucléaire pour produire l'électricité. Le détail (nombre de réacteurs, place des renouvelables) n'est pas précisé dans nos sources.",
    "budget": "Il veut baisser la dépense publique de 200 à 300 milliards d'euros sur le quinquennat, dont 80 milliards dès la première année. Cela supposerait 400 000 à 500 000 postes publics en moins.",
    "securite": "Des détenus seraient transférés dans des prisons de pays voisins, en échange d'une compensation financière. Des établissements disciplinaires accueilleraient les jeunes délinquants.",
    "ecole": "La carte scolaire, qui fixe l'établissement selon l'adresse, serait supprimée : les familles recevraient un « chèque-éducation » pour choisir leur école. Les nouveaux enseignants seraient recrutés sous contrat.",
    "institutions": "Les départements et les régions seraient supprimés et remplacés par des « provinces ». C'est une réorganisation complète des collectivités locales."
   },
   "le-pen": {
    "retraite": "On pourrait partir entre 60 et 62 ans selon l'âge auquel on a commencé à travailler, avec une décote plus forte pour les carrières incomplètes. Une partie des cotisations serait placée dans une épargne obligatoire (capitalisation) ; Jordan Bardella a toutefois évoqué la fin de l'âge légal.",
    "salaire": "La TVA baisserait sur l'électricité, le gaz et les carburants, ce qui réduirait les factures et le prix à la pompe si la baisse est répercutée. Les employeurs seraient incités à augmenter les salaires de 10 %, ces hausses étant exonérées de cotisations ; Jordan Bardella évoque aussi 100 produits de base sans TVA.",
    "immigration": "Un enfant né à Mayotte ou en Guyane de parents étrangers ne pourrait plus devenir français grâce à sa naissance sur place. La « priorité nationale » et un référendum sur l'immigration, propositions historiques du RN, restent à confirmer dans le programme 2027.",
    "energie": "Elle donne la priorité au nucléaire et s'oppose aux éoliennes. Elle combat la stratégie énergétique du gouvernement, jugée trop favorable aux énergies renouvelables.",
    "budget": "Elle promet de « diviser par deux le déficit hérité d'Emmanuel Macron » d'ici la fin du quinquennat. Les économies précises ne sont pas détaillées dans nos sources.",
    "securite": "Des peines minimales obligatoires seraient instaurées, et les mineurs de 16 ans jugés comme des adultes. Les forces de l'ordre bénéficieraient d'une présomption de légitime défense.",
    "ecole": "Le bac retrouverait ses séries et Parcoursup serait réformé. Une carte de France et une frise du « récit national » seraient affichées dans les classes."
   },
   "zemmour": {
    "retraite": "Il veut passer peu à peu, sur 20 à 30 ans, de la répartition (les actifs paient les pensions) à la capitalisation (chacun épargne pour sa propre retraite). L'âge de départ serait porté à 64 puis 65 ans à partir de 2032.",
    "salaire": "Il veut supprimer la CSG prélevée sur les revenus du travail, ce qui augmenterait le salaire net, de l'ordre de 10 % selon lui. Le coût, environ 90 milliards d'euros par an, serait financé par des économies de dépenses publiques.",
    "immigration": "Il prévoit la « remigration » de deux millions d'étrangers en cinq ans, dont ceux au chômage depuis plus de six mois. Les Français seraient consultés par référendum sur l'immigration.",
    "energie": "Il veut construire six nouveaux réacteurs nucléaires EPR d'ici 2035 et quatorze d'ici 2045. Les EPR sont des réacteurs de nouvelle génération, comme celui de Flamanville.",
    "budget": "Il veut supprimer la CSG sur les revenus du travail (environ 90 milliards d'euros) et l'impôt sur la fortune immobilière (IFI). Ces baisses seraient financées par des économies de dépenses publiques.",
    "ecole": "Il veut mettre fin au collège unique, où tous les élèves suivent le même parcours jusqu'en 3e. Les élèves pourraient être orientés vers la voie professionnelle dès la 4e."
   }
  },
  /* L'introduction de chaque question : de quoi parle-t-on, aujourd'hui, ce qui divise, l'éventail des réponses (reprend les cases ci-dessus), les mots du lexique. */
  INTROS: {
   "retraite": {
    "quoi": "Le montant de votre pension et l'âge auquel vous pouvez partir dépendent de deux règles : l'âge légal (l'âge minimum de départ) et la durée de cotisation nécessaire pour toucher une retraite complète. Le système est financé surtout par les cotisations des actifs : quand il y a moins d'actifs pour plus de retraités, il faut soit cotiser plus, soit partir plus tard, soit baisser les pensions.",
    "auj": [
     "Le système est « par répartition » : les cotisations des actifs paient les pensions des retraités d'aujourd'hui.",
     "La réforme de 2023 a porté progressivement l'âge légal de 62 à 64 ans, selon l'année de naissance.",
     "Pour une retraite complète, il faut en général 43 ans de cotisation pour les personnes nées à partir de 1965."
    ],
    "div": [
     "Partir plus tôt et le financer par plus de prélèvements, ou partir plus tard pour équilibrer le système ?",
     "Ajouter une part de capitalisation (une épargne placée sur les marchés), ou rester en répartition ?",
     "Garder un âge légal unique, ou raisonner en durée de cotisation et en pénibilité ?"
    ],
    "ev": "De 60 ans (Jean-Luc Mélenchon, Fabien Roussel) à 65 ans (Édouard Philippe, David Lisnard, et Éric Zemmour à partir de 2032), en passant par 62 ans (Marine Tondelier), 60 à 62 ans selon l'âge de début de carrière (Marine Le Pen) ou 63 ans au minimum (Bruno Retailleau). D'autres veulent supprimer l'âge légal (Gabriel Attal) ou passer à la retraite à points (Dominique de Villepin).",
    "mots": [
     "Répartition et capitalisation",
     "Âge légal et durée de cotisation",
     "Décote et surcote",
     "Retraite à points",
     "Pénibilité"
    ]
   },
   "salaire": {
    "quoi": "Ce que vous touchez chaque mois, c'est le salaire brut fixé par l'employeur, moins les cotisations et la CSG prélevées sur la fiche de paie. Pour augmenter le pouvoir d'achat, on peut donc agir sur trois leviers : le salaire lui-même (le SMIC, les négociations), les prélèvements, ou les prix (TVA, énergie).",
    "auj": [
     "Le SMIC est d'environ 1 450 € nets par mois pour un temps plein début 2026 ; il est revalorisé au moins chaque 1er janvier selon l'inflation.",
     "Entre le brut et le net, un peu plus d'un cinquième du salaire part en cotisations et en CSG pour financer la Sécurité sociale.",
     "Le gouvernement peut augmenter le SMIC par décret, sans vote du Parlement."
    ],
    "div": [
     "Augmenter le SMIC par décision publique, ou laisser les entreprises augmenter les salaires en baissant leurs charges ?",
     "Baisser la CSG ou les cotisations : qui compense le manque à gagner pour la Sécurité sociale ?",
     "Baisser la TVA sur certains produits, ou garder cette recette ?"
    ],
    "ev": "D'un côté, une forte hausse du SMIC (1 700 € nets pour Jean-Luc Mélenchon, 2 200 € bruts pour Fabien Roussel, 2 000 € bruts pour Marine Tondelier) et des salaires qui suivent les prix. De l'autre, plus de salaire net grâce à moins de prélèvements : baisse de la CSG (Raphaël Glucksmann, Éric Zemmour) ou des cotisations (Gabriel Attal, David Lisnard, Teddy Riner). Marine Le Pen mise surtout sur la baisse de la TVA sur l'énergie, et Édouard Philippe propose de supprimer les 35 heures.",
    "mots": [
     "SMIC, brut et net",
     "Cotisations sociales",
     "CSG",
     "TVA sociale",
     "Indexation",
     "35 heures"
    ]
   },
   "immigration": {
    "quoi": "La question porte sur le nombre d'étrangers admis chaque année, les conditions pour rester (titre de séjour, regroupement familial, asile), le sort des personnes sans papiers et l'accès à la nationalité. Une partie des règles dépend du droit européen et des conventions internationales, ce qui limite ce qu'un président peut changer seul.",
    "auj": [
     "Plus de 300 000 premiers titres de séjour ont été délivrés chaque année ces dernières années, surtout pour les études, la famille et le travail.",
     "Une minorité seulement des obligations de quitter le territoire (OQTF) est exécutée.",
     "Naître en France ne rend pas automatiquement français : le droit du sol s'applique à la majorité, sous conditions."
    ],
    "div": [
     "Régulariser une partie des sans-papiers qui travaillent, ou réduire fortement les entrées ?",
     "Faire primer la loi française sur le droit européen, par la Constitution ou par référendum ?",
     "Restreindre les aides aux étrangers (AME, prestations), ou les maintenir ?"
    ],
    "ev": "D'un côté, la régularisation des sans-papiers (Jean-Luc Mélenchon ; 250 000 à 300 000 travailleurs pour Raphaël Glucksmann). Au centre, une immigration réduite et choisie selon le travail (Gabriel Attal, Édouard Philippe). À droite, des plafonds migratoires et la fin de l'AME (Bruno Retailleau, David Lisnard). À l'extrême droite, la fin du droit du sol à Mayotte et en Guyane (Marine Le Pen), jusqu'à la « remigration » de deux millions de personnes (Éric Zemmour).",
    "mots": [
     "Titre de séjour",
     "Régularisation",
     "OQTF",
     "Droit du sol",
     "AME",
     "Regroupement familial",
     "Remigration"
    ]
   },
   "energie": {
    "quoi": "Il s'agit de choisir comment produire l'électricité et l'énergie du pays (nucléaire, renouvelables, gaz et pétrole importés) et à quel rythme réduire les émissions de gaz à effet de serre. Ces choix engagent pour des décennies : construire un réacteur nucléaire prend souvent plus de dix ans.",
    "auj": [
     "Le nucléaire produit environ deux tiers de l'électricité française.",
     "La France et l'Union européenne visent la neutralité carbone en 2050.",
     "Un programme de six nouveaux réacteurs EPR a été lancé en 2022."
    ],
    "div": [
     "Relancer le nucléaire, en sortir, ou combiner nucléaire et renouvelables ?",
     "Développer l'éolien et le solaire, ou freiner l'éolien ?",
     "Planifier et investir massivement par l'État, ou laisser plus de place au marché ?"
    ],
    "ev": "À gauche, sortie du nucléaire et des énergies fossiles (Jean-Luc Mélenchon, Marine Tondelier), mais relance du nucléaire chez Fabien Roussel, et 200 milliards d'investissements pour l'écologie chez Raphaël Glucksmann. Au centre, nucléaire et renouvelables (Gabriel Attal). À droite et à l'extrême droite, priorité au nucléaire et opposition à l'éolien (David Lisnard, Marine Le Pen), jusqu'à 14 nouveaux réacteurs d'ici 2045 (Éric Zemmour).",
    "mots": [
     "Nucléaire et EPR",
     "Énergies renouvelables",
     "PPE",
     "Neutralité carbone",
     "Planification écologique"
    ]
   },
   "budget": {
    "quoi": "Chaque année, l'État, la Sécurité sociale et les collectivités dépensent plus qu'ils ne perçoivent : c'est le déficit, qui s'ajoute à la dette. Pour financer leurs promesses ou réduire la dette, les candidats choisissent entre augmenter certains impôts, réduire des dépenses, ou accepter plus de déficit.",
    "auj": [
     "La dette publique dépasse 3 300 milliards d'euros, soit environ 115 % du PIB (2025).",
     "Les règles européennes demandent un déficit sous 3 % du PIB ; la France les dépasse depuis plusieurs années.",
     "Les impôts et cotisations représentent environ 43 % du PIB, l'un des niveaux les plus élevés d'Europe."
    ],
    "div": [
     "Taxer davantage les plus riches et les grandes entreprises, ou baisser les impôts ?",
     "Réduire fortement la dépense publique et le nombre de fonctionnaires, ou les maintenir ?",
     "Réduire vite le déficit, ou privilégier l'investissement ?"
    ],
    "ev": "À gauche, plus de recettes : retour de l'ISF et taxe sur les très grandes fortunes (Jean-Luc Mélenchon), 80 milliards de recettes en plus (Fabien Roussel), taxe sur les très grands héritages (Raphaël Glucksmann). Au centre et à droite, moins de dépenses : budget à l'équilibre en dix ans (Gabriel Attal), 250 000 postes publics en moins (Édouard Philippe), 197 milliards d'économies (Bruno Retailleau), jusqu'à 300 milliards (David Lisnard). À l'extrême droite, déficit divisé par deux (Marine Le Pen) ou suppression de la CSG sur les salaires financée par des économies (Éric Zemmour). Dominique de Villepin propose un « big bang » fiscal.",
    "mots": [
     "Déficit et dette",
     "Règle des 3 %",
     "ISF et IFI",
     "Niches fiscales",
     "Flat tax",
     "Prélèvements obligatoires"
    ]
   },
   "securite": {
    "quoi": "Police, gendarmerie, justice et prisons relèvent de l'État. Les propositions portent sur les moyens (policiers, places de prison), la sévérité des peines, la justice des mineurs et la lutte contre le trafic de drogue.",
    "auj": [
     "Un juge de l'application des peines peut aménager une peine (bracelet électronique, semi-liberté).",
     "Les mineurs sont jugés par une justice spécialisée et punis moins sévèrement ; le juge peut écarter cette atténuation pour les plus de 16 ans dans certains cas graves.",
     "Une loi de 2025 a créé un parquet national spécialisé contre le narcotrafic."
    ],
    "div": [
     "Plus de sévérité (peines minimales, prison), ou plus de prévention et de police de proximité ?",
     "Juger certains mineurs comme des adultes, ou garder une justice spécifique ?",
     "Encadrer davantage la police, ou élargir sa légitime défense ?"
    ],
    "ev": "À gauche, démanteler les BAC et désarmer les polices municipales (Jean-Luc Mélenchon), recruter 60 000 policiers de proximité (Fabien Roussel), une présence policière continue dans les quartiers (Raphaël Glucksmann). Au centre, la comparution immédiate pour les mineurs (Gabriel Attal), un « état d'urgence narcotrafic » et 30 000 places de prison (Édouard Philippe). À droite et à l'extrême droite, la suppression du juge de l'application des peines (Bruno Retailleau), des détenus transférés à l'étranger (David Lisnard), des peines minimales et la majorité pénale à 16 ans (Marine Le Pen).",
    "mots": [
     "Peines plancher",
     "Juge de l'application des peines",
     "Excuse de minorité",
     "Comparution immédiate",
     "Légitime défense",
     "Narcotrafic"
    ]
   },
   "ecole": {
    "quoi": "Le débat porte sur le niveau des élèves, le manque d'enseignants (salaires, attractivité du métier), l'organisation du collège et l'orientation vers le lycée et le supérieur.",
    "auj": [
     "Depuis 1975, tous les élèves suivent le même collège jusqu'en 3e : c'est le collège unique.",
     "Chaque enfant est affecté à une école publique selon son adresse : c'est la carte scolaire.",
     "Les lycéens candidatent dans l'enseignement supérieur via Parcoursup depuis 2018."
    ],
    "div": [
     "Plus d'examens et de sélection, ou plus de moyens et moins d'élèves par classe ?",
     "Garder le collège unique, ou orienter plus tôt vers la voie professionnelle ?",
     "Plus d'autonomie et de liberté de choix pour les familles, ou le même cadre partout ?"
    ],
    "ev": "À gauche, l'école gratuite (Jean-Luc Mélenchon), 90 000 enseignants en plus (Fabien Roussel), des classes de 19 élèves (Marine Tondelier), des profs augmentés de 10 à 25 % (Raphaël Glucksmann). Au centre et à droite, un examen à l'entrée en 6e (Gabriel Attal, Bruno Retailleau) et le brevet obligatoire pour aller au lycée (Gabriel Attal), des profs augmentés de 20 % et des écoles plus autonomes (Édouard Philippe), un chèque-éducation à la place de la carte scolaire (David Lisnard). À l'extrême droite, le retour des séries au bac (Marine Le Pen) et la fin du collège unique (Éric Zemmour).",
    "mots": [
     "Collège unique",
     "Carte scolaire",
     "Parcoursup",
     "Brevet"
    ]
   },
   "institutions": {
    "quoi": "La Constitution de 1958 donne beaucoup de pouvoir au président. Plusieurs candidats veulent changer les règles : plus de référendums, une autre façon d'élire les députés, plus de pouvoir aux collectivités, voire une nouvelle Constitution. C'est difficile : réviser la Constitution demande l'accord de l'Assemblée et du Sénat.",
    "auj": [
     "Les députés sont élus au scrutin majoritaire dans 577 circonscriptions.",
     "Le dernier référendum date de 2005.",
     "Le 49.3 permet au gouvernement de faire adopter un texte sans vote, sauf si une motion de censure le renverse."
    ],
    "div": [
     "Plus de référendums et de démocratie directe, ou un pouvoir exécutif fort ?",
     "La proportionnelle, pour des assemblées plus fidèles aux votes, au risque de coalitions plus fréquentes ?",
     "Quelle place pour le Conseil constitutionnel et le droit européen face à la volonté populaire ?"
    ],
    "ev": "Une nouvelle Constitution (VIe République) pour Jean-Luc Mélenchon, une « République écologique » moins présidentielle pour Marine Tondelier, la proportionnelle et la fin du 49.3 pour Raphaël Glucksmann ; plus de pouvoir aux collectivités pour Gabriel Attal, une « règle d'or » budgétaire votée par référendum pour Édouard Philippe ; des référendums élargis à tout le domaine de la loi pour Bruno Retailleau, des « provinces » à la place des régions et des départements pour David Lisnard ; des référendums réguliers et le vote à 16 ans pour Dominique de Villepin.",
    "mots": [
     "Constitution, Ve République",
     "VIe République",
     "Proportionnelle",
     "Référendum",
     "Révision de la Constitution",
     "49.3"
    ]
   },
   "social": {"quoi": "Ce sujet regroupe ce qui touche le quotidien : l'accès aux soins (médecins, hôpital, déserts médicaux), le logement (construction, loyers, logement social) et la présence des services publics près de chez soi. Une grande partie se joue dans le budget de la Sécurité sociale et avec les collectivités locales.", "auj": ["La santé et les retraites sont financées par le budget de la Sécurité sociale (PLFSS), voté chaque automne par le Parlement.", "Dans les grandes agglomérations, de nombreuses communes doivent compter au moins 20 à 25 % de logements sociaux (loi SRU), sous peine de pénalités.", "Les services publics de proximité dépendent à la fois de l'État et des collectivités (communes, départements, régions)."], "div": ["Plus de fonctionnaires et de services publics, ou plus d'efficacité et de concurrence ?", "Construire massivement : par l'État, par les communes, ou en assouplissant les règles ?", "Garder l'assurance maladie publique unique, ou l'ouvrir à la concurrence ?"], "ev": "À gauche, plus de services publics : 500 000 postes de fonctionnaires, dont 90 000 enseignants (Fabien Roussel), 2 000 centres de santé d'ici 2030 (Marine Tondelier). Au centre, 4 millions de logements en dix ans et plus de frais de notaire avant 35 ans (Édouard Philippe). À droite, la mise en concurrence de l'assurance maladie et la fin des quotas de logements sociaux (David Lisnard). Hors des grands blocs, Teddy Riner veut mettre la santé au centre des priorités.", "mots": ["Budget de l'État et de la Sécu (PLF, PLFSS)", "Collectivités territoriales", "AME", "Cotisations sociales"]}
  },
};
