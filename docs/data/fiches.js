/* Fiches candidats : version courte, pour débuter.
   « qui » : faits de parcours publics. « mesures » : [mesure en une ligne, ce que ça change pour vous, sources, id de la mesure détaillée dans mesures.js].
   Les mesures reprennent celles de guide.js (positions), avec les mêmes sources. */
window.PRESI_FICHES = {
  updated: "2026-12-10",
  PRINCIPAUX: ["melenchon","roussel","glucksmann","attal","philippe","retailleau","lisnard","le-pen","zemmour","villepin","riner"],
  COMPARE_DEFAUT: ["melenchon","le-pen"],
  COMPARE_NOTE: "Par défaut : les deux premiers des sondages au 10 décembre 2026. Choisissez qui vous voulez.",
  FICHES: {
    "melenchon": {
      qui: "Fondateur de La France insoumise, candidat pour la quatrième fois (3e en 2022, avec environ 22 %).",
      wiki: "Jean-Luc Mélenchon",
      bio: "Né en 1951 à Tanger, ancien professeur puis journaliste, Jean-Luc Mélenchon a fait la première partie de sa carrière au Parti socialiste : sénateur de l'Essonne, puis ministre de l'Enseignement professionnel dans le gouvernement de Lionel Jospin. Il quitte le PS en 2008 pour fonder le Parti de gauche, puis La France insoumise en 2016. Candidat en 2012, 2017 et 2022, il a manqué de peu le second tour en 2022, à un peu plus d'un point de Marine Le Pen.",
      parcours: [["1986", "Élu sénateur de l'Essonne (Parti socialiste)"], ["2000", "Ministre délégué à l'Enseignement professionnel (gouvernement Jospin)"], ["2008", "Quitte le PS et fonde le Parti de gauche"], ["2012", "Première candidature à la présidentielle : 11 %"], ["2016", "Fonde La France insoumise ; 19,6 % à la présidentielle de 2017"], ["2022", "Troisième au 1er tour, avec environ 22 %"]],
      videos: [["Premier invité des « Dossiers », la série d'entretiens de Gaspard G", "Gaspard G × TF1 Info", "2026-04-08", "Gaspard G Les dossiers Mélenchon", ["vid_gaspard"]]],
      mesures: [
        ["Retraite à 60 ans", "Partir à 60 ans avec une retraite complète, après 40 ans de cotisation.", ["lfi_lcp"], "lfi-retraite"],
        ["SMIC à 1 700 € nets", "Environ 250 € de plus par mois pour un salarié au SMIC.", ["lfi_lcp"], "lfi-smic"],
        ["Salaires alignés sur les prix", "Votre salaire augmenterait automatiquement avec l'inflation.", ["lfi_lcp"], "lfi-indexation"],
        ["Retour de l'ISF et taxe sur les très riches", "Rien ne change pour la plupart des gens ; plus d'impôts pour les grandes fortunes.", ["lfi_of"], "lfi-isf"],
        ["Une nouvelle Constitution (VIe République)", "Changer les règles de fonctionnement du pouvoir en France.", ["lfi_f24"], "lfi-6e"]
      ]
    },
    "roussel": {
      qui: "Secrétaire national du Parti communiste, déjà candidat en 2022.",
      wiki: "Fabien Roussel",
      bio: "Né en 1969, ancien journaliste puis collaborateur d'élus communistes, Fabien Roussel est secrétaire national du Parti communiste français depuis 2018. Député du Nord de 2017 à 2024, il a été candidat à la présidentielle de 2022 (2,3 %), avec le slogan « la France des jours heureux ». Il défend une gauche attachée au travail, à l'industrie et au nucléaire.",
      parcours: [["2017", "Élu député du Nord"], ["2018", "Devient secrétaire national du PCF"], ["2022", "Candidat à la présidentielle : 2,3 %"], ["2024", "Battu aux législatives dans le Nord"], ["2026", "Désigné candidat par les adhérents du PCF (septembre)"]],
      mesures: [
        ["Retraite à 60 ans", "Partir à 60 ans avec une retraite complète.", ["pcf_f24"], "pcf-retraite"],
        ["SMIC à 2 200 € bruts", "Près de 400 € bruts de plus par mois pour un salarié au SMIC.", ["pcf_f24"], "pcf-smic"],
        ["Blocage du prix des carburants", "Le prix à la pompe ne pourrait plus dépasser un plafond.", ["pcf_f24"], "pcf-carburants"],
        ["500 000 fonctionnaires en plus, dont 90 000 profs", "Plus d'enseignants, de soignants et d'agents dans les services publics.", ["pcf_f24"], "pcf-fonctionnaires"],
        ["Nationaliser TotalEnergies, relancer le nucléaire", "L'État aux commandes de l'énergie, pour peser sur les prix.", ["pcf_f24"], "pcf-total"]
      ]
    },
    "tondelier": {
      qui: "Secrétaire nationale des Écologistes depuis 2022.",
      wiki: "Marine Tondelier",
      bio: "Née en 1986 dans le Pas-de-Calais, Marine Tondelier siège depuis 2014 comme élue d'opposition à Hénin-Beaumont, ville dirigée par le Rassemblement national. Secrétaire nationale des Écologistes (ex-EELV) depuis fin 2022, elle a été l'une des figures du Nouveau Front populaire aux législatives de 2024. C'était sa première candidature à la présidentielle : elle l'a retirée le 13 décembre 2026 pour soutenir Jean-Luc Mélenchon, après le vote des adhérents de son parti.",
      parcours: [["2014", "Élue conseillère municipale d'opposition à Hénin-Beaumont"], ["2022", "Élue secrétaire nationale d'EELV, devenu Les Écologistes"], ["2024", "Figure du Nouveau Front populaire aux législatives"], ["2026", "Investie candidate, puis retire sa candidature le 13 décembre pour soutenir Jean-Luc Mélenchon"]],
      note: "Marine Tondelier n'est plus candidate : le 13 décembre 2026, 67 % des adhérents des Écologistes ont approuvé l'accord avec La France insoumise, et elle soutient désormais Jean-Luc Mélenchon. Ses propositions de campagne restent ici pour mémoire.",
      mesures: [
        ["2 000 centres de santé d'ici 2030", "Des médecins salariés plus près de chez vous, sans dépassements d'honoraires.", ["eco_sante"], "eco-sante"],
        ["Sortir du pétrole, du gaz et du charbon", "Des aides pour changer de chauffage, plus de trains et de transports en commun.", ["eco_f24"], "eco-fossiles"],
        ["Une « République écologique et citoyenne »", "Moins de pouvoir concentré dans les mains du président.", ["eco_f24"], "eco-republique"],
        ["SMIC à 2 000 € bruts dès 2027", "Environ 7 % de plus pour un salarié au SMIC.", ["tond_mif", "ps_salaires"], "eco-smic"],
        ["Retraite à 62 ans, 60 ans pour les métiers pénibles", "Retour sur la réforme de 2023, avec un départ plus tôt pour les métiers durs.", ["retraites_cmp"], "eco-retraite"]
      ]
    },
    "glucksmann": {
      qui: "Député européen, fondateur de Place publique ; vainqueur de la primaire de la gauche sociale-démocrate en octobre 2026.",
      wiki: "Raphaël Glucksmann",
      bio: "Né en 1979, fils du philosophe André Glucksmann, Raphaël Glucksmann a d'abord été essayiste et réalisateur de documentaires, et conseiller du président géorgien Mikheil Saakachvili. Il cofonde Place publique en 2018 et devient député européen en 2019. Tête de liste de la gauche sociale-démocrate aux européennes de 2024 (13,8 %), il a remporté la primaire de ce camp en octobre 2026.",
      parcours: [["2018", "Cofonde le mouvement Place publique"], ["2019", "Élu député européen (liste PS-Place publique, 6,2 %)"], ["2024", "Tête de liste aux européennes : 13,8 %, en tête à gauche"], ["2026", "Remporte la primaire de la gauche sociale-démocrate (octobre)"]],
      note: "Programme complet annoncé pour janvier 2027.",
      mesures: [
        ["+80 à 150 € nets par mois, en baissant la CSG", "Pour les salariés qui gagnent moins de 4 000 €, sans coût pour l'employeur.", ["ps_meeting"], "ps-csg"],
        ["Taxer les très grands héritages et patrimoines", "Rien ne change pour la plupart des familles ; les très grandes fortunes paieraient plus.", ["ps_meeting","ps_200"], "ps-heritage"],
        ["Enseignants payés 10 à 25 % de plus", "Des salaires plus attractifs pour recruter des profs.", ["ps_meeting"], "ps-profs"],
        ["200 milliards € pour l'écologie", "Investissements dans la rénovation des logements, les transports et l'énergie.", ["ps_200"], "ps-200md"],
        ["Proportionnelle et fin du 49.3", "Votre vote aux législatives compterait même si votre candidat n'arrive pas en tête.", ["ps_prop"], "ps-proportionnelle"]
      ]
    },
    "attal": {
      qui: "Ancien Premier ministre (2024), secrétaire général de Renaissance, le parti d'Emmanuel Macron.",
      wiki: "Gabriel Attal",
      bio: "Né en 1989, Gabriel Attal a commencé à militer au Parti socialiste avant de rejoindre Emmanuel Macron. Député des Hauts-de-Seine depuis 2017, il a été porte-parole du gouvernement, ministre des Comptes publics puis de l'Éducation nationale, avant de devenir en janvier 2024 le plus jeune Premier ministre de la Ve République, jusqu'en septembre 2024. Il dirige depuis le parti Renaissance.",
      parcours: [["2017", "Élu député des Hauts-de-Seine"], ["2020", "Porte-parole du gouvernement"], ["2023", "Ministre de l'Éducation nationale"], ["2024", "Premier ministre de janvier à septembre, le plus jeune de la Ve République"], ["2024", "Secrétaire général de Renaissance (décembre)"], ["2026", "Candidat déclaré (22 mai)"]],
      mesures: [
        ["Brevet obligatoire pour aller au lycée", "Un examen de niveau à l'entrée en 6e et le brevet exigé pour passer en seconde.", ["attal_ecole"], "attal-ecole"],
        ["Chômage : 12 mois maximum avant 50 ans", "Si vous perdez votre emploi avant 50 ans, 12 mois d'indemnisation au lieu de 18 en général aujourd'hui.", ["debat_medef"], "attal-chomage"],
        ["Profs : +200 à 500 € nets par mois", "Une hausse de salaire pour les enseignants.", ["attal_ecole"], "attal-profs"],
        ["Budget à l'équilibre en dix ans", "Moins de dépenses publiques, dont 100 000 départs volontaires de fonctionnaires.", ["attal_fp"], "attal-budget"],
        ["Partager le pouvoir avec les régions et les villes", "Plus de décisions prises au niveau local.", ["attal_const"], "attal-decentralisation"],
        ["Retraite : fin de l'âge légal", "Vous partiriez quand vous voulez : moins de pension si vous partez tôt, plus si vous partez tard.", ["attal_ret"], "attal-retraite"]
      ]
    },
    "philippe": {
      qui: "Ancien Premier ministre (2017-2020), fondateur du parti Horizons.",
      wiki: "Édouard Philippe",
      bio: "Né en 1970, énarque, Édouard Philippe vient de la droite (UMP, puis Les Républicains), où il était proche d'Alain Juppé. Maire du Havre, il devient en 2017 le premier Premier ministre d'Emmanuel Macron, jusqu'en 2020. Il fonde le parti Horizons en 2021 et a annoncé dès 2024 sa candidature à la présidentielle.",
      parcours: [["2010", "Devient maire du Havre"], ["2017", "Premier ministre d'Emmanuel Macron (jusqu'en 2020)"], ["2020", "De retour à la mairie du Havre"], ["2021", "Fonde le parti Horizons"], ["2024", "Annonce sa candidature à la présidentielle"], ["2026", "Présente le « volume 1 » de son programme (novembre)"]],
      mesures: [
        ["Retraite à 65 ans, avec une part d'épargne", "Un an de plus que les 64 ans prévus par la réforme de 2023.", ["phil_lcp"], "phil-retraite"],
        ["Fin des 35 heures", "Les heures au-delà de 35 h ne seraient plus forcément payées en heures supplémentaires.", ["phil_lcp"], "phil-35h"],
        ["Chômage : 12 mois maximum avant 50 ans", "Une durée d'indemnisation plus courte en cas de perte d'emploi.", ["phil_lcp"], "phil-chomage"],
        ["Diviser l'immigration par deux", "Deux fois moins d'étrangers admis chaque année en France.", ["phil_f24"], "phil-immigration"],
        ["Pas de frais de notaire avant 35 ans", "Acheter son premier logement coûterait moins cher pour les moins de 35 ans.", ["phil_log"], "phil-notaire"]
      ]
    },
    "retailleau": {
      qui: "Président des Républicains, ancien ministre de l'Intérieur.",
      wiki: "Bruno Retailleau",
      bio: "Né en 1960 en Vendée, Bruno Retailleau a fait ses débuts auprès de Philippe de Villiers avant de rejoindre l'UMP puis Les Républicains. Longtemps sénateur de Vendée et président du groupe LR au Sénat, il devient ministre de l'Intérieur en septembre 2024. Président des Républicains depuis 2025, il a été désigné candidat par les adhérents en avril 2026.",
      parcours: [["2014", "Président du groupe LR au Sénat (jusqu'en 2024)"], ["2015", "Président de la région Pays de la Loire (jusqu'en 2017)"], ["2024", "Ministre de l'Intérieur"], ["2025", "Élu président des Républicains"], ["2026", "Désigné candidat par les adhérents LR (avril, 73,8 %)"]],
      note: "Il propose une primaire de la droite et du centre fin janvier 2027 ; Édouard Philippe refuse.",
      mesures: [
        ["Nouvelle Constitution par référendum", "Plafonds d'immigration, nationalité plus difficile à obtenir, et plus de référendums.", ["ret_const"], "ret-constitution"],
        ["Peines appliquées sans aménagement", "Fin du juge qui peut transformer une peine de prison en bracelet ou sortie anticipée ; 40 000 places de prison.", ["ret_ia"], "ret-peines"],
        ["Examen d'entrée en 6e et retour des notes", "Un examen avant le collège et des notes chiffrées pour tous.", ["ret_ecole"], "ret-ecole"],
        ["Profs : +300 € nets en milieu de carrière", "Environ 300 € de plus par mois en milieu de carrière, 135 € pour les débutants.", ["ret_profs"], "ret-profs"],
        ["300 000 postes publics en moins grâce à l'IA", "Moins d'agents, des démarches plus automatisées.", ["ret_ia"], "ret-ia"]
      ]
    },
    "lisnard": {
      qui: "Maire de Cannes, président de Nouvelle Énergie ; il a quitté Les Républicains pour se présenter.",
      wiki: "David Lisnard",
      bio: "Né en 1969, David Lisnard est maire de Cannes depuis 2014 et président de l'Association des maires de France (AMF) depuis 2021. Longtemps membre des Républicains, il a créé le mouvement Nouvelle Énergie, puis quitté LR en mars 2026 pour se présenter. Il défend un libéralisme assumé : forte baisse de la dépense publique et des impôts, plus de libertés locales.",
      parcours: [["2014", "Élu maire de Cannes"], ["2021", "Élu président de l'Association des maires de France"], ["2026", "Quitte Les Républicains et se déclare candidat avec Nouvelle Énergie (31 mars)"]],
      videos: [["Entretien long format chez Guillaume Pley", "LEGEND", "2026-12-09", "LEGEND Guillaume Pley David Lisnard", ["vid_legend_lis"]]],
      mesures: [
        ["200 à 300 milliards € d'économies", "400 000 à 500 000 postes publics en moins ; moins d'impôts promis en échange.", ["lis_f24"], "lis-depense"],
        ["Retraite à 65 ans et 45 ans de cotisation", "Travailler plus longtemps, avec une part d'épargne obligatoire.", ["lis_f24"], "lis-retraite"],
        ["Assurance maladie mise en concurrence", "Vous choisiriez votre caisse de santé parmi plusieurs organismes.", ["lis_secu"], "lis-secu"],
        ["Supprimer l'aide médicale d'État (AME)", "Fin de cette prise en charge des soins des étrangers sans papiers.", ["lis_f24"], "lis-ame"],
        ["Fin des quotas de logements sociaux", "Les communes ne seraient plus obligées d'avoir 20 à 25 % de logements sociaux.", ["lis_f24"], "lis-sru"]
      ]
    },
    "le-pen": {
      qui: "Présidente du groupe RN à l'Assemblée, candidate pour la quatrième fois (au second tour en 2017 et 2022).",
      wiki: "Marine Le Pen",
      bio: "Née en 1968, avocate, Marine Le Pen succède en 2011 à son père, Jean-Marie Le Pen, à la tête du Front national, qu'elle rebaptise Rassemblement national en 2018. Députée du Pas-de-Calais depuis 2017, elle s'est qualifiée deux fois pour le second tour, en 2017 et en 2022 (41,5 %). Condamnée dans l'affaire des assistants parlementaires européens, elle peut se présenter après la décision d'appel de 2026.",
      parcours: [["2011", "Prend la présidence du Front national"], ["2012", "Première candidature à la présidentielle : 17,9 %"], ["2017", "Au second tour face à Emmanuel Macron (33,9 %) ; élue députée"], ["2018", "Le Front national devient le Rassemblement national"], ["2022", "De nouveau au second tour : 41,5 %"], ["2026", "Condamnée en appel ; son inéligibilité réduite lui permet de se présenter"]],
      note: "Condamnée en appel en juillet 2026, son inéligibilité a été réduite et elle peut se présenter. Jordan Bardella serait son Premier ministre.",
      mesures: [
        ["Retraite entre 60 et 62 ans", "Départ dès 60 ans si vous avez commencé à travailler jeune.", ["rn_retraites"], "rn-retraite"],
        ["Moins de TVA sur l'énergie et les carburants", "Le plein et les factures d'électricité et de gaz moins chers.", ["rn_eco"], "rn-tva"],
        ["100 produits de base sans TVA", "Des courses du quotidien moins chères (annonce de Jordan Bardella).", ["rn_congres"], "rn-100produits"],
        ["Peines minimales, majorité pénale à 16 ans", "Des peines plus lourdes ; les jeunes de 16 ans jugés comme des adultes.", ["rn_congres"], "rn-penal"],
        ["Fin du droit du sol à Mayotte et en Guyane", "Naître sur ces territoires ne permettrait plus de devenir français.", ["rn_om"], "rn-droitsol"]
      ]
    },
    "villepin": {
      qui: "Ancien Premier ministre de Jacques Chirac (2005-2007). Ministre des Affaires étrangères, il a porté à l'ONU, en 2003, le « non » de la France à la guerre en Irak. Il a fondé La France humaniste.",
      wiki: "Dominique de Villepin",
      bio: "Né en 1953, diplomate de carrière, Dominique de Villepin a été l'un des plus proches collaborateurs de Jacques Chirac : secrétaire général de l'Élysée, ministre des Affaires étrangères, de l'Intérieur, puis Premier ministre de 2005 à 2007. En 2003, à l'ONU, il porte le refus de la France de s'engager dans la guerre en Irak. Candidat en 2012, il n'avait pas réuni ses parrainages ; il a fondé La France humaniste et s'est déclaré candidat le 20 novembre 2026.",
      parcours: [["1995", "Secrétaire général de l'Élysée auprès de Jacques Chirac"], ["2003", "Ministre des Affaires étrangères, il porte à l'ONU le « non » à la guerre en Irak"], ["2005", "Premier ministre (jusqu'en 2007)"], ["2012", "Candidat, il ne réunit pas les 500 parrainages"], ["2026", "Candidat déclaré avec La France humaniste (20 novembre)"]],
      note: "Son programme compte 258 propositions. Il lui faut encore réunir les 500 parrainages d'élus (son équipe en revendique plus de 300).",
      mesures: [
        ["Retraite à points, âge de départ au choix", "Vous choisiriez quand partir ; la pension dépendrait des points accumulés. La réforme serait tranchée par référendum vers avril 2028.", ["vil_258"], "vil-retraite"],
        ["« Big bang » fiscal", "Suppression de toutes les niches fiscales et sociales (réductions et crédits d'impôt) et de neuf grands impôts, avec une CSG refondue.", ["vil_fisc","vil_258"], "vil-fiscal"],
        ["Déficit sous 3 % d'ici 2031", "Moins de dépenses publiques financées par l'emprunt, donc moins de dette.", ["vil_258"], "vil-deficit"],
        ["Référendums réguliers et vote à 16 ans", "Vous seriez consulté plus souvent ; les jeunes de 16 ans pourraient voter.", ["vil_258","vil_jeunes"], "vil-referendum"]
      ]
    },
    "riner": {
      qui: "Judoka, cinq fois champion olympique. C'est sa première candidature à une élection.",
      wiki: "Teddy Riner",
      bio: "Né en 1989 en Guadeloupe, Teddy Riner est l'un des plus grands judokas de l'histoire : cinq titres olympiques, dont trois en individuel, et onze titres de champion du monde. Lors de l'ouverture des Jeux de Paris 2024, il a allumé la vasque olympique avec Marie-José Pérec. Sans expérience politique, il s'est déclaré candidat le 9 novembre 2026, soutenu notamment par Jean-Louis Borloo et l'ancien ministre de la Santé François Braun.",
      parcours: [["2007", "Premier titre de champion du monde, à 18 ans"], ["2012", "Premier titre olympique individuel, à Londres"], ["2024", "Double champion olympique à Paris ; allume la vasque avec Marie-José Pérec"], ["2026", "Se déclare candidat à la présidentielle (9 novembre)"]],
      note: "Soutenu par Jean-Louis Borloo et l'ancien ministre de la Santé François Braun. Son programme, « La France qu'on veut », est en cours d'écriture. La presse décrit un début de campagne difficile (départs dans son équipe) ; il revendique une centaine de parrainages sur les 500 nécessaires.",
      mesures: [
        ["Retraites : répartition et un peu de capitalisation", "Le système actuel serait gardé mais réformé selon la démographie et la pénibilité ; une petite part d'épargne retraite n'est pas exclue.", ["rin_prog"], "rin-retraite"],
        ["Plus de salaire net", "Moins de charges sociales prélevées sur la fiche de paie, pour un net plus proche du brut.", ["rin_prog"], "rin-net"],
        ["La santé comme priorité", "Hôpital et accès aux soins au centre du programme (détails à venir).", ["rin_prog"]]
      ]
    },
    "polony": {
      qui: "Journaliste et essayiste, ancienne directrice de l'hebdomadaire Marianne. Elle se présente au nom d'un « souverainisme républicain ».",
      mesures: [
        ["Produire en France", "Les marchés publics favoriseraient les produits fabriqués en France ; les aides publiques iraient aux entreprises qui produisent ici.", ["pol_decl"], "pol-production"]
      ]
    },
    "zemmour": {
      qui: "Ancien journaliste, fondateur de Reconquête, candidat en 2022 (environ 7 %).",
      wiki: "Éric Zemmour",
      bio: "Né en 1958, Éric Zemmour a été journaliste politique, notamment au Figaro, et polémiste à la télévision, auteur d'essais à succès. Il fonde Reconquête fin 2021 et obtient 7,1 % à la présidentielle de 2022. Candidat déclaré depuis le 10 novembre 2026, il fait campagne en binôme avec l'eurodéputée Sarah Knafo.",
      parcours: [["2021", "Fonde le parti Reconquête"], ["2022", "Candidat à la présidentielle : 7,1 %"], ["2026", "Candidat déclaré (10 novembre)"]],
      note: "Il n'a pas encore réuni ses 500 parrainages. Il annonce que c'est sa dernière campagne. Il fait campagne en binôme avec Sarah Knafo.",
      mesures: [
        ["« Remigration » et référendum sur l'immigration", "Deux millions de départs visés en cinq ans, y compris des étrangers au chômage depuis plus de six mois.", ["zem_e1"], "zem-remigration"],
        ["Suppression de la CSG sur les salaires", "Environ 10 % de salaire net en plus, selon lui, financé par des économies.", ["zem_fisc"], "zem-csg"],
        ["Retraite par capitalisation", "Votre retraite dépendrait de plus en plus de votre épargne placée, sur 20 à 30 ans ; départ à 64 puis 65 ans.", ["zem_ret"], "zem-retraite"],
        ["Fin du collège unique", "Orientation vers l'enseignement professionnel possible dès la 4e.", ["ecole_ps"], "zem-college"],
        ["L'union des droites", "Il se présente comme le seul à vouloir rassembler toute la droite.", ["zem_union"]]
      ]
    },
    "hollande": {qui: "Président de la République de 2012 à 2017, député de Corrèze.", note: "Pas candidat à ce jour : il doit trancher fin janvier ou début février 2027.", mesures: []},
    "arthaud": {qui: "Porte-parole de Lutte ouvrière, candidate pour la quatrième fois.", mesures: []},
    "kazib": {qui: "Cheminot et syndicaliste, porte-parole de Révolution permanente.", mesures: []},
    "labib": {qui: "Candidate annoncée du NPA-Révolutionnaires.", mesures: []},
    "dupont-aignan": {qui: "Président de Debout la France, candidat en 2012, 2017 et 2022.", mesures: []},
    "philippot": {qui: "Ancien vice-président du Front national, fondateur des Patriotes.", mesures: []},
    "asselineau": {qui: "Fondateur de l'UPR, qui milite pour la sortie de l'Union européenne ; candidat en 2017.", mesures: []}
  }
};
