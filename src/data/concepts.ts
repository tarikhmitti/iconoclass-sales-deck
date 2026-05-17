export const categories = [
  "Stratégie",
  "Prospection",
  "Communication",
  "Outils",
  "IA",
  "Mémo",
] as const;

export type Category = (typeof categories)[number];

export type Concept = {
  id: string;
  title: string;
  category: Category;
  level: "Fondation" | "Intermédiaire" | "Avancé";
  timeToReview: string;
  progress: number;
  source: "Projet A Final" | "Projet B Final" | "Deck central";
  summary: string;
  takeaway: string;
  detailed: {
    objective: string;
    context: string;
    whyItMatters: string;
    terrain: string;
    method: string[];
    example: string;
    mistakes: string[];
    practice: string;
  };
  scan: {
    signal: string;
    script: string;
    checklist: string[];
    metric: string;
    flashFront: string;
    flashBack: string;
  };
};

export const concepts: Concept[] = [
  {
    id: "strategie-commerciale-kpi",
    title: "Stratégie commerciale & KPI",
    category: "Stratégie",
    level: "Fondation",
    timeToReview: "6 min",
    progress: 5,
    source: "Projet A Final",
    summary:
      "Aligner objectifs, marché, actions commerciales et indicateurs pour piloter la vente avec méthode.",
    takeaway:
      "Une stratégie commerciale claire relie une cible, une offre, un canal, un rythme d'action et des KPI simples.",
    detailed: {
      objective:
        "Définir où vendre, à qui vendre, comment vendre et comment mesurer si l'effort commercial produit les bons résultats.",
      context:
        "À utiliser au lancement d'une offre, au cadrage d'un plan commercial ou lors d'une revue de performance.",
      whyItMatters:
        "Sans stratégie, l'équipe agit beaucoup mais apprend peu. Les KPI permettent de distinguer un problème de volume, de ciblage, de conversion ou de cycle de vente.",
      terrain:
        "Le bon pilotage ne consiste pas à suivre 40 chiffres. Il faut quelques indicateurs qui déclenchent des décisions : volume d'activité, taux de conversion, valeur moyenne, durée de cycle et revenu généré.",
      method: [
        "Clarifier l'objectif business : revenu, marge, parts de marché ou acquisition.",
        "Choisir les segments prioritaires et les canaux commerciaux.",
        "Définir les étapes du cycle de vente et les actions attendues.",
        "Suivre des KPI d'activité, de conversion, de valeur et de délai.",
      ],
      example:
        "Si les rendez-vous augmentent mais les ventes stagnent, le problème n'est peut-être pas la prospection : il peut venir de la qualification, du pitch ou du closing.",
      mistakes: [
        "Confondre objectif commercial et liste d'actions.",
        "Mesurer uniquement le chiffre d'affaires final.",
        "Changer de stratégie avant d'avoir assez de données.",
      ],
      practice:
        "Choisissez 5 KPI maximum pour votre activité et associez à chacun une décision concrète à prendre si le chiffre se dégrade.",
    },
    scan: {
      signal: "Beaucoup d'actions commerciales, peu de lecture claire des résultats.",
      script:
        "Quel indicateur nous dit précisément où le cycle commercial bloque aujourd'hui ?",
      checklist: ["Objectif", "Segment", "Canal", "Conversion", "Cycle"],
      metric: "Taux de conversion par étape du pipeline.",
      flashFront: "À retenir",
      flashBack: "Piloter, c'est relier actions, résultats et décisions.",
    },
  },
  {
    id: "smart",
    title: "SMART",
    category: "Stratégie",
    level: "Fondation",
    timeToReview: "4 min",
    progress: 10,
    source: "Projet A Final",
    summary:
      "Transformer une intention vague en objectif spécifique, mesurable, atteignable, réaliste et temporel.",
    takeaway:
      "Un objectif SMART rend l'action plus claire parce qu'il supprime l'ambiguïté sur le résultat attendu.",
    detailed: {
      objective:
        "Formuler des objectifs commerciaux suffisamment précis pour être suivis, partagés et évalués.",
      context:
        "Utile pour cadrer un plan de prospection, un objectif de rendez-vous, une campagne ou un OKR commercial.",
      whyItMatters:
        "Les objectifs flous produisent des efforts dispersés. SMART oblige à définir ce qui sera fait, combien, par qui et pour quand.",
      terrain:
        "Sur le terrain, SMART évite les phrases comme « améliorer la prospection ». Il impose une cible, un volume, un délai et un critère de succès.",
      method: [
        "Spécifique : nommer le résultat précis attendu.",
        "Mesurable : choisir un chiffre ou un indicateur observable.",
        "Atteignable et réaliste : vérifier les moyens disponibles.",
        "Temporel : fixer une échéance claire.",
      ],
      example:
        "Remplacer « faire plus de prospection » par « obtenir 20 rendez-vous qualifiés auprès de DRH PME avant le 30 juin ».",
      mistakes: [
        "Créer un objectif sans mesure.",
        "Fixer un objectif impossible à influencer.",
        "Oublier l'échéance.",
      ],
      practice:
        "Prenez un objectif actuel et réécrivez-le en une phrase contenant un chiffre, une cible et une date.",
    },
    scan: {
      signal: "L'équipe comprend l'intention mais pas le résultat exact attendu.",
      script:
        "Comment saurons-nous, à la date prévue, que cet objectif est atteint ?",
      checklist: ["Spécifique", "Mesurable", "Atteignable", "Réaliste", "Temps"],
      metric: "Pourcentage d'objectifs avec valeur cible et date.",
      flashFront: "SMART",
      flashBack: "Un objectif clair = résultat + mesure + échéance.",
    },
  },
  {
    id: "swot",
    title: "SWOT",
    category: "Stratégie",
    level: "Fondation",
    timeToReview: "5 min",
    progress: 15,
    source: "Projet A Final",
    summary:
      "Analyser forces, faiblesses, opportunités et menaces pour prendre une décision commerciale plus lucide.",
    takeaway:
      "La SWOT sert à choisir une direction, pas à remplir une matrice décorative.",
    detailed: {
      objective:
        "Faire apparaître les avantages internes, limites internes, opportunités externes et risques externes d'une situation commerciale.",
      context:
        "À utiliser avant un lancement, une entrée marché, une proposition stratégique ou une revue concurrentielle.",
      whyItMatters:
        "La SWOT oblige à séparer ce que l'entreprise contrôle de ce qu'elle subit. Cela aide à prioriser les actions réalistes.",
      terrain:
        "Une bonne SWOT doit déboucher sur des décisions : renforcer une force, corriger une faiblesse, saisir une opportunité ou réduire une menace.",
      method: [
        "Lister les forces internes réellement prouvées.",
        "Identifier les faiblesses qui limitent la vente.",
        "Repérer les opportunités marché exploitables maintenant.",
        "Prioriser les menaces qui peuvent freiner la croissance.",
      ],
      example:
        "Une forte expertise métier est une force ; un cycle de décision très long côté client est une menace ; un CRM mal rempli est une faiblesse.",
      mistakes: [
        "Mettre des opinions sans preuve.",
        "Confondre faiblesse interne et menace externe.",
        "Ne pas transformer l'analyse en actions.",
      ],
      practice:
        "Faites une SWOT en 12 lignes maximum, puis choisissez trois décisions concrètes à prendre cette semaine.",
    },
    scan: {
      signal: "La décision commerciale manque de recul marché ou concurrentiel.",
      script:
        "Qu'est-ce qui dépend de nous, et qu'est-ce qui dépend du marché ?",
      checklist: ["Forces", "Faiblesses", "Opportunités", "Menaces", "Actions"],
      metric: "Nombre d'actions priorisées après l'analyse.",
      flashFront: "SWOT",
      flashBack: "Interne : forces/faiblesses. Externe : opportunités/menaces.",
    },
  },
  {
    id: "icp",
    title: "ICP",
    category: "Stratégie",
    level: "Fondation",
    timeToReview: "6 min",
    progress: 20,
    source: "Projet A Final",
    summary:
      "Définir le profil d'entreprise idéal pour concentrer la prospection sur les comptes les plus pertinents.",
    takeaway:
      "L'ICP répond à une question simple : quelles entreprises ont le plus de chances d'acheter, réussir et rester ?",
    detailed: {
      objective:
        "Identifier les comptes qui correspondent le mieux à l'offre, au problème résolu, au budget et au potentiel de valeur.",
      context:
        "Indispensable pour prospecter, segmenter une base, prioriser les comptes ou réduire les ventes peu rentables.",
      whyItMatters:
        "Un mauvais ICP dilue l'effort commercial. Un bon ICP augmente la pertinence des messages, la qualité des rendez-vous et les taux de closing.",
      terrain:
        "L'ICP n'est pas une persona. Il décrit l'entreprise cible : secteur, taille, maturité, contexte, signaux d'achat, outils, budget et déclencheurs.",
      method: [
        "Analyser les meilleurs clients existants.",
        "Identifier les critères communs : taille, secteur, enjeu, maturité.",
        "Repérer les signaux d'achat observables.",
        "Exclure les comptes qui consomment beaucoup et convertissent peu.",
      ],
      example:
        "Un ICP peut être : PME B2B de 50 à 300 salariés, équipe commerciale structurée, cycle long, CRM en place, besoin de standardiser les méthodes de vente.",
      mistakes: [
        "Définir un ICP trop large.",
        "Confondre entreprise cible et interlocuteur cible.",
        "Ignorer les mauvais clients historiques.",
      ],
      practice:
        "Listez vos 10 meilleurs clients et trouvez 5 critères communs vraiment exploitables en prospection.",
    },
    scan: {
      signal: "La prospection génère des rendez-vous peu qualifiés.",
      script:
        "Cette entreprise ressemble-t-elle à nos meilleurs clients, ou seulement à une cible possible ?",
      checklist: ["Secteur", "Taille", "Enjeu", "Budget", "Signal d'achat"],
      metric: "Taux de conversion par segment ICP.",
      flashFront: "ICP",
      flashBack: "Le bon compte, au bon moment, avec le bon problème.",
    },
  },
  {
    id: "buyer-persona",
    title: "Buyer Persona",
    category: "Stratégie",
    level: "Fondation",
    timeToReview: "6 min",
    progress: 25,
    source: "Projet B Final",
    summary:
      "Comprendre l'interlocuteur type : rôle, objectifs, douleurs, objections et critères de décision.",
    takeaway:
      "L'ICP cible l'entreprise ; le buyer persona aide à parler à la bonne personne dans cette entreprise.",
    detailed: {
      objective:
        "Adapter le message commercial au rôle, aux motivations, aux contraintes et au niveau de maturité du décideur ou influenceur.",
      context:
        "Utile pour écrire des emails, préparer un rendez-vous, créer un pitch ou traiter les objections.",
      whyItMatters:
        "Deux personnes dans la même entreprise n'achètent pas pour les mêmes raisons. Le DG pense ROI, le manager pense exécution, l'utilisateur pense simplicité.",
      terrain:
        "Un persona utile n'est pas une fiche marketing abstraite. Il doit aider à choisir les mots, les preuves et les questions à poser.",
      method: [
        "Identifier le rôle dans la décision : décideur, prescripteur, utilisateur, bloqueur.",
        "Lister ses objectifs et pressions quotidiennes.",
        "Repérer ses objections probables.",
        "Adapter la preuve et le vocabulaire à son niveau d'enjeu.",
      ],
      example:
        "Un directeur commercial cherchera un impact sur pipeline et prévision ; un sales manager cherchera des routines applicables par son équipe.",
      mistakes: [
        "Inventer un persona sans données terrain.",
        "Parler pareil à tous les interlocuteurs.",
        "Réduire le persona à l'âge ou au profil LinkedIn.",
      ],
      practice:
        "Pour votre prochain prospect, notez trois objectifs, trois peurs et trois critères de décision probables de votre interlocuteur.",
    },
    scan: {
      signal: "Le message est correct mais ne résonne pas avec l'interlocuteur.",
      script:
        "Qu'est-ce que cette personne doit réussir ou éviter dans son rôle ?",
      checklist: ["Rôle", "Objectif", "Douleur", "Objection", "Critère"],
      metric: "Taux de réponse par persona.",
      flashFront: "Persona",
      flashBack: "Parler au rôle réel, pas à une cible générique.",
    },
  },
  {
    id: "prospection-b2b",
    title: "Prospection B2B",
    category: "Prospection",
    level: "Fondation",
    timeToReview: "7 min",
    progress: 30,
    source: "Projet A Final",
    summary:
      "Identifier, contacter et convertir des prospects professionnels en conversations qualifiées.",
    takeaway:
      "La prospection B2B efficace combine ciblage, message court, rythme de relance et qualification rapide.",
    detailed: {
      objective:
        "Créer un flux régulier d'opportunités qualifiées auprès d'entreprises pertinentes.",
      context:
        "À utiliser pour développer un portefeuille, lancer une offre ou ouvrir un nouveau segment.",
      whyItMatters:
        "La prospection structure la croissance quand le flux entrant ne suffit pas. Elle permet de choisir son marché plutôt que d'attendre la demande.",
      terrain:
        "Le prospect ne vous attend pas. Le message doit donc être précis, contextualisé et facile à traiter en quelques secondes.",
      method: [
        "Construire une liste alignée avec l'ICP.",
        "Trouver un angle de contact lié à un enjeu probable.",
        "Envoyer un message court avec une seule demande.",
        "Relancer avec une valeur ou une question nouvelle.",
      ],
      example:
        "Contacter 50 responsables commerciaux PME avec un angle sur l'amélioration du taux de conversion entre rendez-vous et proposition.",
      mistakes: [
        "Prospecter sans segment clair.",
        "Écrire des messages trop longs.",
        "Arrêter après une seule tentative.",
      ],
      practice:
        "Préparez une liste de 30 comptes ICP et écrivez un message de moins de 500 caractères pour un persona précis.",
    },
    scan: {
      signal: "Le pipeline dépend trop du bouche-à-oreille ou de l'inbound.",
      script:
        "Je vous contacte car votre équipe semble concernée par un enjeu que nous traitons souvent avec des structures similaires.",
      checklist: ["Liste", "Angle", "Message", "Relance", "Qualification"],
      metric: "Taux de réponse positive par campagne.",
      flashFront: "Prospection",
      flashBack: "Cibler juste, écrire court, relancer utile.",
    },
  },
  {
    id: "cold-call-croc",
    title: "Cold call & CROC",
    category: "Prospection",
    level: "Intermédiaire",
    timeToReview: "7 min",
    progress: 35,
    source: "Projet B Final",
    summary:
      "Structurer un appel à froid avec CROC : Contact, Raison, Objectif, Conclusion.",
    takeaway:
      "Le cold call ne vend pas toute l'offre. Il vend une conversation pertinente.",
    detailed: {
      objective:
        "Créer rapidement un échange clair avec un prospect qui n'a pas demandé à être appelé.",
      context:
        "Utile pour ouvrir des comptes, qualifier une cible ou compléter une séquence email/LinkedIn.",
      whyItMatters:
        "L'appel à froid force la clarté. En quelques secondes, le prospect doit comprendre qui vous êtes, pourquoi vous appelez et ce que vous proposez comme suite.",
      terrain:
        "La voix, le rythme et la concision comptent autant que le script. Le but est d'obtenir le droit de poser une question, pas de réciter une présentation.",
      method: [
        "Contact : se présenter simplement.",
        "Raison : donner le contexte de l'appel.",
        "Objectif : poser une question ou proposer un échange court.",
        "Conclusion : confirmer la suite ou sortir proprement.",
      ],
      example:
        "« Bonjour, je vous appelle car nous aidons des équipes commerciales B2B à structurer leurs méthodes de prospection. Je voulais vérifier si ce sujet est prioritaire chez vous cette année. »",
      mistakes: [
        "Parler trop vite.",
        "Lancer un pitch complet sans permission.",
        "Ne pas prévoir de conclusion claire.",
      ],
      practice:
        "Écrivez un script CROC de 35 secondes et entraînez-vous à le dire naturellement sans lire.",
    },
    scan: {
      signal: "Vous devez créer un premier contact rapide et direct.",
      script:
        "Je vous appelle brièvement pour vérifier si ce sujet mérite un échange ou non.",
      checklist: ["Contact", "Raison", "Objectif", "Conclusion", "Silence"],
      metric: "Taux d'appels transformés en prochaine étape.",
      flashFront: "CROC",
      flashBack: "Contact, Raison, Objectif, Conclusion.",
    },
  },
  {
    id: "bant",
    title: "BANT",
    category: "Prospection",
    level: "Fondation",
    timeToReview: "5 min",
    progress: 40,
    source: "Projet A Final",
    summary:
      "Qualifier une opportunité avec Budget, Authority, Need et Timing.",
    takeaway:
      "BANT aide à savoir si une opportunité est réelle, mûre et actionnable.",
    detailed: {
      objective:
        "Évaluer si un prospect possède le budget, le pouvoir de décision, le besoin et le calendrier nécessaires pour avancer.",
      context:
        "À utiliser en découverte, qualification entrante, prospection ou avant d'investir du temps dans une proposition.",
      whyItMatters:
        "Sans qualification, le pipeline se remplit d'opportunités faibles. BANT aide à prioriser les deals qui peuvent vraiment aboutir.",
      terrain:
        "BANT ne doit pas devenir un interrogatoire. Les questions doivent être intégrées naturellement dans la conversation.",
      method: [
        "Budget : comprendre les moyens ou l'ordre de grandeur.",
        "Authority : identifier qui décide et qui influence.",
        "Need : valider le problème réel et son impact.",
        "Timing : comprendre l'urgence et l'échéance.",
      ],
      example:
        "Un prospect avec un besoin clair mais aucun timing peut être nourri ; un prospect avec timing fort mais sans décideur identifié doit être requalifié.",
      mistakes: [
        "Demander le budget trop brutalement.",
        "Confondre intérêt et besoin prioritaire.",
        "Ignorer le processus de décision.",
      ],
      practice:
        "Préparez deux questions naturelles pour chaque lettre de BANT avant votre prochain rendez-vous.",
    },
    scan: {
      signal: "Le rendez-vous est intéressant mais la priorité commerciale est floue.",
      script:
        "Pour savoir si on peut avancer utilement, j'aimerais comprendre le budget, les personnes impliquées et votre échéance.",
      checklist: ["Budget", "Décision", "Besoin", "Timing", "Suite"],
      metric: "Part du pipeline qualifiée BANT.",
      flashFront: "BANT",
      flashBack: "Budget, Authority, Need, Timing.",
    },
  },
  {
    id: "segmentation-scoring",
    title: "Segmentation & scoring",
    category: "Stratégie",
    level: "Intermédiaire",
    timeToReview: "6 min",
    progress: 45,
    source: "Projet B Final",
    summary:
      "Classer les prospects par groupes et prioriser ceux qui ont le meilleur potentiel commercial.",
    takeaway:
      "Segmenter aide à adapter le message ; scorer aide à choisir l'ordre d'action.",
    detailed: {
      objective:
        "Organiser une base de prospects selon des critères utiles et attribuer un score pour prioriser l'effort commercial.",
      context:
        "Utile pour campagnes outbound, lead management, CRM, comptes stratégiques ou qualification inbound.",
      whyItMatters:
        "Tous les prospects ne valent pas le même effort. Une bonne segmentation améliore la pertinence ; un bon scoring améliore la productivité.",
      terrain:
        "Le scoring doit rester simple : quelques critères explicites valent mieux qu'une formule opaque que personne n'utilise.",
      method: [
        "Choisir des segments utiles : taille, secteur, maturité, besoin.",
        "Définir des signaux positifs et négatifs.",
        "Attribuer des points à chaque critère.",
        "Mettre à jour le score après les interactions.",
      ],
      example:
        "Un compte ICP avec croissance récente, équipe sales de 20 personnes et CRM en place peut avoir un score élevé.",
      mistakes: [
        "Créer trop de segments.",
        "Scorer avec des critères non vérifiables.",
        "Ne jamais ajuster le modèle.",
      ],
      practice:
        "Définissez 5 critères de score : 3 positifs, 2 négatifs. Testez-les sur 20 prospects.",
    },
    scan: {
      signal: "Les commerciaux ne savent pas quels leads traiter en priorité.",
      script:
        "Quel critère nous prouve que ce compte mérite une action maintenant ?",
      checklist: ["Segment", "Critères", "Score", "Priorité", "Mise à jour"],
      metric: "Taux de conversion par score.",
      flashFront: "Segmentation",
      flashBack: "Message adapté + priorité claire.",
    },
  },
  {
    id: "pac-okr",
    title: "PAC & OKR",
    category: "Stratégie",
    level: "Intermédiaire",
    timeToReview: "7 min",
    progress: 50,
    source: "Projet A Final",
    summary:
      "Construire un plan d'action commercial et le relier à des objectifs et résultats clés.",
    takeaway:
      "Le PAC organise les actions ; les OKR clarifient l'ambition et les résultats attendus.",
    detailed: {
      objective:
        "Transformer une stratégie commerciale en actions concrètes, responsables, échéances et résultats mesurables.",
      context:
        "À utiliser au trimestre, au lancement d'une campagne, pour une équipe sales ou un plan de développement.",
      whyItMatters:
        "Une stratégie sans PAC reste théorique. Des OKR sans actions restent inspirants mais peu opérationnels.",
      terrain:
        "Le PAC doit dire qui fait quoi, quand et avec quel indicateur de succès. Les OKR évitent de confondre activité et résultat.",
      method: [
        "Définir un objectif ambitieux mais clair.",
        "Associer 2 à 4 résultats clés mesurables.",
        "Lister les actions commerciales prioritaires.",
        "Affecter responsables, échéances et points de suivi.",
      ],
      example:
        "Objectif : ouvrir le segment PME tech. KR : 80 comptes ciblés, 25 rendez-vous, 8 opportunités qualifiées, 2 signatures.",
      mistakes: [
        "Mettre trop d'actions dans le PAC.",
        "Choisir des KR non mesurables.",
        "Ne pas revoir le plan chaque semaine.",
      ],
      practice:
        "Écrivez un OKR commercial trimestriel et limitez le PAC à 5 actions prioritaires.",
    },
    scan: {
      signal: "La stratégie existe, mais personne ne sait quoi faire cette semaine.",
      script:
        "Quel résultat clé voulons-nous faire progresser, et quelle action le déclenche ?",
      checklist: ["Objectif", "KR", "Actions", "Responsable", "Échéance"],
      metric: "Avancement des KR par semaine.",
      flashFront: "PAC + OKR",
      flashBack: "Ambition mesurable + actions planifiées.",
    },
  },
  {
    id: "communication-commerciale",
    title: "Communication commerciale",
    category: "Communication",
    level: "Fondation",
    timeToReview: "6 min",
    progress: 55,
    source: "Projet B Final",
    summary:
      "Formuler un message clair, utile et orienté client pour créer de l'intérêt et faciliter la décision.",
    takeaway:
      "Une bonne communication commerciale rend le problème, la valeur et la suite évidents.",
    detailed: {
      objective:
        "Présenter une offre ou une idée commerciale avec clarté, pertinence et crédibilité.",
      context:
        "À utiliser dans les emails, appels, rendez-vous, présentations, propositions et relances.",
      whyItMatters:
        "Le prospect manque de temps. Si le message est flou, trop long ou centré sur vous, il décroche ou reporte.",
      terrain:
        "La communication commerciale efficace commence par le contexte du client, puis relie le problème à un résultat concret.",
      method: [
        "Commencer par le problème ou l'enjeu du client.",
        "Utiliser des phrases courtes et concrètes.",
        "Prouver la valeur avec un exemple ou un résultat.",
        "Terminer par une action simple à réaliser.",
      ],
      example:
        "Au lieu de « nous sommes experts », dire « nous aidons vos commerciaux à préparer leurs rendez-vous en moins de 5 minutes ».",
      mistakes: [
        "Utiliser trop de jargon.",
        "Parler de l'offre avant le besoin.",
        "Finir sans prochaine étape claire.",
      ],
      practice:
        "Réécrivez votre pitch en 4 phrases : problème, conséquence, solution, prochaine étape.",
    },
    scan: {
      signal: "Le prospect comprend l'offre mais ne voit pas pourquoi agir.",
      script:
        "Le sujet n'est pas seulement l'outil, c'est le résultat commercial que vous voulez sécuriser.",
      checklist: ["Clarté", "Client", "Valeur", "Preuve", "Action"],
      metric: "Taux de réponse ou de prochaine étape après message.",
      flashFront: "Communication",
      flashBack: "Clair, concret, orienté client.",
    },
  },
  {
    id: "veille-commerciale",
    title: "Veille commerciale",
    category: "Stratégie",
    level: "Fondation",
    timeToReview: "5 min",
    progress: 60,
    source: "Projet A Final",
    summary:
      "Surveiller marché, concurrents, clients et signaux d'achat pour mieux vendre.",
    takeaway:
      "La veille transforme l'information en angles de prospection et en décisions commerciales.",
    detailed: {
      objective:
        "Collecter et utiliser les informations pertinentes pour adapter la stratégie, le discours et les priorités commerciales.",
      context:
        "Utile pour prospecter, préparer un rendez-vous, suivre les concurrents ou détecter des opportunités.",
      whyItMatters:
        "Un commercial informé contacte au bon moment, avec un angle plus crédible et une meilleure compréhension du contexte client.",
      terrain:
        "La veille doit être actionnable. Une information utile mène à une question, une relance, une personnalisation ou une décision.",
      method: [
        "Suivre les actualités clients et prospects.",
        "Observer les mouvements concurrents.",
        "Repérer les signaux d'achat : recrutement, levée, croissance, changement d'outil.",
        "Transformer chaque signal en angle commercial.",
      ],
      example:
        "Un prospect recrute cinq commerciaux : angle possible sur onboarding, méthode de vente, CRM ou standardisation des pratiques.",
      mistakes: [
        "Accumuler de l'information sans l'utiliser.",
        "Faire une veille trop large.",
        "Ne pas partager les signaux utiles avec l'équipe.",
      ],
      practice:
        "Choisissez 10 comptes cibles et trouvez un signal récent exploitable pour chacun.",
    },
    scan: {
      signal: "Les messages de prospection manquent de contexte réel.",
      script:
        "J'ai vu que votre équipe évolue sur ce sujet ; est-ce devenu une priorité commerciale ?",
      checklist: ["Marché", "Compte", "Concurrent", "Signal", "Angle"],
      metric: "Taux de réponse des messages basés sur un signal.",
      flashFront: "Veille",
      flashBack: "Information utile = angle d'action.",
    },
  },
  {
    id: "crm-outils-sales",
    title: "CRM & outils sales",
    category: "Outils",
    level: "Fondation",
    timeToReview: "6 min",
    progress: 65,
    source: "Projet B Final",
    summary:
      "Utiliser CRM et outils commerciaux pour organiser le pipeline, les relances et les données clients.",
    takeaway:
      "Un outil sales doit rendre l'action plus fiable, pas ajouter de la complexité.",
    detailed: {
      objective:
        "Centraliser les informations commerciales et fiabiliser le suivi des opportunités.",
      context:
        "Utile dès qu'il y a plusieurs prospects, plusieurs étapes de vente ou plusieurs personnes impliquées.",
      whyItMatters:
        "Le CRM évite les oublis, améliore le forecast et rend le pipeline lisible. Les outils sales accélèrent les tâches répétitives.",
      terrain:
        "Le bon critère n'est pas le nombre de fonctionnalités. C'est la capacité à répondre vite : qui relancer, pourquoi, quand et avec quel contexte.",
      method: [
        "Définir des étapes de pipeline simples.",
        "Renseigner contact, besoin, source et prochaine action.",
        "Automatiser sans perdre la personnalisation.",
        "Nettoyer les données chaque semaine.",
      ],
      example:
        "Une opportunité active doit toujours avoir une étape, un montant, un décideur probable et une prochaine action datée.",
      mistakes: [
        "Remplir le CRM après coup.",
        "Créer trop de champs obligatoires.",
        "Automatiser des messages faibles.",
      ],
      practice:
        "Filtrez toutes les opportunités sans prochaine action et corrigez-les aujourd'hui.",
    },
    scan: {
      signal: "Le suivi dépend de la mémoire du commercial.",
      script:
        "Si la prochaine action n'est pas claire, le deal n'est pas piloté.",
      checklist: ["Contact", "Besoin", "Étape", "Action", "Date"],
      metric: "Opportunités actives avec prochaine action datée.",
      flashFront: "CRM",
      flashBack: "Le CRM sert à décider la prochaine action.",
    },
  },
  {
    id: "inbound-outbound",
    title: "Inbound vs outbound",
    category: "Prospection",
    level: "Fondation",
    timeToReview: "5 min",
    progress: 70,
    source: "Projet A Final",
    summary:
      "Comparer l'acquisition entrante et sortante pour choisir le bon mix commercial.",
    takeaway:
      "L'inbound attire la demande ; l'outbound va chercher les comptes prioritaires.",
    detailed: {
      objective:
        "Comprendre les différences entre leads entrants et prospection proactive pour équilibrer les canaux d'acquisition.",
      context:
        "Utile pour structurer un plan commercial, répartir les efforts marketing/sales ou ouvrir un nouveau marché.",
      whyItMatters:
        "L'inbound peut générer du volume mais pas toujours les comptes les plus stratégiques. L'outbound donne plus de contrôle mais demande plus de rigueur.",
      terrain:
        "Le meilleur mix dépend de la maturité du marché, du panier moyen, du cycle de vente et de la précision de l'ICP.",
      method: [
        "Mesurer la qualité et le coût des leads inbound.",
        "Définir les comptes que l'outbound doit cibler.",
        "Adapter le message selon la température du lead.",
        "Comparer conversion, cycle et revenu par canal.",
      ],
      example:
        "Une marque connue peut recevoir des leads inbound ; une offre nouvelle devra souvent créer la demande en outbound.",
      mistakes: [
        "Traiter un lead inbound comme un prospect froid.",
        "Faire de l'outbound sans ICP.",
        "Comparer les canaux uniquement au volume.",
      ],
      practice:
        "Comparez vos 10 derniers clients : source, délai de conversion, valeur et qualité du cycle.",
    },
    scan: {
      signal: "Le canal génère du volume mais pas forcément les bons clients.",
      script:
        "Ce canal nous apporte-t-il les comptes que nous voulons vraiment signer ?",
      checklist: ["Inbound", "Outbound", "Qualité", "Coût", "Contrôle"],
      metric: "Revenu par canal d'acquisition.",
      flashFront: "Inbound / Outbound",
      flashBack: "Attirer la demande ou aller chercher la cible.",
    },
  },
  {
    id: "chasse-elevage",
    title: "Chasse vs élevage",
    category: "Prospection",
    level: "Fondation",
    timeToReview: "5 min",
    progress: 75,
    source: "Projet B Final",
    summary:
      "Distinguer acquisition de nouveaux clients et développement du portefeuille existant.",
    takeaway:
      "La chasse crée de nouveaux comptes ; l'élevage augmente la valeur et la fidélité des comptes existants.",
    detailed: {
      objective:
        "Savoir équilibrer conquête commerciale et développement client selon les objectifs de croissance.",
      context:
        "Utile pour organiser une équipe sales, définir des rôles ou choisir des priorités trimestrielles.",
      whyItMatters:
        "La chasse nourrit la croissance future, mais l'élevage sécurise la marge, l'expansion et la rétention.",
      terrain:
        "Les compétences se recoupent mais les rythmes diffèrent : la chasse demande ouverture et volume ; l'élevage demande relation, suivi et détection d'opportunités.",
      method: [
        "Séparer les objectifs acquisition et expansion.",
        "Identifier les comptes existants à potentiel.",
        "Définir les actions de prospection nouvelle.",
        "Mettre en place des revues de compte régulières.",
      ],
      example:
        "Un commercial chasse des PME jamais contactées ; un account manager développe un client existant avec une offre complémentaire.",
      mistakes: [
        "Négliger les clients existants.",
        "Faire porter chasse et élevage sans priorité claire.",
        "Mesurer les deux activités avec le même indicateur.",
      ],
      practice:
        "Classez votre semaine commerciale entre chasse et élevage, puis vérifiez si cela correspond à vos objectifs.",
    },
    scan: {
      signal: "La croissance stagne malgré un portefeuille client actif.",
      script:
        "Faut-il ouvrir de nouveaux comptes ou mieux développer les comptes actuels ?",
      checklist: ["Acquisition", "Expansion", "Rétention", "Compte", "Potentiel"],
      metric: "Part du revenu nouveau vs revenu d'expansion.",
      flashFront: "Chasse / Élevage",
      flashBack: "Nouveaux clients vs valeur des clients existants.",
    },
  },
  {
    id: "pipeline-funnel",
    title: "Pipeline / funnel",
    category: "Stratégie",
    level: "Fondation",
    timeToReview: "6 min",
    progress: 80,
    source: "Projet A Final",
    summary:
      "Visualiser les étapes entre premier contact et signature pour piloter les conversions.",
    takeaway:
      "Le funnel montre les conversions ; le pipeline montre les opportunités à piloter.",
    detailed: {
      objective:
        "Comprendre où se trouvent les prospects, combien avancent et où le cycle commercial bloque.",
      context:
        "À utiliser pour forecast, revues commerciales, priorisation des relances et amélioration des conversions.",
      whyItMatters:
        "Sans lecture du pipeline, l'équipe confond activité et avancement réel. Le funnel révèle les pertes entre étapes.",
      terrain:
        "Chaque étape doit correspondre à un comportement observable du prospect, pas à l'optimisme du commercial.",
      method: [
        "Définir les étapes clés du cycle.",
        "Mesurer le volume et la conversion par étape.",
        "Repérer les goulots d'étranglement.",
        "Agir sur l'étape qui limite le plus le revenu.",
      ],
      example:
        "Si beaucoup de démos ne deviennent pas propositions, le problème peut venir de la qualification ou de la valeur perçue.",
      mistakes: [
        "Créer des étapes trop subjectives.",
        "Garder des deals morts dans le pipeline.",
        "Ne regarder que le montant total.",
      ],
      practice:
        "Notez le taux de conversion entre chaque étape et choisissez une seule étape à améliorer ce mois-ci.",
    },
    scan: {
      signal: "Le pipeline paraît rempli mais les signatures n'arrivent pas.",
      script:
        "À quelle étape perdons-nous le plus d'opportunités qualifiées ?",
      checklist: ["Étapes", "Volume", "Conversion", "Blocage", "Action"],
      metric: "Taux de conversion entre étapes.",
      flashFront: "Pipeline",
      flashBack: "Voir où les deals avancent, bloquent ou sortent.",
    },
  },
  {
    id: "growth-hacking",
    title: "Growth hacking",
    category: "Stratégie",
    level: "Intermédiaire",
    timeToReview: "6 min",
    progress: 85,
    source: "Projet B Final",
    summary:
      "Tester rapidement des leviers d'acquisition et d'activation pour accélérer la croissance.",
    takeaway:
      "Le growth hacking est une méthode d'expérimentation, pas une collection d'astuces.",
    detailed: {
      objective:
        "Identifier, tester et mesurer des actions à fort potentiel de croissance avec peu de ressources.",
      context:
        "Utile pour startups, lancement d'offre, acquisition digitale, activation ou amélioration de conversion.",
      whyItMatters:
        "La croissance vient rarement d'une idée parfaite. Elle vient d'un rythme de tests, de mesures et d'apprentissages rapides.",
      terrain:
        "Un bon test growth doit avoir une hypothèse, une cible, une métrique et une durée courte.",
      method: [
        "Formuler une hypothèse de croissance.",
        "Prioriser selon impact, confiance et effort.",
        "Lancer un test simple et mesurable.",
        "Garder, améliorer ou abandonner selon les résultats.",
      ],
      example:
        "Tester deux angles de prospection LinkedIn pendant 10 jours et comparer taux d'acceptation, réponse et rendez-vous.",
      mistakes: [
        "Copier des hacks sans stratégie.",
        "Tester trop de choses à la fois.",
        "Ne pas mesurer le bon indicateur.",
      ],
      practice:
        "Écrivez trois hypothèses growth et choisissez celle qui a le meilleur ratio impact/effort.",
    },
    scan: {
      signal: "La croissance est lente et les actions ne sont pas vraiment testées.",
      script:
        "Quelle hypothèse pouvons-nous tester en une semaine avec une métrique claire ?",
      checklist: ["Hypothèse", "Test", "Métrique", "Durée", "Apprentissage"],
      metric: "Nombre de tests utiles par mois.",
      flashFront: "Growth",
      flashBack: "Tester vite, mesurer juste, apprendre vraiment.",
    },
  },
  {
    id: "rse",
    title: "RSE",
    category: "Stratégie",
    level: "Fondation",
    timeToReview: "5 min",
    progress: 90,
    source: "Projet A Final",
    summary:
      "Intégrer les enjeux sociaux, environnementaux et éthiques dans la stratégie commerciale.",
    takeaway:
      "La RSE devient commerciale quand elle influence la confiance, la préférence et les critères d'achat.",
    detailed: {
      objective:
        "Comprendre comment les engagements responsables peuvent renforcer la crédibilité et répondre aux attentes clients.",
      context:
        "Utile dans les appels d'offres, grands comptes, achats responsables, marque employeur et différenciation.",
      whyItMatters:
        "De plus en plus d'acheteurs évaluent les fournisseurs sur leur impact, leur transparence et leur conformité. La RSE peut devenir un critère de décision.",
      terrain:
        "Il faut rester concret. Les promesses vagues fragilisent la confiance ; les preuves, engagements mesurables et limites assumées la renforcent.",
      method: [
        "Identifier les critères RSE importants pour les clients.",
        "Préparer des preuves : labels, actions, chiffres, politiques.",
        "Relier la RSE à la valeur client.",
        "Éviter les affirmations non vérifiables.",
      ],
      example:
        "Dans un appel d'offres, documenter les pratiques d'inclusion, de sobriété numérique ou de conformité peut sécuriser la décision.",
      mistakes: [
        "Faire du greenwashing.",
        "Parler RSE sans preuve.",
        "Déconnecter la RSE des enjeux client.",
      ],
      practice:
        "Listez trois preuves RSE utilisables dans une proposition commerciale et une limite à formuler honnêtement.",
    },
    scan: {
      signal: "Le client demande des garanties responsables ou une politique fournisseur.",
      script:
        "Voici ce que nous pouvons prouver aujourd'hui, et ce que nous sommes en train d'améliorer.",
      checklist: ["Preuve", "Impact", "Transparence", "Confiance", "Critère"],
      metric: "Taux de dossiers où la preuve RSE est fournie.",
      flashFront: "RSE",
      flashBack: "Responsabilité prouvée, pas promesse floue.",
    },
  },
  {
    id: "agents-ia-api-mcp",
    title: "Agents IA / API / MCP",
    category: "IA",
    level: "Avancé",
    timeToReview: "8 min",
    progress: 100,
    source: "Projet B Final",
    summary:
      "Comprendre comment les agents IA, API et MCP automatisent des tâches commerciales avec contexte et outils.",
    takeaway:
      "Un agent IA utile combine un objectif, des données fiables, des outils connectés et des garde-fous.",
    detailed: {
      objective:
        "Identifier les cas d'usage où l'IA peut assister ou automatiser la préparation, la recherche, la qualification ou le suivi commercial.",
      context:
        "Utile pour enrichissement de leads, préparation de rendez-vous, synthèses CRM, génération de messages ou analyse de pipeline.",
      whyItMatters:
        "L'IA devient plus utile quand elle peut accéder au bon contexte et agir via des outils. Les API connectent les systèmes ; MCP standardise l'accès aux ressources et outils.",
      terrain:
        "Le risque principal n'est pas seulement technique : c'est l'automatisation d'un mauvais processus. Il faut commencer par une tâche claire, fréquente et vérifiable.",
      method: [
        "Choisir un cas d'usage commercial répétitif.",
        "Définir les données nécessaires et leur source.",
        "Connecter les outils via API ou serveur MCP si pertinent.",
        "Ajouter validation humaine, logs et limites d'action.",
      ],
      example:
        "Un agent peut préparer une fiche compte avant rendez-vous en lisant CRM, site web, notes précédentes et actualités, puis proposer questions et risques.",
      mistakes: [
        "Automatiser sans données fiables.",
        "Laisser l'agent agir sans garde-fous.",
        "Créer une solution complexe pour une tâche rare.",
      ],
      practice:
        "Choisissez une tâche sales hebdomadaire et décrivez : entrée, contexte, action attendue, contrôle humain et résultat mesurable.",
    },
    scan: {
      signal: "Une tâche commerciale répétitive consomme du temps et dépend de plusieurs sources.",
      script:
        "Quelle partie peut être préparée par l'IA, et quelle partie doit rester validée par l'humain ?",
      checklist: ["Objectif", "Données", "API", "MCP", "Garde-fous"],
      metric: "Temps gagné par tâche sans baisse de qualité.",
      flashFront: "Agent IA",
      flashBack: "Objectif clair + contexte fiable + outils + contrôle.",
    },
  },
];
