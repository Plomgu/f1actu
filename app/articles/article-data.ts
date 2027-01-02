/**
 * Articles publiés sur le site.
 *
 * Pour publier un article : ajouter une entrée dans `articles` (le plus récent
 * en premier). La photo de couverture se place dans /public/articles/ et
 * doit idéalement faire au moins 1600 × 900 px (format 16:9).
 */

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; author?: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "keyFigures"; title: string; items: { value: string; label: string }[] }
  | {
      type: "standings";
      title: string;
      note?: string;
      /** Écart affiché par rapport au premier de la liste (défaut) ou au précédent. */
      gapFrom?: "first" | "previous";
      /** Unité affichée après chaque valeur (défaut : « pts »). */
      unit?: string;
      rows: { position: number; name: string; team: string; points: number; color: string; highlight?: boolean }[];
    };

export type Article = {
  slug: string;
  category: string;
  title: string;
  /** Chapô : 1 à 3 phrases qui résument l'article, affichées sous le titre. */
  lead: string;
  /**
   * Photo de couverture, sans texte incrusté (elle est recadrée dans le
   * carrousel et les cartes). `social` : variante facultative avec titre
   * incrusté, utilisée uniquement pour les partages (Facebook, X, WhatsApp…).
   */
  cover: { src: string; alt: string; credit?: string; social?: string };
  author: string;
  /** Date ISO (AAAA-MM-JJ). */
  publishedAt: string;
  /** Date de dernière mise à jour (ISO), si l'article a été modifié. */
  updatedAt?: string;
  tags: string[];
  /**
   * Fiches du site liées à l'article (slugs des URL /pilotes/…, /ecuries/…,
   * /circuits/…). L'article y est alors proposé automatiquement.
   */
  related?: { drivers?: string[]; teams?: string[]; circuits?: string[] };
  body: ArticleBlock[];
  /** Sources citées, affichées en bas de l'article. */
  sources?: { name: string; url: string }[];
};

export const articles: Article[] = [
  {
    slug: "ferrari-vigna-menace-demission-horner-rumeur",
    category: "Coulisses",
    title: "Rumeur : Vigna prêt à claquer la porte de Ferrari si Horner arrive ?",
    lead:
      "Selon le journaliste italien Umberto Zapelloni, Benedetto Vigna aurait menacé de démissionner si Christian Horner était nommé aux conditions qu'il réclame. C'est une rumeur : Ferrari n'a rien annoncé. Mais elle révèle un bras de fer au sommet de Maranello, à six semaines de la présentation de la nouvelle voiture.",
    cover: {
      src: "/articles/ferrari-guerre-des-chefs-vigna-horner.jpg",
      alt: "Illustration : Benedetto Vigna et Christian Horner face à face, séparés par une fissure, devant l'usine Ferrari, avec le titre « Ferrari : la guerre des chefs » et la mention « rumeur »",
      credit: "Illustration : DR",
      social: "/articles/ferrari-guerre-des-chefs-vigna-horner-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2027-01-02",
    tags: ["Ferrari", "Benedetto Vigna", "Christian Horner", "John Elkann", "Piero Ferrari", "Jérôme d'Ambrosio", "Massimo Rivola", "Antonello Coletta", "Rumeur"],
    related: {
      drivers: ["lewis-hamilton", "charles-leclerc"],
      teams: ["ferrari", "redbull"],
    },
    body: [
      {
        type: "p",
        text:
          "Après Jérôme d'Ambrosio, l'outsider dont nous dressions le portrait le 30 décembre, la succession de Frédéric Vasseur prend un tour plus explosif. Sur son blog, le journaliste italien Umberto Zapelloni affirme que Benedetto Vigna, directeur général de Ferrari et patron de l'écurie par intérim, aurait menacé de démissionner si Christian Horner obtenait le poste aux conditions qu'il réclame. L'information, reprise par Nextgen-Auto et TheJudge13, n'a été ni confirmée ni démentie par Ferrari.",
      },
      {
        type: "list",
        items: [
          "Officiel : Frédéric Vasseur a démissionné le 14 décembre. Benedetto Vigna assure l'intérim, et Ferrari dit étudier « des candidatures internes et externes ».",
          "Rumeur : Vigna aurait menacé de partir si Horner arrivait avec les pleins pouvoirs (Umberto Zapelloni).",
          "Rumeur : John Elkann et Piero Ferrari seraient favorables à Horner (BBC, Corriere dello Sport).",
        ],
      },
      { type: "h2", text: "Le cœur du conflit : qui commande ?" },
      {
        type: "p",
        text:
          "Le désaccord ne porte pas tant sur l'homme que sur ses conditions. Selon la BBC, citée par Nextgen-Auto, Horner voudrait un contrôle total de l'activité F1 de Ferrari, et ne rendre de comptes qu'au président John Elkann, sans passer par Vigna. Toujours selon la BBC, il accepterait un salaire inférieur aux quelque 10 millions d'euros annuels qu'il touchait chez Red Bull : Ferrari envisagerait 6 à 8 millions par an, plus une forte prime en cas de titre, pour un contrat de deux ans extensible à cinq.",
      },
      {
        type: "p",
        text:
          "C'est précisément ce que Vigna refuserait. Le directeur général avait pourtant fixé le cadre après le départ de Vasseur : « Fred devait avoir de l'autonomie, et le nouveau directeur d'équipe devra disposer de la même autonomie. » Mais de l'autonomie à un lien direct avec le président, il y a un pas. Zapelloni décrit Maranello comme une poudrière.",
      },
      { type: "h2", text: "Elkann et Piero Ferrari contre Vigna" },
      {
        type: "p",
        text:
          "Le bras de fer oppose deux camps. D'un côté, le président John Elkann, qui aurait repris contact avec Horner, et le vice-président Piero Ferrari, le fils du fondateur, qui soutiendrait sa candidature. De l'autre, Vigna, qui préférerait une solution qui lui laisse un droit de regard. Selon Nextgen-Auto, trois profils auraient sa préférence :",
      },
      {
        type: "list",
        items: [
          "Jérôme d'Ambrosio, directeur d'équipe adjoint de la Scuderia depuis octobre 2024.",
          "Antonello Coletta, responsable du programme d'endurance de Ferrari, même si, selon TheJudge13, il préférerait rester à son poste.",
          "Massimo Rivola, ancien directeur sportif de la Scuderia et actuel patron d'Aprilia Racing en MotoGP, longtemps donné favori avant que les discussions ne butent, elles aussi, sur l'étendue de ses pouvoirs.",
        ],
      },
      {
        type: "p",
        text:
          "Horner, lui, n'a fait aucun commentaire. Écarté de Red Bull en juillet 2025 après vingt ans à sa tête, il affiche un palmarès qu'aucun autre candidat ne peut présenter : six titres constructeurs et huit titres pilotes.",
      },
      { type: "h2", text: "Les tifosi ont choisi leur camp" },
      {
        type: "p",
        text:
          "Sur les réseaux sociaux, une partie des supporters a tranché. Vigna n'a publié qu'une seule fois sur Instagram, en 2024. Selon Nextgen-Auto, ce message compte désormais environ 2 000 commentaires, dont beaucoup l'invitent à mettre sa menace à exécution, avec les mots-clés #VignaOut et #HornerIn. Un signe de la frustration des tifosi après une saison 2026 sans titre, face à une Mercedes intouchable.",
      },
      { type: "h2", text: "Une échéance : le 17 février" },
      {
        type: "p",
        text:
          "Le temps presse. La nouvelle Ferrari doit être présentée le 17 février, la veille du grand show de lancement de la saison à Milan, et les essais de Bahreïn commenceront le 24 février. Selon la BBC, la nomination du nouveau directeur d'équipe devrait intervenir au plus tard début février. D'ici là, John Elkann devra trancher : offrir à Horner les pleins pouvoirs, au risque de perdre son directeur général, ou choisir un profil plus consensuel.",
      },
      {
        type: "p",
        text:
          "Rappelons-le : à ce stade, il s'agit d'informations de presse. Ni la menace de Vigna, ni les conditions prêtées à Horner, ni les positions d'Elkann et de Piero Ferrari n'ont été confirmées officiellement.",
      },
    ],
    sources: [
      { name: "Nextgen-Auto — « Vigna Out, Horner In » : les tifosi réclament le départ de Vigna pour faire venir Horner chez Ferrari", url: "https://motorsport.nextgen-auto.com/fr/formule-1/vigna-out-horner-in-les-tifosi-reclament-le-depart-de-vigna-pour-faire-venir,214675.html" },
      { name: "Nextgen-Auto — Horner se rapproche de Ferrari mais exige les pleins pouvoirs", url: "https://motorsport.nextgen-auto.com/fr/formule-1/horner-se-rapproche-de-ferrari-mais-exige-les-pleins-pouvoirs,214632.html" },
      { name: "TheJudge13 — Ferrari leadership crisis looms as Benedetto Vigna reportedly threatens to quit over Horner", url: "https://thejudge13.com/2027/01/01/ferrari-vigna-reportedly-threatens-to-quit-over-christian-horner/" },
      { name: "TheJudge13 — Ferrari's Horner pursuit gains support from Piero Ferrari as leadership rift emerges", url: "https://thejudge13.com/2026/12/23/ferrari-christian-horner-leadership-search-authority/" },
    ],
  },
  {
    slug: "antonelli-garde-numero-12-14-pilotes-fin-contrat-2027",
    category: "Transferts",
    title: "Antonelli refuse le n°1… et 14 pilotes jouent leur avenir en 2027",
    lead:
      "Champion du monde, Kimi Antonelli gardera son n°12 en 2027 : aucune voiture ne portera le n°1. Sur la grille, 14 des 22 pilotes arriveront en fin de contrat à la fin de la saison, dont George Russell, Isack Hadjar et Fernando Alonso. Le mercato 2028 commence maintenant.",
    cover: {
      src: "/articles/antonelli-12-plutot-que-1-contrats-2027.jpg",
      alt: "Illustration : Kimi Antonelli en combinaison Mercedes, un n°1 barré et un n°12, et une liste « contrats fin 2027 » avec Russell, Antonelli, Hadjar, Alonso, Albon et Bearman",
      credit: "Illustration : DR",
      social: "/articles/antonelli-12-plutot-que-1-contrats-2027-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2027-01-02",
    tags: ["Kimi Antonelli", "Numéros", "Contrats", "Mercato", "George Russell", "Fernando Alonso", "Isack Hadjar", "Saison 2027"],
    related: {
      drivers: [
        "kimi-antonelli", "george-russell", "lando-norris", "lewis-hamilton", "isack-hadjar", "fernando-alonso",
        "alexander-albon", "oliver-bearman", "valtteri-bottas", "liam-lawson", "arvid-lindblad", "franco-colapinto",
        "nico-hulkenberg", "gabriel-bortoleto", "lance-stroll",
      ],
      teams: ["mercedes", "redbull", "aston-martin", "williams", "haas"],
    },
    body: [
      {
        type: "p",
        text:
          "En 2027, le n°1 ne sera pas sur la grille. Sacré à Mexico, Kimi Antonelli avait le droit de le porter, mais il a choisi de garder le n°12, confirmé par la liste officielle des engagés. Lando Norris, qui l'avait arboré en 2026 après son titre de 2025, reprend son n°4.",
      },
      { type: "h2", text: "Pourquoi Antonelli garde le 12" },
      {
        type: "p",
        text:
          "Le 12 est d'abord un hommage : c'est le numéro avec lequel Ayrton Senna, son idole, a remporté son premier titre, avec McLaren, en 1988. Antonelli y voit aussi une manière de rester humble et de repartir de zéro. Et il l'avoue, la superstition a joué.",
      },
      {
        type: "quote",
        text:
          "Pour être honnête, je suis très superstitieux, et le numéro 1 ne m'a jamais porté chance. Chaque fois que je l'ai mis, ça s'est très mal passé.",
        author: "Kimi Antonelli, à RacingNews365",
      },
      {
        type: "p",
        text:
          "Depuis l'arrivée des numéros personnels en 2014, un seul champion avait déjà refusé le n°1 : Lewis Hamilton, resté fidèle à son 44 lors de ses six défenses de titre. Sebastian Vettel, Max Verstappen et Lando Norris l'ont tous porté. Nico Rosberg, lui, avait pris sa retraite juste après son titre de 2016.",
      },
      { type: "h2", text: "14 pilotes en fin de contrat" },
      {
        type: "p",
        text:
          "L'autre grand dossier de la saison se jouera en coulisses. Selon le décompte de RacingNews365, 14 des 22 pilotes de la grille ont un contrat qui s'achève fin 2027 :",
      },
      {
        type: "list",
        items: [
          "Mercedes : Kimi Antonelli et George Russell.",
          "Red Bull : Isack Hadjar.",
          "Racing Bulls : Liam Lawson et Arvid Lindblad.",
          "Alpine : Franco Colapinto.",
          "Haas : Oliver Bearman et Rafael Câmara.",
          "Audi : Nico Hülkenberg et Gabriel Bortoleto.",
          "Williams : Alex Albon.",
          "Aston Martin : Fernando Alonso et Lance Stroll (la durée exacte de sa prolongation n'a pas été rendue publique).",
          "Cadillac : Valtteri Bottas.",
        ],
      },
      {
        type: "p",
        text:
          "À l'inverse, huit pilotes sont tranquilles. Max Verstappen (Red Bull) et Lando Norris (McLaren) sont liés jusqu'en 2030, Sergio Pérez (Cadillac) jusqu'en 2029. Lewis Hamilton et Charles Leclerc (Ferrari), Oscar Piastri (McLaren), Pierre Gasly (Alpine) et Carlos Sainz (Williams) le sont jusqu'en 2028. Pour Hamilton, la date n'a jamais été officialisée par Ferrari, et certaines sources évoquaient jusqu'ici une fin de contrat en 2027.",
      },
      { type: "h2", text: "Russell sous pression" },
      {
        type: "p",
        text:
          "Le cas le plus brûlant est chez Mercedes. Antonelli est considéré comme la pierre angulaire de l'équipe pour les années à venir, et une prolongation semble n'être qu'une question de temps. Pour Russell, c'est une autre histoire. Nettement dominé en 2026 (294 points et 3 victoires, contre 442 points et 10 victoires pour son équipier), le Britannique ne peut pas se permettre une deuxième saison du même genre s'il veut garder son volant en 2028, estime RacingNews365.",
      },
      { type: "h2", text: "Alonso, la dernière ?" },
      {
        type: "p",
        text:
          "Chez Aston Martin, Fernando Alonso a prolongé jusqu'à fin 2027. Il aura 45 ans au départ de la saison et 46 en juillet, et sort d'une année à 7 points, tous inscrits par lui. Cette prolongation pourrait bien être la dernière : avec l'arrivée de Jonathan Wheatley et une nouvelle voiture, 2027 dira si le double champion du monde a encore un projet à la hauteur de ses ambitions.",
      },
      {
        type: "p",
        text:
          "Ailleurs, les enjeux ne manquent pas. Hadjar, s'il confirme chez Red Bull, devrait être prolongé, ce qui laisserait peu de place à Liam Lawson dans la famille Red Bull. Bearman, lui, a les deux baquets Ferrari bloqués jusqu'en 2028. Et chez Cadillac, Bottas devra convaincre pour garder sa place face au pilote de réserve Colton Herta.",
      },
    ],
    sources: [
      { name: "RacingNews365 — The 14 drivers seeking a new deal at the end of the 2027 F1 season", url: "https://racingnews365.com/the-14-drivers-seeking-a-new-deal-at-the-end-of-the-2027-f1-season" },
      { name: "RacingNews365 — Everything that is changing in F1 for the 2027 season", url: "https://racingnews365.com/everything-that-is-changing-in-f1-for-the-2027-season" },
      { name: "RacingNews365 — Kimi Antonelli explains decision to reject F1 world champion privilege", url: "https://racingnews365.com/kimi-antonelli-explains-decision-to-reject-f1-world-champion-privilege" },
    ],
  },
  {
    slug: "soufflerie-2027-mercedes-bridee-aston-martin-cadillac-avantagees",
    category: "Technique",
    title: "Soufflerie : Mercedes bridée, Aston Martin et Cadillac avantagées en 2027",
    lead:
      "Les limites de soufflerie du premier semestre 2027 sont connues. Championne, Mercedes a droit à 70 % du quota de référence ; Aston Martin et Cadillac, dernières, à 115 %, soit 64 % de passages en plus. Comment fonctionne ce système, et peut-il vraiment relancer Aston Martin ?",
    cover: {
      src: "/articles/qui-a-le-plus-de-soufflerie-2027.jpg",
      alt: "Infographie « Qui a le plus de soufflerie ? » : limites du premier semestre 2027, Aston Martin et Cadillac 115 %, Red Bull 80 %, Ferrari 75 %, Mercedes 70 %",
      credit: "Illustration : DR",
      social: "/articles/qui-a-le-plus-de-soufflerie-2027-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2027-01-02",
    tags: ["Soufflerie", "Règlement", "Aérodynamique", "Mercedes", "Aston Martin", "Cadillac", "Williams", "Saison 2027"],
    related: {
      drivers: ["fernando-alonso", "lance-stroll"],
      teams: ["mercedes", "aston-martin", "cadillac", "williams", "ferrari", "redbull"],
    },
    body: [
      {
        type: "p",
        text:
          "En Formule 1, le temps de soufflerie est compté, et il n'est pas le même pour tout le monde. Les limites du premier semestre 2027 ont été publiées, et elles suivent fidèlement le classement des constructeurs 2026. Mercedes, championne, est la plus bridée. Aston Martin et Cadillac, 10e et 11e, sont les mieux servies.",
      },
      {
        type: "keyFigures",
        title: "Par période de développement",
        items: [
          { value: "224", label: "passages en soufflerie pour Mercedes (70 %)" },
          { value: "368", label: "pour Aston Martin et Cadillac (115 %)" },
          { value: "+64 %", label: "de passages pour les deux dernières par rapport à la championne" },
          { value: "108,5 %", label: "pour Williams, pénalisée après son dépassement budgétaire" },
        ],
      },
      { type: "h2", text: "Comment fonctionne le système" },
      {
        type: "p",
        text:
          "Depuis 2021, les essais aérodynamiques sont limités par le règlement, et répartis selon un barème dégressif : plus une équipe est bien classée, moins elle a de temps. La référence, 100 %, correspond à 320 passages en soufflerie et 80 heures de soufflage par période, ainsi qu'à 2 000 géométries nouvelles testées en simulation numérique (CFD). Seul compte le temps où l'air dépasse 15 m/s dans la veine.",
      },
      {
        type: "p",
        text:
          "Le champion reçoit 70 % de cette référence, puis chaque place rapporte 5 points de plus, jusqu'à un plafond de 115 % atteint dès la 10e place. Le premier semestre est découpé en trois périodes : la première va du 1er janvier au 7 mars, avant le Grand Prix de Bahreïn, et les suivantes durent huit semaines, jusqu'au 27 juin. Ce jour-là, le classement 2027 du moment fixera les quotas jusqu'au 31 décembre. Ces chiffres sont des plafonds, pas un temps garanti.",
      },
      {
        type: "list",
        items: [
          "Mercedes (1re) : 70 %, 224 passages, 56 h.",
          "Ferrari (2e) : 75 %, 240 passages, 60 h.",
          "Red Bull (3e) : 80 %, 256 passages, 64 h.",
          "McLaren (4e) : 85 %, 272 passages, 68 h.",
          "Racing Bulls (5e) : 90 %, 288 passages, 72 h.",
          "Alpine (6e) : 95 %, 304 passages, 76 h.",
          "Haas (7e) : 100 %, 320 passages, 80 h.",
          "Audi (8e) : 105 %, 336 passages, 84 h.",
          "Williams (9e) : 108,5 %, 348 passages, 86,8 h.",
          "Aston Martin (10e) et Cadillac (11e) : 115 %, 368 passages, 92 h.",
        ],
      },
      {
        type: "p",
        text:
          "Sur l'ensemble des trois périodes du semestre, l'écart devient conséquent : 1 104 passages pour Aston Martin et Cadillac, contre 672 pour Mercedes, selon nos calculs. Un vrai coup de pouce pour les dernières, sans rien retirer au plafond budgétaire, qui reste le même pour tous.",
      },
      { type: "h2", text: "Williams paie son dépassement budgétaire" },
      {
        type: "p",
        text:
          "Neuvième du championnat, Williams aurait dû recevoir 110 %. Mais l'équipe de James Vowles purge une réduction de 1,5 point pendant douze mois, sanction de son dépassement du plafond budgétaire 2025 (627 000 livres, soit 0,48 %). Elle passe donc à 108,5 %, soit 348 passages au lieu de 352. Nextgen-Auto évoque toutefois la possibilité que la réduction ne s'applique qu'au second semestre ; les autres sources l'appliquent dès janvier.",
      },
      { type: "h2", text: "Aston Martin peut-elle en profiter ?" },
      {
        type: "p",
        text:
          "C'est toute la question. Aston Martin sort d'une saison 2026 catastrophique : 10e sur 11, avec 7 points, tous marqués par Fernando Alonso. Avec 115 %, elle dispose du maximum autorisé, et d'une nouvelle direction, avec Jonathan Wheatley aux commandes depuis le 1er janvier. Dès septembre, Enrico Cardile avait prévenu que la voiture 2027 serait entièrement nouvelle : « Chaque pièce sera nouvelle. Tout aura été amélioré. »",
      },
      {
        type: "p",
        text:
          "Mais la soufflerie ne fait pas tout. Une partie des difficultés d'Aston Martin venait du moteur Honda, et le temps de soufflerie n'y change rien. Le système aide à resserrer les écarts d'aérodynamique, pas à combler un déficit de puissance. Et face à elle, Cadillac, qui dispose des mêmes 115 %, a aussi tout à gagner. Réponse lors des essais de Bahreïn, du 24 au 27 février.",
      },
    ],
    sources: [
      { name: "Nextgen-Auto — La F1 a officialisé les compensations de développement pour le début 2027", url: "https://motorsport.nextgen-auto.com/fr/formule-1/la-f1-a-officialise-les-compensations-de-developpement-pour-le-debut-2027,214486.html" },
      { name: "F1 News — F1 2027 : Aston Martin et Cadillac ont droit à 144 essais en soufflerie de plus que Mercedes", url: "https://f1news.fr/f1-2027-quotas-soufflerie-cfd-aston-martin-cadillac-mercedes" },
      { name: "Formule 1 FR — Soufflerie en F1 en 2027 : Mercedes au régime, Aston Martin et Cadillac les mieux servies", url: "https://www.formule1fr.com/news/soufflerie-en-f1-en-2027-mercedes-au-regime-aston-martin-et-cadillac-les-mieux-s" },
      { name: "Nextgen-Auto — Interview de Cardile : l'Aston Martin de 2027 sera « une voiture complètement nouvelle »", url: "https://motorsport.nextgen-auto.com/fr/formule-1/interview-cardile-l-aston-martin-f1-de-2027-sera-une-voiture-completement,211064.html" },
    ],
  },
  {
    slug: "aston-martin-ere-wheatley-commence-jour-1",
    category: "Coulisses",
    title: "Aston Martin : l'ère Wheatley commence aujourd'hui",
    lead:
      "Jonathan Wheatley devient officiellement directeur d'équipe d'Aston Martin ce 1er janvier 2027. Il hérite d'une équipe sortie d'une saison à 7 points, d'un partenariat Honda à relancer et d'une nouvelle organisation autour d'Adrian Newey. Tour d'horizon du chantier qui l'attend dès son premier jour.",
    cover: {
      src: "/articles/aston-martin-ere-wheatley-jour-1.jpg",
      alt: "À gauche, le siège d'Aston Martin à Silverstone, bâtiment gris aux grandes baies vitrées ; à droite, Jonathan Wheatley bras croisés, casque sur les oreilles, au bord de la piste",
      credit:
        "L'usine Aston Martin de Silverstone · Photo : DR. Jonathan Wheatley, alors chez Audi, au Grand Prix de Chine 2026 · Photo : Liauzh / Wikimedia Commons, licence CC BY 4.0, recadrée",
      social: "/articles/aston-martin-ere-wheatley-jour-1-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2027-01-01",
    tags: ["Aston Martin", "Jonathan Wheatley", "Adrian Newey", "Enrico Cardile", "Honda", "Saison 2027"],
    related: {
      drivers: ["fernando-alonso", "lance-stroll"],
      teams: ["aston-martin", "audi", "redbull"],
    },
    body: [
      {
        type: "p",
        text:
          "C'est le grand jour. Annoncé le 10 décembre, Jonathan Wheatley prend officiellement ses fonctions de directeur d'équipe d'Aston Martin ce 1er janvier 2027. L'ancien directeur sportif de Red Bull aura la charge de l'équipe en piste, des opérations de course et de la performance. Il rendra compte à Adrian Newey, qui retrouve son seul rôle de « Managing Technical Partner », l'associé chargé de la technique.",
      },
      {
        type: "keyFigures",
        title: "Ce dont hérite Wheatley",
        items: [
          { value: "7 pts", label: "marqués en 2026, tous par Fernando Alonso" },
          { value: "10e", label: "sur 11 au championnat des constructeurs" },
          { value: "5e", label: "directeur d'équipe depuis 2021, selon The Race" },
          { value: "72 jours", label: "avant le premier Grand Prix, le 14 mars à Bahreïn" },
        ],
      },
      { type: "h2", text: "Une nouvelle organisation autour de Newey" },
      {
        type: "p",
        text:
          "L'arrivée de Wheatley complète une réorganisation en profondeur de la direction. Enrico Cardile, jusqu'ici directeur technique, est promu directeur général chargé de la performance et de la technique. Wheatley et lui rendent compte directement à Newey. Aston Martin a aussi recruté Paul Field comme directeur des opérations et Janet Wessels comme directrice des ressources humaines.",
      },
      {
        type: "p",
        text:
          "Newey avait pris lui-même le titre de directeur d'équipe fin 2025, « à titre temporaire », selon ses mots. Il a expliqué qu'il était apparu clairement, à Lawrence Stroll et à lui, qu'il fallait restructurer une partie de la direction. Il présente Wheatley comme « la dernière pièce du puzzle ».",
      },
      {
        type: "quote",
        text:
          "J'ai déjà travaillé avec Jonathan, donc je sais de première main l'expérience et la valeur qu'il va apporter.",
        author: "Adrian Newey, lors de l'annonce du 10 décembre",
      },
      {
        type: "p",
        text:
          "Pour le propriétaire de l'équipe, l'organigramme est enfin complet. Avec l'arrivée de Wheatley et la promotion de Cardile, « nous avons enfin la bonne structure de direction », a déclaré Lawrence Stroll. La répartition des rôles rappelle celle de Red Bull, où Wheatley et Newey ont travaillé ensemble pendant des années : Newey conçoit la voiture à l'usine, Wheatley mène l'équipe sur les circuits.",
      },
      { type: "h2", text: "Un homme de terrain, revenu de l'épisode Audi" },
      {
        type: "p",
        text:
          "Wheatley a fait toute sa carrière en piste. Entré chez Benetton au début des années 1990, il y devient chef mécanicien, puis poursuit l'aventure sous les couleurs de Renault. En 2006, il rejoint la toute jeune équipe Red Bull comme team manager, avant d'en devenir le directeur sportif. Il y vivra six titres constructeurs et sept titres pilotes, selon Formula1.com.",
      },
      {
        type: "p",
        text:
          "Son premier poste de directeur d'équipe a tourné court. Arrivé chez Sauber en avril 2025 pour préparer l'arrivée d'Audi, il a quitté l'équipe le 20 mars 2026, « avec effet immédiat » et « pour raisons personnelles », après seulement deux courses. Mattia Binotto, le patron du projet Audi, a repris ses fonctions. La durée de son préavis n'a jamais été rendue publique.",
      },
      {
        type: "quote",
        text:
          "Ma priorité sera la piste : diriger l'équipe de course, rassembler les gens et créer un environnement qui nous permette de tirer le maximum de nos performances à chaque course.",
        author: "Jonathan Wheatley, lors de l'annonce de son arrivée",
      },
      { type: "h2", text: "Le chantier qui l'attend" },
      {
        type: "p",
        text:
          "Le premier défi est la stabilité. Selon The Race, Wheatley est le cinquième directeur d'équipe d'Aston Martin depuis que l'écurie a pris ce nom, en 2021 : Otmar Szafnauer, Mike Krack, Andy Cowell et Adrian Newey, à titre provisoire, l'ont précédé. Krack, resté ensuite responsable des opérations en piste, est parti fin 2026. Cowell a été repositionné pour épauler Honda.",
      },
      {
        type: "p",
        text:
          "Le deuxième défi est sportif. La première saison avec Honda a viré au cauchemar : 7 points en 23 manches, tous inscrits par Fernando Alonso, et une 10e place sur 11 chez les constructeurs, devant la seule Cadillac. Selon Formula1.com, les retards de développement, une voiture trop lourde et les problèmes du moteur Honda ont tous pesé. Relancer ce partenariat, sur lequel repose tout le projet de Lawrence Stroll, sera l'une de ses priorités.",
      },
      {
        type: "p",
        text:
          "Et le temps presse. La saison 2027 sera lancée le 18 février à Milan. Les équipes n'auront ensuite que quatre jours d'essais, du 24 au 27 février à Bahreïn, avant le premier Grand Prix, le 14 mars sur le même circuit. Wheatley, lui, ne cache pas l'ambition : construire une équipe capable de jouer les titres mondiaux.",
      },
    ],
    sources: [
      { name: "Formula1.com — Aston Martin announce Wheatley as new Team Principal in managerial reshuffle", url: "https://www.formula1.com/en/latest/article/aston-martin-announce-wheatley-as-new-team-principal-in-managerial-reshuffle.6H2o0obz0nexXWW5aSGsZV" },
      { name: "The Race — Wheatley joins Aston Martin as team boss in latest reshuffle", url: "https://www.the-race.com/formula-1/wheatley-joins-aston-martin-as-team-boss-in-latest-reshuffle" },
      { name: "Crash.net — Jonathan Wheatley joins Aston Martin as team principal for F1 2027", url: "https://www.crash.net/f1/news/1112257/1/jonathan-wheatley-joins-aston-martin-team-principal-f1-2027" },
      { name: "Formula1.com — Audi announce team boss Wheatley to leave with immediate effect", url: "https://www.formula1.com/en/latest/article/audi-announce-team-boss-wheatley-to-leave-with-immediate-effect.1WqcMA6UUNOuruqoQcPb3Q" },
    ],
  },
  {
    slug: "verstappen-pilote-annee-patrons-ecurie-2026-antonelli",
    category: "Classement",
    title: "Verstappen élu pilote de l'année par les patrons d'écurie, devant le champion Antonelli",
    lead:
      "Pour la sixième saison de suite, les directeurs d'écurie placent Max Verstappen en tête de leur classement annuel. Kimi Antonelli, pourtant champion du monde, n'est que 2e. Bonne nouvelle pour la France : Isack Hadjar et Pierre Gasly sont tous les deux dans le top 10.",
    cover: {
      src: "/articles/top-10-patrons-ecurie-2026.jpg",
      alt: "Le circuit de Yas Marina au coucher du soleil, sous un ciel orange et violet, projecteurs allumés",
      credit:
        "Le circuit de Yas Marina au coucher du soleil, en 2014 · Photo : Cesar I. Martins / Wikimedia Commons, licence CC BY 2.0, recadrée",
      social: "/articles/top-10-patrons-ecurie-2026-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-30",
    tags: ["Max Verstappen", "Kimi Antonelli", "Isack Hadjar", "Pierre Gasly", "Lando Norris", "Lewis Hamilton", "Liam Lawson", "Classement des patrons", "Saison 2026"],
    related: {
      drivers: ["max-verstappen", "kimi-antonelli", "lando-norris", "lewis-hamilton", "liam-lawson", "george-russell", "fernando-alonso", "charles-leclerc", "isack-hadjar", "pierre-gasly"],
      teams: ["redbull", "mercedes", "alpine"],
    },
    body: [
      {
        type: "p",
        text:
          "Le champion du monde n'est pas toujours le meilleur pilote. C'est en tout cas l'avis des directeurs d'écurie. Comme chaque fin d'année, Formula1.com leur a demandé de classer, de façon anonyme, les dix meilleurs pilotes de la saison. Le résultat, publié le 29 décembre, place Max Verstappen en tête, devant Kimi Antonelli, qui a pourtant remporté le titre.",
      },
      {
        type: "p",
        text:
          "Le principe est simple : chaque patron établit son top 10, et les places rapportent des points comme en course, de 25 pour le premier à 1 pour le dixième. Neuf directeurs ont participé. Ferrari, qui cherche toujours un successeur à Frédéric Vasseur, et Cadillac n'étaient pas représentés.",
      },
      { type: "h2", text: "Le top 10 des patrons" },
      {
        type: "list",
        items: [
          "1. Max Verstappen (Red Bull)",
          "2. Kimi Antonelli (Mercedes), champion du monde",
          "3. Lando Norris (McLaren)",
          "4. Lewis Hamilton (Ferrari)",
          "5. Liam Lawson (Racing Bulls)",
          "6. George Russell (Mercedes)",
          "7. Fernando Alonso (Aston Martin)",
          "8. Charles Leclerc (Ferrari)",
          "9. Isack Hadjar (Red Bull)",
          "10. Pierre Gasly (Alpine)",
        ],
      },
      { type: "h2", text: "Le champion n'est pas le meilleur ?" },
      {
        type: "p",
        text:
          "Antonelli a dominé la saison : 10 victoires, 442 points et le titre de plus jeune champion du monde de l'histoire. Mais les patrons ont surtout retenu la deuxième moitié de saison de Verstappen. Sur les onze dernières courses, le Néerlandais a signé dix podiums et cinq victoires, dont la finale à Abou Dhabi, avec une Red Bull qui partait de très loin.",
      },
      {
        type: "keyFigures",
        title: "Verstappen sur les 11 dernières courses",
        items: [
          { value: "10", label: "podiums" },
          { value: "5", label: "victoires" },
          { value: "6", label: "saisons de suite en tête du vote des patrons" },
          { value: "2e", label: "au championnat, derrière Antonelli" },
        ],
      },
      {
        type: "p",
        text:
          "Ce vote récompense donc le pilotage plus que le résultat. Ce n'est pas nouveau : en 2025 déjà, Verstappen était en tête alors que le titre était revenu à Lando Norris. Cette année, Norris est 3e, devant Lewis Hamilton, qui fait son retour dans le classement.",
      },
      { type: "h2", text: "Hadjar et Gasly, les deux Français du top 10" },
      {
        type: "p",
        text:
          "Isack Hadjar termine 9e, comme l'an dernier. Pour sa première saison chez Red Bull, à côté de Verstappen, le Français a marqué 130 points, signé trois podiums et décroché sa première pole position à Abou Dhabi. Le duel avec son coéquipier a été très déséquilibré, mais Formula1.com parle d'une première saison « encourageante ». Il a aussi manqué trois Grands Prix en cours de saison, blessé au poignet.",
      },
      {
        type: "p",
        text:
          "Pierre Gasly fait son entrée dans le classement, à la 10e place. Il est le seul pilote Alpine retenu. Avec une voiture qui ne jouait pas les premiers rôles, il a marqué 54 points et offert à l'équipe sa seule pole position de l'année, à Monza. Il a aussi dominé son coéquipier Franco Colapinto en qualifications, 18 fois sur 23.",
      },
      { type: "h2", text: "Les surprises : Lawson 5e, Alonso 7e, Piastri absent" },
      {
        type: "p",
        text:
          "Liam Lawson est la belle surprise du classement : 5e, devant George Russell, après la meilleure saison de sa carrière avec Racing Bulls. Fernando Alonso est 7e, alors qu'il n'a marqué que 7 points avec une Aston Martin en grande difficulté : les patrons jugent le pilote, pas la voiture. Charles Leclerc n'est que 8e, quatre places derrière son coéquipier Hamilton.",
      },
      {
        type: "p",
        text:
          "Le grand absent est Oscar Piastri. 3e du vote l'an dernier, l'Australien sort complètement du top 10, malgré sa 7e place au championnat. Carlos Sainz, Oliver Bearman et Nico Hülkenberg disparaissent aussi du classement.",
      },
      {
        type: "list",
        items: [
          "Verstappen élu pilote de l'année par les patrons pour la 6e fois de suite.",
          "Antonelli, champion du monde, est 2e.",
          "Deux Français dans le top 10 : Hadjar 9e, Gasly 10e.",
          "Ferrari et Cadillac n'ont pas participé au vote.",
        ],
      },
    ],
    sources: [
      { name: "Formula1.com — The F1 team bosses choose their top 10 drivers of 2026", url: "https://www.formula1.com/en/latest/article/exclusive-the-f1-team-bosses-choose-their-top-10-drivers-of-2026.1qfFMIiQemefd1G7bFCR1h" },
      { name: "PlanetF1 — Best driver of F1 2026 selected in anonymous team principal vote", url: "https://www.planetf1.com/news/f1-2026-best-driver-team-principals-anonymous-vote" },
      { name: "GPFans — F1 team principals ranked every driver in 2026", url: "https://www.gpfans.com/en/f1-news/1094729/f1-team-principals-ranked-2026-drivers-surprises-verstappen-antonelli-norris-alonso/" },
    ],
  },
  {
    slug: "ferrari-succession-vasseur-jerome-dambrosio-outsider",
    category: "Coulisses",
    title: "Succession de Vasseur : d'Ambrosio, l'outsider qui monte chez Ferrari",
    lead:
      "Selon la presse italienne et belge, Jérôme d'Ambrosio, directeur adjoint de Ferrari, gagnerait du terrain face à Christian Horner et Massimo Rivola. C'est une rumeur : Ferrari n'a rien confirmé. Portrait d'un ancien pilote devenu dirigeant, surnommé « Toto Wolff Junior ».",
    cover: {
      src: "/articles/ferrari-jerome-dambrosio-outsider.jpg",
      alt: "Jérôme d'Ambrosio, lunettes et oreillette, bras croisés dans un garage de Formula E",
      credit:
        "Jérôme d'Ambrosio, alors patron de Venturi, au e-Prix de Berlin 2022 · Photo : F1editor22 / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/ferrari-jerome-dambrosio-outsider-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-30",
    tags: ["Ferrari", "Jérôme d'Ambrosio", "Frédéric Vasseur", "Benedetto Vigna", "Christian Horner", "Massimo Rivola", "Toto Wolff", "Saison 2027", "Rumeur"],
    related: {
      drivers: ["lewis-hamilton", "charles-leclerc"],
      teams: ["ferrari", "mercedes"],
    },
    body: [
      {
        type: "p",
        text:
          "Il n'était pas le nom le plus cité. Il pourrait devenir le plus sérieux. Depuis quelques jours, la presse italienne et belge place Jérôme d'Ambrosio parmi les favoris pour succéder à Frédéric Vasseur. Le Belge est déjà dans la maison : il est directeur d'équipe adjoint de Ferrari depuis octobre 2024.",
      },
      { type: "h2", text: "Ce qui est confirmé, ce qui est une rumeur" },
      {
        type: "list",
        items: [
          "Officiel : Frédéric Vasseur a démissionné le 14 décembre, pour « raisons personnelles ».",
          "Officiel : le directeur général de Ferrari, Benedetto Vigna, assure l'intérim. Le successeur sera nommé avant le début de la saison 2027.",
          "Rumeur : d'Ambrosio gagnerait du terrain sur Christian Horner et Massimo Rivola.",
          "Rumeur : la piste Rivola se serait refroidie.",
          "Rumeur : on devrait en savoir plus à partir du 6 janvier, à la réouverture de la Gestione Sportiva.",
        ],
      },
      {
        type: "p",
        text:
          "Selon la Gazzetta dello Sport, citée par Motorsport Week, d'Ambrosio a désormais « les mêmes chances » que Horner et Rivola. La DH le décrit « en embuscade », avec le soutien de Benedetto Vigna. Le site italien AutoRacer, repris par GPFans, explique pourquoi : promouvoir le Belge permettrait de garder l'organisation actuelle, et à Vigna de rester proche de la gestion de l'équipe. Face à lui, Horner réclamerait les pleins pouvoirs, et Rivola aurait posé une longue liste de conditions.",
      },
      {
        type: "p",
        text:
          "Le président John Elkann, lui, préférerait un profil plus politique, capable de peser face à la F1, à la FIA et aux rivaux. Il pencherait toujours pour Horner. La décision finale devra passer par lui. Ferrari n'a confirmé aucun nom.",
      },
      { type: "h2", text: "Un ancien pilote de F1" },
      {
        type: "p",
        text:
          "Né le 27 décembre 1985 à Etterbeek, près de Bruxelles, Jérôme d'Ambrosio a d'abord été pilote. Après la GP2, il débute en F1 en 2011 chez Virgin, aux côtés de Timo Glock, et termine 16 des 19 courses de la saison. En 2012, il devient pilote de réserve chez Lotus, et dispute un dernier Grand Prix à Monza, en remplacement de Romain Grosjean. Au total : 20 Grands Prix en F1.",
      },
      {
        type: "keyFigures",
        title: "Jérôme d'Ambrosio en bref",
        items: [
          { value: "20", label: "Grands Prix de F1 (Virgin 2011, Lotus 2012)" },
          { value: "3", label: "victoires en Formula E" },
          { value: "2021", label: "devient patron de l'équipe Venturi en Formula E" },
          { value: "2024", label: "arrive chez Ferrari comme directeur adjoint" },
        ],
      },
      { type: "h2", text: "La Formula E, puis le bureau" },
      {
        type: "p",
        text:
          "C'est en Formula E que d'Ambrosio se fait un nom. De 2014 à 2020, chez Dragon puis chez Mahindra, il remporte trois courses : Berlin en 2015, Mexico en 2016 et Marrakech en 2019. À la fin de sa carrière de pilote, il passe directement dans le management. Il rejoint Venturi comme directeur adjoint, puis en devient le directeur d'équipe fin 2021.",
      },
      { type: "h2", text: "« Toto Wolff Junior »" },
      {
        type: "p",
        text:
          "En 2023, Mercedes le recrute. Officiellement directeur du développement des pilotes, il travaille surtout comme bras droit de Toto Wolff. Fin 2023, il assure même une partie de son rôle en piste, pendant que Wolff se remet d'une opération du genou. Dans le paddock, on le voit alors comme un successeur possible de Wolff. D'où le surnom que lui donne la DH : « Toto Wolff Junior ».",
      },
      {
        type: "p",
        text:
          "En mai 2024, Ferrari l'arrache à Mercedes, en même temps que l'ingénieur Loïc Serra. Il arrive à Maranello le 1er octobre 2024, comme directeur d'équipe adjoint et responsable de la Ferrari Driver Academy. Il a déjà remplacé Vasseur sur le muret, lors du Grand Prix d'Autriche 2025. Et il connaît bien Lewis Hamilton, avec qui il a travaillé chez Mercedes. Selon la Gazzetta, les deux hommes ont une « très bonne relation ».",
      },
      { type: "h2", text: "Ses points faibles" },
      {
        type: "p",
        text:
          "Le profil a ses limites. D'Ambrosio n'a jamais dirigé seul une équipe de F1, et son seul poste de numéro un était en Formula E. Face à Horner et ses vingt ans à la tête de Red Bull, ou à Rivola et ses titres avec Aprilia, il fait figure de choix de continuité, pas de rupture. Pour ses partisans, c'est justement un atout : Ferrari éviterait un nouveau changement complet de méthode, à trois mois de la saison 2027.",
      },
      {
        type: "p",
        text:
          "Réponse attendue en janvier. La présentation de la nouvelle Ferrari est prévue le 17 février, et le premier Grand Prix le 14 mars à Bahreïn.",
      },
    ],
    sources: [
      { name: "DH — Jérôme d'Ambrosio, surnommé « Toto Wolff Junior », en embuscade pour devenir le nouveau directeur de Ferrari", url: "https://www.dhnet.be/sports/moteurs/formule-1/2026/12/28/f1-le-belge-jerome-dambrosio-surnomme-toto-wolff-junior-en-embuscade-pour-devenir-le-nouveau-directeur-de-ferrari-P6O63B4F6VFGFKWKKOMW3MADO4/" },
      { name: "Motorsport Week — Christian Horner faces 'serious' F1 rival for Ferrari job (d'après la Gazzetta dello Sport)", url: "https://www.motorsportweek.com/2026/12/29/christian-horner-ferrari-f1-rival/" },
      { name: "GPFans — Ferrari split on Lewis Hamilton's new F1 boss as new contender emerges (d'après AutoRacer)", url: "https://www.gpfans.com/en/f1-news/1094633/f1-ferrari-team-principal-new-jerome-dambrosio-lewis-hamilton-boss/" },
      { name: "PlanetF1 — Ferrari puts Christian Horner, Massimo Rivola team principal decision on hold", url: "https://www.planetf1.com/news/ferrari-team-principal-christian-horner-massimo-rivola-decision" },
      { name: "Formula1.com — Ferrari confirm signing of former Mercedes duo as Jérôme d'Ambrosio appointed", url: "https://www.formula1.com/en/latest/article/ferrari-confirm-signing-of-former-mercedes-duo-as-jerome-dambrosio-appointed.21mpdWG6qAciGCByn2eLjU" },
      { name: "DH — Le patron du team Ferrari remplacé par un Belge sur le GP d'Autriche (2025)", url: "https://www.dhnet.be/sports/moteurs/formule-1/2025/06/29/f1-absent-pour-raisons-personnelles-le-patron-du-team-ferrari-sera-remplace-par-un-belge-sur-le-gp-dautriche-A7QWHN7BJVERNAOOGMHSVH7E4U/" },
    ],
  },
  {
    slug: "ben-sulayem-12e-ecurie-chinoise-moins-de-courses",
    category: "Règlement",
    title: "Ben Sulayem veut une 12e écurie… chinoise, et moins de courses",
    lead:
      "Le président de la FIA veut une équipe chinoise pour porter la grille à 12 écuries, quitte à réduire le nombre de Grands Prix. Il reconnaît aussi la fatigue des pilotes. Mais ce n'est pas lui seul qui décide, et les équipes en place n'ont aucune envie de partager.",
    cover: {
      src: "/articles/ben-sulayem-12e-ecurie-chinoise.jpg",
      alt: "Mohammed Ben Sulayem, président de la FIA, en costume bleu devant un écran bleu",
      credit:
        "Mohammed Ben Sulayem au salon de Genève 2024 · Photo : Matti Blume / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/ben-sulayem-12e-ecurie-chinoise-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-30",
    tags: ["FIA", "Mohammed Ben Sulayem", "12e écurie", "Chine", "BYD", "Geely", "Cadillac", "Calendrier", "Accords Concorde"],
    related: {
      teams: ["cadillac"],
    },
    body: [
      {
        type: "p",
        text:
          "Mohammed Ben Sulayem a une idée pour la F1 de demain : plus d'équipes, moins de courses. Le 28 décembre, au World Sports Summit de Dubaï, interrogé par la rédactrice en chef du journal The National, le président de la FIA a dit souhaiter l'arrivée d'une 12e écurie, venue de Chine.",
      },
      {
        type: "quote",
        text:
          "Je l'avais dit il y a trois ans : il nous faut plus de pilotes et plus d'équipes, plutôt que plus de courses. Et mon idée suivante, c'est d'avoir aussi une équipe chinoise, pour passer à 12 équipes, avec peut-être moins de courses.",
        author: "Mohammed Ben Sulayem, président de la FIA",
      },
      {
        type: "p",
        text:
          "L'Émirati a aussi pris le parti des pilotes, qui se plaignent depuis plusieurs saisons d'un calendrier trop chargé. Il a évoqué les voyages, la logistique et les contrôles antidopage qui peuvent tomber à une heure du matin.",
      },
      {
        type: "quote",
        text:
          "Nous avons un bon promoteur et nous travaillons main dans la main avec lui, mais je suis totalement d'accord avec les pilotes : la fatigue est là.",
        author: "Mohammed Ben Sulayem",
      },
      { type: "h2", text: "Pourquoi la Chine ?" },
      {
        type: "p",
        text:
          "Ben Sulayem répète cette idée depuis plusieurs mois. Mi-décembre, à Shanghai, il résumait : « Nous avons le Grand Prix de Chine, nous avons un pilote chinois. Ce qu'il nous faut maintenant, c'est une équipe chinoise. » Il rappelait aussi que les deux grandes puissances automobiles mondiales sont les États-Unis et la Chine. Les États-Unis ont Cadillac depuis 2026. La Chine n'a encore rien.",
      },
      {
        type: "p",
        text:
          "Des constructeurs chinois seraient intéressés. En septembre, Ben Sulayem a affirmé avoir rencontré BYD et Geely, deux géants de la voiture électrique, qui lui auraient dit vouloir entrer en F1. Selon lui, BYD voudrait sa propre équipe plutôt que racheter une écurie existante. Aucun des deux groupes n'a confirmé de projet.",
      },
      {
        type: "quote",
        text: "Ce n'est pas simplement une question d'ajouter une 12e équipe, et pas n'importe laquelle. Il faut que ce soit le bon choix.",
        author: "Mohammed Ben Sulayem, à Shanghai en décembre",
      },
      { type: "h2", text: "Qui décide de l'arrivée d'une nouvelle équipe ?" },
      {
        type: "p",
        text:
          "C'est là que tout se complique. La FIA ne décide pas seule. Elle peut ouvrir un appel à candidatures et vérifier que le projet tient la route sur le plan sportif et technique. Mais une nouvelle équipe doit aussi être acceptée par la Formula One Management (FOM), la société qui gère les droits commerciaux de la F1. C'est elle qui partage l'argent entre les équipes, selon les accords Concorde.",
      },
      {
        type: "p",
        text:
          "L'histoire de Cadillac montre combien le chemin est long. La FIA avait validé la candidature d'Andretti, associée à General Motors, dès 2023. La FOM l'avait rejetée en janvier 2024, jugeant qu'elle n'apportait pas assez à la F1. Il a fallu que le projet devienne une équipe d'usine de General Motors, sous le nom de Cadillac, pour être accepté. La 11e équipe a fait ses débuts en 2026, sans marquer de point.",
      },
      { type: "h2", text: "Pourquoi les équipes refusent de partager le gâteau" },
      {
        type: "p",
        text:
          "Les équipes en place se méfient de chaque nouvel arrivant. La raison est simple : les revenus de la F1 sont partagés entre toutes les écuries. Une équipe de plus, c'est une part plus petite pour chacun. Pour compenser, les accords Concorde imposent à tout nouvel arrivant de payer un droit d'entrée, appelé « frais anti-dilution », qui se chiffre en centaines de millions de dollars et revient aux équipes existantes. Même avec cette compensation, plusieurs équipes s'étaient opposées à l'arrivée de Cadillac.",
      },
      { type: "h2", text: "Peut-on vraiment réduire le calendrier ?" },
      {
        type: "p",
        text:
          "Le calendrier 2027 compte 24 Grands Prix et dix courses sprint. Le réduire ne serait pas simple. C'est la FOM qui négocie avec les organisateurs, et chaque Grand Prix rapporte des dizaines de millions de dollars de droits d'accueil. Moins de courses, c'est moins d'argent pour la F1 et pour les équipes. La FIA, elle, ne fait que valider le calendrier une fois qu'il est établi.",
      },
      {
        type: "p",
        text:
          "En clair, Ben Sulayem fixe une direction, mais il n'a pas les leviers pour l'imposer. Une 12e équipe chinoise et un calendrier allégé ne verront le jour que si la FOM et les équipes y trouvent leur compte.",
      },
      {
        type: "list",
        items: [
          "Ben Sulayem veut une 12e écurie, chinoise, et peut-être moins de courses.",
          "Il aurait discuté avec BYD et Geely, qui n'ont rien confirmé.",
          "Une nouvelle équipe doit être acceptée par la FIA et par la FOM, puis payer des frais aux équipes en place.",
          "Le calendrier 2027 compte 24 Grands Prix.",
        ],
      },
    ],
    sources: [
      { name: "Grande Prêmio — FIA president calls for fewer F1 races and wants China to become 12th team on the grid (d'après The National)", url: "https://grandepremio.com/en/f1/fia-president-calls-for-fewer-f1-races-and-wants-china-to-become-12th-team-on-the-grid/" },
      { name: "RacingNews365 — Potential 12th F1 team gets support from FIA president, with one condition", url: "https://racingnews365.com/12th-f1-team-gets-support-from-fia-president-with-one-condition" },
      { name: "RaceFans — FIA president Ben Sulayem wants F1's 12th team to come from China", url: "https://www.racefans.net/2026/12/16/spotlight-fia-president-ben-sulayem-wants-f1s-12-team-to-come-from-china/" },
      { name: "Grande Prêmio — FIA reveals talks with BYD and Geely over potential 12th team", url: "https://grandepremio.com/en/f1/fia-reveals-talks-with-byd-and-geely-over-potential-12th-team/" },
    ],
  },
  {
    slug: "red-bull-wache-hodgkinson-prolonges",
    category: "Coulisses",
    title: "Red Bull garde ses deux cerveaux techniques : Waché et Hodgkinson prolongés",
    lead:
      "Red Bull a annoncé lundi soir que Pierre Waché, son directeur technique, et Ben Hodgkinson, le patron technique de son moteur, ont signé des contrats « à long terme ». Après Max Verstappen et Laurent Mekies, l'équipe verrouille toute sa structure avant 2027.",
    cover: {
      src: "/articles/red-bull-wache-hodgkinson-prolonges.jpg",
      alt: "Les membres de l'équipe Red Bull posent derrière la monoplace bleu nuit, sous le logo Oracle Red Bull Racing",
      credit: "Présentation de la Red Bull · Photo : DR",
      social: "/articles/red-bull-wache-hodgkinson-prolonges-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-29",
    tags: ["Red Bull", "Pierre Waché", "Ben Hodgkinson", "Laurent Mekies", "Max Verstappen", "Red Bull Ford Powertrains", "Saison 2027"],
    related: {
      drivers: ["max-verstappen"],
      teams: ["redbull"],
    },
    body: [
      {
        type: "p",
        text:
          "Red Bull a profité de la trêve de Noël pour régler une question importante. Lundi 28 décembre au soir, l'équipe a annoncé que ses deux directeurs techniques avaient signé de nouveaux contrats « à long terme ». Pierre Waché s'occupe du châssis, Ben Hodgkinson du moteur. La durée de ces contrats n'a pas été communiquée.",
      },
      {
        type: "quote",
        text: "Pierre et Ben sont fondamentaux pour ce que nous construisons chez Red Bull Racing.",
        author: "Laurent Mekies, directeur de Red Bull",
      },
      { type: "h2", text: "Deux piliers, un pour chaque moitié de la voiture" },
      {
        type: "p",
        text:
          "Pierre Waché, ingénieur français, est arrivé chez Red Bull en 2013 après des passages chez BMW et Sauber. Il est devenu directeur technique en 2018, aux côtés d'Adrian Newey, puis a pris seul la tête de la conception de la voiture après le départ de ce dernier. Son précédent contrat courait jusqu'à fin 2028. Selon PlanetF1, le nouveau le prolonge d'au moins deux ans.",
      },
      {
        type: "p",
        text:
          "Ben Hodgkinson est l'homme du moteur. Arrivé en 2022 après près de vingt ans chez Mercedes, il dirige la technique de Red Bull Ford Powertrains, le motoriste créé par Red Bull pour fabriquer ses propres moteurs à Milton Keynes, avec Ford. Son contrat actuel était censé aller jusqu'en 2030. Le nouveau irait au-delà, selon la presse anglaise.",
      },
      {
        type: "quote",
        text:
          "Il y a cinq ans, nous sommes partis d'une feuille blanche, avec l'ambition de construire un moteur de F1 capable de gagner des championnats du monde. Gagner des courses n'a jamais été l'objectif final.",
        author: "Ben Hodgkinson",
      },
      { type: "h2", text: "Une saison 2026 qui a tourné" },
      {
        type: "p",
        text:
          "Ces prolongations récompensent une saison partie de très loin. En 2026, Red Bull disputait sa première année avec son propre moteur, et l'équipe a commencé l'année à près de deux secondes du rythme, selon PlanetF1. Elle n'a gagné aucune des quinze premières courses. Puis la voiture a progressé : Max Verstappen a remporté cinq des huit derniers Grands Prix, dont la finale d'Abou Dhabi, et Red Bull a fini 3e du championnat des constructeurs.",
      },
      {
        type: "keyFigures",
        title: "Red Bull en 2026",
        items: [
          { value: "1re", label: "saison avec son propre moteur, conçu avec Ford" },
          { value: "5", label: "victoires, toutes dans les 8 dernières courses" },
          { value: "3e", label: "au championnat des constructeurs, avec 485 points" },
          { value: "2e", label: "Max Verstappen au championnat pilotes" },
        ],
      },
      {
        type: "quote",
        text:
          "Ce qui me rend particulièrement fier de 2026, c'est la façon dont nos équipes ont répondu aux difficultés. Nous n'avons jamais cessé de croire en notre capacité à redresser la situation.",
        author: "Laurent Mekies",
      },
      {
        type: "p",
        text:
          "Pour Waché, l'avantage est désormais de pouvoir concevoir toute la voiture, châssis et moteur, sous le même toit. « Ce qui m'enthousiasme le plus pour l'avenir, c'est de pouvoir développer la voiture entière comme une seule équipe », explique-t-il. « Il reste beaucoup de potentiel à exploiter. »",
      },
      { type: "h2", text: "Red Bull verrouille tout" },
      {
        type: "p",
        text:
          "Ces deux signatures complètent un puzzle. En août, Max Verstappen a prolongé jusqu'à fin 2030. Mi-octobre, c'était au tour de Laurent Mekies, jusqu'à fin 2031. Avec Waché et Hodgkinson, le pilote, le directeur d'équipe et les deux responsables techniques sont désormais liés à l'équipe pour plusieurs années.",
      },
      {
        type: "p",
        text:
          "Le message est clair, au moment où Ferrari cherche encore un directeur d'équipe. Red Bull mise sur la stabilité. Pour Mekies, « la continuité et la stabilité sont des ingrédients importants du succès à long terme ». Il ajoute qu'il faut aussi « l'ambition et le courage de continuer à évoluer ».",
      },
      {
        type: "list",
        items: [
          "Officiel : Pierre Waché (châssis) et Ben Hodgkinson (moteur) ont signé des contrats à long terme, sans durée communiquée.",
          "Selon la presse anglaise, les deux contrats iraient au moins jusqu'en 2030.",
          "Verstappen est sous contrat jusqu'à fin 2030, Mekies jusqu'à fin 2031.",
        ],
      },
    ],
    sources: [
      { name: "RacingNews365 — Red Bull share explanation as two leading figures handed contract extensions", url: "https://racingnews365.com/red-bull-share-explanation-as-two-leading-figures-handed-contract-extensions" },
      { name: "PlanetF1 — Red Bull sign Pierre Waché and Ben Hodgkinson to major contracts", url: "https://www.planetf1.com/news/red-bull-pierre-wache-ben-hodgkinson-new-contracts" },
      { name: "F1 Chronicle (Yahoo Sports) — Red Bull confirms contract extensions for two key members ahead of the 2027 F1 season", url: "https://sports.yahoo.com/f1/articles/red-bull-confirms-contract-extensions-051705751.html" },
      { name: "Speedweek — Red Bull Racing extends contracts of technical directors Waché and Hodgkinson", url: "https://www.speedweek.com/en/a/formula-1/red-bull-racing-extends-contracts-of-technical-directors-wache-and-hodgkinson" },
    ],
  },
  {
    slug: "f1-2027-ce-qui-change-gestion-energie-fia",
    category: "Règlement",
    title: "La FIA reconnaît que la gestion de l'énergie était trop complexe : ce qui change en 2027",
    lead:
      "Les F1 de 2026 passaient trop de temps à gérer leur batterie, et la FIA l'admet. En 2027, le moteur thermique reprend de la place, l'électrique en perd, et les Grands Prix seront un peu plus courts. Voici les cinq chiffres à retenir.",
    cover: {
      src: "/articles/f1-2027-ce-qui-change.jpg",
      alt: "Une monoplace de F1 bleu nuit aux couleurs de la FIA, vue de profil",
      credit: "Maquette de la F1 2026 · Visuel : FIA",
      social: "/articles/f1-2027-ce-qui-change-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-29",
    tags: ["Règlement 2027", "FIA", "Nikolas Tombazis", "Moteurs", "Gestion de l'énergie", "MGU-K", "Saison 2027"],
    related: {
      teams: ["mercedes", "ferrari", "redbull", "mclaren", "alpine", "rb", "aston-martin", "williams", "audi", "haas", "cadillac"],
    },
    body: [
      {
        type: "p",
        text:
          "C'était la grande critique de la saison 2026 : des pilotes qui lèvent le pied en pleine ligne droite pour recharger leur batterie, et des qualifications où l'on ne pouvait plus attaquer à fond tout un tour. La FIA ne le conteste plus. Son directeur des monoplaces, Nikolas Tombazis, a reconnu que la gestion de l'énergie était devenue « bien plus complexe que nous le voudrions ».",
      },
      {
        type: "p",
        text:
          "La réponse est déjà écrite. Dès les premières courses de 2026, la FIA, la F1, les équipes et les motoristes ont discuté des corrections à apporter. Un accord a été trouvé en juin, pour 2027 et 2028. L'objectif officiel : régler les problèmes de gestion de l'énergie et rendre les qualifications « plus à fond ».",
      },
      {
        type: "keyFigures",
        title: "F1 2027 : 5 chiffres pour comprendre",
        items: [
          { value: "420 kW", label: "pour le moteur thermique, contre 400 kW en 2026" },
          { value: "300 kW", label: "pour la partie électrique (MGU-K), contre 350 kW" },
          { value: "58/42", label: "le partage thermique/électrique, contre 53/47" },
          { value: "290 km", label: "la distance d'un Grand Prix, contre 305 km" },
          { value: "4 jours", label: "d'essais d'hiver, au lieu de 3" },
        ],
      },
      { type: "h2", text: "1. Plus de moteur thermique : 420 kW" },
      {
        type: "p",
        text:
          "Le V6 gagne 20 kW, soit environ 27 chevaux. Pour y arriver, le débit de carburant autorisé augmente de 5 %. C'est le cœur de la réforme : donner plus de puissance à la partie qui ne dépend pas de la batterie, pour que les pilotes aient moins à gérer.",
      },
      { type: "h2", text: "2. Moins d'électrique : 300 kW" },
      {
        type: "p",
        text:
          "Le moteur électrique (MGU-K) passe de 350 à 300 kW en utilisation normale. La batterie se vide donc moins vite, et les pilotes n'auront plus à lever le pied aussi souvent. Le mode dépassement reste à 350 kW : ce bouton vaudra 50 kW de plus que la puissance normale. La voiture pourra aussi récupérer plus d'énergie au freinage : 375 kW au lieu de 350.",
      },
      { type: "h2", text: "3. Un nouveau partage : 58/42" },
      {
        type: "p",
        text:
          "En 2026, la puissance venait à 53 % du moteur thermique et à 47 % de l'électrique, presque moitié-moitié. En 2027, ce sera 58/42. Le mouvement continuera en 2028, avec un V6 à 450 kW, un débit de carburant augmenté de 13 % et un partage de 60/40. Ce sera la dernière étape avant l'arrivée des V8, prévue en 2030.",
      },
      { type: "h2", text: "4. Des Grands Prix plus courts : 290 km" },
      {
        type: "p",
        text:
          "Plus de puissance thermique veut dire plus d'essence brûlée. Pour éviter d'alourdir les voitures avec de plus gros réservoirs, la distance des Grands Prix passe de 305 à 290 km. La mesure ne vaut que pour 2027. Monaco garde sa distance habituelle d'environ 260 km.",
      },
      { type: "h2", text: "5. Un jour d'essais de plus : 4 jours" },
      {
        type: "p",
        text:
          "Avec ces changements, les équipes auront besoin de rouler davantage avant la saison. Les essais d'hiver passent de trois à quatre jours. Ils auront lieu à Bahreïn, du 24 au 27 février, avant le premier Grand Prix, le 14 mars, sur le même circuit.",
      },
      { type: "h2", text: "Aussi au programme" },
      {
        type: "list",
        items: [
          "Aérodynamique : moins d'appui, avec un fond plat et un aileron arrière revus, car trop d'appui fait aussi consommer plus d'énergie en virage.",
          "Interruptions de course : la fenêtre de trois heures est remplacée par une heure d'arrêt fixe. La limite de deux heures de course reste.",
          "2028 : nouvelle étape vers plus de thermique, avant les V8 de 2030.",
        ],
      },
      {
        type: "p",
        text:
          "Ces règles ne régleront pas tout. Les pilotes devront encore gérer leur énergie, mais moins qu'en 2026. Max Verstappen, qui a failli arrêter à cause de ce règlement, avait salué l'ouverture de la FIA. Rendez-vous à Bahreïn pour voir si la correction suffit.",
      },
    ],
    sources: [
      { name: "Formula 1 — Agreement reached on proposed F1 regulatory changes for 2027 and 2028", url: "https://www.formula1.com/en/latest/article/agreement-reached-on-proposed-f1-regulatory-changes-for-2027-and-2028.dlv3dZcWoXsXGbhw2WWyb" },
      { name: "F1 Chronicle (Yahoo Sports) — 2027 Formula 1 rule changes explained", url: "https://sports.yahoo.com/f1/articles/2027-formula-1-rule-changes-030000285.html" },
      { name: "MPP Society — F1 2027 regulations: more engine, less battery, 290 km races", url: "https://mppsociety.com/f1-2027-regulations-more-engine-290km-races/" },
    ],
  },
  {
    slug: "verstappen-a-failli-arreter-f1-2026-retraite",
    category: "People",
    title: "Verstappen : « Je pensais sérieusement à arrêter » – le champion a failli quitter la F1 en 2026",
    lead:
      "Max Verstappen a sérieusement pensé à prendre sa retraite au début de la saison 2026. Il ne supportait pas le nouveau règlement moteur et avait même prévenu ses proches que ce serait peut-être sa dernière année. Quelques mois plus tard, il prolongeait chez Red Bull jusqu'en 2030.",
    cover: {
      src: "/articles/verstappen-a-failli-arreter-f1-2026.jpg",
      alt: "Illustration : Max Verstappen, pensif, la main sous le menton, devant un écran montrant 2026, « Retraite ? » et le V8 de 2030",
      credit: "Illustration : DR",
      social: "/articles/verstappen-a-failli-arreter-f1-2026-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-28",
    tags: ["Max Verstappen", "Red Bull", "Retraite", "Règlement 2026", "V8", "Règlement 2030", "Kelly Piquet", "Jos Verstappen", "Saison 2026"],
    related: {
      drivers: ["max-verstappen", "kimi-antonelli"],
      teams: ["redbull"],
    },
    body: [
      {
        type: "p",
        text:
          "La Formule 1 est passée tout près de perdre sa plus grande star. Dans un entretien de fin d'année à Motorsport.com, relayé ce week-end par de nombreux médias, Max Verstappen raconte qu'il a sérieusement envisagé d'arrêter au début de la saison 2026. Le quadruple champion du monde ne supportait pas les nouvelles règles, et il l'avait dit à ses proches.",
      },
      {
        type: "quote",
        text: "Au début de la saison, j'y ai pensé sérieusement, et assez souvent.",
        author: "Max Verstappen, à Motorsport.com",
      },
      { type: "h2", text: "« Ça pourrait bien être ma dernière année »" },
      {
        type: "p",
        text:
          "Verstappen n'a pas gardé ses doutes pour lui. Il en a parlé à sa compagne Kelly Piquet, à son père Jos et à son manager Raymond Vermeulen. Chez Red Bull, la direction voulait ouvrir tôt les discussions sur la suite de son contrat. Il leur a demandé d'attendre.",
      },
      {
        type: "quote",
        text:
          "J'ai même dit à la maison : « Ça pourrait bien être ma dernière année. » Pas seulement à Kelly, mais aussi à mon père et à Raymond.",
        author: "Max Verstappen",
      },
      {
        type: "quote",
        text: "Mettons ces discussions en pause, parce que je ne sais vraiment pas ce que je veux en ce moment.",
        author: "Max Verstappen, à Red Bull en début de saison",
      },
      { type: "h2", text: "Un règlement « insupportable »" },
      {
        type: "p",
        text:
          "En cause : les moteurs de 2026, dont la puissance vient à peu près pour moitié du moteur thermique et pour moitié de la partie électrique. Dès les essais d'hiver, Verstappen avait critiqué ces monoplaces obligées de gérer leur énergie en permanence. Il les avait comparées à une « Formule E sous stéroïdes ». Les premières courses, en Australie, en Chine et au Japon, ont été particulièrement pénibles pour lui.",
      },
      {
        type: "quote",
        text: "Je trouvais simplement que toute la formule était tellement mauvaise. C'était juste insupportable.",
        author: "Max Verstappen",
      },
      {
        type: "p",
        text:
          "Le Néerlandais insiste : il ne s'agissait pas de résultats. « Ce n'était pas une question de me dire : j'ai besoin de ces changements pour que ça aille mieux pour moi », explique-t-il. « Je tiens à ce sport. Et je sais que je peux être rapide avec ce que nous avons. »",
      },
      { type: "h2", text: "Ce qui l'a fait rester" },
      {
        type: "p",
        text:
          "Le tournant n'a pas été immédiat. La FIA a apporté de premières corrections avant le Grand Prix de Miami, mais Verstappen avoue qu'il a continué à y penser après. Il a surtout eu de nombreuses discussions avec la F1 et la FIA, qui ont accepté d'aller plus loin : moins de puissance électrique en 2027 et 2028, plus de place pour le moteur thermique, puis le retour des V8 en 2030.",
      },
      {
        type: "quote",
        text: "Ils ont toujours été ouverts à ces discussions.",
        author: "Max Verstappen, à propos de la F1 et de la FIA",
      },
      {
        type: "p",
        text:
          "Fin novembre, la FIA a fixé le calendrier de ce retour : gel des V6 hybrides à la mi-2028, premiers essais des V8 au banc la même année, et arrivée en course en 2030. 2030, c'est aussi la dernière année de son nouveau contrat avec Red Bull.",
      },
      { type: "h2", text: "Prolongé jusqu'en 2030, vice-champion du monde" },
      {
        type: "keyFigures",
        title: "La saison 2026 de Verstappen",
        items: [
          { value: "2e", label: "au championnat, derrière Kimi Antonelli" },
          { value: "341", label: "points" },
          { value: "5", label: "victoires, toutes dans les 8 dernières courses" },
          { value: "2030", label: "fin de son contrat avec Red Bull" },
        ],
      },
      {
        type: "p",
        text:
          "En août, avant le Grand Prix des Pays-Bas, Red Bull a annoncé sa prolongation jusqu'à fin 2030. Sur la piste, la saison a fini par tourner. Sans victoire lors des 15 premières courses, Verstappen en a remporté cinq lors des huit dernières, dont la finale à Abou Dhabi. Il termine vice-champion du monde derrière Kimi Antonelli.",
      },
      {
        type: "p",
        text:
          "Ses mots montrent tout de même que rien n'est acquis. « Ils ne feront pas ce choix à ma place », prévient-il, en rappelant qu'il réfléchit toujours très longuement avant de décider. Verstappen n'a jamais caché qu'il ne courrait pas éternellement. Cette fois, la F1 a changé ses règles avant qu'il ne parte.",
      },
    ],
    sources: [
      { name: "PlanetF1 — 'Unbearable' rules prompted Max Verstappen F1 retirement talks", url: "https://planetf1.com/news/max-verstappen-f1-2026-rules-retirement" },
      { name: "MotorBiscuit — Verstappen reveals he told his family 2026 might be his last year in F1", url: "https://www.motorbiscuit.com/verstappen-reveals-he-told-his-family-2026-might-be-his-last-year-in-f1/" },
      { name: "TheJudge13 — Max Verstappen admits he came close to quitting Formula 1 during 2026 season", url: "https://thejudge13.com/2026/12/28/max-verstappen-reveals-how-close-he-came-to-quitting-formula-1-2026/" },
    ],
  },
  {
    slug: "ferrari-sans-patron-janvier-horner-rivola",
    category: "Coulisses",
    title: "Ferrari sans patron jusqu'en janvier : Horner revient dans la course face à Rivola",
    lead:
      "Ferrari ne nommera pas son nouveau directeur d'équipe avant la reprise, début janvier. Selon la presse italienne, John Elkann aurait repris contact avec Christian Horner, alors que Massimo Rivola pose ses conditions. Deux profils, deux visions de la Scuderia. Rien n'est officiel.",
    cover: {
      src: "/articles/ferrari-sans-patron-horner-rivola.jpg",
      alt: "Illustration : Christian Horner en veste Red Bull et un homme en veste Aprilia Racing, de part et d'autre de l'entrée de l'usine Ferrari",
      credit: "Illustration : DR",
      social: "/articles/ferrari-sans-patron-horner-rivola-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-28",
    tags: ["Ferrari", "Christian Horner", "Massimo Rivola", "John Elkann", "Benedetto Vigna", "Jérôme d'Ambrosio", "Frédéric Vasseur", "Saison 2027", "Rumeur"],
    related: {
      teams: ["ferrari", "redbull"],
    },
    body: [
      {
        type: "p",
        text:
          "Deux semaines après la démission de Frédéric Vasseur, Ferrari n'a toujours pas de directeur d'équipe, et n'en aura pas avant janvier. Depuis notre article du 21 décembre, qui faisait de Massimo Rivola le favori, la situation a changé : selon la Gazzetta dello Sport et le Corriere della Sera, Christian Horner est revenu dans la course.",
      },
      { type: "h2", text: "Ce qui est confirmé" },
      {
        type: "p",
        text:
          "Frédéric Vasseur a démissionné le 14 décembre, avec effet immédiat, pour « raisons personnelles ». Le directeur général de Ferrari, Benedetto Vigna, assure l'intérim. Ferrari s'est engagée à nommer un successeur avant le début de la saison 2027, et Vigna a précisé qui déciderait.",
      },
      {
        type: "quote",
        text: "John et moi déciderons.",
        author: "Benedetto Vigna, le 16 décembre, à propos du choix du successeur de Vasseur",
      },
      { type: "h2", text: "Pause jusqu'au 6 janvier" },
      {
        type: "p",
        text:
          "Selon la Gazzetta dello Sport, reprise par PlanetF1, la décision est en suspens jusqu'à la réouverture de la Gestione Sportiva, le département course de Ferrari, fermé du 23 décembre au 6 janvier. D'autres sources évoquent plutôt la mi-janvier. Les discussions, elles, peuvent continuer pendant les fêtes. Le temps presse : la nouvelle Ferrari doit être présentée le 17 février.",
      },
      { type: "h2", text: "Horner, l'homme politique du paddock" },
      {
        type: "p",
        text:
          "D'après la presse italienne, John Elkann aurait repris contact avec Christian Horner. Les deux hommes auraient déjà échangé en 2022, quand Ferrari cherchait un remplaçant à Mattia Binotto. Libre depuis son licenciement de Red Bull en juillet 2025, l'Anglais a un bilan que personne n'égale parmi les candidats : vingt ans à la tête de Red Bull, six titres constructeurs et huit titres pilotes.",
      },
      {
        type: "p",
        text:
          "Mais Horner a un prix, et pas seulement financier. Il a toujours dit qu'il voulait des parts dans l'équipe qu'il dirigerait, tout en se disant prêt à faire une exception pour Ferrari. Selon plusieurs médias, il demanderait une large autonomie, peu d'interférences de la direction et un contrat de longue durée. C'est un homme de pouvoir, habile dans les coulisses de la F1, qui a construit Red Bull autour de lui. Ce modèle est très loin de la culture de Maranello.",
      },
      { type: "h2", text: "Rivola, l'ancien de la maison" },
      {
        type: "p",
        text:
          "En face, Massimo Rivola incarne l'option inverse. L'actuel patron d'Aprilia en MotoGP a passé dix ans chez Ferrari, comme directeur sportif puis à la tête de la Ferrari Driver Academy. Il connaît les équipes, la culture de la maison et ses pièges. Selon la Gazzetta, Ferrari lui aurait fait une offre, et il aurait répondu par une liste de conditions. Comme Horner, il veut savoir quelle autonomie il aurait vraiment.",
      },
      { type: "h2", text: "Une direction divisée ?" },
      {
        type: "p",
        text:
          "Selon plusieurs médias, la direction ne serait pas d'accord sur Horner. John Elkann pousserait pour l'Anglais, et Piero Ferrari, le fils du fondateur, le soutiendrait aussi. Benedetto Vigna pencherait plutôt pour Rivola, voire pour une promotion interne de Jérôme d'Ambrosio, le directeur d'équipe adjoint. D'autres observateurs y voient moins une fracture qu'une façon d'explorer deux pistes en parallèle. Ferrari n'a confirmé aucun contact ni aucun désaccord.",
      },
      { type: "h2", text: "Ce qu'il faut retenir" },
      {
        type: "list",
        items: [
          "Officiel : Vasseur a démissionné le 14 décembre, Vigna assure l'intérim, et le successeur sera choisi par Elkann et Vigna avant la saison 2027.",
          "Rumeur : la décision est suspendue jusqu'à la réouverture de la Gestione Sportiva, le 6 janvier.",
          "Rumeur : Elkann aurait repris contact avec Christian Horner.",
          "Rumeur : Massimo Rivola aurait reçu une offre, mais poserait des conditions sur son autonomie.",
          "Rumeur : la direction serait divisée, Elkann penchant pour Horner, Vigna pour Rivola ou d'Ambrosio.",
        ],
      },
    ],
    sources: [
      { name: "PlanetF1 — Ferrari puts Christian Horner, Massimo Rivola team principal decision on hold (d'après la Gazzetta dello Sport et le Corriere della Sera)", url: "https://www.planetf1.com/news/ferrari-team-principal-christian-horner-massimo-rivola-decision" },
      { name: "F1 Live Pulse — Are Ferrari's bosses really split over the next team principal?", url: "https://blog.f1livepulse.com/ferrari-elkann-vigna-team-principal-split-horner-rivola" },
      { name: "TheJudge13 — Ferrari's leadership battle deepens as Vigna backs d'Ambrosio and Elkann pursues Horner", url: "https://thejudge13.com/2026/12/28/ferrari-leadership-battle-vigna-dambrosio-elkann-horner-rivola/" },
    ],
  },
  {
    slug: "salaires-f1-2026-forbes-verstappen-hamilton-antonelli",
    category: "Business",
    title: "Salaires F1 2026 : Verstappen devance Hamilton, Antonelli touche 24 M$ de primes",
    lead:
      "Selon les estimations de Forbes, Max Verstappen est le pilote le mieux payé de 2026, avec 72,5 millions de dollars. Le paradoxe : Kimi Antonelli, champion du monde, n'est que 6e. Son salaire est modeste, mais il touche la plus grosse prime de la grille.",
    cover: {
      src: "/articles/salaires-f1-2026-forbes.jpg",
      alt: "Infographie des revenus estimés 2026 : Verstappen, Hamilton, Norris, Leclerc, Russell et Antonelli, chacun au-dessus d'une barre à la couleur de son équipe",
      credit: "Infographie : DR · Chiffres : Forbes (estimations)",
      social: "/articles/salaires-f1-2026-forbes-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-28",
    tags: ["Salaires", "Forbes", "Max Verstappen", "Lewis Hamilton", "Kimi Antonelli", "Lando Norris", "Charles Leclerc", "George Russell", "Saison 2026"],
    related: {
      drivers: ["max-verstappen", "lewis-hamilton", "lando-norris", "charles-leclerc", "george-russell", "kimi-antonelli"],
      teams: ["redbull", "ferrari", "mclaren", "mercedes"],
    },
    body: [
      {
        type: "p",
        text:
          "Gagner le championnat et gagner le plus d'argent : en F1, ce ne sont pas les mêmes courses. Le dernier classement de Forbes le montre bien. Selon le magazine américain, Max Verstappen a été le pilote le mieux payé de la saison 2026, juste devant Lewis Hamilton. Le champion du monde, Kimi Antonelli, n'arrive qu'en 6e position.",
      },
      {
        type: "p",
        text:
          "Précision importante : ce sont des estimations, pas des contrats officiels. Forbes les a établies avec la société spécialisée Formula Money, à partir de documents financiers, d'articles de presse et d'échanges avec des sources du milieu. Elles ne comptent que les revenus liés à la piste, c'est-à-dire le salaire et les primes. Les contrats publicitaires et les affaires personnelles ne sont pas inclus. Les montants sont arrondis au demi-million de dollars, avant impôts et frais d'agent.",
      },
      {
        type: "standings",
        title: "Revenus estimés en 2026, en millions de dollars (salaire + primes)",
        note: "Estimations Forbes, hors contrats publicitaires.",
        unit: "M$",
        rows: [
          { position: 1, name: "Max Verstappen", team: "Red Bull", points: 72.5, color: "#1E41FF" },
          { position: 2, name: "Lewis Hamilton", team: "Ferrari", points: 71.5, color: "#DC0000" },
          { position: 3, name: "Lando Norris", team: "McLaren", points: 44.5, color: "#FF8700" },
          { position: 4, name: "Charles Leclerc", team: "Ferrari", points: 31.5, color: "#DC0000" },
          { position: 5, name: "George Russell", team: "Mercedes", points: 29.5, color: "#00D2BE" },
          { position: 6, name: "Kimi Antonelli", team: "Mercedes", points: 29, color: "#00D2BE", highlight: true },
          { position: 7, name: "Fernando Alonso", team: "Aston Martin", points: 24.5, color: "#006F62" },
          { position: 8, name: "Oscar Piastri", team: "McLaren", points: 17, color: "#FF8700" },
          { position: 9, name: "Pierre Gasly", team: "Alpine", points: 12.5, color: "#0090FF" },
          { position: 10, name: "Lance Stroll", team: "Aston Martin", points: 12, color: "#006F62" },
        ],
      },
      { type: "h2", text: "Verstappen et Hamilton, un million d'écart" },
      {
        type: "p",
        text:
          "Verstappen est en tête pour la cinquième année de suite. Forbes estime son salaire à 65 millions de dollars, auxquels s'ajoutent 7,5 millions de primes, pour un total de 72,5 millions. Hamilton suit à un million près : 71,5 millions, dont 70 millions de salaire fixe et seulement 1,5 million de primes. Depuis la création de ce classement il y a six ans, les deux hommes ont toujours occupé les deux premières places.",
      },
      {
        type: "p",
        text:
          "Derrière, l'écart se creuse. Lando Norris, champion 2025, est 3e avec 44,5 millions, dont 14,5 millions de primes. Charles Leclerc gagne 31,5 millions, et George Russell 29,5 millions, grâce à 12,5 millions de primes.",
      },
      { type: "h2", text: "Antonelli, le champion à petit salaire" },
      {
        type: "keyFigures",
        title: "Le paradoxe Antonelli",
        items: [
          { value: "5 M$", label: "de salaire estimé" },
          { value: "24 M$", label: "de primes, le record de la grille" },
          { value: "29 M$", label: "au total, 6e place du classement" },
          { value: "10", label: "victoires en Grand Prix en 2026" },
        ],
      },
      {
        type: "p",
        text:
          "Kimi Antonelli est l'exception du classement. Son salaire, estimé à 5 millions de dollars, est celui d'un jeune pilote, signé avant sa percée. Mais sa saison a fait grimper ses primes : 10 victoires, 18 podiums en 23 courses, et le titre de plus jeune champion du monde de l'histoire, à 20 ans. Résultat : 24 millions de primes selon Forbes, plus que n'importe quel autre pilote. Sans elles, il ne serait même pas dans le top 10.",
      },
      {
        type: "p",
        text:
          "Ce paradoxe ne devrait pas durer. Un champion du monde a les arguments pour renégocier. Verstappen, lui, a prolongé en août jusqu'en 2030, et son salaire devrait dépasser les 80 millions de dollars en 2027, selon Crash.net.",
      },
      { type: "h2", text: "Un marché qui se tasse" },
      {
        type: "p",
        text:
          "Au total, les dix pilotes les mieux payés ont gagné 344,5 millions de dollars en 2026, selon Forbes. C'est 5 % de moins qu'en 2025, mais 63 % de plus qu'il y a cinq ans. Une seule nouvelle tête dans le top 10 : Pierre Gasly, qui prend la place de Carlos Sainz. Les salaires des pilotes ne sont pas soumis au plafond budgétaire des équipes, ce qui explique ces montants.",
      },
      {
        type: "list",
        items: [
          "Verstappen est le mieux payé : 72,5 M$ estimés, dont 65 M$ de salaire.",
          "Hamilton est 2e à 71,5 M$, presque tout en salaire fixe.",
          "Antonelli, champion du monde, est 6e avec 29 M$, mais touche la plus grosse prime : 24 M$.",
          "Ce sont des estimations Forbes, hors contrats publicitaires.",
        ],
      },
    ],
    sources: [
      { name: "Forbes (via Yahoo Sports) — Formula 1's highest-paid drivers 2026", url: "https://sports.yahoo.com/f1/articles/formula-1-highest-paid-drivers-113000628.html" },
      { name: "Crash.net — F1's highest-paid drivers in 2026 revealed", url: "https://www.crash.net/f1/news/1112304/1/f1s-highest-paid-drivers-2026-revealed-where-max-verstappen-lewis-hamilton-and" },
      { name: "GrandPrix.com — Verstappen tops Forbes F1 pay estimates", url: "https://www.grandprix.com/news/verstappen-tops-forbes-f1-pay-estimates.html" },
    ],
  },
  {
    slug: "duels-coequipiers-f1-2026-ferrari-red-bull-mclaren-alpine",
    category: "Stats",
    title: "Duels entre coéquipiers 2026 : Hamilton devant Leclerc, Verstappen écrase Hadjar",
    lead:
      "Hamilton bat Leclerc 13-10 en course, mais Leclerc gagne les qualifications sur le même score. Verstappen domine Hadjar 17-3. Norris garde la main sur Piastri, Gasly sur Colapinto. Le bilan des duels internes chez Ferrari, Red Bull, McLaren et Alpine.",
    cover: {
      src: "/articles/duels-coequipiers-f1-2026.jpg",
      alt: "Les Ferrari de Lewis Hamilton et de Charles Leclerc en piste, l'une au-dessus de l'autre",
      credit:
        "Lewis Hamilton et Charles Leclerc (Ferrari) au GP d'Italie 2025 · Photos : Eustace Bagge / Wikimedia Commons, licence CC BY 4.0, recadrées et assemblées",
      social: "/articles/duels-coequipiers-f1-2026-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-21",
    tags: ["Saison 2026", "Duels entre coéquipiers", "Lewis Hamilton", "Charles Leclerc", "Max Verstappen", "Isack Hadjar", "Lando Norris", "Oscar Piastri", "Pierre Gasly", "Franco Colapinto", "Ferrari", "Red Bull", "McLaren", "Alpine"],
    related: {
      drivers: ["lewis-hamilton", "charles-leclerc", "max-verstappen", "isack-hadjar", "lando-norris", "oscar-piastri", "pierre-gasly", "franco-colapinto"],
      teams: ["ferrari", "redbull", "mclaren", "alpine"],
    },
    body: [
      {
        type: "p",
        text:
          "Le premier adversaire d'un pilote, c'est son coéquipier : même voiture, mêmes pièces, mêmes chances. Voici le bilan des duels internes de 2026 dans quatre équipes : Ferrari, Red Bull, McLaren et Alpine. En course, on compte qui a terminé devant l'autre au classement final, abandons compris. En qualifications, qui a pris la meilleure place sur la grille. Les sprints ne sont pas comptés.",
      },
      { type: "h2", text: "Ferrari : Hamilton en course, Leclerc sur un tour" },
      {
        type: "keyFigures",
        title: "Hamilton - Leclerc en 2026",
        items: [
          { value: "13-10", label: "en course, pour Hamilton" },
          { value: "10-13", label: "en qualifications, pour Leclerc" },
          { value: "283-262", label: "points marqués" },
          { value: "7-6", label: "podiums" },
        ],
      },
      {
        type: "p",
        text:
          "C'est le duel le plus serré des quatre, et le plus paradoxal. Sur un tour, Charles Leclerc garde l'avantage : il est devant 13 fois sur 23 en qualifications. Mais c'est Lewis Hamilton qui a signé la seule pole de Ferrari cette saison. Et le dimanche, le Britannique prend le dessus : 13 courses à 10, 21 points de plus au championnat, et un podium de plus. Chacun a gagné une course.",
      },
      {
        type: "p",
        text:
          "Le score reste serré quand on enlève les abandons : sur les 19 courses terminées par les deux pilotes, Hamilton mène seulement 10-9. Pour sa deuxième saison en rouge, l'ancien champion du monde termine devant son coéquipier au championnat, 5e contre 6e.",
      },
      { type: "h2", text: "Red Bull : Verstappen sans partage" },
      {
        type: "keyFigures",
        title: "Verstappen - Hadjar en 2026",
        items: [
          { value: "17-3", label: "en course, pour Verstappen" },
          { value: "13-6", label: "en qualifications" },
          { value: "341-130", label: "points marqués" },
          { value: "15-0", label: "quand les deux ont terminé" },
        ],
      },
      {
        type: "p",
        text:
          "Le duel le plus déséquilibré. Max Verstappen termine devant Isack Hadjar dans 17 des 20 courses qu'ils ont disputées ensemble. Les trois succès du Français ont une explication : ce sont trois abandons de Verstappen, en Chine, à Monaco et à Silverstone. Quand les deux Red Bull ont vu l'arrivée, Verstappen a toujours fini devant : 15-0.",
      },
      {
        type: "p",
        text:
          "Hadjar, blessé au poignet pendant la trêve estivale, a manqué trois Grands Prix (Pays-Bas, Italie, Espagne), où Liam Lawson l'a remplacé. En qualifications, l'écart est moins brutal : 13-6 sur les 19 séances communes. Hadjar a même offert une pole à Red Bull à Abou Dhabi, et compte trois podiums pour sa première saison dans l'équipe. Mais avec 130 points contre 341, il n'a jamais menacé le quadruple champion du monde.",
      },
      { type: "h2", text: "McLaren : Norris garde la main" },
      {
        type: "keyFigures",
        title: "Norris - Piastri en 2026",
        items: [
          { value: "13-10", label: "en course, pour Norris" },
          { value: "15-8", label: "en qualifications" },
          { value: "284-200", label: "points marqués" },
          { value: "3-0", label: "victoires" },
        ],
      },
      {
        type: "p",
        text:
          "Le champion du monde 2025 a confirmé son ascendant. Lando Norris bat Oscar Piastri 15-8 en qualifications et 13-10 en course. L'écart se voit surtout quand les deux McLaren terminent : 11-6 pour Norris. Il repart avec les trois victoires de l'équipe, ses quatre poles et 84 points d'avance sur son coéquipier, malgré la pénalité d'Abou Dhabi. Piastri, lui, termine la saison sans victoire.",
      },
      { type: "h2", text: "Alpine : Gasly devant, Colapinto pas si loin le dimanche" },
      {
        type: "keyFigures",
        title: "Gasly - Colapinto en 2026",
        items: [
          { value: "13-10", label: "en course, pour Gasly" },
          { value: "18-5", label: "en qualifications" },
          { value: "54-35", label: "points marqués" },
          { value: "1-0", label: "pole position" },
        ],
      },
      {
        type: "p",
        text:
          "Sur un tour, Pierre Gasly ne laisse presque rien : 18 qualifications à 5, et la seule pole d'Alpine de la saison. Le dimanche, Franco Colapinto réduit l'écart : Gasly ne l'emporte que 13-10, et 11-8 quand les deux voitures terminent. Avec 54 points contre 35, le Français reste le leader de l'équipe, mais l'Argentin a progressé en course.",
      },
      { type: "h2", text: "Ce qu'il faut retenir" },
      {
        type: "list",
        items: [
          "Ferrari : Hamilton 13-10 en course, Leclerc 13-10 en qualifications. Le duel le plus serré.",
          "Red Bull : Verstappen 17-3 en course, 13-6 en qualifications. Hadjar n'a battu Verstappen que sur ses abandons.",
          "McLaren : Norris 13-10 en course, 15-8 en qualifications, et toutes les victoires de l'équipe.",
          "Alpine : Gasly 13-10 en course, 18-5 en qualifications.",
        ],
      },
    ],
    sources: [
      { name: "Jolpica F1 API — résultats et qualifications 2026", url: "https://api.jolpi.ca/ergast/f1/2026/results/" },
      { name: "Formula 1 — Classements 2026", url: "https://www.formula1.com/en/results/2026/drivers" },
      { name: "Formula 1 — Red Bull confirm Hadjar to miss Dutch Grand Prix as Lawson steps up and Tsunoda returns", url: "https://www.formula1.com/en/latest/article/red-bull-confirm-hadjar-to-miss-dutch-grand-prix-as-lawson-steps-up-and-tsunoda-returns.3D3k7oc9dUwwEBZC7upjR1" },
    ],
  },
  {
    slug: "ferrari-massimo-rivola-offre-succession-vasseur",
    category: "Coulisses",
    title: "Ferrari : Massimo Rivola, l'homme du MotoGP pour succéder à Vasseur ?",
    lead:
      "Selon la presse italienne, Ferrari aurait fait une offre à Massimo Rivola, le patron d'Aprilia en MotoGP, pour devenir son directeur d'équipe. Stefano Domenicali soutiendrait sa candidature. Mais rien n'est officiel : ni Ferrari, ni Aprilia, ni l'intéressé n'ont confirmé.",
    cover: {
      src: "/articles/ferrari-massimo-rivola-offre-succession-vasseur.jpg",
      alt: "Massimo Rivola, lunettes de soleil rouges et chemise Aprilia Racing, bras croisés sous une tribune",
      credit: "Massimo Rivola, patron d'Aprilia Racing · Photo : DR",
      social: "/articles/ferrari-massimo-rivola-offre-succession-vasseur-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-21",
    tags: ["Ferrari", "Massimo Rivola", "Frédéric Vasseur", "Stefano Domenicali", "Aprilia", "MotoGP", "John Elkann", "Benedetto Vigna", "Saison 2027", "Rumeur"],
    related: {
      teams: ["ferrari"],
    },
    body: [
      {
        type: "p",
        text:
          "Une semaine après la démission de Frédéric Vasseur, une piste prend de l'épaisseur. Selon le site italien AutoRacer, Ferrari aurait fait une offre formelle à Massimo Rivola pour devenir son nouveau directeur d'équipe. L'information a été reprise par plusieurs médias italiens, qui parlent eux-mêmes de « reconstitutions journalistiques ». Il s'agit donc d'une rumeur : Ferrari n'a communiqué aucun nom.",
      },
      { type: "h2", text: "Une offre, mais pas encore de oui" },
      {
        type: "p",
        text:
          "D'après ces informations, Rivola n'a pas accepté. Il ne discuterait pas d'argent, mais de pouvoir. Avant de revenir à Maranello, il voudrait savoir quelle sera sa marge de manœuvre réelle, et comment s'organiseront ses relations avec le président John Elkann, le directeur général Benedetto Vigna et Antonello Coletta, le patron des programmes d'endurance.",
      },
      {
        type: "quote",
        text:
          "Il est peu probable qu'un dirigeant de son expérience vienne à Maranello pour un rôle de façade, avec une marge de manœuvre très limitée par l'organisation actuelle.",
        author: "AutoRacer, cité par F1 Chronicle",
      },
      {
        type: "p",
        text:
          "Ferrari aurait déjà commencé à réfléchir à la question. Selon la même source, la Scuderia envisagerait de revoir son organigramme pour laisser plus de place à un directeur d'équipe fort, Coletta pouvant hériter d'un rôle de supervision. Rien de tout cela n'est confirmé.",
      },
      { type: "h2", text: "Domenicali en soutien" },
      {
        type: "p",
        text:
          "Autre élément rapporté ce week-end : Stefano Domenicali, le patron de la F1, verrait d'un bon œil l'arrivée de Rivola. Les deux hommes se connaissent bien : quand Rivola est devenu directeur sportif de Ferrari en 2009, c'est Domenicali qui dirigeait l'équipe. Ce soutien n'a été évoqué que par une seule source, et Domenicali ne s'est pas exprimé.",
      },
      {
        type: "p",
        text:
          "Son avis compte, sans être décisif : le choix appartient à Ferrari, et donc à John Elkann et Benedetto Vigna, qui supervise l'équipe par intérim. Mais Domenicali pourrait faciliter les choses côté MotoGP. Depuis 2025, la F1 et le MotoGP appartiennent au même propriétaire, Liberty Media. Rivola vient par ailleurs de terminer son mandat de deux ans à la tête de l'association des constructeurs MotoGP, ce qui lève un obstacle de plus.",
      },
      { type: "h2", text: "Pourquoi Rivola ?" },
      {
        type: "p",
        text:
          "Né à Faenza en 1971, Massimo Rivola a fait toute sa carrière en sport automobile avant de passer à la moto. Il a débuté chez Minardi en 2000, l'année des débuts de Fernando Alonso en F1, puis a suivi l'équipe devenue Toro Rosso jusqu'en 2008, avec Sebastian Vettel. Il a ensuite passé dix ans chez Ferrari, d'abord comme directeur sportif, puis à la tête de la Ferrari Driver Academy, où il a fait signer Charles Leclerc.",
      },
      {
        type: "p",
        text:
          "Depuis janvier 2019, il dirige Aprilia Racing. Il a transformé une équipe longtemps en retrait en championne : en 2026, Aprilia a remporté ses premiers titres en MotoGP, chez les constructeurs comme chez les équipes. Un profil de bâtisseur, qui connaît Maranello de l'intérieur, et qui manque justement à Ferrari.",
      },
      {
        type: "p",
        text:
          "Les autres pistes se sont refroidies. Antonello Coletta aurait fait savoir qu'il préférait rester dans l'endurance. Les rumeurs autour de Christian Horner sont retombées. Le directeur d'équipe adjoint, Jérôme d'Ambrosio, n'a pas été choisi pour l'intérim. Quant à Andrea Stella, il est sous contrat avec McLaren.",
      },
      { type: "h2", text: "Ce qu'il faut retenir" },
      {
        type: "list",
        items: [
          "Officiel : Frédéric Vasseur a démissionné, Benedetto Vigna assure l'intérim, et Ferrari veut un nouveau directeur avant la saison 2027.",
          "Rumeur : Ferrari aurait fait une offre à Massimo Rivola, selon AutoRacer. Il n'aurait pas encore accepté.",
          "Rumeur : Rivola demanderait des garanties sur son autonomie, plus que sur son salaire.",
          "Rumeur : Stefano Domenicali soutiendrait sa candidature, selon une seule source.",
          "Aucune confirmation de Ferrari, d'Aprilia ni de Rivola.",
        ],
      },
      {
        type: "p",
        text:
          "Selon la presse italienne, Ferrari espère trancher dans les premières semaines de 2027. Le calendrier est serré : les livrées seront présentées le 18 février à Milan, et le premier Grand Prix aura lieu le 14 mars à Bahreïn. D'autres candidats, internes ou externes, resteraient à l'étude si les discussions avec Rivola échouaient.",
      },
    ],
    sources: [
      { name: "F1 Chronicle (Yahoo Sports) — Ferrari makes team principal offer to Massimo Rivola, he places a condition before signing", url: "https://sports.yahoo.com/f1/articles/ferrari-makes-team-principal-offer-212854704.html" },
      { name: "QuiFinanza — Ferrari punta su Rivola di Aprilia come team principal: cosa chiede", url: "https://quifinanza.it/sport-economy/ferrari-rivola-team-principal-offerta-aprilia/1028572/" },
      { name: "F1 Live Pulse — Domenicali reportedly backs Rivola as Ferrari's new boss", url: "https://blog.f1livepulse.com/domenicali-backs-rivola-ferrari-team-principal-report" },
      { name: "Flashscore — Why Massimo Rivola is most likely to be the next Ferrari team principal", url: "https://www.flashscore.com/news/why-massimo-rivola-is-most-likely-to-be-the-next-ferrari-team-principal/xhpnm0p2/" },
    ],
  },
  {
    slug: "calendrier-hiver-f1-2027-toutes-les-dates",
    category: "Saison 2027",
    title: "Hiver 2027 : toutes les dates jusqu'au premier Grand Prix",
    lead:
      "Livrées, présentations, show de Milan, essais à Bahreïn, premier départ : voici toutes les dates à retenir d'ici le 14 mars 2027. Cette page sera mise à jour à chaque nouvelle annonce.",
    cover: {
      src: "/articles/calendrier-hiver-f1-2027.jpg",
      alt: "Des monoplaces McLaren et Mercedes de nuit sur le circuit de Sakhir, devant la tour illuminée du circuit de Bahreïn",
      credit: "Le circuit de Sakhir, à Bahreïn · Photo : DR",
      social: "/articles/calendrier-hiver-f1-2027-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-17",
    tags: ["Saison 2027", "Calendrier", "Présentations", "Essais hivernaux", "Bahreïn", "Williams", "Ferrari", "F1 Live Milan"],
    related: {
      teams: ["williams", "ferrari"],
      circuits: ["sakhir"],
    },
    body: [
      {
        type: "p",
        text:
          "La saison 2026 est à peine terminée que l'hiver se remplit déjà. En 2027, le calendrier d'avant-saison est très court : un seul test de quatre jours, un grand show commun à Milan et un premier Grand Prix moins de trois semaines plus tard. Voici les dates connues à ce jour, dans l'ordre.",
      },
      {
        type: "keyFigures",
        title: "La saison 2027 en chiffres",
        items: [
          { value: "24", label: "Grands Prix au calendrier" },
          { value: "10", label: "sprints, un record (6 en 2026)" },
          { value: "4", label: "jours d'essais hivernaux seulement" },
          { value: "14 mars", label: "premier départ, à Bahreïn" },
        ],
      },
      { type: "h2", text: "8 février : Williams ouvre le bal, 50 ans jour pour jour" },
      {
        type: "p",
        text:
          "C'est Williams qui ouvrira la saison des présentations. L'équipe dévoilera sa livrée 2027 le 8 février à Londres, 50 ans jour pour jour après la création de Williams Grand Prix Engineering, en 1977. Pour marquer le coup, la voiture s'appellera FW50 : Williams saute le nom FW49, comme elle était passée de la FW38 à la FW40 pour ses 40 ans.",
      },
      {
        type: "p",
        text:
          "Attention, le 8 février, ce sera la livrée et pas forcément la voiture : selon Autosport, la vraie FW50 sera montrée plus tard. Les fans londoniens pourront aussi visiter « W50 Live », une exposition payante organisée du 11 au 28 février à Waterloo.",
      },
      { type: "h2", text: "17 février : la Ferrari, à la veille de Milan" },
      {
        type: "p",
        text:
          "La nouvelle Ferrari doit être présentée le 17 février, la veille du grand show de Milan. C'est la date qui circule, mais la Scuderia ne l'a pas encore officialisée, et elle n'a donné ni le lieu ni le format. La présentation aura lieu dans un contexte particulier : Frédéric Vasseur a démissionné et l'équipe cherche toujours son successeur.",
      },
      { type: "h2", text: "18 février : les 11 écuries à Milan" },
      {
        type: "p",
        text:
          "Après le « F1 75 » de Londres en 2025, la F1 refait un lancement commun. Le 18 février, les 11 écuries et les 22 pilotes seront réunis à l'Unipol Dome de Milan, une salle de 16 000 places, pour « F1 The Show ». Chaque équipe y dévoilera sa livrée 2027. Autour du show, un festival gratuit se tiendra à côté, à l'Allianz MiCo, du 18 au 20 février. Les billets sont en vente depuis le 10 décembre, à partir de 50 euros.",
      },
      {
        type: "p",
        text:
          "Comme en 2025, plusieurs équipes devraient quand même organiser leur propre présentation avant ou après Milan. Nous ajouterons leurs dates ici dès qu'elles seront annoncées.",
      },
      { type: "h2", text: "24 au 27 février : le seul test de l'hiver, à Bahreïn" },
      {
        type: "p",
        text:
          "En 2026, les nouvelles règles avaient justifié trois tests. En 2027, il n'y en aura qu'un : quatre jours à Sakhir, du mercredi 24 au samedi 27 février, comme l'a confirmé RacingNews365. Les équipes auront donc très peu de temps pour régler leurs voitures avant de revenir au même endroit pour la première course.",
      },
      { type: "h2", text: "12 au 14 mars : premier Grand Prix, avec un sprint" },
      {
        type: "p",
        text:
          "La saison s'ouvre à Bahreïn, et pas en Australie comme les années précédentes. Sakhir accueillera aussi son tout premier sprint. Le programme à l'heure française :",
      },
      {
        type: "list",
        items: [
          "Vendredi 12 mars : essais libres 1 à 12h30, qualifications sprint à 16h30",
          "Samedi 13 mars : sprint à 13h00, qualifications à 17h00",
          "Dimanche 14 mars : course à 16h00",
        ],
      },
      { type: "h2", text: "Le récapitulatif" },
      {
        type: "list",
        items: [
          "8 février : présentation de la livrée Williams à Londres (FW50)",
          "11 au 28 février : exposition « W50 Live » à Londres",
          "17 février : présentation de la Ferrari (date à confirmer)",
          "18 février : lancement des 11 écuries à Milan (Unipol Dome)",
          "24 au 27 février : essais à Bahreïn",
          "12 au 14 mars : Grand Prix de Bahreïn, avec un sprint",
        ],
      },
      {
        type: "p",
        text:
          "Les autres équipes n'ont pas encore annoncé leur date. Gardez cette page dans vos favoris : nous la mettrons à jour à chaque nouvelle annonce. Les horaires de toute la saison sont dans notre calendrier.",
      },
    ],
    sources: [
      { name: "Autosport — Williams to unveil F1 2027 livery in February", url: "https://www.autosport.com/f1/news/williams-to-unveil-f1-2027-livery-in-february/10883003/" },
      { name: "RacingNews365 — 2027 F1 pre-season testing dates confirmed", url: "https://racingnews365.com/2027-f1-pre-season-testing-dates-confirmed" },
      { name: "Formula1.com — Formula 1 reveals calendar for 2027 season with 10 Sprint events", url: "https://www.formula1.com/en/latest/article/formula-1-reveals-calendar-for-2027-season-with-10-sprint-events.5J8ePLyjRuMyWEIDNUKgY4" },
      { name: "PlanetF1 — F1 Live Milan: everything you need to know about the F1 2027 season launch", url: "https://www.planetf1.com/news/f1-live-milan-2027-how-to-buy-tickets-prices" },
    ],
  },
  {
    slug: "verstappen-mercedes-dtm-classe-1-portimao",
    category: "People",
    title: "Verstappen ressort une Mercedes DTM « Classe 1 » à Portimão",
    lead:
      "La saison de F1 est finie, pas celle de Max Verstappen. Mardi, le quadruple champion du monde a été aperçu à Portimão au volant d'une Mercedes-AMG C63 DTM, un monstre à moteur V8 de la grande époque du championnat allemand, peint aux couleurs de son équipe Verstappen Racing. Mercedes n'a donné aucune explication.",
    cover: {
      src: "/articles/verstappen-mercedes-dtm-portimao.jpg",
      alt: "Une Mercedes-AMG GT3 bleue aux couleurs de Red Bull, numéro 3, dans la voie des stands du Nürburgring",
      credit: "La Mercedes-AMG GT3 de Verstappen Racing au Nürburgring · Photo : ADAC Nordrhein",
      social: "/articles/verstappen-mercedes-dtm-portimao-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-16",
    tags: ["Max Verstappen", "Mercedes", "DTM", "Portimão", "Verstappen Racing", "24 Heures de Daytona", "Dani Juncadella"],
    related: {
      drivers: ["max-verstappen"],
    },
    body: [
      {
        type: "p",
        text:
          "Il était un peu moins de 10h, mardi 15 décembre, quand une drôle de voiture est sortie des stands de l'Autódromo Internacional do Algarve. Une Mercedes DTM, mais pas dans une livrée connue de l'histoire du championnat : elle portait le rouge et le bleu de Red Bull, aux couleurs de Verstappen Racing. Quand elle est rentrée au stand, c'est bien Max Verstappen qui en est sorti, raconte Motorsport.com.",
      },
      {
        type: "keyFigures",
        title: "La Mercedes-AMG C63 DTM en bref",
        items: [
          { value: "2018", label: "année probable du modèle, selon Motorsport.com" },
          { value: "V8", label: "4,0 litres atmosphérique" },
          { value: "≈ 500 ch", label: "puissance annoncée pour cette génération" },
          { value: "56", label: "tours bouclés dans la journée, selon Grande Prêmio" },
        ],
      },
      { type: "h2", text: "Une voiture de la grande époque du DTM" },
      {
        type: "p",
        text:
          "La voiture est une Mercedes-AMG C63 DTM, développée par HWA, la structure qui faisait rouler les Mercedes en DTM. Ce modèle a couru de 2015 à 2018, avant le retrait de la marque à l'étoile du championnat. D'après Motorsport.com, il s'agirait de la version 2018 : la calandre porte des lamelles verticales, alors qu'elles étaient encore horizontales en 2017.",
      },
      {
        type: "p",
        text:
          "Ces voitures appartiennent à l'ère des constructeurs du DTM, celle du règlement dit « Classe 1 » : des prototypes à silhouette de coupé, très appuyés, sans aucun rapport avec les GT3 qui courent aujourd'hui dans le championnat. Le moteur est un V8 atmosphérique de 4,0 litres, d'environ 500 chevaux. Selon le média brésilien Grande Prêmio, la journée était organisée par l'équipe Motopark.",
      },
      { type: "h2", text: "Juncadella dans la boucle" },
      {
        type: "p",
        text:
          "Verstappen n'était pas seul. Dani Juncadella, son équipier en GT3 et en simulation, a lui aussi pris le volant. L'Espagnol connaît parfaitement ce type de voiture : il a couru en DTM avec Mercedes, et s'était imposé à Brands Hatch en 2018. Selon Grande Prêmio et Formule1nieuws.nl, le Britannique Chris Lulham, autre pilote de Verstappen Racing, était aussi présent. Le trio aurait bouclé 56 tours.",
      },
      {
        type: "p",
        text:
          "Côté chrono, rien d'officiel. Selon des échos rapportés par Motorsport.com, Verstappen aurait tourné en 1'37\" bas. À titre de comparaison, les prototypes DTM auraient signé des temps en 1'36\" haut lors d'essais à Portimão en février 2017, mais là non plus, aucun temps officiel n'a jamais été publié. Et rien ne dit que la voiture roulait dans les mêmes réglages.",
      },
      { type: "h2", text: "Pourquoi ce test ?" },
      {
        type: "p",
        text:
          "Mystère. Ni Mercedes ni Verstappen n'ont commenté. Formule1nieuws.nl évoque une hypothèse simple : Verstappen se ferait plaisir avec une nouvelle pièce de sa collection. Motorsport.com rappelle que Fernando Alonso avait lui aussi racheté une Aston Martin de DTM à HWA en 2023. Mais aucune source ne confirme que la voiture appartient désormais à Verstappen Racing.",
      },
      { type: "h2", text: "Prochaine étape : Daytona" },
      {
        type: "p",
        text:
          "Ce roulage s'inscrit en tout cas dans une intersaison très chargée. Après les 24 Heures du Nürburgring en 2026, Verstappen disputera les 24 Heures de Daytona, première manche du championnat américain IMSA, les 30 et 31 janvier. Il pilotera la Mercedes-AMG GT3 n°03 de Verstappen Racing, en catégorie GTD Pro, avec Jules Gounon et Dani Juncadella. La voiture sera exploitée par l'équipe américaine Lone Star.",
      },
      {
        type: "list",
        items: [
          "Décembre : absent du test officiel de l'IMSA à Daytona, en raison d'engagements avec Red Bull et du gala de la FIA à Shanghai, le 12 décembre",
          "22-24 janvier : le Roar Before the Rolex 24, ses premiers tours officiels à Daytona",
          "30-31 janvier : les 24 Heures de Daytona, sa première course d'endurance aux États-Unis",
        ],
      },
      {
        type: "p",
        text:
          "Le quadruple champion du monde ne compte visiblement pas rester au repos cet hiver.",
      },
    ],
    sources: [
      { name: "Motorsport.com via Yahoo Sports — Max Verstappen tests Class 1 DTM Mercedes: what is going on in Portimao?", url: "https://sports.yahoo.com/f1/articles/max-verstappen-tests-class-1-181806704.html" },
      { name: "Grande Prêmio — Verstappen completa teste com Mercedes ao lado de Juncadella e Lulham em Portimão", url: "https://grandepremio.com/br/endurance/verstappen-completa-teste-com-mercedes-ao-lado-de-juncadella-e-lulham-em-portimao/" },
      { name: "Formule1nieuws.nl — Verstappen duikt op bij geheime Mercedes DTM-test in Portugal", url: "https://formule1nieuws.nl/nieuws/verstappen-duikt-op-bij-geheime-mercedes-dtm-test-in-portugal" },
      { name: "Sportscar365 — Verstappen to contest Rolex 24 in Mercedes-AMG", url: "https://sportscar365.com/imsa/iwsc/verstappen-to-contest-rolex-24-in-mercedes-amg/" },
      { name: "Sportscar365 — Verstappen ruled out of IMSA-sanctioned Daytona test", url: "https://sportscar365.com/imsa/iwsc/verstappen-ruled-out-of-imsa-sanctioned-daytona-test/" },
    ],
  },
  {
    slug: "mclaren-recours-rejete-penalite-norris-red-bull-3e",
    category: "Championnat",
    title: "Pénalité de Norris : McLaren perd son recours, Red Bull garde la 3e place",
    lead:
      "Les commissaires du Grand Prix d'Abou Dhabi ont rejeté la demande de révision de McLaren. La pénalité de 5 secondes infligée à Lando Norris est maintenue, et Red Bull conserve la 3e place du championnat constructeurs pour un point. Pour McLaren, la facture est d'au moins 10 millions de dollars.",
    cover: {
      src: "/articles/mclaren-recours-rejete-penalite-norris-red-bull-3e.jpg",
      alt: "La McLaren orange et noire de Lando Norris en pleine courbe sur le circuit de Yas Marina, de nuit",
      credit: "Lando Norris lors du Grand Prix d'Abou Dhabi 2026 · Photo : DR",
      social: "/articles/mclaren-recours-rejete-penalite-norris-red-bull-3e-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-15",
    tags: ["McLaren", "Lando Norris", "Red Bull", "FIA", "Commissaires", "GP d'Abou Dhabi", "Championnat constructeurs"],
    related: {
      drivers: ["lando-norris", "george-russell"],
      teams: ["mclaren", "redbull"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Fin de l'histoire. Après avoir entendu McLaren vendredi 11 décembre, les commissaires du Grand Prix d'Abou Dhabi ont rendu leur décision samedi : la demande de révision est rejetée. La pénalité de 5 secondes infligée à Lando Norris le 6 décembre, pour avoir gardé un avantage durable après être sorti de la piste face à George Russell, reste en vigueur.",
      },
      {
        type: "p",
        text:
          "Le classement final ne bouge donc pas. Norris reste 5e de la course, et Red Bull termine 3e du championnat constructeurs, juste devant McLaren.",
      },
      {
        type: "standings",
        title: "Championnat constructeurs 2026 — la lutte pour la 3e place",
        rows: [
          { position: 3, name: "Red Bull", team: "", points: 485, color: "#3671C6", highlight: true },
          { position: 4, name: "McLaren", team: "", points: 484, color: "#FF8000" },
        ],
      },
      { type: "h2", text: "Une vidéo nouvelle, mais pas décisive" },
      {
        type: "p",
        text:
          "Pour obtenir une révision, une équipe doit apporter un élément nouveau, pertinent, significatif, et qui n'était pas disponible au moment de la décision. McLaren misait sur des images d'une caméra à 360 degrés. Les commissaires ont admis que la vidéo était nouvelle et pertinente. Mais ils ont jugé qu'elle n'était pas assez significative, et qu'elle n'était pas réellement inaccessible lors de la première décision.",
      },
      {
        type: "quote",
        text:
          "La demande ne répond pas aux exigences : il n'existe pas d'élément nouveau, significatif et pertinent qui n'était pas disponible au moment de la décision.",
        author: "Décision des commissaires",
      },
      {
        type: "p",
        text:
          "Lors de leur première analyse, les commissaires avaient déjà étudié les images de neuf caméras, dont trois caméras embarquées. Ce nouvel angle n'a pas suffi à changer leur lecture de l'incident.",
      },
      { type: "h2", text: "Au moins 10 millions de dollars envolés" },
      {
        type: "p",
        text:
          "L'enjeu était avant tout financier. Les primes versées par la F1 dépendent du classement des constructeurs, et l'écart entre la 3e et la 4e place est estimé par Reuters à au moins 10 millions de dollars. Un manque à gagner qui se joue à un point : avant la pénalité, McLaren comptait 486 points ; elle en termine avec 484, contre 485 pour Red Bull.",
      },
      {
        type: "p",
        text:
          "Et il n'y a plus de recours possible. Selon le Code sportif international, la décision rendue sur une demande de révision n'est pas susceptible d'appel. McLaren avait déjà renoncé à faire appel de la pénalité elle-même : la révision était sa dernière carte.",
      },
      { type: "h2", text: "McLaren s'incline, mais pose deux questions" },
      {
        type: "p",
        text:
          "Dans un communiqué, McLaren « prend acte » de la décision et reconnaît les « exigences strictes » de la procédure. Mais l'équipe estime que le dossier laisse « deux questions fondamentales sans réponse » :",
      },
      {
        type: "list",
        items: [
          "« Quelles options a un pilote qui doit quitter la piste pour éviter une collision, à part recevoir une pénalité ou céder la position ? »",
          "« Comment concilier les appréciations différentes des incidents Norris/Russell et Hadjar/Russell lors du même événement, au sujet de l'avantage durable rendu ? »",
        ],
      },
      {
        type: "p",
        text:
          "La deuxième question renvoie à un incident survenu plus tôt dans la course, au même endroit : Isack Hadjar était lui aussi sorti de la piste en défendant face à Russell, mais il avait échappé à toute sanction après avoir finalement perdu la position. McLaren dit vouloir continuer à travailler « de manière constructive » avec la FIA pour obtenir des clarifications et davantage de cohérence à l'avenir.",
      },
      {
        type: "p",
        text:
          "La saison 2026 est donc définitivement close, au moins sur le papier : Red Bull 3e, McLaren 4e, à un point d'écart.",
      },
    ],
    sources: [
      { name: "Crash.net — McLaren wants “two fundamental questions” answered after penalty review denied", url: "https://www.crash.net/f1/news/1112365/1/mclaren-wants-two-fundamental-questions-answered-after-penalty-review-denied" },
      { name: "Auto Action — McLaren loses Norris Abu Dhabi penalty review", url: "https://autoaction.com.au/2026/12/13/mclaren-norris-abu-dhabi-penalty-review-rejected" },
      { name: "Pit Debrief — McLaren's Right of Review from 2026 F1 Abu Dhabi GP rejected", url: "https://www.pitdebrief.com/post/mclarens-right-of-review-from-2026-f1-abu-dhabi-gp-rejected-team-releases-punchy-statement/" },
      { name: "Yahoo Sports — McLaren's Abu Dhabi challenge ends with Norris penalty upheld", url: "https://sports.yahoo.com/f1/articles/mclaren-abu-dhabi-challenge-ends-001309878.html" },
    ],
  },
  {
    slug: "ferrari-succession-vasseur-rivola-coletta-horner",
    category: "Coulisses",
    title: "Succession de Vasseur : Rivola, Coletta, Horner… Qui pour prendre la tête de Ferrari ?",
    lead:
      "Au lendemain de la démission de Frédéric Vasseur, Ferrari cherche son nouveau directeur d'équipe. La Scuderia promet un nom avant la saison 2027. En attendant, la presse avance des pistes : Massimo Rivola, Antonello Coletta, Christian Horner. Aucune n'est confirmée.",
    cover: {
      src: "/articles/ferrari-succession-vasseur-rivola-coletta-horner.jpg",
      alt: "Frédéric Vasseur en tenue Ferrari, de profil, dans un paddock éclairé de lumières violettes",
      credit: "Frédéric Vasseur dans le paddock · Photo : DR",
      social: "/articles/ferrari-succession-vasseur-rivola-coletta-horner-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-15",
    tags: ["Ferrari", "Frédéric Vasseur", "Massimo Rivola", "Antonello Coletta", "Christian Horner", "Benedetto Vigna", "Saison 2027"],
    related: {
      teams: ["ferrari"],
    },
    body: [
      {
        type: "p",
        text:
          "Le fauteuil est vide depuis lundi. Frédéric Vasseur a quitté Ferrari avec effet immédiat, et la Scuderia doit maintenant lui trouver un successeur. Ferrari a fixé le cadre : le processus, mené par le président John Elkann, prendra en compte des candidats internes comme externes, et doit aboutir avant le début de la saison 2027. Le premier Grand Prix aura lieu le 14 mars à Bahreïn.",
      },
      { type: "h2", text: "Vigna en intérim, pas sur le muret" },
      {
        type: "p",
        text:
          "En attendant, c'est le directeur général de Ferrari, Benedetto Vigna, qui supervise l'équipe. Mais l'intérim ne devrait pas durer. Selon Craig Slater, journaliste de Sky Sports, Vigna n'a pas vocation à occuper le poste et ne sera pas sur le muret des stands l'an prochain. Le même journaliste affirme que Ferrari était au courant du départ de Vasseur depuis quelques jours : le Français aurait pris sa décision après Abou Dhabi.",
      },
      {
        type: "p",
        text:
          "Autre enseignement : la piste interne la plus évidente, Jérôme d'Ambrosio, semble écartée. L'ancien pilote belge est directeur d'équipe adjoint, mais c'est Vigna, et non lui, qui a été chargé de l'intérim. Pour Motorsport Italie, si Ferrari avait voulu le promouvoir, elle l'aurait fait tout de suite.",
      },
      { type: "h2", text: "Massimo Rivola, le nom qui revient le plus" },
      {
        type: "p",
        text:
          "Le nom le plus cité est celui de Massimo Rivola, 55 ans, actuel patron d'Aprilia en MotoGP. L'Italien connaît bien la maison : passé par Minardi puis Toro Rosso, il a rejoint Ferrari en 2009 comme directeur sportif, et y a notamment travaillé avec Fernando Alonso puis Sebastian Vettel. Il a ensuite dirigé la Ferrari Driver Academy, où il a accompagné les débuts de Charles Leclerc. Depuis 2019, il dirige Aprilia, qui a remporté cette année ses premiers titres en MotoGP.",
      },
      {
        type: "quote",
        text:
          "Si l'on doit parler de favori, d'après mes informations, c'est Massimo Rivola.",
        author: "Craig Slater, journaliste de Sky Sports",
      },
      {
        type: "p",
        text:
          "Motorsport Italie le place aussi parmi les profils étudiés par Ferrari. Mais aucun contact n'a été confirmé, ni par Ferrari ni par Aprilia.",
      },
      { type: "h2", text: "Antonello Coletta, la piste interne qui hésite" },
      {
        type: "p",
        text:
          "Antonello Coletta, 59 ans, est le patron des programmes d'endurance et de course clients de Ferrari. Son bilan est impressionnant : trois victoires de suite aux 24 Heures du Mans (2023, 2024 et 2025) et les titres mondiaux d'endurance en 2025. Pour Sky Sports, il est « assurément un candidat interne ».",
      },
      {
        type: "p",
        text:
          "Reste à savoir s'il veut le poste. Selon le Corriere della Sera, cité par GPblog, John Elkann et Benedetto Vigna auraient tenté de le convaincre, mais Coletta hésiterait faute d'expérience directe de la F1. Motorsport Italie affirme qu'il souhaite rester à la tête du programme d'endurance. Sur Sky Italie, Vicky Piria résume : « On dit qu'il n'a pas vraiment envie de se lancer dans l'aventure F1. »",
      },
      { type: "h2", text: "Christian Horner : beaucoup de bruit, aucune approche" },
      {
        type: "p",
        text:
          "Libre depuis son licenciement de Red Bull en juillet 2025, Christian Horner, 53 ans, est le nom le plus spectaculaire. Il a déjà dit que Ferrari était la seule équipe qu'il accepterait de diriger sans en être actionnaire, avant de nuancer ses propos. Mais pour l'heure, rien ne se concrétise.",
      },
      {
        type: "quote",
        text:
          "D'après mes informations, il n'y a eu aucune approche vers Horner pour l'instant.",
        author: "Craig Slater, journaliste de Sky Sports",
      },
      {
        type: "p",
        text:
          "Le journaliste ajoute que Ferrari devra « évaluer » si elle souhaite le contacter. Motorsport Italie va plus loin : selon le média, l'Anglais n'est plus dans les plans de la Scuderia. Plusieurs obstacles sont évoqués : le contrôle qu'il exigerait, une installation en Italie, et sa relation avec Lewis Hamilton, qu'il a longtemps affronté à la tête de Red Bull.",
      },
      { type: "h2", text: "Andrea Stella, le rêve impossible" },
      {
        type: "p",
        text:
          "Un dernier nom circule : Andrea Stella, le directeur de McLaren. Passé par Ferrari de 2000 à 2014, il aurait le profil idéal. Mais selon des sources chez McLaren citées par Sky Sports, la piste est bouchée : Stella ne souhaite pas partir, il est sous contrat longue durée, et Ferrari ne lui offrirait sans doute pas autant de pouvoir qu'à Woking.",
      },
      { type: "h2", text: "Ce qu'il faut retenir" },
      {
        type: "list",
        items: [
          "Officiel : Benedetto Vigna assure l'intérim, et Ferrari veut un nouveau directeur avant le début de la saison 2027.",
          "Rumeur : Massimo Rivola (Aprilia) serait le favori, selon Sky Sports.",
          "Rumeur : Antonello Coletta serait candidat en interne, mais hésiterait à quitter l'endurance.",
          "Rumeur : Christian Horner n'a pas été approché, selon Sky Sports, et ne serait plus dans les plans, selon Motorsport Italie.",
          "Peu probable : Andrea Stella, sous contrat chez McLaren.",
        ],
      },
      {
        type: "p",
        text:
          "Ferrari n'a confirmé aucun nom, ni aucun contact. Le temps presse : les onze écuries présenteront leurs livrées le 18 février à Milan, et la nouvelle monoplace doit rouler dès les essais d'hiver.",
      },
    ],
    sources: [
      { name: "Sky Sports — Fred Vasseur : the potential candidates for Ferrari's next team principal", url: "https://www.skysports.com/f1/news/13623791/fred-vasseur-the-potential-candidates-for-ferraris-next-team-principal-including-christian-horner-andrea-stella-massimo-rivola" },
      { name: "SPORTbible — Sky F1 reporter on Fred Vasseur's exit and Ferrari's replacement", url: "https://www.sportbible.com/formula-1/ferrari/fred-vasseur-ferrari-resignation-team-principal-replacement-update-764806-20261214" },
      { name: "Crash.net — Here's who Italian media think is getting the top job at Ferrari", url: "https://www.crash.net/f1/news/1112380/1/heres-who-italian-media-think-getting-top-job-ferrari-new-name-emerges" },
      { name: "GPblog — Five candidates to replace Fred Vasseur as Ferrari team principal", url: "https://www.gpblog.com/en/analysis/five-candidates-to-replace-fred-vasseur-as-ferrari-team-principal" },
    ],
  },
  {
    slug: "ferrari-frederic-vasseur-demission",
    category: "Coulisses",
    title: "Coup de tonnerre chez Ferrari : Frédéric Vasseur démissionne",
    lead:
      "Frédéric Vasseur n'est plus le directeur de la Scuderia Ferrari. Le Français a démissionné ce lundi, avec effet immédiat, en invoquant des « raisons personnelles ». Le patron de Ferrari, Benedetto Vigna, assure l'intérim, et un successeur doit être nommé avant le début de la saison 2027.",
    cover: {
      src: "/articles/ferrari-frederic-vasseur-demission.jpg",
      alt: "Frédéric Vasseur, casque Ferrari sur les oreilles, la main devant la bouche, le regard pensif sur le muret des stands",
      credit: "Frédéric Vasseur sur le muret des stands Ferrari · Photo : DR",
      social: "/articles/ferrari-frederic-vasseur-demission-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-14",
    tags: ["Ferrari", "Frédéric Vasseur", "Benedetto Vigna", "John Elkann", "Lewis Hamilton", "Charles Leclerc", "Saison 2027"],
    related: {
      drivers: ["lewis-hamilton", "charles-leclerc"],
      teams: ["ferrari"],
    },
    body: [
      {
        type: "p",
        text:
          "La nouvelle est tombée ce lundi matin, une semaine après la finale d'Abou Dhabi. Ferrari a annoncé avoir accepté la démission de Frédéric Vasseur de ses fonctions de directeur de l'équipe et de directeur général de la Scuderia, « avec effet immédiat ». Le Français, arrivé à Maranello début 2023, quitte l'équipe à trois mois du premier Grand Prix de la saison 2027.",
      },
      {
        type: "quote",
        text:
          "Après quatre ans à la tête de la Scuderia Ferrari HP, j'ai décidé, pour des raisons personnelles, de mettre un terme à mon aventure professionnelle à Maranello.",
        author: "Frédéric Vasseur",
      },
      {
        type: "p",
        text:
          "Dans son message, Vasseur remercie Ferrari pour « la confiance » qui lui a été accordée, les femmes et les hommes avec qui il a travaillé, ainsi que les tifosi. « J'emporterai cette expérience avec moi et je souhaite le meilleur à la Scuderia Ferrari pour l'avenir », conclut-il.",
      },
      {
        type: "keyFigures",
        title: "L'ère Vasseur chez Ferrari",
        items: [
          { value: "4", label: "saisons à la tête de la Scuderia (2023-2026)" },
          { value: "8", label: "victoires en Grand Prix" },
          { value: "51", label: "podiums" },
          { value: "2", label: "places de vice-champion constructeurs (2024, 2026)" },
        ],
      },
      { type: "h2", text: "Benedetto Vigna assure l'intérim" },
      {
        type: "p",
        text:
          "En attendant un successeur, c'est Benedetto Vigna, le directeur général de Ferrari, qui prend la responsabilité de la Scuderia. Il supervisera toutes les activités de l'équipe pendant la préparation de la saison 2027. Ferrari indique que la recherche d'un nouveau directeur commence immédiatement, qu'elle portera sur des candidats internes comme externes, et qu'elle sera bouclée avant le début du championnat. Celui-ci s'ouvre le 14 mars à Bahreïn.",
      },
      {
        type: "quote",
        text:
          "Nous respectons sa décision et lui souhaitons le meilleur pour l'avenir.",
        author: "John Elkann, président de Ferrari",
      },
      {
        type: "p",
        text:
          "John Elkann dit aussi croire « fermement » au talent des équipes de Maranello. L'objectif reste de bâtir une équipe gagnante, « dans la lignée des plus belles traditions de Ferrari ».",
      },
      { type: "h2", text: "Des raisons vraiment personnelles ?" },
      {
        type: "p",
        text:
          "Officiellement, le départ est un choix personnel. Mais il intervient après une fin de saison agitée en interne. Au Mexique, début novembre, Lewis Hamilton et Charles Leclerc s'étaient accrochés dès le premier tour. À Las Vegas, nouvel incident entre les deux pilotes, et un Vasseur furieux : « Pour la deuxième fois en trois courses, quelque chose d'inacceptable s'est produit entre nos pilotes, et cela ne peut pas continuer. » Au Qatar, ce sont les consignes d'équipe qui avaient fait grincer des dents.",
      },
      {
        type: "p",
        text:
          "Sky Sports comme Eurosport posent la question : Vasseur est-il parti de lui-même, ou Ferrari a-t-elle fini par perdre patience ? Eurosport estime que le Français a peut-être laissé courir trop longtemps les tensions entre ses pilotes. Aucune source ne fait état, à ce stade, d'un départ forcé. Le timing surprend d'autant plus que Vasseur avait signé une prolongation de plusieurs années en juillet 2025.",
      },
      { type: "h2", text: "Un bilan sans titre" },
      {
        type: "p",
        text:
          "Arrivé de Sauber pour remplacer Mattia Binotto, Vasseur avait pour mission de ramener Ferrari au sommet. Il a notamment attiré Lewis Hamilton, arrivé de Mercedes en 2025 à la place de Carlos Sainz. Mais aucun titre n'est venu : Ferrari attend toujours sa première couronne depuis 2007 chez les pilotes et 2008 chez les constructeurs.",
      },
      {
        type: "p",
        text:
          "En 2026, première année du nouveau règlement, la Scuderia a terminé deuxième du championnat constructeurs avec 545 points, loin derrière Mercedes (736). Elle n'a gagné que deux courses. Hamilton finit 5e du championnat pilotes (283 points), Leclerc 6e (262). Une monoplace trop lente en ligne droite, de l'aveu même de Hamilton après la finale.",
      },
      { type: "h2", text: "Qui pour lui succéder ?" },
      {
        type: "p",
        text:
          "Ferrari n'a donné aucun nom. Selon Sky Sports, Christian Horner, écarté de Red Bull en 2025, sera forcément cité. En octobre, l'Anglais avait qualifié un poste chez Ferrari de « rêve » qui pourrait le faire revenir sur un muret des stands. Rien n'indique pour l'instant que des discussions aient eu lieu.",
      },
      {
        type: "p",
        text:
          "Le calendrier est serré. La nouvelle monoplace doit être prête pour les essais d'hiver, et les onze écuries présenteront leurs livrées le 18 février à Milan, à quelques kilomètres de Monza. Si son choix n'est pas fait d'ici là, la Scuderia s'y présentera sans directeur d'équipe.",
      },
    ],
    sources: [
      { name: "Formula1.com — Ferrari announce shock resignation of Fred Vasseur as Team Principal", url: "https://www.formula1.com/en/latest/article/ferrari-announce-shock-resignation-of-vasseur-as-team-principal.6sDbGd3CnEIpptINL4jMUw" },
      { name: "Ferrari — Ferrari announces the resignation of Frédéric Vasseur", url: "https://www.ferrari.com/en-EN/formula1/articles/2026-vasseur-press-release" },
      { name: "Sky Sports — Fred Vasseur announces resignation as Ferrari team principal", url: "https://www.skysports.com/f1/news/13623639/fred-vasseur-announces-resignation-as-ferrari-team-principal" },
      { name: "Eurosport — Énorme surprise : Frédéric Vasseur démissionne", url: "https://www.eurosport.fr/formule-1/enorme-surprise-frederic-vasseur-demissionne-de-son-poste-de-manager-general-de-ferrari_sto23364490/story.shtml" },
      { name: "Motorsport Week — Fred Vasseur quits as Ferrari Team Principal", url: "https://www.motorsportweek.com/2026/12/14/ferrari-fred-vasseur-quits/" },
    ],
  },
  {
    slug: "horaires-f1-2027-heure-francaise",
    category: "Saison 2027",
    title: "F1 2027 : les horaires de tous les Grands Prix à l'heure française",
    lead:
      "La FIA a publié les heures de départ des 24 courses de la saison 2027. De Bahreïn le 14 mars à Abou Dhabi le 12 décembre, voici à quelle heure suivre chaque Grand Prix et chaque sprint depuis la France. Prévoyez un réveil à 5h pour Las Vegas.",
    cover: {
      src: "/articles/horaires-f1-2027-heure-francaise.jpg",
      alt: "Une monoplace de dos devant une carte du monde de nuit, avec les heures de départ à Paris : Austin et Miami 22h, Las Vegas 5h, Europe 15h, Japon 8h, Singapour 14h",
      credit: "Visuel F1 Actu",
      social: "/articles/horaires-f1-2027-heure-francaise-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-14",
    tags: ["Saison 2027", "Calendrier", "Horaires", "Sprint", "Las Vegas", "Bahreïn", "FIA"],
    related: {
      circuits: ["sakhir", "djeddah", "melbourne", "montreal", "las-vegas", "yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Le calendrier était connu depuis novembre, il ne manquait que les horaires. La FIA les a publiés le 9 décembre : 24 Grands Prix, dont 10 week-ends sprint contre 6 cette saison. La plupart des courses partent à 15h, heure locale. Pour les fans français, cela donne des dimanches après-midi en Europe, des réveils matinaux en Asie et en Océanie, et des soirées tardives sur le continent américain.",
      },
      {
        type: "keyFigures",
        title: "La saison 2027 en heures de Paris",
        items: [
          { value: "24", label: "Grands Prix, du 14 mars au 12 décembre" },
          { value: "10", label: "week-ends sprint, contre 6 en 2026" },
          { value: "5h", label: "le départ le plus matinal : Las Vegas" },
          { value: "22h", label: "les départs les plus tardifs : Miami et Austin" },
        ],
      },
      { type: "h2", text: "Tous les départs à l'heure de Paris" },
      {
        type: "p",
        text:
          "Les heures ci-dessous sont celles du départ de la course, converties à l'heure de Paris. Elles tiennent compte des changements d'heure en France, mais aussi dans les pays hôtes. Les week-ends marqués « sprint » comptent une course supplémentaire le samedi.",
      },
      {
        type: "list",
        items: [
          "Dimanche 14 mars – GP de Bahreïn (sprint) : 16h",
          "Dimanche 21 mars – GP d'Arabie saoudite : 19h",
          "Dimanche 4 avril – GP d'Australie (sprint) : 7h",
          "Dimanche 11 avril – GP du Japon (sprint) : 8h",
          "Dimanche 18 avril – GP de Chine : 9h",
          "Dimanche 2 mai – GP de Miami : 22h",
          "Dimanche 23 mai – GP du Canada (sprint) : 21h",
          "Dimanche 6 juin – GP de Monaco (sprint) : 15h",
          "Dimanche 20 juin – GP du Portugal (Portimão) : 16h",
          "Dimanche 4 juillet – GP de Grande-Bretagne (sprint) : 16h",
          "Dimanche 11 juillet – GP d'Autriche : 15h",
          "Dimanche 25 juillet – GP de Belgique : 15h",
          "Dimanche 1er août – GP de Hongrie : 15h",
          "Dimanche 5 septembre – GP d'Italie (sprint) : 15h",
          "Dimanche 12 septembre – GP d'Espagne (Madrid) : 15h",
          "Dimanche 26 septembre – GP d'Azerbaïdjan : 13h",
          "Dimanche 3 octobre – GP de Turquie : 14h",
          "Dimanche 10 octobre – GP de Singapour : 14h",
          "Dimanche 24 octobre – GP des États-Unis (Austin) : 22h",
          "Dimanche 31 octobre – GP du Mexique : 21h",
          "Dimanche 7 novembre – GP du Brésil (sprint) : 18h",
          "Dimanche 21 novembre – GP de Las Vegas : 5h (samedi 20h en local)",
          "Dimanche 5 décembre – GP du Qatar (sprint) : 17h",
          "Dimanche 12 décembre – GP d'Abou Dhabi (sprint) : 14h",
        ],
      },
      { type: "h2", text: "Les 10 courses sprint, le samedi" },
      {
        type: "p",
        text:
          "Le nombre de sprints passe de 6 à 10. Pour la première fois, la saison s'ouvre sur un week-end sprint, à Bahreïn, et Monaco accueille sa toute première course sprint. Toutes se disputent le samedi. Attention à l'Australie : la course sprint est programmée à 3h du matin en France.",
      },
      {
        type: "list",
        items: [
          "Samedi 13 mars – Bahreïn : 13h",
          "Samedi 3 avril – Australie : 3h",
          "Samedi 10 avril – Japon : 4h",
          "Samedi 22 mai – Canada : 18h",
          "Samedi 5 juin – Monaco : 12h",
          "Samedi 3 juillet – Grande-Bretagne : 13h",
          "Samedi 4 septembre – Italie : 12h",
          "Samedi 6 novembre – Brésil : 15h",
          "Samedi 4 décembre – Qatar : 15h",
          "Samedi 11 décembre – Abou Dhabi : 11h",
        ],
      },
      { type: "h2", text: "Ce qui change par rapport à 2026" },
      {
        type: "p",
        text:
          "Bahreïn, absent cette saison, revient avec son créneau de nuit : départ à 18h en local, soit 16h en France. Une semaine plus tard, Djeddah part à 21h en local (19h à Paris), une heure plus tard que lors de ses précédentes éditions. C'est le départ le plus tardif de l'année en heure locale.",
      },
      {
        type: "p",
        text:
          "Le Canada fait le chemin inverse. En 2026, le départ avait été repoussé à 16h en local pour ne pas croiser les 500 Miles d'Indianapolis, couru le même jour. Les deux courses n'ont plus lieu le même week-end en 2027 : Montréal revient à 15h, soit 21h en France au lieu de 22h. Au Japon, c'est l'inverse : la course part une heure plus tard qu'en 2026, à 8h en France au lieu de 7h.",
      },
      {
        type: "p",
        text:
          "Las Vegas reste la seule course du samedi. Le départ est donné le 20 novembre à 20h en local, ce qui correspond au dimanche 21 novembre à 5h du matin en France. C'est le rendez-vous le plus difficile de l'année pour les fans français.",
      },
      { type: "h2", text: "Attention aux changements d'heure" },
      {
        type: "p",
        text:
          "Plusieurs changements d'heure tombent pendant la saison, dont deux en plein week-end de course. La France passe à l'heure d'été le 28 mars, entre Djeddah et Melbourne. L'Australie, elle, quitte son heure d'été dans la nuit du samedi 3 au dimanche 4 avril, en plein week-end du Grand Prix. Le décalage avec Paris passe donc de 10 à 8 heures en une nuit : la course sprint du samedi est à 3h en France, la course du dimanche à 7h.",
      },
      {
        type: "p",
        text:
          "Enfin, la France revient à l'heure d'hiver le dimanche 31 octobre, jour du Grand Prix du Mexique. La course partira à 14h en local, soit 21h à Paris, à l'heure d'hiver.",
      },
      { type: "h2", text: "Matins, après-midi et soirées : le rythme de la saison" },
      {
        type: "p",
        text:
          "En résumé, la saison 2027 se découpe en trois types de dimanches pour les fans français. Les matins sont pour l'Australie (7h), le Japon (8h) et la Chine (9h), auxquels s'ajoute Las Vegas (5h). Les après-midi concernent l'Europe, le Moyen-Orient et l'Asie du Sud-Est, entre 13h et 19h, avec le créneau de 15h comme référence de l'été. Les soirées sont réservées au continent américain : 21h pour le Canada et le Mexique, 22h pour Miami et Austin, 18h pour le Brésil.",
      },
      {
        type: "p",
        text:
          "Les horaires des essais libres et des qualifications seront ajoutés à notre calendrier au fil de la saison. Comme chaque année, ils peuvent encore être ajustés par la FIA avant chaque Grand Prix.",
      },
    ],
    sources: [
      { name: "Formula1.com — Official Grand Prix start times for 2027 F1 season confirmed", url: "https://www.formula1.com/en/latest/article/official-grand-prix-start-times-for-2027-f1-season-confirmed.1rQfmyNMmlfKoSXqRXuP6G" },
      { name: "GPblog — F1 2027 start times confirmed: new sprint slots, Saturday night in Vegas and a 21:00 Saudi finish", url: "https://www.gpblog.com/en/breaking-news/f1-2027-start-times-confirmed-new-sprint-slots-saturday-night-in-vegas-and-a-2100-saudi-finish" },
      { name: "RacingNews365 — 2027 F1 calendar grand prix start times confirmed", url: "https://racingnews365.com/2027-f1-calendar-grand-prix-start-times-confirmed-by-fia" },
      { name: "GrandPrix.com — FIA confirms 2027 race start times", url: "https://www.grandprix.com/news/fia-confirms-2027-race-start-times.html" },
    ],
  },
  {
    slug: "antonelli-trophee-champion-du-monde-gala-fia-shanghai",
    category: "Championnat",
    title: "Antonelli soulève enfin son trophée : sacre officiel ce soir à Shanghai",
    lead:
      "Six semaines après son titre décroché au Mexique, Kimi Antonelli reçoit ce samedi le trophée de champion du monde lors du gala de la FIA, à Shanghai. Pourquoi a-t-il fallu attendre si longtemps, et que retenir de sa saison record ? Le point avant la cérémonie, prévue à 13h, heure de Paris.",
    cover: {
      src: "/articles/antonelli-trophee-gala-fia-shanghai.jpg",
      alt: "Le West Bund International Convention Center de Shanghai à la tombée de la nuit, grand bâtiment de verre aux arêtes illuminées",
      credit: "Le West Bund International Convention Center, à Shanghai, où se tient le gala de la FIA · Photo : DR",
      social: "/articles/antonelli-trophee-gala-fia-shanghai-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    tags: ["Kimi Antonelli", "Mercedes", "FIA", "Gala de la FIA", "Champion du monde", "Saison 2026"],
    related: {
      drivers: ["kimi-antonelli", "max-verstappen", "george-russell"],
      teams: ["mercedes"],
      circuits: ["mexico", "shanghai"],
    },
    body: [
      {
        type: "p",
        text:
          "Il est champion du monde depuis le 1er novembre, mais il n'a pas encore tenu son trophée entre les mains. C'est pour ce samedi soir : Kimi Antonelli reçoit la récompense suprême de la Formule 1 lors de la remise des prix annuelle de la FIA, organisée cette année à Shanghai, au West Bund International Convention Center. La cérémonie doit commencer vers 20h, heure locale, soit 13h à Paris.",
      },
      {
        type: "keyFigures",
        title: "Le champion 2026 en chiffres",
        items: [
          { value: "442", label: "points au championnat, 101 de plus que Verstappen" },
          { value: "10", label: "victoires en 23 Grands Prix" },
          { value: "20 ans", label: "le plus jeune champion de l'histoire" },
          { value: "6", label: "semaines entre le titre et la remise du trophée" },
        ],
      },
      { type: "h2", text: "Pourquoi le trophée n'est remis qu'au gala" },
      {
        type: "p",
        text:
          "Le titre s'est joué au Grand Prix du Mexique, avec encore quatre courses à disputer. Ce jour-là, Antonelli a fini 3e, et la Formule 1 aurait aimé lui remettre le trophée dans la foulée, sur place. Selon GPFans, la demande a été faite et la FIA l'a refusée. Selon ESPN, Liberty Media, le propriétaire de la discipline, a poussé dans ce sens, avant qu'il soit convenu de s'en tenir à l'usage des saisons précédentes.",
      },
      {
        type: "p",
        text:
          "La raison tient à la répartition des rôles. La FIA est l'autorité sportive du championnat, et le trophée de champion du monde relève d'elle, pas de la Formule 1. D'après ESPN, son règlement prévoit que ce trophée soit remis lors de son gala annuel. GPFans parle plutôt d'une tradition. Dans les deux cas, l'argument avancé est le même : tant que la saison n'est pas close, des réclamations restent possibles et le classement peut encore bouger.",
      },
      {
        type: "p",
        text:
          "L'argument a ses limites, souligne ESPN : les trophées de chaque Grand Prix, eux, sont remis dès l'arrivée, alors que le résultat peut aussi être modifié ensuite. Mais il a pris un peu de sens cette semaine, avec la demande de révision déposée par McLaren pour la pénalité de Lando Norris à Abou Dhabi, qui pourrait faire bouger la 3e place des constructeurs. Le titre d'Antonelli, lui, n'a jamais été en danger.",
      },
      { type: "h2", text: "Une saison record" },
      {
        type: "p",
        text:
          "Sacré à 20 ans et 68 jours, Antonelli est devenu le plus jeune champion du monde de l'histoire de la Formule 1. Il efface Sebastian Vettel, titré à 23 ans et 134 jours en 2010, et améliore le record de plus de trois ans. Il est aussi le premier Italien champion du monde depuis Alberto Ascari, en 1953.",
      },
      {
        type: "list",
        items: [
          "442 points, soit 101 de plus que Max Verstappen, vice-champion avec 341 points.",
          "10 victoires en 23 Grands Prix, de la Chine au Qatar, en passant par Monaco et Monza.",
          "7 pole positions et 9 meilleurs tours en course, les meilleurs totaux de la saison.",
          "18 podiums, et un titre assuré avec quatre courses d'avance.",
        ],
      },
      {
        type: "p",
        text:
          "Ce titre est aussi celui de Mercedes, sacrée chez les constructeurs pour la neuvième fois de son histoire, avec 736 points. Antonelli n'en est pourtant qu'à sa deuxième saison en Formule 1. Interrogé par Speedweek avant de s'envoler pour Shanghai, il a reconnu que tout cela lui semblait « encore un peu irréel ».",
      },
      { type: "h2", text: "Une soirée pour tous les champions de la FIA" },
      {
        type: "p",
        text:
          "Antonelli ne sera pas seul sur scène. La remise des prix de la FIA récompense chaque année les champions de toutes ses disciplines : rallye (WRC), endurance (WEC), Formule E, rallye-raid ou karting. Pour ceux qui voudront revivre le moment, la FIA proposera des extraits et un résumé de la cérémonie, gratuitement, sur sa chaîne YouTube officielle.",
      },
      {
        type: "p",
        text:
          "Après ce dernier rendez-vous de 2026, la page se tournera pour de bon. La saison 2027 sera lancée le 18 février à Milan, et Antonelli y portera pour la première fois le statut de champion du monde en titre.",
      },
    ],
    sources: [
      { name: "GPFans — How to watch the 2026 FIA Prize Giving Gala live", url: "https://www.gpfans.com/en/f1-news/1094150/2026-fia-prizegiving-gala-f1-trophy-kimi-antonelli-watch-live/?language=en&page=article&uid=1094150" },
      { name: "Speedweek — F1 World Champion Kimi Antonelli: « It still feels a bit surreal »", url: "https://www.speedweek.com/en/a/formula-1/f1-world-champion-kimi-antonelli" },
      { name: "ESPN — Why Kimi Antonelli has to wait for his F1 trophy", url: "https://www.espn.com/f1/story/_/id/50354613/kimi-antonelli-f1-champion-why-trophy-2026" },
    ],
  },
  {
    slug: "verstappen-russell-pas-un-vrai-rival-antonelli",
    category: "Coulisses",
    title: "Verstappen pique Russell : « il n'a pas été un vrai rival » pour Antonelli",
    lead:
      "Max Verstappen salue la saison « vraiment impressionnante » de Kimi Antonelli, mais en relativise la portée : selon lui, le seul vrai rival du champion était George Russell, et il ne l'a finalement pas vraiment été. Une nouvelle pique dans une rivalité qui a pris feu à Las Vegas.",
    cover: {
      src: "/articles/verstappen-russell-pas-un-vrai-rival-antonelli.jpg",
      alt: "La Red Bull de Max Verstappen en pleine vitesse le long d'un panneau publicitaire vert",
      credit:
        "Max Verstappen en qualifications du Grand Prix de Chine, en mars 2026 · Photo : Liauzh / Wikimedia Commons, licence CC BY 4.0, recadrée",
      social: "/articles/verstappen-russell-pas-un-vrai-rival-antonelli-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-12",
    tags: ["Max Verstappen", "George Russell", "Kimi Antonelli", "Toto Wolff", "Red Bull", "Mercedes"],
    related: {
      drivers: ["max-verstappen", "george-russell", "kimi-antonelli"],
      teams: ["redbull", "mercedes"],
      circuits: ["las-vegas"],
    },
    body: [
      {
        type: "p",
        text:
          "Le jour où Kimi Antonelli reçoit son trophée de champion du monde, Max Verstappen apporte un bémol. Dans une interview accordée au site néerlandais Formule1.nl et reprise par PlanetF1, le quadruple champion du monde ne retire rien au talent de l'Italien. Mais il estime que son titre a été gagné sans véritable adversité, et il vise directement George Russell.",
      },
      { type: "h2", text: "« Impressionnant », mais sans vrai rival" },
      {
        type: "p",
        text:
          "Verstappen commence par saluer la saison d'Antonelli, qu'il juge « vraiment impressionnante ». Puis il nuance. Selon lui, le seul vrai rival du pilote Mercedes était son propre coéquipier, et Russell ne s'est finalement pas montré à la hauteur de ce rôle. Il est donc difficile, à ses yeux, de juger aujourd'hui ce que vaut Antonelli dans une lutte pour le titre.",
      },
      {
        type: "p",
        text:
          "Le Néerlandais insiste : une vraie bataille pour le championnat entre deux écuries n'a rien à voir. Elle crée une dynamique complètement différente, et personne ne peut savoir comment Antonelli s'en sortirait dans ce cas. Les chiffres vont dans son sens sur un point : Antonelli a gagné 10 Grands Prix, Russell 3, et le titre était joué dès le Mexique, avec quatre courses d'avance.",
      },
      { type: "h2", text: "Une réponse à Toto Wolff" },
      {
        type: "p",
        text:
          "Ces propos répondent aussi à Toto Wolff. Après le titre, le patron de Mercedes avait présenté Antonelli comme un champion d'un genre nouveau, porteur de valeurs comme l'humilité, l'intégrité, la loyauté et le respect. Il avait ajouté que le modèle du pilote prêt à gagner à tout prix, égoïste et impitoyable, était « mort ». Difficile de ne pas y voir une allusion à Verstappen.",
      },
      {
        type: "p",
        text:
          "Le Néerlandais a choisi de ne pas surenchérir. Chacun a sa personnalité, a-t-il répondu en substance, et Wolff a le droit de penser ce qu'il veut. Il s'est tout de même permis une pointe d'ironie : selon PlanetF1, il a plaisanté sur le fait qu'Antonelli était sans doute le champion le moins cher de l'ère Wolff. D'après les chiffres de Forbes cités par le site, l'Italien toucherait un salaire de base d'environ 5 millions de dollars, plus 10 à 12 millions d'euros de primes liées au titre, bien moins que les quelque 26 millions de dollars attribués à Russell.",
      },
      { type: "h2", text: "Verstappen-Russell, une rivalité qui dure" },
      {
        type: "p",
        text:
          "La pique n'arrive pas par hasard. Verstappen et Russell ont un long passif. En 2025 déjà, au Grand Prix d'Espagne, le Néerlandais avait percuté la Mercedes et écopé de 10 secondes de pénalité. Et la saison 2026 a ravivé les tensions, jusqu'à l'explosion de Las Vegas.",
      },
      {
        type: "p",
        text:
          "Tout est parti d'un contact roue contre roue lors des essais libres. Furieux, Russell a lancé qu'il n'accepterait pas qu'on le « piège » de la sorte et que quelqu'un devait tenir tête à Verstappen. Le Britannique avait aussi opposé l'attitude du Néerlandais aux valeurs de « grâce » et de « dignité » de Lewis Hamilton. En course, Russell a fini dans le mur. Verstappen, lui, a gagné, et il n'a pas manqué d'ironiser sur le karma.",
      },
      {
        type: "p",
        text:
          "Avec cette nouvelle sortie, Verstappen rappelle qu'il compte bien être là en 2027 pour offrir à Antonelli ce « vrai » duel entre écuries qu'il décrit. Russell, lui, aura tout l'hiver pour préparer sa réponse.",
      },
    ],
    sources: [
      { name: "PlanetF1 — Max Verstappen takes fresh shot at George Russell after Antonelli defeat", url: "https://www.planetf1.com/news/max-verstappen-george-russell-kimi-antonelli-no-rival" },
    ],
  },
  {
    slug: "williams-bilan-2026-chute-5e-9e-annee-noire",
    category: "Analyse",
    title: "Williams, la chute libre : de 5e en 2025 à 9e en 2026",
    lead:
      "Cinquième en 2025 avec deux podiums, Williams termine la saison 2026 au 9e rang avec 16 points, sans jamais faire mieux que 8e en course. Monoplace en retard et trop lourde, dépassement du plafond budgétaire : retour sur l'année noire du projet de James Vowles, et sur ce qui attend l'équipe en 2027.",
    cover: {
      src: "/articles/williams-bilan-2026-annee-noire.jpg",
      alt: "La Williams FW48 bleue d'Alex Albon en pleine vitesse devant un panneau publicitaire vert",
      credit:
        "Alex Albon en qualifications du Grand Prix de Chine, en mars 2026 · Photo : Liauzh / Wikimedia Commons, licence CC BY 4.0, recadrée",
      social: "/articles/williams-bilan-2026-annee-noire-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-12",
    tags: ["Williams", "James Vowles", "Carlos Sainz", "Alexander Albon", "Plafond budgétaire", "Bilan 2026", "Saison 2027"],
    related: {
      drivers: ["carlos-sainz", "alexander-albon"],
      teams: ["williams"],
    },
    body: [
      {
        type: "p",
        text:
          "Il y a un an, Williams pensait avoir changé de dimension. Cinquième du championnat des constructeurs en 2025 avec 137 points, son meilleur résultat depuis 2017, l'équipe de Grove avait aussi signé deux podiums grâce à Carlos Sainz, à Bakou et au Qatar. La saison 2026 a tout effacé. Dans son bulletin de fin d'année, le magazine américain Autoweek lui attribue la note E. Le constat est sans appel : contrairement à Cadillac, équipe débutante, ou à Aston Martin, qui peut accuser Honda, Williams ne peut s'en prendre qu'à elle-même.",
      },
      {
        type: "keyFigures",
        title: "La saison 2026 de Williams",
        items: [
          { value: "9e", label: "au championnat des constructeurs, contre 5e en 2025" },
          { value: "16 pts", label: "contre 137 en 2025" },
          { value: "8e", label: "meilleur résultat en course de la saison" },
          { value: "627 000 £", label: "de dépassement du plafond budgétaire 2025" },
        ],
      },
      { type: "h2", text: "Une FW48 en retard et trop lourde" },
      {
        type: "p",
        text:
          "Le changement de réglementation de 2026 devait être une chance. Il a été un piège. Concevoir une voiture entièrement nouvelle, plutôt que de faire évoluer la précédente, a révélé des faiblesses de structure au sein de l'équipe. La FW48 est arrivée en retard, ce qui a coûté plusieurs semaines, et trop lourde, un handicap que Williams a traîné toute l'année, selon Autoweek.",
      },
      {
        type: "p",
        text:
          "Les résultats ont suivi. Hormis une double arrivée dans les points à Miami, point haut de la saison, Williams n'a jamais fait mieux que 8e en course. Le Grand Prix de Grande-Bretagne, à domicile, a servi de révélateur : le rythme y était si faible qu'il annonçait la suite. Bilan : 16 points, 11 pour Sainz et 5 pour Albon. Seules Aston Martin (7 points) et Cadillac (0) font moins bien.",
      },
      {
        type: "quote",
        text:
          "C'est une année absolument épouvantable. Nous avons deux pilotes de classe mondiale, et nous ne leur avons pas donné une voiture qui soit ne serait-ce qu'à la hauteur de leur talent.",
        author: "James Vowles, directeur de Williams, cité par Autoweek",
      },
      {
        type: "p",
        text:
          "Le directeur de l'équipe compare la saison à la construction d'un avion en plein vol. Il en tire une leçon : Williams a prouvé en 2025 qu'elle savait produire une voiture correcte dans un règlement stable, mais pas qu'elle savait le faire d'une année sur l'autre, à travers un changement de réglementation. « Une année difficile, mais je pense que nous devions passer par là », résume-t-il.",
      },
      { type: "h2", text: "Le plafond budgétaire dépassé" },
      {
        type: "p",
        text:
          "À ce tableau s'est ajouté un dossier financier. Le 25 novembre, la FIA a publié les résultats de son contrôle des comptes 2025 : Williams a dépassé le plafond budgétaire de 627 000 livres, soit environ 800 000 dollars et 0,48 % du plafond. La FIA a retenu un « dépassement mineur » involontaire, assorti d'une infraction de procédure. Elle n'a relevé ni avantage sportif ou financier, ni mauvaise foi.",
      },
      {
        type: "p",
        text:
          "En cause : des frais administratifs (ressources humaines, juridique, finance) liés à la restructuration de l'entreprise. Williams pensait qu'ils n'entraient pas dans le plafond, avant d'accepter l'interprétation de la FIA. James Vowles a expliqué que la structure de la société avait peu changé depuis 1977 et qu'elle n'était plus adaptée au monde moderne.",
      },
      {
        type: "list",
        items: [
          "Une amende, dont le montant n'a pas été rendu public, à régler sous 30 jours.",
          "Le remboursement des frais d'enquête de la FIA.",
          "Une réduction de 1,5 % du temps de soufflerie et de simulation aérodynamique (CFD) sur les douze mois suivants, une période qui couvre le développement de la voiture 2027.",
        ],
      },
      {
        type: "p",
        text:
          "Vowles a minimisé l'impact sportif de la sanction, qu'il juge négligeable à l'échelle d'une saison. Autosport l'évalue à environ six heures d'occupation de soufflerie et trente modifications de géométrie en simulation. Mais pour une équipe déjà en retard, chaque heure de développement compte.",
      },
      { type: "h2", text: "2027, l'année de vérité" },
      {
        type: "p",
        text:
          "Le plus frustrant concerne les pilotes. Carlos Sainz, vainqueur de Grands Prix avec Ferrari il y a deux ans, et Alex Albon sont devenus, selon Autoweek, de simples pilotes d'essais pendant une bonne partie de la saison, une fois les objectifs de l'équipe revus à la baisse. Sainz a continué de devancer Albon, comme lors de la deuxième moitié de 2025, mais il ne s'agissait plus que de grappiller un point de temps en temps.",
      },
      {
        type: "p",
        text:
          "Le projet de James Vowles, arrivé en 2023 avec l'ambition de jouer le titre en 2028, sort donc fragilisé de cette saison. Autoweek retient pourtant un motif d'espoir : beaucoup de ce qui a mal tourné en 2026 peut être corrigé rapidement. À une condition, prévient le magazine : si 2027 ne marque pas un grand pas en avant, des questions plus difficiles se poseront.",
      },
    ],
    sources: [
      { name: "Autoweek, via AOL — Williams F1 2026 Report Card: A Huge Step Back", url: "https://www.aol.com/articles/williams-f1-2026-report-card-031506000.html" },
      { name: "Formula1.com — FIA confirm Williams minor overspend breach in 2025 cost cap review", url: "https://www.formula1.com/en/latest/article/fia-confirm-williams-minor-overspend-breach-in-2025-cost-cap-review.12rGorQ1pzc6aH0LX2WdLZ" },
      { name: "PlanetF1 — Williams respond to FIA cost cap breach", url: "https://www.planetf1.com/news/williams-response-fia-cost-cap-breach" },
      { name: "Autosport — Why Williams breached the 2025 F1 cost cap", url: "https://www.autosport.com/f1/news/why-williams-breached-the-2025-f1-cost-cap/10878549/" },
      { name: "GPFans — Vowles explains Williams' cost cap breach", url: "https://www.gpfans.com/en/f1-news/1093643/f1-team-boss-blames-fia-cost-cap-rule-break-on-issue-started-49-years-ago/" },
      { name: "Williams — Our 2025 season in numbers", url: "https://www.williamsf1.com/articles/49bff22a-6ffa-4943-af61-975a09a33fc9/in-numbers-our-stellar-2025-season-in-stats" },
    ],
  },
  {
    slug: "mclaren-revision-penalite-norris-3e-place-red-bull",
    category: "Championnat",
    title: "Pénalité de Norris : McLaren demande une révision pour reprendre la 3e place à Red Bull",
    lead:
      "McLaren a déposé mardi soir une demande de révision de la pénalité de 5 secondes infligée à Lando Norris à Abou Dhabi. L'enjeu : la 3e place du championnat des constructeurs, perdue pour un point face à Red Bull, et environ 10 millions de dollars de primes. Mais la procédure aboutit rarement.",
    cover: {
      src: "/articles/mclaren-revision-penalite-norris-3e-place-red-bull.jpg",
      alt: "La McLaren de Lando Norris et la Mercedes de George Russell côte à côte à Abou Dhabi",
      credit: "Lando Norris et George Russell lors du Grand Prix d'Abou Dhabi 2026 · Photo : DR",
      social: "/articles/mclaren-revision-penalite-norris-3e-place-red-bull-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-09",
    tags: ["McLaren", "Lando Norris", "Red Bull", "FIA", "Commissaires", "GP d'Abou Dhabi", "Championnat constructeurs"],
    related: {
      drivers: ["lando-norris", "george-russell"],
      teams: ["mclaren", "redbull", "mercedes"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "La saison 2026 est terminée, mais pas encore tout à fait jouée. Mardi soir, McLaren a annoncé avoir déposé une demande de révision auprès des commissaires du Grand Prix d'Abou Dhabi. Elle vise la pénalité de 5 secondes infligée à Lando Norris dimanche, qui a fait basculer la 3e place du championnat des constructeurs dans le camp de Red Bull.",
      },
      {
        type: "keyFigures",
        title: "Ce qui est en jeu",
        items: [
          { value: "1 pt", label: "d'écart entre Red Bull (485) et McLaren (484)" },
          { value: "2 pts", label: "perdus par Norris, rétrogradé de la 4e à la 5e place" },
          { value: "≈ 10 M$", label: "d'écart de primes entre la 3e et la 4e place" },
          { value: "0", label: "date d'audience annoncée à ce stade" },
        ],
      },
      { type: "h2", text: "Ce que les commissaires reprochent à Norris" },
      {
        type: "p",
        text:
          "L'incident s'est produit dans l'avant-dernier tour. À l'approche du virage 6, George Russell revenait sur Norris, alors 4e. Le pilote McLaren est sorti de la piste et a repris sa route avec 1,1 seconde d'avance sur la Mercedes. Il a ensuite laissé Russell revenir à 0,3 seconde dans les sept virages suivants, sans lui rendre la position. Russell l'a finalement dépassé au tour suivant.",
      },
      {
        type: "p",
        text:
          "Pour les commissaires, la règle est claire : un pilote qui quitte la piste en défendant sa position doit en général la rendre. Norris a été sanctionné pour avoir « quitté la piste et obtenu un avantage durable » (article B1.8.6 du règlement). La sanction a été réduite à 5 secondes, car il avait rendu une partie du temps gagné, mais pas la position. Classé 5e au lieu de 4e, Norris a perdu 2 points, et McLaren est passée de 486 à 484 points, un de moins que Red Bull.",
      },
      {
        type: "quote",
        text:
          "L'équipe n'est pas d'accord avec la décision prise par les commissaires ce soir et étudiera, dans les délais prévus par le règlement, la possibilité de demander une révision.",
        author: "Andrea Stella, directeur de McLaren, dimanche soir",
      },
      { type: "h2", text: "Une révision, pas un appel" },
      {
        type: "p",
        text:
          "McLaren s'appuie sur l'article 14 du Code sportif international de la FIA, le « droit de révision ». Ce n'est pas un appel devant un tribunal : la demande est examinée par les commissaires qui ont pris la décision. Et elle se déroule en deux temps.",
      },
      {
        type: "list",
        items: [
          "D'abord, la recevabilité : McLaren doit présenter un élément nouveau, significatif et pertinent, qui n'était pas disponible au moment de la décision. Une simple contestation de l'interprétation des commissaires ne suffit pas.",
          "Ensuite, seulement si cette première étape est franchie, une seconde audience réexamine la pénalité elle-même. Ces audiences se tiennent souvent par visioconférence.",
        ],
      },
      {
        type: "p",
        text:
          "Selon The Race, les équipes disposent de 96 heures après l'épreuve pour déposer leur demande. McLaren l'a fait mardi, dans les temps. Aucune date d'audience n'a été annoncée, et l'équipe n'a pas dévoilé l'élément nouveau qu'elle compte présenter.",
      },
      { type: "h2", text: "Deux précédents, deux échecs pour McLaren" },
      {
        type: "p",
        text:
          "McLaren connaît bien cette procédure, et ses précédentes tentatives se sont soldées par des échecs. En 2023, sa demande de révision d'une pénalité de Norris au Grand Prix du Canada avait été rejetée : les commissaires avaient jugé les quatre éléments présentés significatifs, mais ni nouveaux ni pertinents. En 2024, rebelote après le Grand Prix des États-Unis, où Norris avait été pénalisé pour avoir dépassé Max Verstappen hors de la piste : la demande avait été rejetée faute d'« élément nouveau pertinent ».",
      },
      {
        type: "p",
        text:
          "Côté Red Bull, qui n'était pas partie à l'affaire, Laurent Mekies a reconnu une situation inhabituelle. « Dans n'importe quelle autre course, nous aurions été très confiants sur le fait qu'il écope d'une pénalité », a expliqué le directeur de l'équipe, qui a assisté à la décision sans pouvoir y prendre part.",
      },
      { type: "h2", text: "Pourquoi un point vaut 10 millions" },
      {
        type: "p",
        text:
          "En Formule 1, une grande partie des revenus distribués aux équipes dépend de leur classement final chez les constructeurs. Chaque place gagnée rapporte une part plus importante de la cagnotte. Entre la 3e et la 4e place, l'écart est estimé à une dizaine de millions de dollars, selon Crash.net et The Race. Pour McLaren, double championne des constructeurs en 2024 et 2025, l'enjeu est donc autant financier que sportif, dans une saison 2026 déjà décevante.",
      },
      {
        type: "p",
        text:
          "La décision des commissaires sera suivie de près à Milton Keynes comme à Woking. En attendant, le classement final reste celui publié dimanche soir : Red Bull 3e avec 485 points, McLaren 4e avec 484.",
      },
    ],
    sources: [
      { name: "Formula1.com — McLaren lodge petition against Norris' Abu Dhabi penalty", url: "https://www.formula1.com/en/latest/article/mclaren-lodge-petition-against-norris-abu-dhabi-penalty.3aV6ewbzlCR1oqwJTaPZOK" },
      { name: "Formula1.com — Norris handed post-race penalty at Abu Dhabi GP as McLaren lose P3", url: "https://www.formula1.com/en/latest/article/norris-handed-post-race-penalty-at-abu-dhabi-gp-as-mclaren-lose-p3-in-constructors-championship.44zdcszmuvGWjc0At8N9SP" },
      { name: "Formula1.com — « The team disagrees with the decision » : Stella", url: "https://www.formula1.com/en/latest/article/the-team-disagrees-with-the-decision-stella-reflects-on-mclaren-losing-p3-in-standings-after-norris-penalty.5W4cW45o9Gw652o9WYmRyE" },
      { name: "Crash.net — McLaren lodges right of review request", url: "https://www.crash.net/f1/news/1112287/1/mclaren-lodges-right-review-request-over-costly-lando-norris-abu-dhabi-gp-penalty" },
      { name: "The Race — McLaren weighing up challenging costly Norris penalty", url: "https://www.the-race.com/formula-1/mclaren-weighs-up-challenging-lando-norris-f1-abu-dhabi-penalty/" },
      { name: "Formula1.com — Révision rejetée pour la pénalité du Canada (2023)", url: "https://www.formula1.com/en/latest/article/mclarens-right-of-review-over-norriss-canadian-gp-penalty-rejected-by-the.1sUxh4k9Xa0o55mCwo43J3" },
      { name: "Formula1.com — Révision rejetée pour la pénalité d'Austin (2024)", url: "https://www.formula1.com/en/latest/article/breaking-mclarens-right-of-review-over-norriss-austin-penalty-rejected.3O3z2puoHI5YvK74UbyiM9" },
    ],
  },
  {
    slug: "audi-sacrifie-2027-nouveau-moteur-2028-objectif-titre-2030",
    category: "Analyse",
    title: "Audi sacrifie une partie de 2027 pour un nouveau moteur en 2028, objectif titre en 2030",
    lead:
      "Huitième de sa première saison avec seulement 29 points, Audi change de braquet. Mattia Binotto annonce un groupe propulseur entièrement nouveau pour 2028, quitte à sacrifier une partie de 2027. Le cap reste le même : jouer le titre en 2030. Décryptage d'un plan à long terme.",
    cover: {
      src: "/articles/audi-sacrifie-2027-nouveau-moteur-2028-objectif-2030.jpg",
      alt: "La monoplace Audi exposée sous un éclairage rouge, logo Audi en arrière-plan",
      credit: "La monoplace Audi de Formule 1 exposée · Photo : DR",
      social: "/articles/audi-sacrifie-2027-nouveau-moteur-2028-objectif-2030-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-09",
    tags: ["Audi", "Mattia Binotto", "Moteur", "Saison 2027", "Règlement 2026", "Stratégie"],
    related: {
      drivers: ["nico-hulkenberg", "gabriel-bortoleto"],
      teams: ["audi"],
    },
    body: [
      {
        type: "p",
        text:
          "Pour sa première saison comme écurie d'usine, après avoir repris Sauber, Audi n'a pas fait de miracle : 8e du championnat des constructeurs avec 29 points, devancée par Haas pour la 7e place. Ses pilotes ont souvent fini au pied des points, à la 11e place. À Abou Dhabi, Mattia Binotto a tiré les leçons de cette année et dévoilé un plan qui assume de reculer pour mieux sauter.",
      },
      {
        type: "keyFigures",
        title: "Le calendrier d'Audi",
        items: [
          { value: "2026", label: "premier moteur maison : 8e, 29 points" },
          { value: "2027", label: "simple évolution de l'ensemble actuel" },
          { value: "2028", label: "moteur, hybride et boîte entièrement nouveaux" },
          { value: "2030", label: "objectif : se battre pour le titre" },
        ],
      },
      { type: "h2", text: "Un moteur à plus de 4 % de la référence" },
      {
        type: "p",
        text:
          "Le point faible d'Audi en 2026, c'est son moteur. Selon les dernières évaluations du dispositif ADUO, publiées en novembre, son moteur thermique accusait plus de 4 % de déficit de puissance sur la référence, Red Bull. Ce mécanisme de la FIA accorde des possibilités de développement supplémentaires aux motoristes en retard. Mais même avec ce coup de pouce, Binotto estime que rattraper l'écart « n'est pas un simple développement ».",
      },
      {
        type: "quote",
        text:
          "Quand on compare les performances de ce moteur, notre tout premier, c'est là que l'écart avec les meilleures équipes est le plus grand.",
        author: "Mattia Binotto",
      },
      { type: "h2", text: "Tout repartir de zéro pour 2028" },
      {
        type: "p",
        text:
          "Plutôt que d'empiler les évolutions, Audi a donc choisi de tout reprendre. La refonte complète du moteur a commencé il y a environ un mois. Elle concerne aussi le système hybride et la boîte de vitesses : c'est tout le groupe propulseur qui sera nouveau en 2028. En 2027, l'équipe se contentera de faire évoluer l'ensemble actuel.",
      },
      {
        type: "quote",
        text:
          "Sur notre chemin vers 2030, nous avons décidé que nous allions peut-être sacrifier une partie de 2027 au profit de 2028.",
        author: "Mattia Binotto, à Abou Dhabi",
      },
      {
        type: "p",
        text:
          "Le patron d'Audi refuse toutefois de parler d'une saison blanche : l'équipe « ne va pas du tout abandonner 2027 » et espère au moins démarrer l'année dans une bonne position. Mais il prévient qu'il faudra « gérer les attentes ». Gagner des courses l'an prochain ? « Pas du tout. Parce qu'au final, c'est mathématique », tranche-t-il.",
      },
      { type: "h2", text: "2030, l'horizon du titre" },
      {
        type: "p",
        text:
          "Ce choix n'a de sens qu'à long terme. Un nouveau moteur demande des années de travail, pas quelques mois, et Audi a fixé son objectif dès le lancement du projet : jouer le championnat à l'horizon 2030. Binotto le répète, il ne faut pas perdre de vue cette ambition. Une stratégie classique pour un constructeur qui débute : accepter des saisons de transition pour bâtir des fondations solides. Mercedes avait suivi un chemin comparable avant sa domination à partir de 2014.",
      },
      {
        type: "quote",
        text: "En 2030, nous visons la lutte pour le titre, et nous ne devons pas perdre cette ambition.",
        author: "Mattia Binotto",
      },
      {
        type: "p",
        text:
          "Le chantier est aussi physique. À Hinwil, en Suisse, l'usine de l'équipe est en pleine transformation. « Si vous visitez Hinwil, à côté de l'atelier de stratification, c'est un vrai chantier, avec des ouvriers qui construisent des murs à côté de la voiture de course », raconte Binotto.",
      },
      { type: "h2", text: "Une équipe cliente d'ici 2030" },
      {
        type: "p",
        text:
          "Dernier volet du plan : trouver un client. Selon Motorsport.com, Audi devra fournir ses moteurs à une deuxième équipe d'ici 2030, date à laquelle la F1 doit encadrer le nombre d'écuries qu'un motoriste peut équiper. Binotto ne s'en cache pas, tout en temporisant : « J'aimerais fournir une autre équipe un jour. Mais pour l'instant, c'est trop tôt. » Pour un constructeur qui découvre la discipline, motoriser une équipe cliente, c'est aussi doubler les données récoltées en piste, à condition d'avoir les ressources pour gérer deux structures.",
      },
    ],
    sources: [
      { name: "Autosport — Audi to build new engine for F1 2028 amid plan to become title contender in 2030", url: "https://www.autosport.com/f1/news/audi-to-build-new-engine-for-f1-2028-amid-plan-to-become-title-contender-in-2030/10881312/" },
      { name: "F1 Chronicle via Yahoo Sports — Binotto says Audi « may sacrifice » part of 2027", url: "https://sports.yahoo.com/f1/articles/mattia-binotto-says-audi-may-070014317.html" },
      { name: "Nextgen-Auto — Audi willing to « sacrifice » 2027 for engine overhaul", url: "https://motorsport.nextgen-auto.com/en/formula-1/audi-willing-to-sacrifice-2027-for-engine-overhaul,214195.html" },
      { name: "GrandPrix.com — Audi targets full powertrain redesign for 2028", url: "https://www.grandprix.com/news/audi-targets-full-powertrain-redesign-for-2028.html" },
    ],
  },
  {
    slug: "aston-martin-mike-krack-depart-wheatley-remaniement",
    category: "Coulisses",
    title: "Aston Martin : Mike Krack s'en va, le grand remaniement se prépare",
    lead:
      "Mike Krack quitte Aston Martin après cinq ans, une décision qu'il a prise lui-même. Après une saison 2026 à seulement 7 points, l'équipe de Silverstone s'apprête à réorganiser sa direction, et l'arrivée de Jonathan Wheatley est annoncée par plusieurs médias. Qui dirige vraiment Aston Martin, et que changerait ce renfort ?",
    cover: {
      src: "/articles/aston-martin-mike-krack-depart-wheatley.jpg",
      alt: "Le siège de l'équipe Aston Martin à Silverstone, bâtiment gris aux grandes baies vitrées sous un ciel dégagé",
      credit: "Le siège de l'équipe Aston Martin F1 à Silverstone · Photo : DR",
      social: "/articles/aston-martin-mike-krack-depart-wheatley-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-09",
    tags: ["Aston Martin", "Mike Krack", "Jonathan Wheatley", "Adrian Newey", "Transferts", "Coulisses"],
    related: {
      drivers: ["fernando-alonso", "lance-stroll"],
      teams: ["aston-martin", "audi"],
    },
    body: [
      {
        type: "p",
        text:
          "Aston Martin l'a annoncé lundi, au lendemain de la finale d'Abou Dhabi : Mike Krack quitte l'équipe à la fin de la saison 2026. « Après cinq ans au sein de l'équipe, Mike Krack a pris la décision de relever de nouveaux défis », indique l'écurie, qui le remercie pour son « dévouement » et son « professionnalisme ». Le personnel avait été prévenu pendant le week-end.",
      },
      {
        type: "quote",
        text:
          "Nous avons vécu cinq très, très belles années, avec des podiums et beaucoup de bons résultats. Je vais changer de camp : je serai un fan moi aussi, et je serai le premier à applaudir.",
        author: "Mike Krack, dans sa vidéo d'adieu",
      },
      { type: "h2", text: "Cinq ans, trois rôles" },
      {
        type: "p",
        text:
          "L'ingénieur luxembourgeois, passé par BMW et Porsche, était arrivé début 2022 comme directeur d'équipe, à la place d'Otmar Szafnauer. Son heure de gloire : la saison 2023, avec huit podiums de Fernando Alonso et une 5e place chez les constructeurs (280 points). Le soufflé est ensuite retombé (94 points en 2024). En janvier 2025, Andy Cowell a pris la direction de l'équipe et Krack est devenu responsable des opérations en piste.",
      },
      {
        type: "keyFigures",
        title: "Mike Krack chez Aston Martin",
        items: [
          { value: "2022", label: "arrivée comme directeur d'équipe" },
          { value: "8", label: "podiums d'Alonso en 2023" },
          { value: "2025", label: "passe responsable des opérations en piste" },
          { value: "7", label: "points en 2026, sa dernière saison" },
        ],
      },
      { type: "h2", text: "Qui dirige vraiment Aston Martin ?" },
      {
        type: "p",
        text:
          "Depuis la fin 2025, c'est Adrian Newey qui porte le titre de directeur d'équipe, en plus de ses responsabilités techniques. Mais le génie de l'aérodynamique a choisi de travailler surtout depuis l'usine de Silverstone, laissant à Krack la direction des opérations sur les circuits. Krack restait donc le visage de l'équipe le week-end, l'homme qui gérait la course pendant que Newey dessinait les voitures.",
      },
      {
        type: "p",
        text:
          "Son départ laisse ce poste vacant, au pire moment. La première saison avec Honda a viré au cauchemar : 7 points seulement, 10e place sur 11 chez les constructeurs. Selon Formula1.com et The Race, Krack avait pris sa décision dès l'été, et l'équipe aurait aimé le garder dans un rôle d'ingénieur. Plusieurs médias évoquent des raisons personnelles, notamment l'envie de passer plus de temps en famille en Allemagne, sans confirmation officielle.",
      },
      { type: "h2", text: "RUMEUR : Jonathan Wheatley attendu" },
      {
        type: "p",
        text:
          "Pour le remplacer, un nom revient avec insistance : Jonathan Wheatley. Selon The Race, l'ancien patron d'Audi devrait être confirmé comme nouveau directeur d'équipe, avec une prise de fonction en janvier 2027. Auto Motor und Sport, cité par F1-Fansite, juge en revanche ses responsabilités exactes encore floues. Aston Martin n'a rien annoncé à ce stade : il s'agit d'une rumeur, pas d'une officialisation.",
      },
      {
        type: "p",
        text:
          "Le profil a de quoi séduire. Wheatley a passé près de vingt ans chez Red Bull, dont il est devenu le directeur sportif, avant de prendre la tête d'Audi. Il en est parti brusquement en mars dernier, moins d'un an après sa prise de fonction, selon The Race.",
      },
      { type: "h2", text: "Ce que changerait son arrivée" },
      {
        type: "p",
        text:
          "Si elle se confirme, l'arrivée de Wheatley clarifierait le partage des rôles. Newey pourrait se concentrer pleinement sur la conception de la voiture 2027, sa spécialité, tandis qu'un homme de terrain rompu aux week-ends de course et aux règlements sportifs piloterait l'équipe sur les circuits. Une organisation proche de celle qui a fait le succès de Red Bull, où les deux hommes ont travaillé ensemble pendant des années.",
      },
      {
        type: "p",
        text:
          "Reste à savoir qui aura le dernier mot, et quelle place exacte occupera chacun dans l'organigramme voulu par Lawrence Stroll. Une chose est sûre : après une saison 2026 manquée, Aston Martin ne peut pas se permettre de commencer 2027 sans un chef de bord clairement identifié.",
      },
    ],
    sources: [
      { name: "Formula1.com — Mike Krack confirms departure from Aston Martin ahead of 2027", url: "https://www.formula1.com/en/latest/article/krack-confirms-departure-from-aston-martin-ahead-of-2027.5rqSfD73TUARjk6nlUFepT" },
      { name: "The Race — Krack leaves Aston Martin, Wheatley expected to join", url: "https://www.the-race.com/formula-1/krack-leaves-aston-martin-wheatley-expected-to-join/" },
      { name: "F1 Chronicle via Yahoo Sports — Mike Krack walks away from Aston Martin", url: "https://sports.yahoo.com/f1/articles/mike-krack-walks-away-aston-053929303.html" },
      { name: "Backfire Racing via Yahoo Sports — Mike Krack leaves Aston Martin after 5 years", url: "https://sports.yahoo.com/f1/articles/mike-krack-leaves-aston-martin-160000903.html" },
      { name: "F1-Fansite — Krack quits Aston Martin after five years & Wheatley lined up", url: "https://www.f1-fansite.com/f1-news/krack-quits-aston-martin-after-five-years-wheatley-lined-up/" },
    ],
  },
  {
    slug: "lancement-saison-2027-milan-18-fevrier-f1-the-show",
    category: "Saison 2027",
    title: "La F1 lancera sa saison 2027 le 18 février à Milan",
    lead:
      "Après le succès de F1 75 à Londres en 2025, la Formule 1 remet ça. Le 18 février, les 22 pilotes et les patrons des 11 écuries se retrouveront sur scène au Unipol Dome de Milan pour lancer la saison 2027 et dévoiler les nouvelles livrées. Les billets seront mis en vente ce jeudi 10 décembre, à partir de 50 €.",
    cover: {
      src: "/articles/lancement-saison-2027-milan-18-fevrier.jpg",
      alt: "L'Arena Santa Giulia de Milan, rebaptisée Unipol Dome, sa façade circulaire illuminée en jaune au coucher du soleil",
      credit:
        "Le Unipol Dome, alors Arena Santa Giulia, le 11 janvier 2026 · Photo : Marcuscalabresus / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/lancement-saison-2027-milan-18-fevrier-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-08",
    tags: ["Saison 2027", "F1 Live Milan", "F1 The Show", "Milan", "Livrées", "Stefano Domenicali"],
    related: { circuits: ["monza"] },
    body: [
      {
        type: "p",
        text:
          "C'est officiel : la saison 2027 de Formule 1 sera lancée à Milan. La F1 a confirmé ce mardi que « F1 The Show », la grande soirée de présentation de la saison, se tiendra le jeudi 18 février au Unipol Dome. Sur scène, les 22 pilotes du plateau et les directeurs des 11 écuries, mais aussi les nouvelles livrées des monoplaces 2027.",
      },
      {
        type: "keyFigures",
        title: "F1 Live Milan en bref",
        items: [
          { value: "18 février", label: "soirée F1 The Show au Unipol Dome" },
          { value: "22", label: "pilotes réunis sur scène" },
          { value: "11", label: "écuries et leurs nouvelles livrées" },
          { value: "50 €", label: "prix des billets les moins chers" },
        ],
      },
      { type: "h2", text: "Une soirée unique au Unipol Dome" },
      {
        type: "p",
        text:
          "Le show se déroulera en une seule soirée, au Unipol Dome. Cette salle de 16 000 places, située dans le quartier de Santa Giulia, à l'ouest de l'aéroport de Linate, a accueilli le tournoi de hockey sur glace des Jeux olympiques d'hiver de Milan-Cortina en février dernier, sous le nom d'Arena Santa Giulia. Musique, spectacles et présentation des livrées sont au programme.",
      },
      {
        type: "quote",
        text:
          "Le temps fort sera F1 The Show : une soirée inoubliable, qui ne ressemble à rien de ce que nous avons fait jusqu'ici.",
        author: "Stefano Domenicali, président de la Formule 1",
      },
      {
        type: "p",
        text:
          "Pour justifier le choix de Milan, la F1 met en avant le statut de « capitale mondiale de la culture, de la créativité et du design » de la ville lombarde, mais aussi sa proximité avec Monza, qui accueille chaque année le Grand Prix d'Italie. Pour Domenicali, Milan est « l'endroit parfait pour lancer la saison 2027 ».",
      },
      { type: "h2", text: "Trois jours de fête pour les fans" },
      {
        type: "p",
        text:
          "La soirée s'inscrit dans un programme plus large, baptisé F1 Live Milan. Du 18 au 20 février, un festival gratuit, la F1 FanFest, s'installera à l'Allianz MiCo, le centre des congrès de Milan. Dès le 17 février et jusqu'au 20, la « Casa F1 » ouvrira ses portes à l'Automobile Club de Milan. Le détail des animations sera dévoilé plus tard.",
      },
      {
        type: "list",
        items: [
          "Mercredi 17 – samedi 20 février : Casa F1, à l'Automobile Club de Milan",
          "Jeudi 18 février au soir : F1 The Show, au Unipol Dome (payant)",
          "Jeudi 18 – samedi 20 février : F1 FanFest, à l'Allianz MiCo (gratuit)",
        ],
      },
      { type: "h2", text: "Billets en vente jeudi, dès 50 €" },
      {
        type: "p",
        text:
          "Les billets pour F1 The Show seront mis en vente ce jeudi 10 décembre. Une prévente est réservée aux membres du programme gratuit F1 Unlocked à partir de 13 h (heure de Paris), avant l'ouverture de la vente au grand public à 15 h. Les prix démarrent à 50 € en placement libre ; la grille tarifaire complète n'a pas été publiée. Le billet ne donne accès qu'au show du jeudi soir, le festival étant gratuit.",
      },
      { type: "h2", text: "Dans les pas de F1 75" },
      {
        type: "p",
        text:
          "La formule n'est pas nouvelle. En février 2025, pour fêter les 75 ans du championnat, la F1 avait réuni pour la première fois les dix écuries à l'O2 Arena de Londres pour une présentation commune des livrées. L'événement avait attiré 7,5 millions de téléspectateurs en direct. Il n'avait pas été reconduit en 2026, année du grand changement de réglementation.",
      },
      {
        type: "p",
        text:
          "Pour 2027, ce sont onze écuries qui monteront sur scène, Cadillac ayant rejoint le plateau cette saison. Les modalités de diffusion de la soirée n'ont pas encore été annoncées.",
      },
    ],
    sources: [
      { name: "Formula1.com — F1 The Show : date de mise en vente des billets pour le lancement 2027 à Milan", url: "https://www.formula1.com/en/latest/article/f1-the-show-ticket-sale-date-confirmed-for-2027-season-launch-in-milan.70oBli3fXCMXrEFYpC2Qb8" },
      { name: "Motorsport.com via Yahoo Sports — F1 to hold 2027 season launch event in Milan", url: "https://sports.yahoo.com/f1/articles/f1-hold-2027-season-launch-125732576.html" },
      { name: "Motorsport.com — F1 announces plans for huge 2027 season launch in Milan", url: "https://www.motorsport.com/f1/news/f1-announces-plans-for-huge-2027-season-launch-in-milan/10852204/" },
      { name: "Libnanews Italie — F1 Live Milan 2027 : billets en vente le 10 décembre", url: "https://italie.libnanews.com/f1-live-milan-2027-billetterie-10-decembre/" },
      { name: "Canal+ Formule 1 — publication Instagram", url: "https://www.instagram.com/canalplusf1/" },
    ],
  },
  {
    slug: "saison-2026-en-chiffres-antonelli-mercedes",
    category: "Stats",
    title: "La saison 2026 en 10 chiffres : Antonelli et Mercedes loin devant tout le monde",
    lead:
      "Kimi Antonelli champion du monde à 20 ans avec 442 points et 10 victoires, Mercedes sacrée avec 13 succès en 23 Grands Prix, Red Bull troisième pour un petit point… La saison 2026 refermée à Abou Dhabi, retour sur les chiffres qui la résument.",
    cover: {
      src: "/articles/saison-2026-en-10-chiffres.jpg",
      alt: "Visuel graphique bleu nuit sur lequel apparaissent en filigrane les chiffres 442, 736, 13 et 10, barré de bandes rouges",
      credit: "Visuel : F1 Actu",
      social: "/articles/saison-2026-en-10-chiffres-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-08",
    tags: ["Saison 2026", "Bilan", "Kimi Antonelli", "Mercedes", "Records", "Championnat du monde"],
    related: {
      drivers: ["kimi-antonelli", "max-verstappen", "george-russell", "lando-norris", "isack-hadjar", "pierre-gasly"],
      teams: ["mercedes", "redbull", "mclaren", "ferrari", "cadillac"],
    },
    body: [
      {
        type: "p",
        text:
          "Le rideau est tombé dimanche à Yas Marina, sur une 76e victoire en carrière pour Max Verstappen. Mais la saison 2026, la première des nouvelles monoplaces hybrides, a surtout eu un patron : Mercedes. Et un visage : celui de Kimi Antonelli, qui a écrasé le championnat dès sa deuxième saison en Formule 1. Voici les dix chiffres à retenir.",
      },
      {
        type: "keyFigures",
        title: "La saison 2026 en bref",
        items: [
          { value: "23", label: "Grands Prix disputés" },
          { value: "6", label: "vainqueurs différents" },
          { value: "4", label: "écuries victorieuses" },
          { value: "1953", label: "dernier titre d'un Italien avant Antonelli" },
        ],
      },
      { type: "h2", text: "1. 442 points pour le champion" },
      {
        type: "p",
        text:
          "Kimi Antonelli boucle la saison avec 442 points. L'Italien de Mercedes devient le premier champion du monde transalpin depuis Alberto Ascari en 1953. Son coéquipier George Russell complète le tableau en troisième position, avec 294 points.",
      },
      { type: "h2", text: "2. 10 victoires" },
      {
        type: "p",
        text:
          "Antonelli a remporté 10 des 23 Grands Prix de la saison : en Chine, au Japon, à Miami, au Canada, à Monaco, en Belgique, en Italie, en Espagne, aux États-Unis et au Qatar. Il signe aussi 7 pole positions et 9 meilleurs tours en course, les meilleurs totaux de la saison dans les deux cas.",
      },
      { type: "h2", text: "3. 20 ans et 68 jours" },
      {
        type: "p",
        text:
          "C'est l'âge auquel Antonelli a été sacré, le 1er novembre au Grand Prix du Mexique, avec encore quatre courses à disputer. Une neuvième place lui suffisait ; il a terminé troisième, derrière Verstappen et Lewis Hamilton. Il devient ainsi le plus jeune champion du monde de l'histoire et efface Sebastian Vettel, titré à 23 ans et 134 jours à Abou Dhabi en 2010. Un record amélioré de plus de trois ans.",
      },
      { type: "h2", text: "4. 101 points d'avance" },
      {
        type: "p",
        text:
          "Max Verstappen termine vice-champion avec 341 points, soit 101 de moins que le champion. Le Néerlandais a gagné cinq courses, dont la finale d'Abou Dhabi, la dernière de son ingénieur de course Gianpiero Lambiase à ses côtés. Mais il n'a jamais vraiment menacé Antonelli, qui comptait déjà 119 points d'avance au soir du Grand Prix du Mexique.",
      },
      {
        type: "standings",
        title: "Championnat pilotes 2026 — classement final (top 10)",
        rows: [
          { position: 1, name: "Kimi Antonelli", team: "Mercedes · champion", points: 442, color: "#27F4D2", highlight: true },
          { position: 2, name: "Max Verstappen", team: "Red Bull", points: 341, color: "#3671C6" },
          { position: 3, name: "George Russell", team: "Mercedes", points: 294, color: "#27F4D2" },
          { position: 4, name: "Lando Norris", team: "McLaren", points: 284, color: "#FF8000" },
          { position: 5, name: "Lewis Hamilton", team: "Ferrari", points: 283, color: "#E8002D" },
          { position: 6, name: "Charles Leclerc", team: "Ferrari", points: 262, color: "#E8002D" },
          { position: 7, name: "Oscar Piastri", team: "McLaren", points: 200, color: "#FF8000" },
          { position: 8, name: "Isack Hadjar", team: "Red Bull", points: 130, color: "#3671C6", highlight: true },
          { position: 9, name: "Liam Lawson", team: "Racing Bulls", points: 91, color: "#1E41FF" },
          { position: 10, name: "Pierre Gasly", team: "Alpine", points: 54, color: "#0090FF", highlight: true },
        ],
        note: "Classement après la pénalité de Lando Norris à Abou Dhabi. Source : Formula1.com.",
      },
      { type: "h2", text: "5. 736 points pour Mercedes" },
      {
        type: "p",
        text:
          "Chez les constructeurs, Mercedes s'impose avec 736 points, 191 de plus que Ferrari (545). L'écurie de Brackley avait verrouillé le titre dès le Grand Prix de São Paulo, le 8 novembre, une semaine après le sacre d'Antonelli. Elle sortait de quatre saisons sans couronne.",
      },
      { type: "h2", text: "6. 13 victoires" },
      {
        type: "p",
        text:
          "Mercedes a gagné 13 des 23 Grands Prix : 10 pour Antonelli, 3 pour Russell. Derrière, les miettes ont été partagées entre Red Bull (5 victoires, toutes signées Verstappen), McLaren (3, pour Norris) et Ferrari (2, une pour Hamilton et une pour Charles Leclerc).",
      },
      { type: "h2", text: "7. 9 titres constructeurs, autant que Williams" },
      {
        type: "p",
        text:
          "Ce sacre est le neuvième de Mercedes, après huit couronnes consécutives entre 2014 et 2021. La marque à l'étoile rejoint ainsi Williams au palmarès ; seules Ferrari (16) et McLaren (10) font mieux. Toto Wolff égale par la même occasion Sir Frank Williams, avec neuf titres constructeurs comme directeur d'équipe.",
      },
      { type: "h2", text: "8. 1 point entre Red Bull et McLaren" },
      {
        type: "p",
        text:
          "La lutte pour la troisième place s'est jouée après le drapeau à damier. Lando Norris avait franchi la ligne quatrième à Abou Dhabi, ce qui offrait la troisième place à McLaren. Mais les commissaires lui ont infligé 5 secondes de pénalité pour avoir quitté la piste et gagné un avantage face à Russell. Rétrogradé au cinquième rang, Norris a fait basculer le classement : Red Bull termine troisième avec 485 points, McLaren quatrième avec 484. L'écurie de Woking a fait part de son intention de faire appel.",
      },
      {
        type: "standings",
        title: "Championnat constructeurs 2026 — classement final",
        gapFrom: "previous",
        rows: [
          { position: 1, name: "Mercedes", team: "Champion", points: 736, color: "#27F4D2", highlight: true },
          { position: 2, name: "Ferrari", team: "", points: 545, color: "#E8002D" },
          { position: 3, name: "Red Bull Racing", team: "", points: 485, color: "#3671C6", highlight: true },
          { position: 4, name: "McLaren", team: "", points: 484, color: "#FF8000", highlight: true },
          { position: 5, name: "Racing Bulls", team: "", points: 116, color: "#1E41FF" },
          { position: 6, name: "Alpine", team: "", points: 89, color: "#0090FF" },
          { position: 7, name: "Haas", team: "", points: 32, color: "#B6BABD" },
          { position: 8, name: "Audi", team: "", points: 29, color: "#9E9E9E" },
          { position: 9, name: "Williams", team: "", points: 16, color: "#64C4FF" },
          { position: 10, name: "Aston Martin", team: "", points: 7, color: "#229971" },
          { position: 11, name: "Cadillac", team: "", points: 0, color: "#003A8F" },
        ],
        note: "Écarts calculés par rapport à l'écurie précédente. Source : Formula1.com.",
      },
      { type: "h2", text: "9. 130 points pour Hadjar, meilleur Français" },
      {
        type: "p",
        text:
          "Pour sa première saison chez Red Bull, Isack Hadjar termine huitième avec 130 points, et s'est offert sa première pole position lors de la dernière course, à Abou Dhabi. Pierre Gasly, dixième avec 54 points, a lui aussi signé une pole cette saison, au Grand Prix d'Italie. Esteban Ocon, écarté par Haas en fin d'année, finit 17e avec 7 points.",
      },
      { type: "h2", text: "10. 0 point pour Cadillac" },
      {
        type: "p",
        text:
          "Pour ses débuts en Formule 1, Cadillac termine la saison sans le moindre point : ni Valtteri Bottas ni Sergio Pérez n'ont réussi à entrer dans le top 10. La nouvelle venue américaine est la seule des onze écuries dans ce cas. Juste devant, Aston Martin n'a sauvé que 7 points lors de sa première année avec Honda.",
      },
      {
        type: "p",
        text:
          "Rendez-vous en mars pour la saison 2027. Mercedes partira favorite, mais ses rivaux ont tout l'hiver pour réduire l'écart.",
      },
    ],
    sources: [
      { name: "Crash.net — Formula 1 2026: Final world championship standings", url: "https://www.crash.net/f1/results/1112212/1/formula-1-2026-final-world-championship-standings" },
      { name: "Formula1.com — Classement pilotes 2026", url: "https://www.formula1.com/en/results/2026/drivers" },
      { name: "Formula1.com — Classement constructeurs 2026", url: "https://www.formula1.com/en/results/2026/team" },
      { name: "Formula1.com — Résultat du Grand Prix d'Abou Dhabi 2026", url: "https://www.formula1.com/en/results/2026/races/1302/abu-dhabi/race-result" },
      { name: "MotorsActu — Kimi Antonelli champion du monde à 20 ans, le plus jeune de l'histoire", url: "https://motorsactu.com/kimi-antonelli-champion-monde-f1-2026-plus-jeune-histoire/" },
      { name: "MotorsActu — Mercedes fête son 9e titre constructeurs et égale Williams", url: "https://motorsactu.com/mercedes-amg-f1-titre-constructeurs-2026-antonelli-champion/" },
    ],
  },
  {
    slug: "abou-dhabi-grand-prix-prolonge-jusqu-en-2040",
    category: "Calendrier",
    title: "Abou Dhabi gardera son Grand Prix jusqu'en 2040",
    lead:
      "La Formule 1 a annoncé une prolongation de dix ans de son contrat avec Abou Dhabi. Le Grand Prix, qui devait expirer en 2030, est désormais assuré jusqu'en 2040, et Yas Marina restera la finale de la saison. Un nouveau signe de l'ancrage durable de la F1 dans le Golfe.",
    cover: {
      src: "/articles/abou-dhabi-grand-prix-jusqu-en-2040.jpg",
      alt: "Le circuit de Yas Marina au coucher du soleil, sous un ciel orange et violet, projecteurs allumés",
      credit:
        "Le circuit de Yas Marina au coucher du soleil, en 2014 · Photo : Cesar I. Martins / Wikimedia Commons, licence CC BY 2.0, recadrée",
      social: "/articles/abou-dhabi-grand-prix-jusqu-en-2040-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-07",
    tags: ["GP d'Abou Dhabi", "Yas Marina", "Calendrier", "Stefano Domenicali", "Mohammed Ben Sulayem", "FIA"],
    related: { circuits: ["yas-marina"] },
    body: [
      {
        type: "p",
        text:
          "Le dernier Grand Prix de la saison à peine terminé, la Formule 1 a officialisé l'avenir d'Abou Dhabi. Le contrat qui liait les deux parties jusqu'en 2030 est prolongé de dix ans : la course de Yas Marina figurera au calendrier au moins jusqu'en 2040. Et elle gardera sa place de finale de la saison, qu'elle occupe depuis 2014.",
      },
      {
        type: "keyFigures",
        title: "Abou Dhabi et la F1",
        items: [
          { value: "2040", label: "nouvelle échéance du contrat, au lieu de 2030" },
          { value: "2009", label: "première édition du Grand Prix d'Abou Dhabi" },
          { value: "18", label: "éditions disputées, celle de 2026 comprise" },
          { value: "5", label: "titres mondiaux décidés à Yas Marina, selon The National" },
        ],
      },
      { type: "h2", text: "« La solidité de la relation »" },
      {
        type: "p",
        text:
          "Pour Stefano Domenicali, le patron de la F1, cette prolongation récompense un événement devenu, selon lui, l'un des plus emblématiques du championnat depuis son arrivée en 2009.",
      },
      {
        type: "quote",
        text:
          "Notre décision de prolonger ce partenariat jusqu'en 2040 reflète la solidité de la relation que nous avons construite ensemble, fondée sur la confiance mutuelle, des valeurs partagées et, surtout, une ambition commune pour l'avenir de notre sport.",
        author: "Stefano Domenicali, président et directeur général de la Formule 1",
      },
      {
        type: "p",
        text:
          "Le président de la FIA, l'Émirien Mohammed Ben Sulayem, a lui aussi salué l'annonce, avec une touche plus personnelle.",
      },
      {
        type: "quote",
        text:
          "En tant qu'Émirati, je suis particulièrement fier de voir le Grand Prix d'Abou Dhabi assurer sa place au calendrier du championnat du monde de Formule 1 de la FIA jusqu'en 2040.",
        author: "Mohammed Ben Sulayem, président de la FIA",
      },
      { type: "h2", text: "Un nouveau sponsor et une course sprint" },
      {
        type: "p",
        text:
          "L'accord s'accompagne d'autres changements. L'imad, le fonds d'investissement souverain d'Abou Dhabi, deviendra le sponsor titre de l'épreuve, qui prendra le nom de « Formula One L'imad Abu Dhabi Grand Prix ». Selon The National, il remplacera Etihad Airways. Le quotidien émirien annonce aussi l'arrivée d'une course sprint à Yas Marina dès 2027.",
      },
      { type: "h2", text: "Le Golfe s'installe pour longtemps" },
      {
        type: "p",
        text:
          "Cette annonce confirme une tendance de fond : les circuits du Golfe signent des contrats de plus en plus longs. Bahreïn et le Qatar s'étaient déjà engagés en 2022 jusqu'en 2036 et 2032. Abou Dhabi va désormais plus loin que ses voisins. Pour les promoteurs, ces accords sur une décennie garantissent un événement phare et ses retombées : The National évoque 339 000 spectateurs et 1,3 milliard de dirhams de dépenses directes. Pour la F1, ils assurent des revenus stables à long terme.",
      },
      {
        type: "p",
        text:
          "La décision n'allait pourtant pas de soi. Selon l'agence AP, la saison 2026 a été perturbée par la guerre en Iran. La F1 envoie donc un signal clair : elle compte rester au Moyen-Orient. Rendez-vous en décembre 2027 pour la prochaine finale à Yas Marina.",
      },
    ],
    sources: [
      { name: "The National – Formula One and Abu Dhabi sign 10-year contract extension until 2040", url: "https://www.thenationalnews.com/sport/f1/2026/12/06/formula-one-and-abu-dhabi-sign-10-year-contract-extension-until-2040/" },
      { name: "Motorsport.com (via Yahoo Sports) – Abu Dhabi GP lands 10-year contract extension with F1 until 2040", url: "https://sports.yahoo.com/f1/articles/abu-dhabi-gp-lands-10-101219552.html" },
      { name: "The Washington Post (AP) – F1 strengthens ties to the Middle East with Abu Dhabi contract extension", url: "https://www.washingtonpost.com/sports/auto-racing/2026/12/06/abu-dhabi-f1-new-contract/5aebd208-f163-11f1-86fa-1c77a3d526b5_story.html" },
    ],
  },
  {
    slug: "pilotes-adieu-f1-2026-batteries-je-ne-regretterai-pas-cette-voiture",
    category: "Règlement",
    title: "« Je ne regretterai pas cette voiture » : les pilotes disent adieu sans regret aux F1 de 2026",
    lead:
      "La saison terminée, les pilotes ne cachent plus leur soulagement. « Je ne regretterai pas du tout cette voiture », lâche Max Verstappen. Lando Norris dit « détester les batteries ». En cause : des monoplaces trop dépendantes de l'énergie électrique, qui imposent des techniques de pilotage contre nature.",
    cover: {
      src: "/articles/adieu-batteries-pilotes-f1-2026.jpg",
      alt: "La Red Bull RB22 de Max Verstappen en piste à Melbourne, devant un mur publicitaire rouge",
      credit:
        "La Red Bull RB22 de Max Verstappen lors des essais libres du GP d'Australie 2026 · Photo : Yu Chu Chin / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/adieu-batteries-pilotes-f1-2026-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-07",
    tags: ["Règlement 2026", "Règlement 2027", "Batteries", "Max Verstappen", "Lando Norris", "Oscar Piastri", "FIA"],
    related: {
      drivers: ["max-verstappen", "lando-norris", "oscar-piastri", "kimi-antonelli"],
      teams: ["redbull", "mclaren", "mercedes"],
    },
    body: [
      {
        type: "p",
        text:
          "Max Verstappen venait de remporter le dernier Grand Prix de la saison à Abou Dhabi. Il n'a pourtant eu aucun mot tendre pour sa Red Bull RB22. Interrogé par l'agence AP, le Néerlandais a résumé en une phrase ce que beaucoup de pilotes pensent tout bas du règlement 2026.",
      },
      {
        type: "quote",
        text: "Je ne regretterai pas du tout cette voiture. Je ne toucherai plus jamais à cette voiture. Peut-être seulement pour la nettoyer.",
        author: "Max Verstappen",
      },
      {
        type: "p",
        text:
          "Il ne s'agit pas d'une simple boutade : Verstappen a demandé à Red Bull d'être dispensé du test d'après-saison prévu mardi à Yas Marina. « Cela tue une grande partie du pilotage naturel », ajoute-t-il.",
      },
      { type: "h2", text: "Lever le pied pour recharger" },
      {
        type: "p",
        text:
          "Le problème vient de la nouvelle répartition de la puissance, introduite en 2026 : à peu près moitié moteur thermique, moitié électrique. Pour boucler un tour le plus vite possible, il fallait souvent adopter des techniques étranges, comme lever le pied dans les virages rapides pour récupérer de l'énergie, ou accélérer plus tard pour tirer le meilleur de l'algorithme qui gère la batterie.",
      },
      {
        type: "p",
        text:
          "Autre phénomène très critiqué : le « super-clipping ». En bout de ligne droite, la voiture perd de la puissance et sacrifie sa vitesse de pointe pour recharger la batterie. L'AP rappelle aussi qu'en Malaisie, la pluie a tellement perturbé le logiciel que plusieurs voitures se sont quasiment arrêtées en piste.",
      },
      {
        type: "quote",
        text: "Je me souviens de Melbourne, c'était fou, du super-clipping, et c'était très bizarre au début. Mais au fil de l'année, ça s'est amélioré avec les changements qu'ils ont faits.",
        author: "Kimi Antonelli, champion du monde 2026",
      },
      { type: "h2", text: "« Je déteste les batteries »" },
      {
        type: "p",
        text:
          "Chez McLaren, les mots sont tout aussi directs. Lando Norris l'a dit sans détour jeudi : « Je déteste les batteries. C'est aussi simple que ça. » Son équipier Oscar Piastri se montre plus nuancé.",
      },
      {
        type: "quote",
        text:
          "D'un point de vue de pur pilote, ce n'est certainement pas comme ça qu'on concevrait une voiture de course et une formule. Mais elle s'est améliorée, il faut être juste envers les différentes personnes impliquées.",
        author: "Oscar Piastri",
      },
      { type: "h2", text: "Ce qui change en 2027 et en 2028" },
      {
        type: "p",
        text:
          "Les pilotes savent que la situation va s'améliorer. Pour rappel, la FIA a validé en juin un rééquilibrage progressif en faveur du moteur thermique.",
      },
      {
        type: "list",
        items: [
          "2026 : une répartition proche de 50/50 entre le moteur thermique et l'énergie électrique.",
          "2027 : environ 58 % pour le moteur thermique et 42 % pour l'électrique.",
          "2028 : 60 % pour le moteur thermique et 40 % pour l'électrique.",
          "2030 : un retour plus radical à des moteurs V8, avec une part hybride réduite, est attendu, selon l'AP.",
        ],
      },
      {
        type: "quote",
        text:
          "Je pense que l'an prochain, on fera un pas en avant, et l'année d'après, encore un autre. Il y a des choses avec lesquelles on restera coincés jusqu'en 2030, mais ça ira au moins dans la bonne direction.",
        author: "Oscar Piastri",
      },
    ],
    sources: [
      { name: "AP (via Yahoo Sports) – 'I'm not going to miss this car': F1 drivers bid good riddance to unloved 2026 regulations", url: "https://sports.yahoo.com/f1/articles/im-not-going-miss-car-061713404.html" },
    ],
  },
  {
    slug: "test-post-saison-yas-marina-2026-qui-roule",
    category: "Essais",
    title: "Test post-saison à Yas Marina : qui roule mardi et pourquoi c'est important",
    lead:
      "Mardi 8 décembre, les écuries retrouvent Yas Marina pour une dernière journée d'essais. Au programme : les premiers tours avec les pneus Pirelli de 2027 et une voiture confiée à un jeune pilote dans chaque équipe. Max Verstappen, lui, a demandé à être dispensé.",
    cover: {
      src: "/articles/test-post-saison-yas-marina-2026-qui-roule.jpg",
      alt: "La ligne droite des stands de Yas Marina en plein jour, avec le portique des feux de départ et la tour de contrôle",
      credit:
        "La ligne droite des stands du circuit de Yas Marina · Photo : Pi3.124 / Wikimedia Commons, licence CC BY-SA 3.0, recadrée",
      social: "/articles/test-post-saison-yas-marina-2026-qui-roule-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-07",
    tags: ["Essais", "Pirelli", "Pneus 2027", "Jeunes pilotes", "Cadillac", "Audi", "Yas Marina"],
    related: {
      drivers: ["max-verstappen", "isack-hadjar", "carlos-sainz", "sergio-perez", "valtteri-bottas"],
      teams: ["cadillac", "audi", "redbull", "williams", "aston-martin", "haas"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "La saison est finie, mais pas tout à fait pour les écuries. Deux jours après le Grand Prix d'Abou Dhabi, le circuit de Yas Marina accueille mardi 8 décembre le traditionnel test d'après-saison. Une seule journée, avec deux objectifs : découvrir les pneus Pirelli de 2027 et donner du temps de roulage aux jeunes pilotes.",
      },
      { type: "h2", text: "Deux voitures, deux missions" },
      {
        type: "p",
        text:
          "Chaque équipe doit faire rouler deux pilotes. Le premier découvre les prototypes de pneus Pirelli 2027. C'est le premier vrai contact des équipes avec les gommes de la saison prochaine, et les données recueillies serviront tout l'hiver. Le second volant est réservé à un « rookie », un pilote qui compte moins de deux départs en Grand Prix.",
      },
      { type: "h2", text: "Cadillac mise sur Zhou et Drugovich" },
      {
        type: "p",
        text:
          "Chez Cadillac, Zhou Guanyu prendra le volant de la MAC-26 pour le test pneus. Il connaît déjà la voiture : il l'avait pilotée lors d'un test Pirelli à Barcelone en juin. Felipe Drugovich, lui, découvrira les monoplaces de 2026 lors de la journée des jeunes pilotes. Colton Herta n'a pas été retenu. Selon The Race, l'Américain hésite encore à accepter le rôle de pilote de réserve que lui propose l'équipe. Sergio Pérez et Valtteri Bottas resteront les titulaires en 2027.",
      },
      { type: "h2", text: "Freddie Slater découvre l'Audi" },
      {
        type: "p",
        text:
          "Chez Audi, c'est Freddie Slater qui retient l'attention. Le Britannique de 18 ans, vice-champion de Formule 3 cette saison et membre du programme de jeunes pilotes de la marque, aura droit à une journée complète au volant de la R26. Il enchaînera ensuite avec les deux jours d'essais de Formule 2 prévus à Abou Dhabi.",
      },
      { type: "h2", text: "Le programme, écurie par écurie" },
      {
        type: "list",
        items: [
          "McLaren : Lando Norris et Oscar Piastri se partagent la voiture équipée des pneus 2027 ; Leonardo Fornaroli pour les jeunes pilotes.",
          "Mercedes : George Russell et Kimi Antonelli sur les pneus 2027 ; Fred Vesti chez les jeunes pilotes.",
          "Red Bull : Isack Hadjar toute la journée ; Ayumu Iwasa chez les jeunes pilotes.",
          "Ferrari : Charles Leclerc et Lewis Hamilton sur les pneus 2027 ; Dino Beganovic chez les jeunes pilotes.",
          "Williams : Carlos Sainz et Alex Albon ; Luke Browning chez les jeunes pilotes.",
          "Racing Bulls : Arvid Lindblad et Nikola Tsolov, selon RacingNews365.",
          "Aston Martin : Jak Crawford et Mari Boya.",
          "Haas : Rafael Câmara et Ryo Hirakawa.",
          "Audi : Freddie Slater.",
          "Cadillac : Zhou Guanyu et Felipe Drugovich.",
          "Alpine : programme non communiqué.",
        ],
      },
      { type: "h2", text: "Verstappen : « absolument pas »" },
      {
        type: "p",
        text:
          "Plusieurs titulaires ont choisi de faire l'impasse : Max Verstappen, Oliver Bearman, ainsi que les deux pilotes Aston Martin et les deux pilotes Cadillac. Le Néerlandais n'a pas pris de gants.",
      },
      {
        type: "quote",
        text: "Je manque le test. Ils me l'ont demandé, et c'est absolument non. Je ne toucherai plus jamais à cette voiture.",
        author: "Max Verstappen, cité par The Race",
      },
      {
        type: "p",
        text:
          "Carlos Sainz, lui, compte bien profiter de ces absences. « J'ai entendu que beaucoup de pilotes partent et ne veulent pas apprendre les pneus de l'an prochain. Moi, je reste, je vais essayer tous les composés et j'en apprendrai plus que ceux qui partent », a lancé le pilote Williams. Quand ses collègues lui annonçaient leur départ, il leur répondait : « Allez, allez. »",
      },
    ],
    sources: [
      { name: "The Race – Cadillac to run Drugovich and Zhou - not Herta - in F1 test", url: "https://www.the-race.com/formula-1/abu-dhabi-f1-test-line-up/" },
      { name: "The Race – Sainz surprised F1 drivers are skipping Abu Dhabi test", url: "https://www.the-race.com/formula-1/sainz-surprised-f1-drivers-are-skipping-abu-dhabi-test/" },
      { name: "RacingNews365 – Full driver line-ups for 2026 post-Abu Dhabi Grand Prix F1 test", url: "https://racingnews365.com/full-driver-line-ups-for-2026-post-abu-dhabi-grand-prix-f1-test" },
    ],
  },
  {
    slug: "ferrari-hamilton-rappel-brutal-chantier-2027",
    category: "Analyse",
    title: "Hamilton : « un rappel brutal » de tout le chemin qui reste à Ferrari",
    lead:
      "Sixième à Abou Dhabi, à 16 secondes du vainqueur, Lewis Hamilton a dressé un constat lucide : Ferrari perd trop en ligne droite. Malgré deux victoires et la 2e place du championnat constructeurs, la Scuderia termine la saison loin des meilleurs. Le Britannique se dit pourtant « optimiste » pour 2027.",
    cover: {
      src: "/articles/ferrari-hamilton-rappel-brutal-chantier-2027.jpg",
      alt: "La Ferrari SF-26 rouge de Lewis Hamilton en piste devant un mur publicitaire",
      credit:
        "La Ferrari SF-26 de Lewis Hamilton lors des essais libres du GP d'Australie 2026 · Photo : Yu Chu Chin / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/ferrari-hamilton-rappel-brutal-chantier-2027-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-07",
    tags: ["Ferrari", "Lewis Hamilton", "Charles Leclerc", "Moteur", "Saison 2027", "GP d'Abou Dhabi"],
    related: {
      drivers: ["lewis-hamilton", "charles-leclerc"],
      teams: ["ferrari", "redbull", "mercedes"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Ferrari a bouclé sa saison sans éclat. À Abou Dhabi, Lewis Hamilton a terminé 6e et Charles Leclerc 7e, tous deux à environ 16 secondes de Max Verstappen. Pour Hamilton, cette dernière course n'a fait que confirmer ce que l'équipe savait déjà.",
      },
      {
        type: "quote",
        text:
          "Les deux dernières courses ont été très, très difficiles. Un rappel brutal de l'ampleur du retard que nous avons en ligne droite, et c'est notre point faible.",
        author: "Lewis Hamilton, à Sky Sports",
      },
      {
        type: "keyFigures",
        title: "La saison de Ferrari",
        items: [
          { value: "2e", label: "place au championnat constructeurs" },
          { value: "2", label: "victoires : Hamilton à Barcelone, Leclerc à Silverstone" },
          { value: "40 ch", label: "perdus en ligne droite au maximum, selon Sky Sports" },
          { value: "0,8 s", label: "au tour, le coût estimé de ce déficit" },
        ],
      },
      { type: "h2", text: "Une saison en deux temps" },
      {
        type: "p",
        text:
          "La première partie de saison avait pourtant donné de l'espoir. Hamilton s'est imposé à Barcelone en juin, Leclerc à Silverstone en juillet. Mais après la pause estivale, plus rien : aucune victoire, et aucun podium lors des quatre dernières manches. Selon Sky Sports, Ferrari perdrait jusqu'à 40 chevaux en ligne droite, soit environ 0,8 seconde au tour.",
      },
      {
        type: "p",
        text:
          "Leclerc ne se cache pas davantage. « Nous avons eu du mal. C'est quelque chose que nous devons analyser en équipe. Ce n'est pas bon », reconnaît le Monégasque, pour qui « d'autres font clairement un meilleur travail ». Son mot d'ordre pour l'hiver : « Nous devons travailler deux fois plus. »",
      },
      { type: "h2", text: "Le coup de pouce de la FIA" },
      {
        type: "p",
        text:
          "Ferrari aura des armes pour réagir. La FIA a jugé que son moteur accusait plus de 4 % de retard de puissance sur celui de Red Bull. Ce constat déclenche le système d'aide prévu par le règlement (les « ADUO », pour opportunités supplémentaires de développement et d'amélioration). Ferrari en a déjà obtenu deux cette saison, et deux de plus lui sont accordées pour 2027.",
      },
      {
        type: "p",
        text:
          "Ces deux premières évolutions n'ont pas suffi à combler l'écart avec Red Bull et Mercedes, a reconnu Hamilton. Les deux suivantes seront donc décisives. Elles s'ajoutent au rééquilibrage du règlement en 2027, qui donnera plus de poids au moteur thermique.",
      },
      { type: "h2", text: "Hamilton « optimiste »" },
      {
        type: "p",
        text:
          "Cinquième du championnat pilotes, le septuple champion du monde ne baisse pas les bras. Il se dit fier de la 2e place chez les constructeurs, mais lucide sur le chemin à parcourir.",
      },
      {
        type: "quote",
        text:
          "Nous avons fait un travail incroyable pour finir deuxièmes du championnat constructeurs, nous avons remporté deux victoires en équipe, mais nous savons que ce n'est pas là où nous devons être. Honnêtement, je suis optimiste pour une saison plus disputée l'an prochain.",
        author: "Lewis Hamilton",
      },
    ],
    sources: [
      { name: "Sky Sports – Lewis Hamilton says Abu Dhabi Grand Prix was a 'stark reminder' of 'big' Ferrari deficit", url: "https://www.skysports.com/f1/news/13620688/lewis-hamilton-says-abu-dhabi-grand-prix-was-a-stark-reminder-of-big-ferrari-deficit-to-overcome-before-2027-formula-1-season" },
    ],
  },
  {
    slug: "aston-martin-honda-7-points-saison-cauchemar-2026",
    category: "Analyse",
    title: "Aston Martin et Honda : 7 points en 2026, la saison cauchemar",
    lead:
      "Pour la première saison d'Adrian Newey et du moteur Honda, Aston Martin termine 10e du championnat constructeurs avec 7 points, seulement devant Cadillac. Tous ont été marqués par Fernando Alonso. Retour sur une année noire, et sur ce que l'on peut attendre de 2027.",
    cover: {
      src: "/articles/aston-martin-honda-7-points-saison-cauchemar-2026.jpg",
      alt: "L'Aston Martin AMR26 verte dans son garage, équipée d'un capteur aérodynamique, des mécaniciens autour",
      credit:
        "L'Aston Martin AMR26 dans son garage lors du GP de Chine 2026 · Photo : Liauzh / Wikimedia Commons, licence CC BY 4.0, recadrée",
      social: "/articles/aston-martin-honda-7-points-saison-cauchemar-2026-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-07",
    tags: ["Aston Martin", "Honda", "Adrian Newey", "Fernando Alonso", "Lance Stroll", "Saison 2026", "Bilan"],
    related: {
      drivers: ["fernando-alonso", "lance-stroll"],
      teams: ["aston-martin", "cadillac"],
    },
    body: [
      {
        type: "p",
        text:
          "Sur le papier, 2026 devait marquer le début d'une nouvelle ère pour Aston Martin : l'arrivée du génie de l'aérodynamique Adrian Newey et un partenariat d'usine avec Honda. Sur la piste, la saison a viré au cauchemar. L'écurie de Silverstone termine 10e du championnat constructeurs avec 7 points, seulement devant Cadillac, qui n'en a marqué aucun pour sa première saison.",
      },
      {
        type: "keyFigures",
        title: "Une saison en chute libre",
        items: [
          { value: "7", label: "points en 2026, tous marqués par Fernando Alonso" },
          { value: "0", label: "point pour Lance Stroll, sans aucun top 10" },
          { value: "89", label: "points en 2025, quand l'équipe finissait 7e" },
          { value: "10e", label: "place au championnat constructeurs, devant Cadillac" },
        ],
      },
      { type: "h2", text: "Un moteur Honda à la peine dès le départ" },
      {
        type: "p",
        text:
          "Les difficultés sont apparues dès le début de saison. Le moteur Honda a connu des vibrations et des pannes de batterie. Selon Crash.net, les vibrations étaient si fortes qu'on a craint des lésions nerveuses chez les pilotes. Les problèmes de fiabilité se sont ensuite enchaînés.",
      },
      {
        type: "p",
        text:
          "Fernando Alonso a sauvé l'honneur avec trois arrivées dans les points, notamment à Monaco et à Zandvoort. Mais le double champion du monde ne garde pas un bon souvenir de l'année.",
      },
      {
        type: "quote",
        text:
          "Je pense que cette année, c'était à la limite du dangereux. Parfois, il y avait 50 à 60 km/h de différence avec les autres voitures. Je ne me sentais pas toujours en sécurité en course.",
        author: "Fernando Alonso, cité par Crash.net",
      },
      { type: "h2", text: "Newey face à un moteur en retrait" },
      {
        type: "p",
        text:
          "Adrian Newey, lui, a reconnu que Honda n'avait pas progressé aussi vite qu'espéré cette saison. Il insiste sur la nécessité de construire pour les saisons à venir plutôt que d'attendre une solution miracle. L'été dernier, l'ingénieur avait déjà assumé le choix de renoncer aux petites évolutions pour préparer un gros paquet aérodynamique.",
      },
      {
        type: "quote",
        text:
          "C'était une décision douloureuse. Pendant que les autres ajoutaient de la performance, nous faisions en réalité du surplace en termes relatifs, donc chaque week-end peut sembler plus pénible que le précédent.",
        author: "Adrian Newey, en juillet",
      },
      { type: "h2", text: "Que peut-on attendre en 2027 ?" },
      {
        type: "p",
        text:
          "Aston Martin et Honda poursuivront leur partenariat en 2027, deuxième saison sous la réglementation actuelle. Quelques signaux sont encourageants. Alonso a noté des progrès du châssis après un changement de direction à partir de Budapest. Honda, de son côté, dit avoir beaucoup appris sur le déploiement de l'énergie et la fiabilité. Le rééquilibrage de 2027 en faveur du moteur thermique pourrait aussi atténuer les faiblesses du système électrique.",
      },
      {
        type: "p",
        text:
          "L'ambition affichée par Newey reste élevée : arriver en 2027 en candidat crédible au titre. Après une saison à 7 points, le chemin paraît immense. Mais l'histoire de la F1 compte quelques redressements spectaculaires, et Newey en a signé plusieurs.",
      },
    ],
    sources: [
      { name: "Grande Prêmio – Aston Martin loses 92% of its F1 points in disastrous first season with Honda", url: "https://grandepremio.com/en/f1/aston-martin-loses-92-of-its-f1-points-in-disastrous-first-season-with-honda/" },
      { name: "Crash.net – Fernando Alonso brands Aston Martin F1 car “borderline unsafe” in 2026", url: "https://www.crash.net/f1/news/1112226/1/fernando-alonso-brands-aston-martin-f1-car-borderline-unsafe-2026" },
      { name: "LAS Motorsport – Adrian Newey on Aston Martin and Honda", url: "https://las-motorsport.com/f1/news/adrian-newey-shares-a-key-insight-on-aston-martin-and-reveals-his-disappointment-with-honda/64126/" },
      { name: "Yahoo Sports – Adrian Newey confirms Aston Martin upgrades won't stop", url: "https://sports.yahoo.com/articles/adrian-newey-confirms-aston-martin-150140953.html" },
    ],
  },
  {
    slug: "red-bull-3e-constructeurs-penalite-norris-abou-dhabi",
    category: "Championnat",
    title: "Red Bull 3e au championnat constructeurs… grâce à une pénalité de Norris après la course",
    lead:
      "À l'arrivée du Grand Prix d'Abou Dhabi, McLaren tenait la 3e place du championnat constructeurs avec un point d'avance. Plus de trois heures plus tard, une pénalité de cinq secondes infligée à Lando Norris a tout renversé : Red Bull termine la saison 3e, avec 485 points contre 484.",
    cover: {
      src: "/articles/red-bull-3e-constructeurs-penalite-norris.jpg",
      alt: "La McLaren de Lando Norris et la Mercedes de George Russell roue dans roue en ligne droite",
      credit:
        "Lando Norris et George Russell à Silverstone en juillet 2026 · Photo : Jason Puddephatt / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/red-bull-3e-constructeurs-penalite-norris-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-06",
    tags: ["Red Bull", "McLaren", "Lando Norris", "Championnat constructeurs", "Pénalité", "GP d'Abou Dhabi", "Saison 2026"],
    related: {
      drivers: ["lando-norris", "george-russell", "max-verstappen", "isack-hadjar", "oscar-piastri"],
      teams: ["redbull", "mclaren", "mercedes"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "La saison 2026 s'est jouée après le drapeau à damier. Red Bull et McLaren arrivaient à Yas Marina à égalité parfaite, 456 points chacune, pour la 3e place du championnat constructeurs. Une dizaine de millions de dollars de primes étaient en jeu. Au soir de la course, c'est Red Bull qui l'emporte, d'un tout petit point, et sur décision des commissaires.",
      },
      {
        type: "keyFigures",
        title: "Le classement final",
        items: [
          { value: "485", label: "points pour Red Bull, 3e du championnat constructeurs" },
          { value: "484", label: "points pour McLaren, 4e" },
          { value: "5 s", label: "de pénalité pour Lando Norris, rétrogradé de la 4e à la 5e place" },
          { value: "+3 h", label: "le verdict est tombé un peu plus de trois heures après l'arrivée" },
        ],
      },
      { type: "h2", text: "À l'arrivée, McLaren tenait la 3e place" },
      {
        type: "p",
        text:
          "Sur la piste, le compte semblait bon pour McLaren. Max Verstappen a gagné (25 points), mais Isack Hadjar, parti de la pole, n'a terminé que 8e (4 points) : 29 points pour Red Bull. En face, Oscar Piastri 2e (18 points) et Lando Norris 4e (12 points) en rapportaient 30. McLaren passait devant, 486 points contre 485.",
      },
      { type: "h2", text: "La pénalité qui renverse tout" },
      {
        type: "p",
        text:
          "Tout s'est joué dans l'avant-dernier tour. Au virage 6, Norris s'est battu avec la Mercedes de George Russell et a quitté la piste. Les commissaires ont estimé qu'il en avait tiré un avantage durable. Ils ont réduit la sanction à cinq secondes, parce que le Britannique avait tenté de rendre une partie de l'avantage gagné, mais pas la position.",
      },
      {
        type: "p",
        text:
          "Avec ces cinq secondes, Norris recule de la 4e à la 5e place, derrière Russell. Il perd deux points (10 au lieu de 12), et McLaren avec lui : 484 points, un de moins que Red Bull.",
      },
      {
        type: "quote",
        text: "Je ne peux pas me permettre un contact un jour comme aujourd'hui. J'ai simplement dû l'éviter et partir à droite.",
        author: "Lando Norris, cité par The Race",
      },
      {
        type: "p",
        text:
          "Juste après la course, Andrea Stella pensait que l'incident en resterait là. « Je pense que les commissaires estimeront qu'aucune voiture n'est principalement fautive », avait déclaré le directeur de McLaren à Sky Sports. Les commissaires ont vu les choses autrement.",
      },
      { type: "h2", text: "Fin de règne pour McLaren" },
      {
        type: "p",
        text:
          "Le symbole est cruel pour McLaren. Championne du monde des constructeurs en 2024 et en 2025, l'écurie de Woking termine 2026 au pied du podium du championnat, privée d'une dizaine de millions de dollars de primes. Red Bull, elle, sauve sa saison au bout d'une finale à rebondissements : la victoire de Verstappen pour la dernière course de Gianpiero Lambiase, puis cette 3e place obtenue en coulisses.",
      },
    ],
    sources: [
      { name: "Sky Sports – McLaren perd la 3e place après la pénalité de Norris", url: "https://www.skysports.com/f1/news/13620687/mclaren-lose-third-in-2026-f1-constructors-championship-to-red-bull-after-lando-norris-given-post-abu-dhabi-gp-time-penalty" },
      { name: "The Race – McLaren loses third in F1 constructors' battle after Norris penalty", url: "https://www.the-race.com/formula-1/mclaren-loses-third-in-f1-constructors-battle-after-norris-penalty/" },
      { name: "Crash.net – Résultats complets du GP d'Abou Dhabi après la pénalité", url: "https://www.crash.net/f1/results/1112208/1/f1-abu-dhabi-grand-prix-full-race-results" },
    ],
  },
  {
    slug: "verstappen-gagne-abou-dhabi-derniere-course-lambiase",
    category: "Course",
    title: "Verstappen gagne à Abou Dhabi pour la dernière course de Lambiase",
    lead:
      "Max Verstappen a remporté le dernier Grand Prix de la saison en dépassant Oscar Piastri dans l'avant-dernier tour. C'est sa 6e victoire à Yas Marina, un record, et la dernière avec Gianpiero Lambiase, son ingénieur de course depuis 2016. « Quel beau conte de fées », lui a glissé « GP » à la radio.",
    cover: {
      src: "/articles/verstappen-victoire-abou-dhabi-derniere-lambiase.jpg",
      alt: "La Red Bull RB22 de Max Verstappen en piste de nuit, sous les projecteurs",
      credit:
        "Max Verstappen lors de la course sprint du GP de Singapour 2026 · Photo : Liauzh / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/verstappen-victoire-abou-dhabi-derniere-lambiase-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-06",
    tags: ["Max Verstappen", "Gianpiero Lambiase", "Red Bull", "Oscar Piastri", "GP d'Abou Dhabi", "Saison 2026"],
    related: {
      drivers: ["max-verstappen", "oscar-piastri", "kimi-antonelli"],
      teams: ["redbull", "mclaren", "mercedes"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Le scénario était presque trop beau. Pour le dernier Grand Prix de Gianpiero Lambiase à son côté, Max Verstappen a gagné à Abou Dhabi, au terme d'une course qu'il a pourtant failli abandonner. Le Néerlandais a dépassé Oscar Piastri dans l'avant-dernier tour et s'impose avec 1,672 s d'avance sur l'Australien. Kimi Antonelli, le champion du monde, complète le podium.",
      },
      {
        type: "keyFigures",
        title: "Une victoire pour l'histoire",
        items: [
          { value: "6", label: "victoires à Yas Marina pour Verstappen, record du circuit à lui seul" },
          { value: "5", label: "victoires pour Verstappen cette saison" },
          { value: "76", label: "victoires pour le duo Verstappen–Lambiase, selon Crash.net" },
          { value: "57", label: "le tour du dépassement décisif sur Piastri, sur 58" },
        ],
      },
      { type: "h2", text: "« Quel beau conte de fées »" },
      {
        type: "p",
        text:
          "Après l'arrivée, la radio a donné lieu à un dernier échange entre les deux hommes, ensemble depuis le Grand Prix d'Espagne 2016. Les transcriptions publiées varient légèrement, mais le sens est le même.",
      },
      {
        type: "quote",
        text: "Quel beau conte de fées, mon pote. Tu viens de résumer les onze dernières années. Merci beaucoup, mon ami.",
        author: "Gianpiero Lambiase, à la radio",
      },
      {
        type: "quote",
        text: "Merci, mon pote. On a tout donné, comme toujours. Merci beaucoup pour toutes ces années.",
        author: "Max Verstappen, à la radio",
      },
      {
        type: "p",
        text:
          "Lambiase rejoindra McLaren, au plus tard en 2028. Dès la saison prochaine, c'est Tom Hart qui sera dans l'oreille de Verstappen.",
      },
      { type: "h2", text: "Une course qu'il a failli abandonner" },
      {
        type: "p",
        text:
          "La victoire est d'abord venue d'un coup stratégique. Red Bull a arrêté Verstappen dès le 15e tour pour chausser des pneus mediums. Mercedes a réagi en rappelant Antonelli, alors en tête, mais le passage d'Isack Hadjar dans la voie des stands au même moment a forcé l'équipe à retenir l'Italien dans son emplacement. Verstappen en est sorti devant.",
      },
      {
        type: "p",
        text:
          "La suite a été bien plus pénible. Au milieu de la course, Verstappen s'est plaint à la radio d'une direction lourde et d'une colonne de direction qui se déformait. « Impossible. Ma voiture tombe en morceaux. C'est une blague », a-t-il lâché.",
      },
      {
        type: "quote",
        text: "Le relais du milieu a été horrible, au point que j'ai presque voulu abandonner avec tous les problèmes que j'avais.",
        author: "Max Verstappen, en conférence de presse",
      },
      {
        type: "p",
        text:
          "Il a pourtant tenu bon, signé le meilleur tour en course (1:27.335 au 36e tour), puis porté l'attaque décisive sur Piastri dans l'avant-dernier tour.",
      },
      { type: "h2", text: "Une victoire pour son oncle" },
      {
        type: "p",
        text:
          "L'émotion dépassait le cadre de la piste. Verstappen a dédié sa victoire à son oncle Johan, décédé cette semaine.",
      },
      {
        type: "quote",
        text: "J'avais promis à ma famille, à ma tante, à mes cousins, que j'allais gagner pour lui, et je l'ai fait aujourd'hui.",
        author: "Max Verstappen",
      },
      {
        type: "p",
        text:
          "Antonelli, lui, parle d'« une fin douce-amère » : « Je pense que la victoire était possible aujourd'hui, mais dans l'ensemble, j'ai l'impression d'avoir vécu une saison incroyable. » Quant à Red Bull, la soirée s'est encore mieux terminée : une pénalité infligée à Lando Norris après la course lui offre la 3e place du championnat constructeurs.",
      },
    ],
    sources: [
      { name: "Formula1.com – Compte rendu du GP d'Abou Dhabi 2026", url: "https://www.formula1.com/en/latest/article/verstappen-storms-to-sensational-victory-over-piastri-in-abu-dhabi-thriller.4tjWMYdxUNZVi4Rh1DttkW" },
      { name: "Sky Sports – Verstappen remporte la finale de la saison", url: "https://www.skysports.com/f1/news/13620685/abu-dhabi-gp-max-verstappen-wins-thrilling-2026-formula-1-season-finale-from-oscar-piastri-and-kimi-antonelli" },
      { name: "Crash.net – Les larmes de Verstappen après sa victoire", url: "https://www.crash.net/f1/news/1112215/1/teary-max-verstappen-explains-emotional-abu-dhabi-gp-victory" },
      { name: "Crash.net – Verstappen a voulu abandonner", url: "https://www.crash.net/f1/news/1112219/1/max-verstappen-wanted-retire-car-abu-dhabi-gp-kept-me-going" },
      { name: "Yahoo Sports – Le message radio entre Verstappen et Lambiase", url: "https://sports.yahoo.com/f1/articles/verstappen-lambiase-share-emotional-team-144200189.html" },
      { name: "Formula1.com – Antonelli : « Une fin douce-amère »", url: "https://www.formula1.com/en/latest/article/a-bittersweet-end-antonelli-disappointed-to-miss-out-on-victory-in-abu-dhabi-grand-prix-season-finale.2JprZgzzlgQzGYLqa6d2A4" },
    ],
  },
  {
    slug: "gp-abou-dhabi-2026-hadjar-de-la-pole-a-la-8e-place",
    category: "Course",
    title: "De la pole à la 8e place : la désillusion d'Isack Hadjar à Abou Dhabi",
    lead:
      "Au lendemain de la première pole de sa carrière, Isack Hadjar a vécu une course à oublier. Passé dès le premier virage par Kimi Antonelli, le Français a reculé jusqu'à la 8e place. « J'avais juste l'impression de ralentir l'équipe aujourd'hui », a-t-il reconnu.",
    cover: {
      src: "/articles/gp-abou-dhabi-2026-hadjar-pole-huitieme.jpg",
      alt: "La Red Bull RB22 d'Isack Hadjar en piste, photographiée à travers le grillage",
      credit:
        "Isack Hadjar lors du GP de Bahreïn 2026 · Photo : Liauzh / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/gp-abou-dhabi-2026-hadjar-pole-huitieme-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-06",
    tags: ["Isack Hadjar", "Red Bull", "Kimi Antonelli", "Mercedes", "GP d'Abou Dhabi", "Saison 2026"],
    related: {
      drivers: ["isack-hadjar", "kimi-antonelli", "max-verstappen"],
      teams: ["redbull", "mercedes"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Samedi, Isack Hadjar avait dominé les trois phases des qualifications pour signer la première pole position de sa carrière. Dimanche, le rêve d'une première victoire n'a pas passé le premier virage. Le pilote Red Bull termine 8e, à 23,7 secondes de son équipier Max Verstappen, vainqueur de la course.",
      },
      {
        type: "keyFigures",
        title: "Sa course en chiffres",
        items: [
          { value: "1er", label: "sur la grille, première pole de sa carrière" },
          { value: "8e", label: "à l'arrivée, à 23,7 s de Verstappen" },
          { value: "2,5 s", label: "perdues au 25e tour, au plus fort de ses difficultés" },
          { value: "4", label: "points marqués, décisifs pour Red Bull chez les constructeurs" },
        ],
      },
      { type: "h2", text: "Une course perdue dès le départ" },
      {
        type: "p",
        text:
          "Au départ, Hadjar n'a rien pu faire face à Kimi Antonelli. Le champion du monde s'est envolé en tête dès le premier virage. Le Français a tenté de répliquer aux virages 6 et 9, sans succès, puis Verstappen, auteur d'un excellent envol, l'a dépassé à son tour.",
      },
      { type: "h2", text: "Utilisé pour retarder Antonelli, « de bonne guerre » pour Mercedes" },
      {
        type: "p",
        text:
          "Hadjar a tout de même joué un rôle dans la victoire de son équipier. Lorsque Mercedes a rappelé Antonelli aux stands pour couvrir l'arrêt de Verstappen, Hadjar est rentré dans le même tour. En passant dans la voie des stands, il a forcé Mercedes à retenir l'Italien quelques secondes de plus dans son emplacement. Verstappen en est sorti devant.",
      },
      {
        type: "quote",
        text: "Red Bull a bien joué en se servant de Hadjar pour nous empêcher de relâcher Kimi une fois son arrêt terminé, mais c'était de bonne guerre.",
        author: "Andrew Shovlin, responsable de l'ingénierie en piste chez Mercedes, cité par RaceFans",
      },
      { type: "h2", text: "« D'un tour à l'autre, tout avait disparu »" },
      {
        type: "p",
        text:
          "Le pire restait à venir. Selon The Race, Hadjar a perdu 0,7 s au 23e tour, une seconde au 24e, puis 2,5 s au 25e. Il n'a retrouvé le rythme de Verstappen qu'après être passé en pneus tendres, au 36e tour. Trop tard pour remonter.",
      },
      {
        type: "quote",
        text: "D'un tour à l'autre, tout avait disparu.",
        author: "Isack Hadjar",
      },
      {
        type: "p",
        text:
          "Le Français n'a pas cherché d'excuses. Interrogé par Sky Sports, il a dressé un constat sévère sur sa propre course.",
      },
      {
        type: "quote",
        text: "J'avais juste l'impression de ralentir l'équipe aujourd'hui, vraiment. Et d'être un peu un poids pour tout le monde.",
        author: "Isack Hadjar",
      },
      {
        type: "p",
        text:
          "Dans la zone des médias, c'est Lewis Hamilton qui est venu le consoler.",
      },
      { type: "h2", text: "Quatre points qui ont tout changé" },
      {
        type: "p",
        text:
          "Paradoxe de cette soirée : la 8e place de Hadjar, qui semblait coûter la 3e place du championnat constructeurs à Red Bull à l'arrivée, a finalement suffi. Après la pénalité infligée à Lando Norris, Red Bull devance McLaren d'un seul point, 485 contre 484. Sans les 4 points du Français, l'écurie autrichienne aurait fini 4e.",
      },
    ],
    sources: [
      { name: "RaceFans – Red Bull using Hadjar to delay Antonelli in pits was “fair play”", url: "https://www.racefans.net/2026/12/06/red-bull-using-hadjar-to-delay-antonelli-in-pits-was-fair-play-mercedes/" },
      { name: "The Race – Le passage à vide de Hadjar expliqué", url: "https://www.the-race.com/formula-1/isack-hadjar-abu-dhabi-gp-f1-slump-explained/" },
      { name: "Crash.net – Hamilton console Hadjar", url: "https://www.crash.net/f1/news/1112217/1/lewis-hamilton-consoles-glum-isack-hadjar-after-slowing-down-team-abu-dhabi" },
      { name: "Formula1.com – Compte rendu du GP d'Abou Dhabi 2026", url: "https://www.formula1.com/en/latest/article/verstappen-storms-to-sensational-victory-over-piastri-in-abu-dhabi-thriller.4tjWMYdxUNZVi4Rh1DttkW" },
    ],
  },
  {
    slug: "gp-abou-dhabi-2026-hadjar-premiere-pole",
    category: "Qualifications",
    title: "GP d'Abou Dhabi : Isack Hadjar signe la première pole position de sa carrière",
    lead:
      "Isack Hadjar partira en tête du dernier Grand Prix de la saison. Le pilote Red Bull a dominé les trois phases des qualifications à Yas Marina et décroche la première pole de sa carrière en 1:23.956, devant Kimi Antonelli et George Russell. Max Verstappen est 4e, les McLaren 5e et 7e.",
    cover: {
      src: "/articles/hadjar-pole-abou-dhabi.jpg",
      alt: "Isack Hadjar, souriant, en veste Red Bull, le poing serré",
      credit:
        "Isack Hadjar à Melbourne en mars 2026 · Photo : Yu Chu Chin / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/hadjar-pole-abou-dhabi-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-05",
    tags: ["Isack Hadjar", "Red Bull", "Qualifications", "Pole position", "GP d'Abou Dhabi", "Saison 2026"],
    related: {
      drivers: ["isack-hadjar", "kimi-antonelli", "george-russell", "max-verstappen", "oscar-piastri", "lando-norris"],
      teams: ["redbull", "mercedes", "mclaren"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Il a gardé le meilleur pour la fin. Pour le dernier samedi de la saison, Isack Hadjar s'est offert la première pole position de sa carrière en Formule 1. Le Français a signé le meilleur temps en Q1, en Q2 puis en Q3, et il a été le seul pilote à descendre sous la barre des 1:24 sur le circuit de Yas Marina.",
      },
      {
        type: "keyFigures",
        title: "La pole en chiffres",
        items: [
          { value: "1:23.956", label: "le temps de la pole, seul tour sous les 1:24" },
          { value: "3/3", label: "Hadjar a été le plus rapide en Q1, en Q2 et en Q3" },
          { value: "~0,1 s", label: "l'écart avec Kimi Antonelli, 2e" },
          { value: "7", label: "fois que Hadjar devance Verstappen en qualifications cette saison" },
        ],
      },
      { type: "h2", text: "Antonelli tout près, Verstappen décroche en Q3" },
      {
        type: "p",
        text:
          "Kimi Antonelli a bien failli lui voler la vedette. Le champion du monde a trouvé plus de six dixièmes dans son dernier tour, mais il échoue à environ un dixième de Hadjar. George Russell complète une deuxième ligne 100 % Mercedes.",
      },
      {
        type: "p",
        text:
          "Max Verstappen avait pourtant été dans le coup. En Q2, il n'était qu'à quelques centièmes de son équipier. Mais le Néerlandais a reculé en Q3, en se plaignant d'un manque d'adhérence, et partira 4e. Il s'est aussi plaint d'une sortie des stands dangereuse de la Haas d'Oliver Bearman (« clairement une sortie dangereuse », a-t-il lâché). L'équipe américaine fait l'objet d'une enquête des commissaires.",
      },
      { type: "h2", text: "Avantage Red Bull dans la bataille pour la 3e place" },
      {
        type: "p",
        text:
          "Cette pole tombe à pic pour Red Bull. L'équipe est à égalité avec McLaren pour la 3e place du championnat constructeurs, avec près de 10 millions d'euros de primes en jeu. Et la grille lui sourit : Red Bull place ses voitures en 1re et 4e positions, McLaren seulement en 5e (Oscar Piastri) et 7e (Lando Norris). Les McLaren avaient pourtant signé le meilleur temps de la dernière séance d'essais libres, mais leur rythme s'est évaporé en qualifications.",
      },
      {
        type: "list",
        items: [
          "1. Isack Hadjar (Red Bull) – 1:23.956",
          "2. Kimi Antonelli (Mercedes)",
          "3. George Russell (Mercedes)",
          "4. Max Verstappen (Red Bull)",
          "5. Oscar Piastri (McLaren)",
          "6. Lewis Hamilton (Ferrari)",
          "7. Lando Norris (McLaren)",
          "8. Charles Leclerc (Ferrari)",
          "9. Arvid Lindblad (Racing Bulls)",
          "10. Liam Lawson (Racing Bulls)",
        ],
      },
      {
        type: "p",
        text:
          "Pierre Gasly, 11e, est éliminé en Q2 juste devant Nico Hulkenberg, qui a perdu un premier temps pour dépassement des limites de piste. Gabriel Bortoleto, arrêté en piste en début de Q2, partira 16e. Les deux Cadillac ferment la grille. Le classement reste provisoire en attendant d'éventuelles pénalités.",
      },
      {
        type: "p",
        text:
          "Reste à transformer l'essai. Départ du Grand Prix d'Abou Dhabi dimanche 6 décembre à 14h00 (heure française), à suivre en direct sur F1 Actu.",
      },
    ],
  },
  {
    slug: "lambiase-mclaren-red-bull-accord-conference-dimanche",
    category: "Transferts",
    title: "Lambiase : McLaren et Red Bull ont trouvé un accord, une conférence de presse prévue dimanche",
    lead:
      "Zak Brown l'a confirmé : McLaren et Red Bull se sont entendues sur le transfert de Gianpiero Lambiase, l'ingénieur de course de Max Verstappen. Reste à savoir quand il arrivera à Woking. McLaren a ajouté dimanche matin une conférence de presse avec Brown et Andrea Stella, qui n'était pas prévue au départ.",
    cover: {
      src: "/articles/lambiase-mclaren-accord-conference.jpg",
      alt: "La voie des stands de Marina Bay de nuit, éclairée par les projecteurs, avec une monoplace qui s'éloigne",
      credit:
        "La voie des stands du GP de Singapour 2014 · Photo : Morio / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/lambiase-mclaren-accord-conference-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-05",
    tags: ["Gianpiero Lambiase", "McLaren", "Red Bull", "Max Verstappen", "Zak Brown", "Andrea Stella", "GP d'Abou Dhabi"],
    related: {
      drivers: ["max-verstappen"],
      teams: ["mclaren", "redbull"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Le dossier a avancé. Gianpiero Lambiase vivra dimanche à Yas Marina son dernier Grand Prix au côté de Max Verstappen, et l'on sait désormais que son départ vers McLaren est réglé entre les deux équipes. Zak Brown, le patron de McLaren, a confirmé qu'un accord existe avec Red Bull, sans en dévoiler les termes.",
      },
      {
        type: "quote",
        text: "Nous avons mis quelque chose en place avec Red Bull, dont nous parlerons en temps voulu.",
        author: "Zak Brown, directeur général de McLaren Racing",
      },
      {
        type: "keyFigures",
        title: "Ce que l'on sait",
        items: [
          { value: "Accord", label: "confirmé entre McLaren et Red Bull, selon Zak Brown" },
          { value: "2028", label: "au plus tard, pour l'arrivée de Lambiase chez McLaren" },
          { value: "Dimanche", label: "conférence de presse de Zak Brown et Andrea Stella à Abou Dhabi" },
        ],
      },
      { type: "h2", text: "Une conférence ajoutée au dernier moment" },
      {
        type: "p",
        text:
          "McLaren a ajouté à son programme une conférence de presse dimanche matin, avant le dernier Grand Prix de la saison. Zak Brown et Andrea Stella, le directeur de l'équipe, y répondront aux questions des médias. Ce rendez-vous n'était pas prévu au départ. L'équipe n'a pas précisé ce qui y sera abordé.",
      },
      {
        type: "p",
        text:
          "Le moment n'a rien d'anodin. La conférence aura lieu quelques heures avant le dernier départ de Lambiase sous les couleurs de Red Bull, et le jour où McLaren et Red Bull, à égalité de points, se disputent la 3e place du championnat constructeurs.",
      },
      { type: "h2", text: "Ce qui pourrait être annoncé" },
      {
        type: "list",
        items: [
          "La date d'arrivée de Lambiase. C'est la grande inconnue. Le calendrier exact n'a pas été annoncé, McLaren s'est seulement engagée sur une arrivée « au plus tard en 2028 ».",
          "Les contours de son poste. Lambiase sera directeur des opérations sportives de McLaren. La conférence pourrait préciser son rôle et son rang dans l'organigramme, aux côtés d'Andrea Stella.",
          "Les termes de l'accord avec Red Bull. Zak Brown promet d'en parler « en temps voulu ». Dimanche pourrait être ce moment, ou non.",
        ],
      },
      {
        type: "p",
        text:
          "RUMEUR — Une arrivée de Lambiase chez McLaren avant 2028 est évoquée dans le paddock. Personne ne l'a confirmée à ce stade, ni chez McLaren, ni chez Red Bull.",
      },
      { type: "h2", text: "Côté Red Bull, la relève est prête" },
      {
        type: "p",
        text:
          "Red Bull a déjà organisé l'après-Lambiase. Tom Hart devient l'ingénieur de course de Verstappen à plein temps la saison prochaine, après avoir occupé le poste lors des quatre dernières courses. Tom McCullough, qui arrive d'Aston Martin, reprend le poste de directeur des opérations de course. Pour Verstappen et son ingénieur, ensemble depuis 2016, il reste un Grand Prix : départ dimanche 6 décembre à 14h00 (heure française), à suivre sur F1 Actu.",
      },
    ],
  },
  {
    slug: "mercedes-aileron-macarena-deux-w17-prepare-2027",
    category: "Technique",
    title: "Aileron « Macarena » et deux W17 différentes : Mercedes prépare déjà 2027",
    lead:
      "Pour le dernier week-end de la saison, Mercedes transforme Abou Dhabi en banc d'essai. George Russell teste en essais libres une version maison de l'aileron « Macarena », Kimi Antonelli roule avec une W17 hybride. Objectif : comprendre pourquoi la voiture était si dominante au Qatar, avant un règlement 2027 qui réduira l'appui aérodynamique.",
    cover: {
      src: "/articles/mercedes-w17-macarena-2027.jpg",
      alt: "Gros plan sur l'arrière et l'aileron de la Mercedes W17 de George Russell en piste",
      credit:
        "La Mercedes W17 de George Russell lors des essais libres du GP d'Australie 2026 · Photo : Yu Chu Chin / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/mercedes-w17-macarena-2027-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-04",
    tags: ["Mercedes", "W17", "Aileron Macarena", "Aérodynamique", "Saison 2027", "GP d'Abou Dhabi"],
    related: {
      drivers: ["george-russell", "kimi-antonelli"],
      teams: ["mercedes", "ferrari", "redbull", "mclaren", "haas"],
      circuits: ["yas-marina", "doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Les deux titres sont dans la poche, mais Mercedes ne compte pas profiter du paysage à Yas Marina. L'équipe allemande a prévu un programme d'essais chargé pour les séances libres de ce vendredi, avec deux expériences en parallèle. Et les deux regardent déjà vers 2027.",
      },
      {
        type: "keyFigures",
        title: "Le programme de Mercedes",
        items: [
          { value: "2", label: "W17 dans deux configurations différentes" },
          { value: "+1 s", label: "l'avance de la W17 par moments au Qatar, selon Toto Wolff" },
          { value: "4", label: "équipes ayant déjà roulé avec un aileron de type « Macarena »" },
          { value: "13 / 22", label: "victoires pour Mercedes cette saison" },
        ],
      },
      { type: "h2", text: "Russell et l'aileron « Macarena »" },
      {
        type: "p",
        text:
          "Le surnom vient de Ferrari, qui a dévoilé le concept dès les essais d'avant-saison. Avec les règles 2026, les ailerons changent de position entre les virages et les lignes droites. Sur l'aileron de la Scuderia, le volet supérieur ne se contente pas de se relever : il pivote presque complètement sur lui-même en ligne droite, pour réduire au maximum la traînée. Un mouvement que Fred Vasseur avait comparé à la célèbre danse des années 1990.",
      },
      {
        type: "p",
        text:
          "Red Bull et McLaren ont depuis adopté leur propre version, et Haas a testé la sienne au Qatar. Mercedes rejoint le club à Abou Dhabi, mais seulement pour apprendre. Sa version, sans mécanisme central pour actionner le volet, est montée sur la voiture de Russell pour les essais libres uniquement. Elle ne sera utilisée ni en qualifications ni en course.",
      },
      { type: "h2", text: "Antonelli et la W17 « hybride »" },
      {
        type: "p",
        text:
          "La deuxième expérience concerne Antonelli. Le champion du monde garde le dernier fond plat, introduit lors de la manche disputée à Sepang en octobre, mais retrouve les anciens pontons et l'ancien capot moteur. Russell, lui, roule avec la configuration complète utilisée au Qatar. Cette comparaison entre les deux voitures doit permettre d'isoler l'effet de chaque pièce.",
      },
      {
        type: "list",
        items: [
          "Voiture de Russell : configuration du Qatar (fond plat et carrosserie de Sepang) et aileron « Macarena » en essais libres.",
          "Voiture d'Antonelli : fond plat de Sepang, anciens pontons et ancien capot moteur.",
          "Ce qu'on cherche : savoir si les gains du nouveau fond plat peuvent être conservés sans les défauts de la nouvelle carrosserie.",
        ],
      },
      { type: "h2", text: "Le mystère du Qatar" },
      {
        type: "p",
        text:
          "Au Qatar, la W17 a écrasé la concurrence. Kimi Antonelli s'est imposé avec plus de 31 secondes d'avance sur son équipier, lui-même handicapé par des débris coincés sous sa voiture, et plus de 33 secondes sur la première McLaren.",
      },
      {
        type: "quote",
        text: "Par moments, nous étions plus d'une seconde plus rapides sans nécessairement attaquer énormément.",
        author: "Toto Wolff, directeur de Mercedes",
      },
      {
        type: "p",
        text:
          "Mais Mercedes ne sait pas exactement pourquoi. Toto Wolff avance deux pistes : le revêtement très lisse de Losail et un tracé fait de beaucoup de virages rapides et de peu de virages lents. Or, selon l'équipe, le package introduit à Sepang fonctionne dans une plage de réglages plus étroite. Il aurait aussi augmenté la traînée et laisse des questions ouvertes sur la performance dans les virages lents.",
      },
      {
        type: "quote",
        text:
          "C'est pour cela que c'est un très bon exercice d'aller à Abu Dhabi, où tous ces éléments sont un peu moins réunis.",
        author: "Toto Wolff",
      },
      {
        type: "p",
        text:
          "Yas Marina offre en effet le profil inverse du Qatar : de longues lignes droites, où la traînée coûte cher, et un dernier secteur fait de virages lents. Si la W17 y reste aussi dominante, Mercedes saura que son avance ne tient pas qu'aux caractéristiques de Losail.",
      },
      { type: "h2", text: "Ce que ces tests disent de 2027" },
      {
        type: "p",
        text:
          "Ces essais ne servent presque plus à 2026 : la saison s'achève dimanche. Ils servent à choisir la direction de la voiture de l'an prochain. Le règlement 2027 modifie l'aérodynamique et réduira l'appui des monoplaces, comme l'a rappelé Antonelli.",
      },
      {
        type: "quote",
        text:
          "Il y aura des modifications du règlement pour 2027 qui entraîneront une perte d'appui aérodynamique. Il sera important de comprendre quelle direction prendre, y compris pour les pontons.",
        author: "Kimi Antonelli",
      },
      {
        type: "list",
        items: [
          "Le fond plat : avec moins d'appui l'an prochain, savoir quelle part de la performance vient du fond plat, et à quel point il est sensible aux réglages, devient essentiel pour dessiner celui de 2027.",
          "La traînée : avec des moteurs dont la moitié de la puissance est électrique, chaque gain de traînée en ligne droite économise de l'énergie. C'est tout l'intérêt de l'aileron « Macarena », que Haas évalue déjà pour 2027.",
          "La méthode : comparer deux voitures sur la même piste, le même jour, donne des données bien plus fiables que la simulation seule.",
        ],
      },
      {
        type: "p",
        text:
          "Mercedes n'est pas la seule à regarder vers l'avenir. Chez Ferrari, Fred Vasseur a reconnu cette semaine qu'il aurait peut-être dû arrêter plus tôt le développement de la SF-26, et prévenu que le règlement 2027 était « pas si stable » qu'il n'y paraît. Avec son avance actuelle, Mercedes a le luxe de pouvoir préparer l'avenir dès maintenant. Les premières réponses tomberont avec les essais libres de ce vendredi, à 10h30 et 14h00 (heure française).",
      },
    ],
  },
  {
    slug: "verstappen-lambiase-dernier-grand-prix-abou-dhabi",
    category: "Portrait",
    title: "Verstappen et Lambiase : dernier Grand Prix pour le duo aux 75 victoires",
    lead:
      "Le Grand Prix d'Abou Dhabi sera le dernier de Gianpiero Lambiase au côté de Max Verstappen. Après dix ans, 75 victoires et quatre titres, l'ingénieur de course quitte Red Bull pour McLaren. « Il n'est pas seulement mon ingénieur de course, c'est aussi mon ami », confie le Néerlandais.",
    cover: {
      src: "/articles/verstappen-lambiase-derniere-danse.jpg",
      alt: "Max Verstappen, tête baissée, casquette Red Bull sur la tête",
      credit:
        "Max Verstappen à Melbourne en mars 2026 · Photo : Yu Chu Chin / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/verstappen-lambiase-derniere-danse-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-04",
    tags: ["Max Verstappen", "Gianpiero Lambiase", "Red Bull", "McLaren", "GP d'Abou Dhabi", "Saison 2026"],
    related: {
      drivers: ["max-verstappen"],
      teams: ["redbull", "mclaren", "aston-martin"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "« GP », comme tout le paddock l'appelle, ne sera plus dans l'oreille de Max Verstappen la saison prochaine. Gianpiero Lambiase, son ingénieur de course depuis ses débuts chez Red Bull en 2016, vivra dimanche à Yas Marina son dernier Grand Prix avec l'écurie autrichienne avant de rejoindre McLaren. Verstappen l'a confirmé jeudi devant les médias.",
      },
      {
        type: "keyFigures",
        title: "Le duo en chiffres",
        items: [
          { value: "10", label: "saisons ensemble, depuis le GP d'Espagne 2016" },
          { value: "75", label: "victoires en Grand Prix pour Verstappen depuis leurs débuts" },
          { value: "4", label: "titres de champion du monde, de 2021 à 2024" },
          { value: "68", label: "pole positions" },
        ],
      },
      { type: "h2", text: "Tout a commencé par une victoire" },
      {
        type: "p",
        text:
          "L'histoire commence en mai 2016. Promu chez Red Bull après quatre courses chez Toro Rosso, Verstappen, 18 ans, découvre son nouvel ingénieur au Grand Prix d'Espagne. Il le gagne immédiatement, devenant le plus jeune vainqueur de l'histoire de la Formule 1. Dix ans plus tard, le duo compte 75 victoires. Selon Sky Sports, seuls Lewis Hamilton et son ingénieur Peter Bonnington ont gagné plus de courses ensemble.",
      },
      {
        type: "quote",
        text:
          "Nous avons pris un excellent départ ensemble, en remportant immédiatement notre première course. Nous avons vécu des moments extraordinaires, remporté des championnats, connu de grands moments en piste.",
        author: "Max Verstappen",
      },
      {
        type: "p",
        text:
          "Au fil des saisons, leurs échanges à la radio sont devenus un classique de la Formule 1 : le ton sec de Lambiase, les répliques piquantes de Verstappen, et une confiance totale entre les deux hommes. L'ingénieur était devenu au fil des ans bien plus que la voix du pilote : il dirigeait aussi les opérations de course de Red Bull.",
      },
      { type: "h2", text: "« C'est aussi mon ami »" },
      {
        type: "p",
        text:
          "Le duo a aussi traversé des épreuves loin des circuits. Verstappen évoque « des moments difficiles en dehors de la piste, dans nos vies privées », sans entrer dans les détails, et la fierté de les avoir surmontés ensemble.",
      },
      {
        type: "quote",
        text:
          "Il n'est pas seulement mon ingénieur de course, c'est aussi mon ami, et je pense qu'au bout du compte, cela signifie encore plus pour moi que tout ce que nous avons réellement accompli en piste.",
        author: "Max Verstappen",
      },
      {
        type: "quote",
        text:
          "Bien sûr, notre relation professionnelle prendra fin après ce week-end, mais notre amitié se poursuivra. Il va certainement me manquer. Mais en même temps, j'ai vraiment hâte de vivre ce week-end ensemble une dernière fois.",
        author: "Max Verstappen",
      },
      { type: "h2", text: "Qui prend la suite ?" },
      {
        type: "list",
        items: [
          "Gianpiero Lambiase rejoindra McLaren comme directeur de la compétition, au plus tard en 2028. La date exacte de son arrivée est encore discutée entre les deux équipes.",
          "Tom Hart devient l'ingénieur de course de Verstappen à plein temps dès la saison prochaine. Il a déjà occupé le poste lors des quatre dernières courses (Austin, São Paulo, Las Vegas et Qatar), dont la victoire de Las Vegas. Promis à Williams, il a été retenu par Red Bull, à la demande de Verstappen selon Nextgen-Auto.",
          "Tom McCullough, qui arrive d'Aston Martin, reprend le poste de directeur des opérations de course occupé par Lambiase.",
        ],
      },
      { type: "h2", text: "Une dernière danse sous haute tension" },
      {
        type: "p",
        text:
          "Absent au Qatar pour raisons personnelles, Lambiase sera bien de retour sur le muret à Yas Marina. Et ce dernier Grand Prix ne sera pas une simple formalité. Red Bull et McLaren sont à égalité parfaite, 456 points chacune, pour la 3e place du championnat constructeurs, avec environ 10 millions d'euros de primes en jeu. Verstappen, déjà vice-champion, peut aussi devenir le premier pilote à gagner six fois à Abou Dhabi.",
      },
      {
        type: "p",
        text:
          "Battre dimanche la future équipe de son ingénieur, pour son dernier Grand Prix avec lui : le scénario ne manquerait pas de piquant. Départ dimanche 6 décembre à 14h00 (heure française), à suivre sur F1 Actu.",
      },
    ],
  },
  {
    slug: "verstappen-kelly-piquet-deuxieme-enfant",
    category: "People",
    title: "Max Verstappen bientôt papa pour la deuxième fois",
    lead:
      "Max Verstappen et Kelly Piquet attendent leur deuxième enfant. Le couple l'a annoncé ce jeudi matin sur Instagram, à quelques heures du début du dernier week-end de la saison, que le Néerlandais aborde avec un record en ligne de mire à Yas Marina.",
    cover: {
      src: "/articles/verstappen-deuxieme-enfant.jpg",
      alt: "Max Verstappen souriant, casquette Red Bull sur la tête, devant un micro",
      credit:
        "Max Verstappen à Melbourne en mars 2026 · Photo : Yu Chu Chin / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/verstappen-deuxieme-enfant-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-03",
    tags: ["Max Verstappen", "Kelly Piquet", "Red Bull", "GP d'Abou Dhabi", "People", "Saison 2026"],
    related: {
      drivers: ["max-verstappen"],
      teams: ["redbull"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Heureux événement chez les Verstappen. Ce jeudi 3 décembre au matin, Max Verstappen et sa compagne Kelly Piquet ont annoncé qu'ils attendaient leur deuxième enfant, dans une publication commune sur Instagram. Le couple n'a pas communiqué de date pour la naissance.",
      },
      {
        type: "p",
        text:
          "Sur la photo, Kelly Piquet pose sur une plage avec leur fille Lily, née au printemps 2025. Un clin d'œil assumé : la légende rappelle que la première grossesse avait été annoncée au même endroit. Kelly Piquet, fille du triple champion du monde Nelson Piquet, est aussi la maman de Penelope, née de sa relation avec l'ancien pilote de F1 Daniil Kvyat.",
      },
      {
        type: "keyFigures",
        title: "Verstappen avant la finale",
        items: [
          { value: "2e", label: "du championnat 2026, place assurée depuis le Qatar" },
          { value: "4", label: "victoires cette saison, toutes depuis le mois d'octobre" },
          { value: "5", label: "succès à Abou Dhabi, record partagé avec Lewis Hamilton" },
          { value: "456", label: "points pour Red Bull comme pour McLaren chez les constructeurs" },
        ],
      },
      { type: "h2", text: "Une annonce juste avant un week-end à enjeux" },
      {
        type: "p",
        text:
          "Le timing n'a rien d'anodin. L'annonce tombe la veille des premiers essais libres du Grand Prix d'Abou Dhabi, dernière course de la saison. Et Verstappen n'y viendra pas en simple touriste. Vainqueur à Yas Marina en 2020, 2021, 2022, 2023 et 2025, il partage avec Lewis Hamilton le record de victoires sur ce circuit. Une sixième lui permettrait de le détenir seul.",
      },
      {
        type: "p",
        text:
          "Il aura aussi un rôle clé pour son équipe. Red Bull et McLaren sont à égalité parfaite, 456 points chacune, pour la 3e place du championnat constructeurs. Avec Isack Hadjar loin derrière au classement, c'est sur Verstappen que reposent l'essentiel des espoirs de l'écurie autrichienne, et près de 10 millions d'euros de primes.",
      },
      { type: "h2", text: "Une saison sauvée en automne" },
      {
        type: "p",
        text:
          "La paternité n'a visiblement pas freiné le Néerlandais. Distancé par les Mercedes en début d'année, il a remporté ses quatre victoires de la saison depuis le mois d'octobre, et s'est assuré la place de vice-champion derrière Kimi Antonelli dès le Grand Prix du Qatar, dimanche dernier.",
      },
      {
        type: "p",
        text:
          "Rendez-vous dès vendredi 10h30 (heure française) pour les premiers essais libres à Yas Marina. Toute la rédaction de F1 Actu adresse ses félicitations au futur papa et à Kelly Piquet.",
      },
    ],
  },
  {
    slug: "ferrari-vasseur-regrette-developpement-sf-26-2027",
    category: "Technique",
    title: "Ferrari regrette de ne pas avoir lâché sa SF-26 plus tôt",
    lead:
      "Fred Vasseur l'admet : si c'était à refaire, Ferrari arrêterait le développement de sa monoplace 2026 un peu plus tôt pour mieux préparer 2027. Le patron de la Scuderia estime que la dernière évolution n'était peut-être pas nécessaire, et prévient que le règlement 2027 est « pas si stable » qu'il n'y paraît.",
    cover: {
      src: "/articles/ferrari-vasseur-sf26-2027.jpg",
      alt: "La Ferrari SF-26 n°44 de Lewis Hamilton devant un panneau Pirelli à Monza",
      credit:
        "Lewis Hamilton (Ferrari) au GP d'Italie 2026 · Photo : Gzzz / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
      social: "/articles/ferrari-vasseur-sf26-2027-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-03",
    tags: ["Ferrari", "Fred Vasseur", "SF-26", "Saison 2027", "Développement", "Saison 2026"],
    related: {
      drivers: ["lewis-hamilton", "charles-leclerc"],
      teams: ["ferrari"],
    },
    body: [
      {
        type: "p",
        text:
          "C'est le dilemme de chaque fin de saison en Formule 1 : jusqu'à quand faut-il continuer à améliorer la voiture de l'année en cours, au lieu de basculer toutes les forces sur la suivante ? À la veille de la finale d'Abou Dhabi, Fred Vasseur reconnaît que Ferrari a peut-être tardé à faire ce choix.",
      },
      {
        type: "quote",
        text:
          "Si je devais refaire les choses, j'arrêterais peut-être encore un peu plus tôt afin de mieux préparer la saison prochaine.",
        author: "Fred Vasseur, directeur de Ferrari",
      },
      {
        type: "keyFigures",
        title: "Le dossier en chiffres",
        items: [
          { value: "Fin octobre", label: "le dernier gros package d'évolutions, apporté à Austin" },
          { value: "105", label: "points d'avance sur McLaren à ce moment-là" },
          { value: "2e", label: "place des constructeurs assurée depuis le Qatar" },
          { value: "80 %", label: "du travail sur la SF-26 réutilisable en 2027, selon Vasseur cet automne" },
        ],
      },
      { type: "h2", text: "Une évolution « peut-être pas nécessaire »" },
      {
        type: "p",
        text:
          "Le regret porte surtout sur le dernier package d'évolutions, apporté au Grand Prix des États-Unis, fin octobre. Ferrari comptait alors 105 points d'avance sur McLaren au championnat constructeurs. Une avance confortable, qui a finalement suffi : la 2e place est assurée depuis le Qatar.",
      },
      {
        type: "quote",
        text:
          "On pourrait dire que la dernière évolution que nous avons apportée n'était peut-être pas nécessaire.",
        author: "Fred Vasseur",
      },
      {
        type: "p",
        text:
          "Vasseur ne remet pas en cause le travail de ses ingénieurs. Selon lui, les évolutions ont toutes fonctionné comme prévu. Ce qu'il regrette, c'est le moment où l'équipe a arrêté de développer la SF-26.",
      },
      {
        type: "quote",
        text:
          "Chaque fois que nous avons apporté quelque chose durant la saison, cela a fonctionné comme prévu, et c'est une bonne chose pour la corrélation et pour l'avenir.",
        author: "Fred Vasseur",
      },
      { type: "h2", text: "Pourquoi le choix est si difficile" },
      {
        type: "p",
        text:
          "Depuis l'arrivée du plafond budgétaire, chaque euro et chaque heure de soufflerie dépensés sur la voiture de l'année sont perdus pour la suivante. Arrêter tôt permet de prendre de l'avance sur la saison d'après, mais c'est un pari : l'équipe accepte de se faire rattraper en piste.",
      },
      {
        type: "quote",
        text:
          "Lorsque vous arrêtez le développement en juillet, vous ne savez pas si, à la fin de la saison, vous vous battrez pour la première ou pour la quatrième place. Cela signifie que ce genre de choix est extrêmement difficile à faire.",
        author: "Fred Vasseur",
      },
      {
        type: "p",
        text:
          "S'y ajoute un autre paramètre : le temps de soufflerie autorisé dépend du classement des constructeurs. Plus une équipe termine haut, moins elle a d'heures de tests aérodynamiques l'année suivante. Pour une équipe déjà assurée de finir 2e, pousser le développement en fin de saison rapporte donc moins.",
      },
      { type: "h2", text: "2027 : un règlement « pas si stable »" },
      {
        type: "p",
        text:
          "Cet automne, Vasseur expliquait encore que 80 % du travail réalisé sur la SF-26 servirait pour la voiture 2027. Il nuance aujourd'hui ce discours : les retouches apportées au règlement pour 2027 sont plus importantes qu'il n'y paraît, en particulier sur l'aérodynamique.",
      },
      {
        type: "quote",
        text:
          "Stable… pas si stable que cela. Certaines des modifications qu'ils ont apportées à l'aérodynamique auront un impact considérable sur la voiture. Cela signifie qu'il n'est pas facile de reprendre des pièces d'une année sur l'autre.",
        author: "Fred Vasseur",
      },
      {
        type: "list",
        items: [
          "Ce que Ferrari a gagné : une 2e place des constructeurs sécurisée et des évolutions qui ont confirmé les outils de simulation de l'équipe.",
          "Ce que Ferrari a peut-être perdu : quelques semaines de travail sur la voiture 2027, alors que le règlement change plus que prévu.",
          "Ce qui arrive : un nouveau moteur est prévu pour 2027, avec l'objectif de réduire l'écart avec Mercedes.",
        ],
      },
      {
        type: "p",
        text:
          "Le verdict tombera en mars, aux premières courses de 2027. D'ici là, il reste à la Scuderia un dernier Grand Prix avec la SF-26, dimanche à Abou Dhabi, où Lewis Hamilton joue encore la 3e place du championnat pilotes.",
      },
    ],
  },
  {
    slug: "red-bull-mclaren-10-millions-primes-abou-dhabi",
    category: "Championnat",
    title: "Red Bull – McLaren : près de 11 millions de dollars en jeu dimanche à Abou Dhabi",
    lead:
      "À égalité parfaite au championnat constructeurs, Red Bull et McLaren ne se battent pas seulement pour une place. L'écart de primes entre la 3e et la 4e place est estimé à 10 millions d'euros, soit environ 10,8 millions de dollars, qui se joueront sur une seule course.",
    cover: {
      src: "/articles/red-bull-mclaren-primes-abou-dhabi.jpg",
      alt: "Portraits de Laurent Mekies, directeur de Red Bull, et d'Andrea Stella, directeur de McLaren",
      credit:
        "Laurent Mekies (Web Summit, novembre 2025) et Andrea Stella (GP de Chine 2024) · Photos : Web Summit (CC BY 4.0) et Liauzh (CC BY-SA 4.0) / Wikimedia Commons, recadrées et assemblées",
      social: "/articles/red-bull-mclaren-primes-abou-dhabi-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-03",
    tags: ["Red Bull", "McLaren", "Championnat constructeurs", "Primes", "GP d'Abou Dhabi", "Saison 2026"],
    related: {
      drivers: ["max-verstappen", "isack-hadjar", "lando-norris", "oscar-piastri"],
      teams: ["redbull", "mclaren"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "456 points chacune. Depuis le Grand Prix du Qatar, Red Bull et McLaren sont à égalité stricte pour la 3e place du championnat constructeurs. Dimanche à Yas Marina, l'enjeu sportif se double d'un enjeu financier : selon les estimations relayées par Gulf News, l'écart de primes entre la 3e et la 4e place atteint environ 10 millions d'euros, soit près de 10,8 millions de dollars.",
      },
      {
        type: "keyFigures",
        title: "L'enjeu en chiffres",
        items: [
          { value: "10 M€", label: "d'écart de primes estimé entre la 3e et la 4e place" },
          { value: "456", label: "points pour Red Bull comme pour McLaren" },
          { value: "43", label: "points maximum par équipe dimanche" },
          { value: "4 – 3", label: "victoires cette saison : avantage Red Bull en cas d'égalité" },
        ],
      },
      { type: "h2", text: "Comment sont calculées les primes" },
      {
        type: "p",
        text:
          "Chaque année, la Formule 1 reverse aux équipes une partie de ses revenus. Une grande part de cette somme est répartie selon le classement final du championnat constructeurs : plus une équipe termine haut, plus sa part est importante. Les montants exacts ne sont pas publiés, mais chaque place gagnée ou perdue vaut plusieurs millions.",
      },
      {
        type: "p",
        text:
          "Pour une écurie, 10 millions d'euros n'ont rien d'anecdotique. Avec le plafond budgétaire, chaque million compte. La somme peut financer une partie du développement de la voiture de l'an prochain, ou absorber le coût des réparations après des accidents.",
      },
      { type: "h2", text: "Une seule règle : marquer plus que l'autre" },
      {
        type: "p",
        text:
          "Le calcul est simple : l'équipe qui marquera le plus de points dimanche terminera 3e. En cas de nouvelle égalité, c'est le nombre de victoires qui départage. Red Bull en compte quatre, toutes signées Max Verstappen, contre trois pour McLaren. McLaren doit donc marquer strictement plus de points que sa rivale, ou gagner la course pour revenir à égalité de victoires.",
      },
      {
        type: "list",
        items: [
          "Red Bull mise sur Max Verstappen, auteur de 316 des 456 points de l'équipe et quintuple vainqueur à Abou Dhabi.",
          "McLaren s'appuie sur deux pilotes capables de marquer gros : Lando Norris (274 points) et Oscar Piastri (182).",
          "Une victoire de Verstappen rapporte 25 points ; un double podium McLaren derrière lui en rapporte 33. Red Bull aurait alors besoin d'une 6e place ou mieux d'Isack Hadjar.",
        ],
      },
      { type: "h2", text: "Mekies contre Stella" },
      {
        type: "p",
        text:
          "Ce duel oppose aussi deux directeurs d'équipe. Laurent Mekies, arrivé à la tête de Red Bull à l'été 2025, peut boucler sa première saison complète devant McLaren, sacrée chez les constructeurs en 2024 et 2025. Andrea Stella, lui, veut éviter une chute à la 4e place après ces deux titres. Et la dynamique joue pour McLaren : sur les deux dernières courses, l'équipe a marqué 58 points, contre 41 pour Red Bull.",
      },
      {
        type: "quote",
        text:
          "Avec deux voitures capables de jouer le podium, McLaren a l'avantage du nombre. Avec Verstappen, Red Bull a l'avantage du talent. Dimanche, il y aura 10 millions d'euros pour départager les deux.",
      },
      {
        type: "p",
        text:
          "Départ du Grand Prix d'Abou Dhabi le dimanche 6 décembre à 14h00 (heure française). Classements en direct et résultats à retrouver sur F1 Actu.",
      },
    ],
  },
  {
    slug: "abou-dhabi-2026-records-stats-antonelli-verstappen-racing-bulls",
    category: "Stats",
    title: "Antonelli, Verstappen, Racing Bulls : les records et premières à suivre à Abou Dhabi",
    lead:
      "Un record de victoires à Yas Marina, une 11e victoire pour le champion, une première historique pour Faenza, le 200e départ de Pierre Gasly et 456 points partout : voici les cinq chiffres à connaître avant la dernière course de la saison 2026.",
    cover: {
      src: "/articles/abou-dhabi-2026-records-stats.jpg",
      alt: "Portraits de Kimi Antonelli en casquette Mercedes et de Max Verstappen en casquette Red Bull",
      credit:
        "Kimi Antonelli et Max Verstappen à Melbourne en mars 2026 · Photos : Yu Chu Chin / Wikimedia Commons, licence CC BY-SA 4.0, recadrées et assemblées",
      social: "/articles/abou-dhabi-2026-records-stats-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-03",
    tags: ["GP d'Abou Dhabi", "Statistiques", "Records", "Max Verstappen", "Kimi Antonelli", "Racing Bulls", "Pierre Gasly"],
    related: {
      drivers: ["max-verstappen", "kimi-antonelli", "lewis-hamilton", "pierre-gasly", "liam-lawson", "arvid-lindblad"],
      teams: ["redbull", "mercedes", "rb", "alpine", "mclaren"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Les deux titres sont attribués, mais la dernière course de la saison ne manque pas de chiffres à surveiller. Records, premières et anniversaires : voici ce qui peut entrer dans les livres d'histoire dimanche à Yas Marina.",
      },
      {
        type: "keyFigures",
        title: "Les 5 chiffres du week-end",
        items: [
          { value: "6", label: "victoires à Abou Dhabi : le record visé par Verstappen" },
          { value: "11", label: "victoires sur la saison : l'objectif d'Antonelli" },
          { value: "5e", label: "place des constructeurs, une première pour Faenza" },
          { value: "200", label: "départs en Grand Prix pour Pierre Gasly" },
        ],
      },
      { type: "h2", text: "1. Verstappen vise une 6e victoire record" },
      {
        type: "p",
        text:
          "Yas Marina est le jardin de Max Verstappen : il y a gagné cinq des six dernières éditions (2020, 2021, 2022, 2023 et 2025), seul Lando Norris l'ayant battu en 2024. Avec cinq succès, il partage le record du circuit avec Lewis Hamilton (2011, 2014, 2016, 2018 et 2019). Une victoire dimanche ferait de l'un ou de l'autre le premier pilote à gagner six fois à Abou Dhabi.",
      },
      { type: "h2", text: "2. Antonelli peut égaler le meilleur total de Hamilton" },
      {
        type: "p",
        text:
          "Champion du monde depuis Mexico, Kimi Antonelli a remporté 10 des 22 courses de la saison. Une 11e victoire lui permettrait d'égaler le record d'un pilote Mercedes sur une saison, détenu par Lewis Hamilton, vainqueur 11 fois en 2014, 2018, 2019 et 2020. Pas mal pour une deuxième saison en Formule 1.",
      },
      { type: "h2", text: "3. Racing Bulls vers une première historique" },
      {
        type: "p",
        text:
          "Avec 116 points, Racing Bulls compte 29 points d'avance sur Alpine pour la 5e place des constructeurs. Pour la dépasser, Alpine devrait marquer près de 30 points de plus que sa rivale dimanche, un scénario très improbable. L'écurie de Faenza n'avait jamais fait mieux que 6e, ni sous le nom de Minardi, ni sous ceux de Toro Rosso ou d'AlphaTauri.",
      },
      { type: "h2", text: "4. Le 200e départ de Pierre Gasly" },
      {
        type: "p",
        text:
          "Le pilote Alpine prendra dimanche le 200e départ de sa carrière en Grand Prix. Il dépassera ainsi Alain Prost (199 départs) et ne sera plus devancé que par Jean Alesi (201) parmi les pilotes français. Une saison marquée aussi par sa pole position à Monza.",
      },
      {
        type: "quote",
        text: "Ce sera aussi mon 200e départ en Formule 1. C'est assez incroyable de franchir ce cap.",
        author: "Pierre Gasly",
      },
      { type: "h2", text: "5. 456 – 456 : l'égalité parfaite" },
      {
        type: "p",
        text:
          "Red Bull et McLaren abordent la finale avec exactement le même nombre de points pour la 3e place des constructeurs. L'équipe qui marquera le plus dimanche l'emportera, avec environ 10 millions d'euros de primes à la clé. En cas de nouvelle égalité, Red Bull passerait devant grâce à ses quatre victoires, contre trois pour McLaren.",
      },
      {
        type: "p",
        text:
          "Et ce n'est pas tout : la 3e place du championnat pilotes se joue aussi entre George Russell (282 points), Lewis Hamilton (275) et Lando Norris (274). Départ dimanche 6 décembre à 14h00 (heure française), à suivre sur F1 Actu.",
      },
    ],
  },
  {
    slug: "gp-abou-dhabi-2026-guide-finale",
    category: "Avant-course",
    title: "GP d'Abou Dhabi 2026 : horaires, pneus, circuit et enjeux, le guide complet de la finale",
    lead:
      "La saison 2026 se termine ce week-end à Yas Marina. Le titre est joué, mais la 3e place des pilotes et celle des constructeurs restent à attribuer. Horaires en France, pneus choisis par Pirelli, profil du circuit et scénarios : voici tout ce qu'il faut savoir avant la dernière course de l'année.",
    cover: {
      src: "/articles/gp-abou-dhabi-2026-guide.jpg",
      alt: "Des Formule 1 abordent un virage du circuit de Yas Marina de nuit, sous les projecteurs, devant des yachts amarrés",
      credit:
        "Le circuit de Yas Marina lors du GP d'Abou Dhabi 2010 · Photo : JiteshJagadish / Wikimedia Commons, licence CC BY 2.0, recadrée",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-02",
    tags: ["GP d'Abou Dhabi", "Yas Marina", "Horaires", "Pirelli", "Avant-course", "Saison 2026"],
    related: {
      drivers: ["george-russell", "lewis-hamilton", "lando-norris", "max-verstappen", "kimi-antonelli", "valtteri-bottas", "sergio-perez"],
      teams: ["mercedes", "ferrari", "mclaren", "redbull", "cadillac"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Dernier rendez-vous de l'année, le Grand Prix d'Abou Dhabi referme ce dimanche 6 décembre une saison 2026 dominée par Mercedes. Kimi Antonelli est champion depuis Mexico, Max Verstappen vice-champion depuis le Qatar. Mais Yas Marina aura encore de quoi trancher : deux places sur le podium final des championnats, et quelques derniers défis pour ceux qui n'ont plus rien à jouer au classement.",
      },
      {
        type: "keyFigures",
        title: "Le Grand Prix en chiffres",
        items: [
          { value: "58", label: "tours à boucler" },
          { value: "5,281 km", label: "la longueur du circuit de Yas Marina" },
          { value: "14h00", label: "le départ de la course, heure française (17h00 sur place)" },
          { value: "23e", label: "et dernière manche de la saison 2026" },
        ],
      },
      { type: "h2", text: "Les horaires du week-end (heure française)" },
      {
        type: "list",
        items: [
          "Vendredi 4 décembre : essais libres 1 de 10h30 à 11h30, essais libres 2 de 14h00 à 15h00.",
          "Samedi 5 décembre : essais libres 3 de 11h30 à 12h30, qualifications de 15h00 à 16h00.",
          "Dimanche 6 décembre : course à 14h00.",
          "Le week-end se déroule au format classique, sans sprint. Toutes les séances sont diffusées en direct sur Canal+.",
        ],
      },
      { type: "h2", text: "Un départ au crépuscule, une arrivée de nuit" },
      {
        type: "p",
        text:
          "C'est la signature d'Abou Dhabi : la course part en fin d'après-midi, heure locale, et se termine sous les projecteurs. La température de la piste baisse donc au fil des tours, ce qui modifie l'équilibre des voitures et le comportement des pneus entre le début et la fin du Grand Prix. Les essais libres 1 et 3, disputés en plein jour, sont pour cette raison peu représentatifs : ce sont les essais libres 2 et les qualifications, programmés à l'heure de la course, qui donnent les vraies indications.",
      },
      {
        type: "p",
        text:
          "Le tracé actuel date de 2021. Les organisateurs avaient alors supprimé la chicane et l'épingle du deuxième secteur pour créer de longues lignes droites et un grand virage relevé, afin de favoriser les dépassements. Le circuit alterne aujourd'hui deux longues lignes droites, où l'énergie de la batterie compte beaucoup avec les moteurs 2026, et un dernier secteur sinueux autour de l'hôtel, où la motricité fait la différence.",
      },
      { type: "h2", text: "Pneus : les trois gommes les plus tendres" },
      {
        type: "p",
        text:
          "Pirelli apporte à Yas Marina ses trois mélanges les plus tendres : le C3 en pneu dur, le C4 en medium et le C5 en tendre, soit le même choix qu'en 2025. Après la limite de 27 tours par train de pneus imposée au Qatar, la finale s'annonce plus classique sur ce plan : l'asphalte d'Abou Dhabi est peu abrasif, et la baisse des températures en soirée ménage les gommes.",
      },
      {
        type: "p",
        text:
          "L'an dernier, la course s'était surtout jouée entre le dur et le medium : le C5 n'avait été utilisé que sur une poignée de tours. Pirelli estime cette fois que le tendre peut devenir une vraie option en course. Un seul arrêt reste la stratégie la plus probable, mais une voiture de sécurité au mauvais moment pourrait tout chambouler, comme souvent à Yas Marina.",
      },
      { type: "h2", text: "Ce qui reste à jouer" },
      {
        type: "standings",
        title: "Championnat pilotes — la lutte pour la 3e place",
        gapFrom: "first",
        rows: [
          { position: 3, name: "George Russell", team: "Mercedes", points: 282, color: "#27F4D2", highlight: true },
          { position: 4, name: "Lewis Hamilton", team: "Ferrari", points: 275, color: "#E8002D" },
          { position: 5, name: "Lando Norris", team: "McLaren", points: 274, color: "#FF8000" },
        ],
      },
      {
        type: "list",
        items: [
          "3e place des pilotes : George Russell a 7 points d'avance sur Lewis Hamilton et 8 sur Lando Norris, avec 25 points maximum à distribuer. Tous les scénarios sont détaillés dans notre article dédié.",
          "3e place des constructeurs : Red Bull et McLaren sont à égalité parfaite, 456 points chacun. L'équipe qui marquera le plus de points dimanche l'emportera ; en cas de nouvelle égalité, Red Bull passerait devant grâce à son nombre de victoires (4 contre 3).",
          "Antonelli vise une 11e victoire de la saison, après son succès au Qatar.",
          "Cadillac joue son dernier joker pour marquer son premier point en Formule 1, après 22 courses sans entrer dans le top 10.",
        ],
      },
      { type: "h2", text: "Verstappen et Hamilton, les maîtres des lieux" },
      {
        type: "p",
        text:
          "Deux pilotes se partagent le record de victoires à Abou Dhabi, avec cinq succès chacun : Lewis Hamilton (2011, 2014, 2016, 2018 et 2019) et Max Verstappen (2020, 2021, 2022, 2023 et 2025). Lando Norris s'y est imposé en 2024. Valtteri Bottas, aujourd'hui chez Cadillac, a lui aussi gagné ici, en 2017 avec Mercedes.",
      },
      {
        type: "quote",
        text:
          "Avec les règles 2026, l'histoire du circuit compte moins que la forme du moment. Mais Yas Marina a souvent réservé ses meilleurs scénarios à la dernière course de l'année.",
      },
      {
        type: "p",
        text:
          "Pour Hamilton, la tentation est double : remporter une sixième victoire record sur ce tracé et ravir la 3e place du championnat à son ancien équipier George Russell. Pour Verstappen, déjà assuré d'être vice-champion, l'enjeu est collectif : chaque point qu'il marque compte dans le duel entre Red Bull et McLaren.",
      },
      {
        type: "p",
        text:
          "Rendez-vous dès vendredi 10h30 pour les premiers essais libres. Résultats des séances, classements et programme TV sont à retrouver en direct sur F1 Actu.",
      },
    ],
  },
  {
    slug: "cadillac-audi-bilan-premiere-saison-2026",
    category: "Analyse",
    title: "Cadillac et Audi : le bilan de la première saison des deux nouveaux venus",
    lead:
      "Arrivées en Formule 1 cette saison, Audi et Cadillac abordent la finale d'Abou Dhabi avec des bilans très différents. Le constructeur allemand, qui fabrique son propre moteur, s'est installé dans les points en deuxième partie de saison. L'équipe américaine, elle, attend toujours son premier point, après une année minée par les problèmes de fiabilité.",
    cover: {
      src: "/articles/cadillac-audi-bilan-2026.jpg",
      alt: "La Cadillac de Sergio Pérez et l'Audi de Nico Hülkenberg en piste, l'une au-dessus de l'autre",
      credit:
        "Sergio Pérez (Cadillac) et Nico Hülkenberg (Audi) lors des qualifications du GP d'Italie 2026 · Photos : Eustace Bagge / Wikimedia Commons, licence CC BY 4.0, recadrées et assemblées",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-02",
    tags: ["Cadillac", "Audi", "Sergio Pérez", "Valtteri Bottas", "Nico Hülkenberg", "Gabriel Bortoleto", "Saison 2026"],
    related: {
      drivers: ["sergio-perez", "valtteri-bottas", "nico-hulkenberg", "gabriel-bortoleto"],
      teams: ["cadillac", "audi"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Ils étaient les deux nouveautés de la saison 2026. Audi, qui a racheté l'écurie Sauber pour devenir constructeur à part entière, et Cadillac, première nouvelle équipe à rejoindre la grille depuis Haas en 2016. Avant la dernière course, le constat est clair : Audi a réussi ses débuts sans briller, Cadillac a vécu l'apprentissage difficile attendu d'une équipe partie de zéro.",
      },
      {
        type: "keyFigures",
        title: "Les deux saisons en chiffres (après 22 Grands Prix)",
        items: [
          { value: "29", label: "points pour Audi, 8e du championnat constructeurs" },
          { value: "0", label: "point pour Cadillac, 11e et dernière" },
          { value: "8e", label: "meilleur résultat d'Audi, signé cinq fois" },
          { value: "16", label: "abandons pour Cadillac, auxquels s'ajoute un forfait" },
        ],
      },
      { type: "h2", text: "Audi : un départ lent, une deuxième partie solide" },
      {
        type: "p",
        text:
          "Pour sa première course, en Australie, Audi a marqué des points grâce à la 9e place de Gabriel Bortoleto. Puis plus rien pendant sept Grands Prix. Le début de saison a aussi été agité en coulisses : le directeur d'équipe Jonathan Wheatley a quitté ses fonctions après deux courses, et Mattia Binotto, déjà à la tête du projet, l'a remplacé.",
      },
      {
        type: "p",
        text:
          "Le déclic est venu à Silverstone. Depuis le Grand Prix de Grande-Bretagne, Audi a marqué 27 points en 14 courses et termine régulièrement aux portes du top 10. Ses deux pilotes ont fini cinq fois chacun dans les points, avec une 8e place pour meilleur résultat. Nico Hülkenberg s'est même élancé de la 4e place au Brésil, la meilleure position de départ de l'équipe cette saison.",
      },
      {
        type: "list",
        items: [
          "Gabriel Bortoleto : 15 points, trois 8es places (Grande-Bretagne, Belgique, Mexique).",
          "Nico Hülkenberg : 14 points, deux 8es places (Pays-Bas, Singapour), devant son équipier à l'arrivée 12 fois sur 22.",
          "Fiabilité : quatre abandons et deux forfaits au départ sur l'ensemble de la saison.",
        ],
      },
      {
        type: "p",
        text:
          "Binotto se dit « satisfait, mais pas encore heureux ». Il pointe le principal point faible de l'équipe : le moteur, conçu en Allemagne, à Neuburg. La gestion de l'énergie et la vitesse en ligne droite restent en retrait par rapport à Mercedes, Ferrari ou Red Bull. Mais pour un premier moteur maison, pointer devant Williams et Aston Martin au championnat est loin d'être un échec.",
      },
      { type: "h2", text: "Cadillac : une saison d'apprentissage" },
      {
        type: "p",
        text:
          "Chez Cadillac, les attentes étaient plus modestes, et l'équipe elle-même prévoyait de finir dernière. C'est ce qui est arrivé. En 22 courses, aucun de ses pilotes n'a terminé dans les dix premiers. Le meilleur résultat reste la 13e place de Valtteri Bottas en Chine, au deuxième Grand Prix de la saison. Sergio Pérez a fait au mieux 14e, à trois reprises.",
      },
      {
        type: "p",
        text:
          "Le vrai problème est la fiabilité, notamment des freins qui surchauffent. Bottas n'a pas vu l'arrivée à dix reprises, et n'a pas pu prendre le départ au Brésil. Pérez a abandonné six fois. Pendant la trêve estivale, l'équipe a remplacé son directeur, Graeme Lowdon, par Marcin Budkowski, ancien dirigeant d'Alpine. Depuis, l'essentiel des ressources est consacré à la voiture 2027.",
      },
      {
        type: "list",
        items: [
          "Sergio Pérez : devant Bottas à l'arrivée 15 fois sur 22, et en qualifications 12 fois sur 22. Il estime que cette saison compte « parmi les meilleures » de sa carrière.",
          "Valtteri Bottas : plus malchanceux, il a subi l'essentiel des pannes. Cadillac l'a tout de même confirmé pour 2027 aux côtés de Pérez.",
          "Qualifications : la meilleure place sur la grille de l'équipe est une 16e place. Aucune Cadillac n'a encore passé la Q1.",
        ],
      },
      { type: "h2", text: "Deux projets, deux horizons" },
      {
        type: "p",
        text:
          "Les deux équipes n'ont pas les mêmes ambitions à court terme. Audi, qui fabrique tout, châssis et moteur, s'est fixé dès son arrivée l'objectif de jouer le titre à l'horizon 2030. Cadillac, qui utilise des moteurs Ferrari en attendant le moteur de General Motors, veut d'abord fiabiliser sa voiture et marquer ses premiers points.",
      },
      {
        type: "quote",
        text:
          "On ne passe pas du jour au lendemain d'une petite écurie privée à une équipe qui gagne.",
        author: "Mattia Binotto, directeur d'Audi",
      },
      {
        type: "p",
        text:
          "Dimanche à Abou Dhabi, Audi tentera de conforter sa 8e place, avec 13 points d'avance sur Williams. Cadillac, elle, aura une dernière chance de marquer son premier point avant l'hiver. Un clin d'œil pour Bottas, qui a gagné à Yas Marina en 2017.",
      },
    ],
  },
  {
    slug: "bilan-reglement-2026-moteurs-aero-active",
    category: "Règlement",
    title: "Nouveaux moteurs, aéro active : ce que les règles 2026 ont vraiment changé en F1",
    lead:
      "Moteurs à moitié électriques, ailerons mobiles, fin du DRS : la Formule 1 a vécu en 2026 sa plus grande révolution technique depuis des années. À une course de la fin, le bilan est contrasté. Il y a eu beaucoup plus de dépassements et six vainqueurs différents, mais aussi une domination de Mercedes et des pilotes qui se plaignent de devoir trop gérer leur énergie.",
    cover: {
      src: "/articles/bilan-reglement-2026.jpg",
      alt: "La McLaren de Lando Norris et la Mercedes de George Russell côte à côte sur la ligne droite des stands de Silverstone",
      credit:
        "Lando Norris (McLaren) et George Russell (Mercedes) au GP de Grande-Bretagne 2026 · Photo : Jason Puddephatt / Wikimedia Commons, licence CC BY-SA 4.0, recadrée",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-12-02",
    tags: ["Règlement", "Moteurs 2026", "Aérodynamique active", "FIA", "Dépassements", "Saison 2026"],
    related: {
      drivers: ["kimi-antonelli", "george-russell", "max-verstappen", "lando-norris", "lewis-hamilton", "charles-leclerc"],
      teams: ["mercedes", "redbull", "mclaren", "ferrari", "audi", "cadillac"],
    },
    body: [
      {
        type: "p",
        text:
          "Le règlement 2026 promettait des voitures plus légères, plus agiles et capables de se suivre plus facilement, avec des moteurs dont la moitié de la puissance vient de la batterie. Après 22 Grands Prix, la Formule 1 peut faire ses comptes. Certaines promesses ont été tenues, d'autres ont obligé la FIA à corriger le tir en cours de saison.",
      },
      {
        type: "keyFigures",
        title: "La saison 2026 en chiffres (après 22 Grands Prix)",
        items: [
          { value: "13 / 22", label: "victoires pour Mercedes" },
          { value: "6", label: "vainqueurs différents, issus de 4 équipes" },
          { value: "+142 %", label: "de dépassements sur les 4 premières courses, par rapport à 2025" },
          { value: "352", label: "dépassements recensés à Las Vegas, un record" },
        ],
      },
      { type: "h2", text: "Ce qui a changé" },
      {
        type: "list",
        items: [
          "Le moteur : le V6 turbo hybride est conservé, mais la part électrique passe à environ 50 % de la puissance totale, et les carburants sont désormais durables.",
          "L'aérodynamique active : les ailerons avant et arrière changent de position, avec un mode à faible appui pour les lignes droites et un mode à fort appui pour les virages.",
          "La fin du DRS : il est remplacé par un « mode dépassement », qui donne un surplus d'énergie électrique au pilote qui se trouve à moins d'une seconde de la voiture qui le précède.",
          "Des voitures plus petites et plus légères, avec moins d'appui aérodynamique.",
        ],
      },
      { type: "h2", text: "Réussite : beaucoup plus de dépassements" },
      {
        type: "p",
        text:
          "C'était l'objectif numéro un, et il a été atteint. Sur les quatre premières courses, les décomptes publiés font état de 203 dépassements, contre 84 sur les mêmes Grands Prix en 2025. La tendance s'est confirmée tout au long de l'année, jusqu'au record de Las Vegas, le 22 novembre : 352 dépassements et 35 changements de leader selon les relevés, quand l'ancien record tournait autour de 186, au Grand Prix des Pays-Bas 2023.",
      },
      {
        type: "p",
        text:
          "Les nouvelles règles aérodynamiques ont aussi rempli leur rôle : les voitures se suivent plus facilement dans les virages rapides, et les changements de leader en course, devenus rares ces dernières années, sont revenus.",
      },
      { type: "h2", text: "Critique : des dépassements trop faciles ?" },
      {
        type: "p",
        text:
          "La quantité ne fait pas tout. Une bonne partie des dépassements de 2026 suit le même schéma : une voiture dont la batterie est pleine double une voiture dont la batterie est vide. Le pilote attaqué n'a alors presque aucun moyen de se défendre. À Las Vegas, Lando Norris, pourtant 2e de la course, a estimé que certains de ces dépassements étaient « presque trop faciles » et ne ressemblaient pas à de vrais dépassements.",
      },
      {
        type: "p",
        text:
          "Plus largement, les pilotes regrettent d'avoir passé la saison à gérer leur énergie plutôt qu'à attaquer. En qualifications surtout : sur de nombreux circuits, il fallait lever le pied en bout de ligne droite pour recharger la batterie, ce qui a fait perdre aux tours de qualification leur caractère « tout à fond ». Plusieurs pilotes ont cité Monaco et la Hongrie parmi les week-ends les plus purs de l'année, justement parce que la gestion de l'énergie y comptait moins.",
      },
      { type: "h2", text: "La FIA a corrigé le tir dès Miami" },
      {
        type: "p",
        text:
          "Face aux critiques, la FIA et les équipes ont adopté un ensemble d'ajustements le 20 avril, appliqués dès le Grand Prix de Miami, sans remettre en cause l'architecture du règlement.",
      },
      {
        type: "list",
        items: [
          "En qualifications, la quantité d'énergie que les voitures peuvent récupérer par tour passe de 8 à 7 mégajoules, pour limiter les phases de recharge et favoriser les tours à fond.",
          "La puissance de recharge autorisée en pleine accélération (le « superclipping ») passe de 250 à 350 kW : la batterie se remplit plus vite, en quelques secondes par tour seulement.",
          "En course, le surplus de puissance du mode dépassement est plafonné à 150 kW, pour réduire l'écart de vitesse entre attaquant et défenseur.",
          "La FIA peut abaisser encore la limite de récupération sur les circuits où la gestion de l'énergie est la plus extrême.",
        ],
      },
      {
        type: "p",
        text:
          "Ces retouches ont amélioré les qualifications, sans faire disparaître le débat sur les dépassements « artificiels », relancé par le record de Las Vegas.",
      },
      { type: "h2", text: "Une saison dominée par Mercedes" },
      {
        type: "p",
        text:
          "Comme souvent lors d'un grand changement de règles, une équipe a mieux visé que les autres. Mercedes a remporté 13 des 22 Grands Prix, avec dix victoires pour Kimi Antonelli et trois pour George Russell, et a été sacrée championne des constructeurs bien avant la fin. Derrière, la hiérarchie a pourtant bougé au fil de l'année. Red Bull a gagné quatre fois avec Max Verstappen, toutes en fin de saison. McLaren a gagné trois fois avec Lando Norris, Ferrari deux fois, avec Lewis Hamilton à Barcelone et Charles Leclerc à Silverstone.",
      },
      {
        type: "quote",
        text:
          "Le règlement 2026 a tenu sa promesse principale, plus de bagarre en piste. Il lui reste à rendre aux pilotes le plaisir d'attaquer à chaque tour.",
      },
      { type: "h2", text: "Et maintenant ?" },
      {
        type: "p",
        text:
          "Le cadre est fixé pour les prochaines années : la FIA a déjà annoncé un gel du développement des moteurs en 2028, puis le retour d'un moteur V8 en 2030. D'ici là, les équipes vont surtout chercher à rattraper Mercedes sur la gestion de l'énergie, qui a été la vraie clé de cette saison. Premier test grandeur nature : la finale d'Abou Dhabi, dimanche 6 décembre à 14h00.",
      },
    ],
  },
  {
    slug: "ferrari-hamilton-leclerc-consignes-qatar",
    category: "Coulisses",
    title: "Consignes chez Ferrari au Qatar : Leclerc obéit, mais fait passer le message",
    lead:
      "Plus rapide en fin de course, Charles Leclerc a dû rester derrière Lewis Hamilton sur ordre de la Scuderia. Le Monégasque a respecté la consigne en zigzaguant sur la ligne droite, avant de rappeler que les instructions d'avant-course étaient « très claires ». Hamilton, lui, défend un choix « intelligent ».",
    cover: {
      src: "/articles/ferrari-hamilton-leclerc-consignes-qatar.jpg",
      alt: "Les Ferrari de Lewis Hamilton et de Charles Leclerc en piste, l'une au-dessus de l'autre",
      credit:
        "Lewis Hamilton et Charles Leclerc (Ferrari) au GP d'Italie 2025 · Photos : Eustace Bagge / Wikimedia Commons, licence CC BY 4.0, recadrées et assemblées",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-30",
    tags: ["Ferrari", "Charles Leclerc", "Lewis Hamilton", "Consignes d'équipe", "GP du Qatar", "Saison 2026"],
    related: {
      drivers: ["charles-leclerc", "lewis-hamilton"],
      teams: ["ferrari"],
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Sur le papier, le dimanche de Ferrari à Losail est réussi : Lewis Hamilton 6e, Charles Leclerc 7e, 14 points de plus et la 2e place du championnat constructeurs définitivement assurée. Mais les deux voitures rouges ont franchi la ligne séparées de moins d'une demi-seconde, et cet écart minuscule raconte une autre histoire : celle d'un Leclerc plus rapide, retenu par la consigne de son équipe.",
      },
      {
        type: "keyFigures",
        title: "Le duel en chiffres",
        items: [
          { value: "6e – 7e", label: "Hamilton devant Leclerc à l'arrivée" },
          { value: "0,483 s", label: "d'écart entre les deux Ferrari sous le drapeau à damier" },
          { value: "12,3 s", label: "l'arrêt au stand de Leclerc, qui l'a renvoyé au 13e rang" },
          { value: "75", label: "points d'avance de Ferrari sur Red Bull et McLaren : 2e place assurée" },
        ],
      },
      { type: "h2", text: "Tout commence au deuxième virage" },
      {
        type: "p",
        text:
          "Dès le départ, Leclerc se fait serrer par Lando Norris et Hamilton en profite pour le passer au deuxième virage. Un tour plus tard, à la radio, alors que son ingénieur lui signale qu'il dispose du mode de dépassement, le Monégasque lâche une phrase lourde de sous-entendus.",
      },
      {
        type: "quote",
        text: "Oui, préviens-moi si ce dont on avait convenu avant la course n'est, euh, plus d'actualité.",
        author: "Charles Leclerc, à la radio, au 2e tour",
      },
      {
        type: "p",
        text:
          "Le contenu exact de l'accord passé avant la course n'a pas été rendu public. Mais le message semble viser ce dépassement du départ, comme si les deux pilotes s'étaient entendus pour ne pas se battre dans les premiers virages.",
      },
      { type: "h2", text: "Une course faite de temps perdu" },
      {
        type: "p",
        text:
          "La suite n'a été simple pour personne. Sous voiture de sécurité virtuelle, la Ferrari de Hamilton est restée bloquée dans le mode prévu pour cette neutralisation, même après la reprise. Leclerc en a profité pour le dépasser. « J'ai dû perdre sept ou huit secondes, quelque chose de fou, peut-être plus », a expliqué le Britannique, qui a vu « la Mercedes s'envoler » pendant tout un secteur.",
      },
      {
        type: "p",
        text:
          "Leclerc, de son côté, estime avoir été « un peu malchanceux à deux reprises » avec le timing des neutralisations. Surtout, son arrêt au stand de 12,3 secondes l'a fait plonger au 13e rang. Il a ensuite remonté le peloton jusqu'à revenir dans les échappements de Hamilton dans les derniers tours.",
      },
      { type: "h2", text: "Le zigzag de la protestation" },
      {
        type: "p",
        text:
          "C'est là que le muret a tranché : pas de bataille entre les deux Ferrari. Leclerc a obéi, mais il a tenu à le faire savoir. À deux tours de la fin, il a zigzagué de gauche à droite dans la ligne droite des stands, un geste classique pour montrer qu'il roulait plus vite que la voiture de devant. Au micro de Sky Sports, il a choisi ses mots.",
      },
      {
        type: "quote",
        text:
          "Au final, les instructions qu'on avait avant la course étaient très claires. La première moitié de course a peut-être été un peu plus une surprise, mais j'ai fait ma part, et je suis content.",
        author: "Charles Leclerc",
      },
      {
        type: "p",
        text:
          "Hamilton, lui, assume pleinement la décision de l'équipe. Selon lui, le seul objectif du week-end était de marquer les points nécessaires pour assurer la 2e place des constructeurs.",
      },
      {
        type: "quote",
        text: "En tant qu'équipe, je pense que c'était probablement la décision la plus intelligente. Pourquoi prendre un risque aujourd'hui ?",
        author: "Lewis Hamilton",
      },
      { type: "h2", text: "Un contexte déjà tendu" },
      {
        type: "p",
        text:
          "L'épisode tombe mal pour la Scuderia. Il y a une semaine, ses deux pilotes s'accrochaient à Las Vegas. Et depuis vendredi, la presse italienne prête à Aston Martin l'intention d'offrir environ 70 millions d'euros par an à Leclerc pour succéder à Fernando Alonso, une rumeur que ni Ferrari ni le pilote n'ont commentée.",
      },
      {
        type: "list",
        items: [
          "Les faits : Hamilton passe Leclerc au départ, Leclerc s'interroge à la radio sur « ce dont on avait convenu », puis doit rester derrière en fin de course.",
          "Les versions : Leclerc évoque des instructions « très claires » et une première moitié de course « surprenante » ; Hamilton parle d'une décision d'équipe « intelligente ».",
          "Ce qui reste flou : le contenu exact de l'accord d'avant-course, que Ferrari n'a pas détaillé.",
        ],
      },
      {
        type: "p",
        text:
          "Reste Abou Dhabi. La 2e place des constructeurs est acquise, Ferrari n'a donc plus rien à défendre collectivement. Mais Hamilton, 4e du championnat à 7 points de George Russell, joue encore la 3e place, alors que Leclerc ne peut plus l'atteindre. La Scuderia demandera-t-elle à son pilote monégasque de rouler pour son équipier ? Réponse le dimanche 6 décembre, à 14h00 (heure française).",
      },
    ],
  },
  {
    slug: "troisieme-place-pilotes-russell-hamilton-norris-abou-dhabi",
    category: "Championnat",
    title: "Russell, Hamilton, Norris : trois pilotes, une 3e place, tous les scénarios avant Abou Dhabi",
    lead:
      "Antonelli est champion, Verstappen vice-champion. Reste la dernière marche du podium du championnat, que George Russell défend avec 7 points d'avance sur Lewis Hamilton et 8 sur Lando Norris. Voici ce que chacun doit faire à Yas Marina, résultat par résultat.",
    cover: {
      src: "/articles/russell-hamilton-norris-portraits.jpg",
      alt: "Portraits de George Russell en tenue Mercedes, Lewis Hamilton en tenue Ferrari et Lando Norris en combinaison McLaren",
      credit:
        "George Russell (Silverstone, 2024), Lewis Hamilton (GP du Japon 2025) et Lando Norris (GP des Pays-Bas 2024) · Photos : Raph_PH (CC BY 2.0), Liauzh et Steffen Prößdorf (CC BY-SA 4.0) / Wikimedia Commons, recadrées et assemblées",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-30",
    tags: ["Championnat", "George Russell", "Lewis Hamilton", "Lando Norris", "Abou Dhabi", "Saison 2026"],
    related: {
      drivers: ["george-russell", "lewis-hamilton", "lando-norris", "charles-leclerc"],
      teams: ["mercedes", "ferrari", "mclaren"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Le titre est joué depuis Mexico, la 2e place depuis dimanche soir. Mais à une course de la fin, un vrai suspense demeure au championnat pilotes : qui terminera 3e de la saison 2026 ? George Russell tient la position, mais Lewis Hamilton et Lando Norris sont à moins d'une victoire derrière lui.",
      },
      {
        type: "standings",
        title: "Championnat pilotes — la lutte pour la 3e place",
        gapFrom: "first",
        rows: [
          { position: 3, name: "George Russell", team: "Mercedes", points: 282, color: "#27F4D2", highlight: true },
          { position: 4, name: "Lewis Hamilton", team: "Ferrari", points: 275, color: "#E8002D" },
          { position: 5, name: "Lando Norris", team: "McLaren", points: 274, color: "#FF8000" },
          { position: 6, name: "Charles Leclerc", team: "Ferrari · éliminé", points: 256, color: "#E8002D" },
        ],
      },
      {
        type: "keyFigures",
        title: "Avant la finale",
        items: [
          { value: "25", label: "points maximum à Abou Dhabi (pas de sprint)" },
          { value: "7", label: "points d'avance de Russell sur Hamilton" },
          { value: "8", label: "points d'avance de Russell sur Norris" },
          { value: "26", label: "points de retard pour Leclerc : trop pour revenir" },
        ],
      },
      { type: "h2", text: "Leclerc hors course, trois candidats" },
      {
        type: "p",
        text:
          "Abou Dhabi se court au format classique, sans sprint : un pilote peut donc marquer 25 points au maximum, puisque le point du meilleur tour n'existe plus. Avec 26 points de retard sur Russell, Charles Leclerc ne peut plus le rattraper, même en gagnant. La 3e place se jouera donc entre trois hommes, et Russell part avec l'avantage.",
      },
      { type: "h2", text: "Ce que doit faire Hamilton" },
      {
        type: "p",
        text:
          "À 7 points, le pilote Ferrari doit marquer au moins 8 points de plus que Russell pour passer devant lui. Avec exactement 7 points de plus, les deux pilotes seraient à égalité, et ce sont alors les meilleurs résultats de la saison qui départagent : le nombre de victoires, puis de 2es places, et ainsi de suite.",
      },
      {
        type: "list",
        items: [
          "Hamilton 1er : Russell doit finir 3e ou plus loin.",
          "Hamilton 2e : Russell doit finir 5e ou plus loin.",
          "Hamilton 3e : Russell doit finir 7e ou plus loin.",
          "Hamilton 4e : Russell doit finir 8e ou plus loin.",
          "Hamilton 5e : Russell doit finir 9e ou plus loin.",
          "Hamilton 6e : Russell doit finir hors des points.",
          "Hamilton 7e ou moins bien : il ne peut plus passer Russell.",
        ],
      },
      { type: "h2", text: "Ce que doit faire Norris" },
      {
        type: "p",
        text:
          "Le pilote McLaren a un point de retard de plus que Hamilton. Il doit marquer au moins 9 points de plus que Russell, et, surtout, terminer devant Hamilton, qu'il devance de justesse au classement.",
      },
      {
        type: "list",
        items: [
          "Norris 1er : Russell doit finir 3e ou plus loin.",
          "Norris 2e : Russell doit finir 6e ou plus loin.",
          "Norris 3e : Russell doit finir 7e ou plus loin.",
          "Norris 4e : Russell doit finir 9e ou plus loin.",
          "Norris 5e : Russell doit finir 10e ou hors des points.",
          "Norris 6e ou moins bien : au mieux une égalité avec Russell, s'il ne marque aucun point.",
        ],
      },
      { type: "h2", text: "Russell a son destin en main" },
      {
        type: "p",
        text:
          "Le calcul est simple pour le pilote Mercedes : s'il gagne, la 3e place est à lui. S'il termine 2e, seul un Hamilton vainqueur pourrait le rejoindre à égalité de points, et tout se jouerait alors sur les résultats de la saison. Plus généralement, il lui suffit de rester devant ses deux rivaux, ou juste derrière eux, pour conserver sa place.",
      },
      {
        type: "p",
        text:
          "Russell a la meilleure voiture du plateau et a signé la pole au Qatar. Mais il sort aussi d'un dimanche frustrant : parti en tête, il a perdu le commandement dès le 2e tour après avoir ramassé un débris de polystyrène, et il a fini à plus de 31 secondes de son équipier, la voiture endommagée. Un nouvel incident de ce genre à Yas Marina, et la porte s'ouvrirait grand pour ses poursuivants.",
      },
      {
        type: "quote",
        text:
          "Russell n'a besoin que d'une course propre. Hamilton et Norris, eux, ont besoin d'une course parfaite, et d'un coup de pouce du destin.",
      },
      { type: "h2", text: "Des enjeux d'équipe en arrière-plan" },
      {
        type: "p",
        text:
          "Chaque candidat aborde la finale dans un contexte différent. Chez Mercedes, les deux titres sont déjà acquis : rien n'empêche l'équipe d'aider Russell. Chez Ferrari, la 2e place des constructeurs est assurée et Leclerc ne joue plus rien au classement : la Scuderia pourrait donc demander à son pilote de rouler pour Hamilton, au lendemain d'un épisode de consignes déjà tendu au Qatar. Chez McLaren, en revanche, chaque point de Norris compte doublement, puisque l'équipe joue aussi la 3e place des constructeurs face à Red Bull, à égalité parfaite avec 456 points.",
      },
      {
        type: "p",
        text:
          "Rendez-vous le dimanche 6 décembre, à 14h00 (heure française), pour le dernier Grand Prix de la saison 2026. Classements, horaires et programme TV sont à retrouver sur F1 Actu.",
      },
    ],
  },
  {
    slug: "gp-qatar-2026-course-antonelli-verstappen-vice-champion",
    category: "Course",
    title: "Antonelli intouchable à Losail, Verstappen sauve sa 2e place : ce qu'il faut retenir du GP du Qatar",
    lead:
      "Kimi Antonelli a signé à Losail sa dixième victoire de la saison, devant George Russell, freiné par des dégâts sur sa Mercedes. Quatrième, Max Verstappen s'assure la place de vice-champion à une course de la fin. Chez les constructeurs, Red Bull et McLaren sont désormais à égalité parfaite.",
    cover: {
      src: "/articles/gp-qatar-2026-course-antonelli.jpg",
      alt: "La Mercedes n°12 de Kimi Antonelli en piste",
      credit: "Kimi Antonelli (Mercedes) au GP d'Italie 2025 · Photo : Eustace Bagge / Wikimedia Commons, licence CC BY 4.0, recadrée",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-29",
    tags: ["GP du Qatar", "Course", "Kimi Antonelli", "Max Verstappen", "George Russell", "Mercedes", "Saison 2026"],
    related: {
      drivers: [
        "kimi-antonelli", "george-russell", "oscar-piastri", "max-verstappen", "lando-norris", "lewis-hamilton",
        "charles-leclerc", "isack-hadjar", "arvid-lindblad", "fernando-alonso", "lance-stroll",
      ],
      teams: ["mercedes", "mclaren", "redbull", "ferrari", "aston-martin", "rb"],
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Parti 2e, Kimi Antonelli a remporté le Grand Prix du Qatar avec plus de 31 secondes d'avance sur son équipier George Russell, parti de la pole. C'est la dixième victoire de la saison pour le champion du monde, et un nouveau doublé pour Mercedes. Oscar Piastri complète le podium devant Max Verstappen, Lando Norris, Lewis Hamilton et Charles Leclerc.",
      },
      {
        type: "keyFigures",
        title: "La course en chiffres",
        items: [
          { value: "10", label: "victoires cette saison pour Antonelli" },
          { value: "31\"476", label: "d'avance sur Russell à l'arrivée" },
          { value: "34", label: "points d'avance pour Verstappen au 2e rang, 25 encore en jeu" },
          { value: "456", label: "points pour Red Bull comme pour McLaren" },
        ],
      },
      { type: "h2", text: "Un duel Mercedes qui a tourné court" },
      {
        type: "p",
        text:
          "Russell a pris un bon départ et a gardé la tête au premier virage, devant Antonelli et Piastri. Dès le 4e tour, Antonelli est passé à l'attaque. Russell a refermé la porte, puis a lâché à la radio : « Un peu différent de la réunion de ce matin, mais dites-moi comment vous voulez qu'on se batte. » Toto Wolff a dû calmer le jeu : « George, ça suffit de se battre. »",
      },
      {
        type: "p",
        text:
          "Le duel a vite été faussé. Dès le 2e tour, Russell a récupéré dans le fond plat de sa Mercedes des débris laissés par la sortie de piste d'Arvid Lindblad au premier tour. Les dégâts aérodynamiques l'ont handicapé toute la course. Au 35e tour, son deuxième arrêt a duré plus de dix secondes, le temps de retirer une partie des débris. Antonelli, qui s'arrêtait le tour suivant, est ressorti largement en tête. Il a même proposé de rendre la place à la fin : « Dites-moi si vous voulez que je le laisse passer à la fin. » L'équipe n'a pas donné suite.",
      },
      {
        type: "quote",
        text:
          "La voiture était incroyable, et le rythme en course tout simplement hallucinant, surtout en air libre. J'ai de la peine pour George, il avait pas mal de dégâts.",
        author: "Kimi Antonelli",
      },
      { type: "h2", text: "Verstappen vice-champion, Piastri sur le podium" },
      {
        type: "p",
        text:
          "Parti 6e, Max Verstappen a gagné une place au départ, puis une autre quand Isack Hadjar, touché à l'aileron avant, l'a laissé passer. Il a ensuite tourné dans le sillage d'Oscar Piastri, sans parvenir à lui prendre la 3e place. Peu importe : avec 12 points, il compte désormais 34 longueurs d'avance sur Russell alors qu'il n'en reste que 25 à distribuer. La place de vice-champion lui est acquise.",
      },
      {
        type: "p",
        text:
          "Lando Norris, lui, a raté son départ depuis la 3e place : il en a perdu trois dès le premier tour, au profit de Piastri et des deux Red Bull. Il n'a ensuite jamais pu revenir au contact de Verstappen et termine 5e.",
      },
      { type: "h2", text: "La voiture virtuelle de sécurité, tournant de la course" },
      {
        type: "p",
        text:
          "Au 11e tour, la direction de course a déployé une voiture de sécurité virtuelle pour dégager les débris du panneau percuté par Lindblad. La plupart des leaders en ont profité pour s'arrêter, dont les deux Mercedes, qui se sont arrêtées l'une derrière l'autre. Ferrari, elle, est restée en piste : Leclerc et Hamilton se sont retrouvés brièvement en tête, avant d'être doublés par Russell aux 13e et 14e tours.",
      },
      {
        type: "p",
        text:
          "Le pari n'a pas payé. Au 16e tour, l'arrêt de Leclerc a duré une dizaine de secondes de trop à cause d'un problème de roue, et l'a fait plonger au 13e rang. Les deux Ferrari ont fini 6e et 7e, Leclerc ayant reçu la consigne de rester derrière Hamilton dans les derniers tours. Pour le reste, la limite de 27 tours par train de pneus imposée par Pirelli a été respectée sans incident : tous les pilotes de tête se sont arrêtés deux fois.",
      },
      { type: "h2", text: "Trois abandons" },
      {
        type: "list",
        items: [
          "Arvid Lindblad (Racing Bulls) : sorti dans les graviers au premier tour alors qu'il était roue dans roue avec Liam Lawson, il a abandonné avec un fond plat endommagé.",
          "Lance Stroll (Aston Martin) : gêné par des douleurs au dos tout le week-end, il a perdu 20 secondes lors d'un arrêt au stand, puis l'équipe a retiré sa voiture. Les commissaires enquêtent après la course sur un possible relâchement dangereux au stand.",
          "Fernando Alonso (Aston Martin) : contraint à l'abandon au 37e tour par un problème de batterie.",
        ],
      },
      { type: "h2", text: "Le classement" },
      {
        type: "list",
        items: [
          "1. Kimi Antonelli (Mercedes)",
          "2. George Russell (Mercedes) : +31\"476",
          "3. Oscar Piastri (McLaren) : +33\"017",
          "4. Max Verstappen (Red Bull) : +34\"254",
          "5. Lando Norris (McLaren) : +39\"131",
          "6. Lewis Hamilton (Ferrari) : +57\"518",
          "7. Charles Leclerc (Ferrari) : +58\"001",
          "8. Isack Hadjar (Red Bull) : +59\"323",
          "9. Liam Lawson (Racing Bulls) : à 1 tour",
          "10. Gabriel Bortoleto (Audi) : à 1 tour",
        ],
      },
      {
        type: "standings",
        title: "Championnat pilotes après le GP du Qatar",
        rows: [
          { position: 1, name: "Kimi Antonelli", team: "Mercedes · champion", points: 427, color: "#27F4D2" },
          { position: 2, name: "Max Verstappen", team: "Red Bull · 2e place assurée", points: 316, color: "#3671C6", highlight: true },
          { position: 3, name: "George Russell", team: "Mercedes", points: 282, color: "#27F4D2" },
          { position: 4, name: "Lewis Hamilton", team: "Ferrari", points: 275, color: "#E8002D" },
          { position: 5, name: "Lando Norris", team: "McLaren", points: 274, color: "#FF8000" },
          { position: 6, name: "Charles Leclerc", team: "Ferrari", points: 256, color: "#E8002D" },
        ],
      },
      {
        type: "p",
        text:
          "Chez les constructeurs, Ferrari (531 points) s'assure la 2e place. Mais derrière, McLaren a refait tout son retard : avec 25 points contre 16 pour Red Bull, l'écurie de Woking revient à égalité parfaite, 456 points partout. Tout se jouera à Abou Dhabi, le 6 décembre, pour la dernière manche de la saison. Résultats et classements complets sont à retrouver sur F1 Actu.",
      },
    ],
  },
  {
    slug: "red-bull-mclaren-egalite-abou-dhabi",
    category: "Championnat",
    title: "456 partout : Red Bull et McLaren à égalité parfaite, tout se jouera à Abou Dhabi",
    lead:
      "Grâce à son podium et à sa 5e place au Qatar, McLaren a effacé ses 9 points de retard sur Red Bull. Les deux équipes abordent la dernière course de la saison à égalité stricte pour la 3e place des constructeurs. Chez les pilotes, la 3e place se joue aussi en moins de 10 points entre Russell, Hamilton et Norris.",
    cover: {
      src: "/articles/red-bull-mclaren-egalite-abou-dhabi.jpg",
      alt: "Une Red Bull et une McLaren en piste, l'une au-dessus de l'autre",
      credit:
        "Max Verstappen (Red Bull) et Oscar Piastri (McLaren) au GP d'Italie 2025 · Photos : Eustace Bagge / Wikimedia Commons, licence CC BY 4.0, recadrées et assemblées",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-29",
    tags: ["Championnat", "Red Bull", "McLaren", "Abou Dhabi", "Saison 2026"],
    related: {
      drivers: ["max-verstappen", "isack-hadjar", "lando-norris", "oscar-piastri", "george-russell", "lewis-hamilton"],
      teams: ["redbull", "mclaren", "mercedes", "ferrari"],
      circuits: ["yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "Après Las Vegas, Red Bull ne comptait plus que 9 points d'avance. Ce soir à Losail, McLaren a fini le travail : Oscar Piastri 3e et Lando Norris 5e ont rapporté 25 points, contre 16 pour Red Bull (Verstappen 4e, Hadjar 8e). Résultat : 456 points chacun à une course de la fin.",
      },
      {
        type: "keyFigures",
        title: "Avant la finale",
        items: [
          { value: "456", label: "points pour Red Bull comme pour McLaren" },
          { value: "43", label: "points maximum par équipe à Abou Dhabi" },
          { value: "4 – 3", label: "victoires cette saison : avantage Red Bull" },
          { value: "8", label: "points entre Russell (3e) et Norris (5e) chez les pilotes" },
        ],
      },
      { type: "h2", text: "La règle est simple : le meilleur gagne" },
      {
        type: "p",
        text:
          "Pas de calcul compliqué : l'équipe qui marquera le plus de points à Abou Dhabi terminera 3e du championnat constructeurs. En cas de nouvelle égalité, c'est le nombre de victoires dans la saison qui départage. Red Bull en compte quatre, toutes signées Verstappen, contre trois pour McLaren. Pour passer devant, McLaren doit donc marquer strictement plus de points que sa rivale, ou gagner la course pour revenir à égalité de victoires.",
      },
      {
        type: "standings",
        title: "Championnat constructeurs après le GP du Qatar",
        gapFrom: "previous",
        rows: [
          { position: 1, name: "Mercedes", team: "Champion", points: 709, color: "#27F4D2" },
          { position: 2, name: "Ferrari", team: "2e place assurée", points: 531, color: "#E8002D" },
          { position: 3, name: "Red Bull Racing", team: "4 victoires", points: 456, color: "#3671C6", highlight: true },
          { position: 4, name: "McLaren", team: "3 victoires", points: 456, color: "#FF8000", highlight: true },
        ],
      },
      { type: "h2", text: "Un pilote contre deux" },
      {
        type: "p",
        text:
          "Les deux équipes n'ont pas construit leur total de la même façon. Chez Red Bull, Max Verstappen a inscrit 316 des 456 points, soit près de 70 %. Isack Hadjar n'en compte que 140. McLaren, à l'inverse, s'appuie sur deux pilotes capables de marquer gros : 274 points pour Norris, 182 pour Piastri.",
      },
      {
        type: "p",
        text:
          "C'est tout l'enjeu d'Abou Dhabi. Une victoire de Verstappen rapporte 25 points, un double podium de McLaren derrière lui en rapporte 33. Dans ce scénario, Red Bull ne garderait la 3e place que si Hadjar termine 6e ou mieux. Une course difficile pour le second pilote pourrait donc tout faire basculer. Et la dynamique est du côté de McLaren : sur les deux dernières courses, l'équipe a marqué 58 points contre 41 pour Red Bull.",
      },
      {
        type: "quote",
        text:
          "Avec deux voitures capables de jouer le podium, McLaren a l'avantage du nombre. Avec Verstappen, Red Bull a l'avantage du talent. À Abou Dhabi, il n'y aura pas de deuxième chance.",
      },
      { type: "h2", text: "Yas Marina, un terrain connu" },
      {
        type: "p",
        text:
          "Le circuit de Yas Marina réussit bien à Verstappen, vainqueur à Abou Dhabi en 2021, 2022, 2023 et 2025. Norris s'y est imposé en 2024. Mais cette saison, avec les nouvelles voitures et les nouveaux moteurs, l'histoire récente compte moins que la forme du moment.",
      },
      { type: "h2", text: "Chez les pilotes, la 3e place aussi en jeu" },
      {
        type: "p",
        text:
          "Antonelli est champion, Verstappen vice-champion. Mais la dernière marche du podium du championnat reste à attribuer. George Russell la tient avec 282 points, devant Lewis Hamilton (275) et Lando Norris (274). Charles Leclerc (256) ne peut plus les rejoindre.",
      },
      {
        type: "list",
        items: [
          "Russell doit simplement rester devant ses deux rivaux à l'arrivée pour garder sa 3e place, ou limiter les dégâts s'il finit derrière eux.",
          "Hamilton, à 7 points, doit terminer devant Russell avec un écart suffisant : une victoire avec Russell 3e ou plus loin suffirait, par exemple.",
          "Norris, à 8 points, est dans la même situation, avec en plus un point de retard sur Hamilton.",
          "Avec 25 points maximum par pilote, un abandon de Russell rouvrirait complètement la lutte.",
        ],
      },
      {
        type: "p",
        text:
          "Rendez-vous le dimanche 6 décembre, à 14h00 (heure française), pour le dernier Grand Prix de la saison 2026. Classements, horaires et programme TV sont à retrouver sur F1 Actu.",
      },
    ],
  },
  {
    slug: "gp-qatar-2026-cles-de-la-course",
    category: "Avant-course",
    title: "GP du Qatar : les 5 clés d'une course sous haute tension",
    lead:
      "Première ligne Mercedes, Verstappen 6e, pneus à surveiller et place de vice-champion en jeu : l'avant-dernière manche de la saison promet. Grille, stratégie, scénarios et horaires : voici tout ce qu'il faut savoir avant le départ, à 17h00.",
    cover: {
      src: "/articles/gp-qatar-2026-avant-course-photo.jpg",
      alt: "George Russell au volant de sa Mercedes lors des qualifications du Grand Prix d'Italie 2025",
      credit: "George Russell (Mercedes) au GP d'Italie 2025 · Photo : Eustace Bagge / Wikimedia Commons, licence CC BY 4.0, recadrée",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-29",
    tags: ["GP du Qatar", "Avant-course", "Stratégie", "Pirelli", "Max Verstappen", "George Russell", "Saison 2026"],
    related: {
      drivers: [
        "george-russell", "kimi-antonelli", "lando-norris", "oscar-piastri", "isack-hadjar", "max-verstappen",
        "charles-leclerc", "lewis-hamilton",
      ],
      teams: ["mercedes", "mclaren", "redbull", "ferrari", "haas"],
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Le titre pilotes est attribué depuis Mexico, celui des constructeurs aussi. Mais le Grand Prix du Qatar, 22e et avant-dernière manche de la saison, a tout d'une course décisive. Derrière Kimi Antonelli, la place de vice-champion se joue entre quatre pilotes, Red Bull et McLaren se battent pour la 3e place chez les constructeurs, et les pneus pourraient faire basculer la soirée.",
      },
      {
        type: "keyFigures",
        title: "Avant le départ",
        items: [
          { value: "57", label: "tours au programme" },
          { value: "27", label: "tours maximum par train de pneus" },
          { value: "2", label: "arrêts au stand obligatoires au minimum" },
          { value: "17h00", label: "heure du départ (heure française)" },
        ],
      },
      { type: "h2", text: "1. Une première ligne Mercedes, un départ à hauts risques" },
      {
        type: "p",
        text:
          "George Russell s'élance de la pole position, devant Kimi Antonelli. Les deux pilotes Mercedes ont dominé tout le week-end, mais leur relation sera à surveiller au premier virage : Antonelli, le plus rapide des trois séances d'essais libres, n'a pas apprécié la stratégie de son équipe en qualifications. Derrière eux, les McLaren de Lando Norris et Oscar Piastri partent en deuxième ligne, prêtes à profiter du moindre accrochage.",
      },
      {
        type: "list",
        items: [
          "1re ligne : George Russell (Mercedes), Kimi Antonelli (Mercedes)",
          "2e ligne : Lando Norris (McLaren), Oscar Piastri (McLaren)",
          "3e ligne : Isack Hadjar (Red Bull), Max Verstappen (Red Bull)",
          "4e ligne : Charles Leclerc (Ferrari), Arvid Lindblad (Racing Bulls)",
          "5e ligne : Lewis Hamilton (Ferrari), Liam Lawson (Racing Bulls)",
        ],
      },
      {
        type: "p",
        text:
          "Seul changement après les qualifications : Rafael Câmara (Haas) a écopé d'une pénalité de trois places pour avoir gêné Gabriel Bortoleto et partira 18e. Nico Hülkenberg, Carlos Sainz et Alexander Albon gagnent chacun une place.",
      },
      { type: "h2", text: "2. Les pneus, l'inconnue numéro un" },
      {
        type: "p",
        text:
          "Pirelli a maintenu sa limite de 27 tours par train de pneus, malgré une usure plus forte que prévu en essais : des zones du pneu étaient déjà usées à 100 % après 15 tours. Sur 57 tours, au moins deux arrêts sont donc obligatoires. Selon les simulations de Pirelli, la stratégie idéale consiste en trois relais égaux de 19 tours, car au-delà les pneus perdent environ deux dixièmes par tour.",
      },
      {
        type: "p",
        text:
          "Attention aussi aux tours effectués en qualifications : ils comptent dans le total de chaque train. Les équipes qui ont beaucoup roulé samedi auront moins de marge pour allonger leurs relais.",
      },
      { type: "h2", text: "3. La voiture de sécurité, le joker qui peut tout changer" },
      {
        type: "p",
        text:
          "À Losail, un passage par les stands coûte environ 26,5 secondes. Une voiture de sécurité, qui permet de s'arrêter en perdant beaucoup moins de temps, peut donc renverser la course. Si elle intervient tôt, les équipes devraient s'arrêter immédiatement, puis encore deux fois. L'an dernier, McLaren avait été la seule équipe à rester en piste sous la voiture de sécurité du 7e tour, et l'avait payé cher. Personne ne voudra refaire la même erreur.",
      },
      { type: "h2", text: "4. Verstappen et la 2e place du championnat" },
      {
        type: "p",
        text:
          "Parti 6e, Max Verstappen n'a pas la position idéale pour verrouiller la place de vice-champion. Il compte 37 points d'avance sur Lewis Hamilton et 40 sur George Russell et Lando Norris. Pour être assuré de la 2e place dès ce soir, il doit quitter Losail avec plus de 25 points d'avance sur chacun d'eux.",
      },
      {
        type: "standings",
        title: "Championnat pilotes — la course au 2e rang",
        rows: [
          { position: 2, name: "Max Verstappen", team: "Red Bull · part 6e", points: 304, color: "#3671C6", highlight: true },
          { position: 3, name: "Lewis Hamilton", team: "Ferrari · part 9e", points: 267, color: "#E8002D" },
          { position: 4, name: "George Russell", team: "Mercedes · pole position", points: 264, color: "#27F4D2" },
          { position: 5, name: "Lando Norris", team: "McLaren · part 3e", points: 264, color: "#FF8000" },
        ],
        note: "Écarts calculés par rapport à Max Verstappen. Kimi Antonelli (402 pts), déjà champion, n'est pas représenté.",
      },
      {
        type: "list",
        items: [
          "Russell ou Norris doivent marquer au moins 15 points de plus que Verstappen pour rester en course jusqu'à Abou Dhabi.",
          "Hamilton doit en marquer au moins 12 de plus.",
          "Si Russell (ou Norris) gagne, Verstappen doit finir au moins 4e pour être sacré vice-champion dès ce soir.",
          "Avantage Verstappen : il s'est imposé à Losail en 2023, 2024 et 2025.",
        ],
      },
      { type: "h2", text: "5. Les batailles des constructeurs" },
      {
        type: "p",
        text:
          "Mercedes est déjà championne, mais deux duels restent ouverts. Red Bull (440 points) ne compte que 9 points d'avance sur McLaren (431) pour la 3e place. Avec ses deux voitures en deuxième ligne, devant les deux Red Bull, McLaren a une vraie occasion de passer devant dès ce soir. Plus haut, Ferrari (517 points) garde 77 longueurs d'avance sur Red Bull pour la 2e place. La Scuderia sécurise cette position si elle ne concède pas 34 points ou plus aujourd'hui. Mais ses pilotes partent 7e et 9e, après une semaine marquée par les tensions internes.",
      },
      { type: "h2", text: "Les horaires" },
      {
        type: "list",
        items: [
          "Départ de la course : 17h00 (heure française), 19h00 à Doha.",
          "Distance : 57 tours du circuit de Losail (5,419 km), soit environ 309 km.",
          "Une course de nuit, sous les projecteurs.",
        ],
      },
      {
        type: "p",
        text:
          "Résultats, classements mis à jour et programme TV sont à retrouver en direct sur F1 Actu tout au long de la course.",
      },
    ],
  },
  {
    slug: "gp-qatar-2026-qualifications-pole-russell",
    category: "Qualifications",
    title: "GP du Qatar : Russell en pole devant Antonelli, Verstappen 6e, la lutte pour la 2e place relancée",
    lead:
      "George Russell a signé la pole position du Grand Prix du Qatar en 1'21\"695, devant Kimi Antonelli : la première ligne est 100 % Mercedes. Max Verstappen ne partira que 6e, ce qui laisse une ouverture à ses poursuivants dans la course à la place de vice-champion.",
    cover: {
      src: "/articles/gp-qatar-2026-qualifications.jpg",
      alt: "George Russell et Kimi Antonelli en combinaison Mercedes devant le tracé du circuit de Losail",
      credit: "Visuel F1 Actu",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-29",
    tags: ["GP du Qatar", "Qualifications", "Pole position", "George Russell", "Kimi Antonelli", "Max Verstappen", "Saison 2026"],
    related: {
      drivers: [
        "george-russell", "kimi-antonelli", "lando-norris", "oscar-piastri", "isack-hadjar", "max-verstappen",
        "charles-leclerc", "lewis-hamilton", "arvid-lindblad", "liam-lawson",
      ],
      teams: ["mercedes", "mclaren", "redbull", "ferrari", "rb"],
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Le plus rapide en Q1, le plus rapide en Q2… et le plus rapide quand ça comptait. George Russell a dominé les qualifications du Grand Prix du Qatar de bout en bout. Dès son premier tour lancé en Q3, il a posé un 1'21\"695 que personne n'a pu battre. C'est sa sixième pole position de la saison.",
      },
      {
        type: "keyFigures",
        title: "Les qualifications en chiffres",
        items: [
          { value: "1'21\"695", label: "temps de la pole, signé George Russell" },
          { value: "0\"128", label: "d'avance sur Kimi Antonelli, 2e" },
          { value: "0\"637", label: "d'écart entre Russell et Verstappen, 6e" },
          { value: "6", label: "poles cette saison pour Russell" },
        ],
      },
      { type: "h2", text: "Une première ligne Mercedes, Antonelli agacé" },
      {
        type: "p",
        text:
          "Kimi Antonelli, qui avait dominé les trois séances d'essais libres, part 2e à 128 millièmes de son équipier. Dans leur dernière tentative, aucun des deux pilotes Mercedes n'a amélioré son temps. Le champion du monde n'a pas caché son agacement à la radio, mécontent de l'ordre de sortie choisi par son équipe : « Pourquoi vous m'avez envoyé en premier ? »",
      },
      {
        type: "p",
        text:
          "Derrière, les McLaren se sont réveillées au bon moment. Oscar Piastri s'est d'abord emparé de la 3e place dans les dernières secondes, avant que Lando Norris ne la lui reprenne. Les deux voitures orange occuperont la deuxième ligne.",
      },
      { type: "h2", text: "La grille de départ" },
      {
        type: "list",
        items: [
          "1. George Russell (Mercedes) : 1'21\"695",
          "2. Kimi Antonelli (Mercedes) : 1'21\"823",
          "3. Lando Norris (McLaren) : 1'22\"175",
          "4. Oscar Piastri (McLaren) : 1'22\"245",
          "5. Isack Hadjar (Red Bull) : 1'22\"291",
          "6. Max Verstappen (Red Bull) : 1'22\"332",
          "7. Charles Leclerc (Ferrari) : 1'22\"955",
          "8. Arvid Lindblad (Racing Bulls) : 1'23\"032",
          "9. Lewis Hamilton (Ferrari) : 1'23\"108",
          "10. Liam Lawson (Racing Bulls) : 1'23\"134",
        ],
      },
      {
        type: "p",
        text:
          "Suivent, éliminés en Q2 : Oliver Bearman (11e), Pierre Gasly (12e), Gabriel Bortoleto (13e), Franco Colapinto (14e), Rafael Câmara (15e) et Nico Hülkenberg (16e). Puis, éliminés en Q1 : Carlos Sainz (17e), Alexander Albon (18e), Fernando Alonso (19e), Lance Stroll (20e), Valtteri Bottas (21e) et Sergio Pérez (22e). Mise à jour : Rafael Câmara a reçu une pénalité de trois places sur la grille pour avoir gêné Gabriel Bortoleto en Q2. Il s'élancera 18e, et Hülkenberg, Sainz et Albon gagnent chacun une place. Sergio Pérez purge une pénalité de cinq places héritée de Las Vegas, sans effet puisqu'il partait déjà dernier.",
      },
      { type: "h2", text: "Verstappen 6e, la 2e place du championnat se complique" },
      {
        type: "p",
        text:
          "C'est le résultat le plus lourd de conséquences. Max Verstappen, battu par son équipier Isack Hadjar, s'élancera 6e. Or il comptait profiter de ce week-end pour verrouiller la place de vice-champion. Il compte 37 points d'avance sur Lewis Hamilton, et 40 sur George Russell et Lando Norris, à égalité.",
      },
      {
        type: "standings",
        title: "Championnat pilotes — la course au 2e rang (avant la course)",
        rows: [
          { position: 2, name: "Max Verstappen", team: "Red Bull · part 6e", points: 304, color: "#3671C6", highlight: true },
          { position: 3, name: "Lewis Hamilton", team: "Ferrari · part 9e", points: 267, color: "#E8002D" },
          { position: 4, name: "George Russell", team: "Mercedes · pole position", points: 264, color: "#27F4D2" },
          { position: 5, name: "Lando Norris", team: "McLaren · part 3e", points: 264, color: "#FF8000" },
        ],
        note: "Écarts calculés par rapport à Max Verstappen. Kimi Antonelli (402 pts), déjà champion, n'est pas représenté.",
      },
      {
        type: "p",
        text:
          "Pour s'assurer la 2e place dès dimanche soir, Verstappen doit repartir de Losail avec plus de 25 points d'avance sur chacun de ses poursuivants. À l'inverse, Russell et Norris restent en course pour Abou Dhabi s'ils marquent au moins 15 points de plus que lui, et Hamilton au moins 12. Avec Russell en pole et Norris en deuxième ligne, le scénario est loin d'être improbable : une victoire de Russell avec Verstappen 6e (8 points) suffirait à prolonger le suspense.",
      },
      { type: "h2", text: "Ferrari encore loin" },
      {
        type: "p",
        text:
          "Dans une semaine agitée en coulisses, Ferrari n'a pas trouvé de réconfort sur la piste. Leclerc (7e) et Hamilton (9e) concèdent plus d'une seconde à la pole et partiront derrière les Mercedes, les McLaren et les Red Bull. Pour Hamilton, 3e du championnat, ce résultat complique la défense de sa place face à Russell et Norris, partis bien devant lui.",
      },
      {
        type: "p",
        text:
          "Avec la limite de 27 tours par train de pneus imposée par Pirelli, au moins deux arrêts au stand seront obligatoires. La stratégie et une éventuelle voiture de sécurité pourraient donc rebattre les cartes. Départ de la course dimanche à 17h00 (heure française), à suivre en direct sur F1 Actu.",
      },
    ],
  },
  {
    slug: "gp-qatar-2026-qualifications-q2",
    category: "Qualifications",
    title: "GP du Qatar, Q2 : Russell encore devant, Hadjar s'invite entre les Mercedes",
    lead:
      "George Russell a de nouveau signé le meilleur temps en Q2, en 1'22\"079. Mais la surprise est venue d'Isack Hadjar, 2e et intercalé entre les deux Mercedes. Les Alpine, les Audi et les Haas sont éliminées avant la Q3.",
    cover: {
      src: "/articles/gp-qatar-2026-q2.jpg",
      alt: "Isack Hadjar en combinaison Red Bull devant le tracé du circuit de Losail",
      credit: "Visuel F1 Actu",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-28",
    tags: ["GP du Qatar", "Qualifications", "Isack Hadjar", "George Russell", "Red Bull", "Saison 2026"],
    related: {
      drivers: [
        "george-russell", "isack-hadjar", "kimi-antonelli", "max-verstappen", "liam-lawson", "arvid-lindblad",
        "oliver-bearman", "pierre-gasly", "gabriel-bortoleto", "franco-colapinto", "nico-hulkenberg",
      ],
      teams: ["mercedes", "redbull", "rb", "alpine", "audi", "haas"],
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Deuxième séance, même leader. George Russell a encore amélioré en Q2 avec un tour en 1'22\"079, près d'une demi-seconde plus rapide que son temps de Q1. Derrière lui en revanche, la hiérarchie a bougé : Isack Hadjar a brisé la série de doublés Mercedes en s'emparant de la 2e place, devant Kimi Antonelli.",
      },
      {
        type: "keyFigures",
        title: "La Q2 en chiffres",
        items: [
          { value: "1'22\"079", label: "meilleur temps, signé George Russell" },
          { value: "0\"265", label: "d'écart entre Russell et Hadjar, 2e" },
          { value: "1'23\"127", label: "temps de Lawson, 10e et dernier qualifié pour la Q3" },
          { value: "0\"240", label: "d'avance de Lawson sur Bearman, 11e" },
        ],
      },
      { type: "h2", text: "Hadjar casse la série Mercedes" },
      {
        type: "p",
        text:
          "Jusqu'ici, Mercedes avait occupé les deux premières places de toutes les séances du week-end. Hadjar y a mis fin dès son premier tour lancé en Q2, en 1'22\"344. Le Français devance Antonelli de 29 millièmes et son équipier Max Verstappen, 4e, de 91 millièmes. Antonelli, déjà assuré de sa place en Q3, est ressorti en fin de séance pour un simple tour de reconnaissance.",
      },
      {
        type: "list",
        items: [
          "1. George Russell (Mercedes) : 1'22\"079",
          "2. Isack Hadjar (Red Bull) : 1'22\"344",
          "3. Kimi Antonelli (Mercedes) : 1'22\"373",
          "4. Max Verstappen (Red Bull) : 1'22\"435",
          "5. Lando Norris (McLaren) : 1'22\"540",
          "6. Oscar Piastri (McLaren) : 1'22\"615",
          "7. Charles Leclerc (Ferrari) : 1'23\"005",
          "8. Arvid Lindblad (Racing Bulls) : 1'23\"071",
          "9. Lewis Hamilton (Ferrari) : 1'23\"118",
          "10. Liam Lawson (Racing Bulls) : 1'23\"127",
        ],
      },
      {
        type: "p",
        text:
          "Un trio se détache : Mercedes, Red Bull et McLaren occupent les six premières places, à moins de six dixièmes. Ferrari est plus loin : Leclerc (7e) et Hamilton (9e) passent en Q3, mais à presque une seconde de Russell. Racing Bulls place ses deux voitures en Q3, Lindblad en améliorant dans son dernier tour, Lawson grâce à son premier temps, que personne n'est parvenu à battre.",
      },
      { type: "h2", text: "Alpine, Audi et Haas restent à quai" },
      {
        type: "p",
        text:
          "Les six éliminés étaient déjà dans la zone rouge après les premiers tours lancés, et aucun n'en est sorti. Oliver Bearman a gagné une place sous le drapeau à damier pour finir 11e, à 240 millièmes de la Q3.",
      },
      {
        type: "list",
        items: [
          "11. Oliver Bearman (Haas) : 1'23\"367",
          "12. Pierre Gasly (Alpine) : 1'23\"568",
          "13. Gabriel Bortoleto (Audi) : 1'23\"654",
          "14. Franco Colapinto (Alpine) : 1'23\"659",
          "15. Rafael Câmara (Haas) : 1'23\"863",
          "16. Nico Hülkenberg (Audi) : 1'23\"899",
        ],
      },
      {
        type: "p",
        text:
          "Chez Alpine, la soirée pourrait encore se compliquer : Gasly et Colapinto font l'objet d'une enquête des commissaires pour ne pas avoir respecté le temps maximal sur leur tour de retour au stand. La décision n'était pas encore connue à l'issue de la Q2.",
      },
      { type: "h2", text: "Place à la Q3" },
      {
        type: "p",
        text:
          "Les dix qualifiés se disputent maintenant la pole position. Russell part favori, mais Hadjar et Red Bull ont montré qu'ils pouvaient bousculer Mercedes. Pour Verstappen, qui défend sa 2e place au championnat face notamment à Russell, la position sur la grille sera décisive avant la course de demain, à 17h00 (heure française). Le résultat de la Q3 et la grille de départ sont à suivre en direct sur F1 Actu.",
      },
    ],
  },
  {
    slug: "gp-qatar-2026-qualifications-q1",
    category: "Qualifications",
    title: "GP du Qatar, Q1 : Russell devant Antonelli, Williams, Aston Martin et Cadillac éliminées",
    lead:
      "Mercedes a frappé fort d'entrée à Losail : George Russell signe le meilleur temps de la Q1 devant Kimi Antonelli, Max Verstappen et Isack Hadjar. En bas de tableau, Williams, Aston Martin et Cadillac perdent leurs deux voitures dès la première séance.",
    cover: {
      src: "/articles/gp-qatar-2026-q1.jpg",
      alt: "George Russell en combinaison Mercedes devant le tracé du circuit de Losail",
      credit: "Visuel F1 Actu",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-28",
    tags: ["GP du Qatar", "Qualifications", "George Russell", "Mercedes", "Saison 2026"],
    related: {
      drivers: [
        "george-russell", "kimi-antonelli", "max-verstappen", "isack-hadjar", "lewis-hamilton", "charles-leclerc",
        "franco-colapinto", "carlos-sainz", "alexander-albon", "fernando-alonso", "lance-stroll", "valtteri-bottas", "sergio-perez",
      ],
      teams: ["mercedes", "redbull", "williams", "aston-martin", "cadillac"],
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Antonelli avait dominé les trois séances d'essais libres, mais c'est son équipier qui a tiré le premier en qualifications. En 1'22\"557, George Russell s'empare du meilleur temps de la Q1, avec 151 millièmes d'avance sur le champion du monde. Mercedes confirme son statut de favorite à Losail.",
      },
      {
        type: "keyFigures",
        title: "La Q1 en chiffres",
        items: [
          { value: "1'22\"557", label: "meilleur temps, signé George Russell" },
          { value: "0\"276", label: "d'écart entre Russell et Verstappen, 3e" },
          { value: "1'24\"274", label: "temps de la 16e place, dernière qualificative" },
          { value: "0\"096", label: "seulement entre Colapinto (16e) et Sainz (17e)" },
        ],
      },
      { type: "h2", text: "Mercedes et Red Bull aux avant-postes" },
      {
        type: "p",
        text:
          "Derrière le duo Mercedes, Red Bull place ses deux voitures dans le top 4 : Max Verstappen (1'22\"833) devance Isack Hadjar de 25 millièmes. Les McLaren de Lando Norris et Oscar Piastri suivent, à plus de quatre dixièmes. Comme les deux Ferrari, ces quatre pilotes ont jugé leur temps suffisant et ne sont pas ressortis en fin de séance, préservant des pneus précieux sur un week-end où chaque tour compte.",
      },
      {
        type: "list",
        items: [
          "1. George Russell (Mercedes) : 1'22\"557",
          "2. Kimi Antonelli (Mercedes) : 1'22\"708",
          "3. Max Verstappen (Red Bull) : 1'22\"833",
          "4. Isack Hadjar (Red Bull) : 1'22\"858",
          "5. Lando Norris (McLaren) : 1'22\"993",
          "6. Oscar Piastri (McLaren) : 1'23\"165",
          "7. Charles Leclerc (Ferrari) : 1'23\"369",
          "8. Arvid Lindblad (Racing Bulls) : 1'23\"438",
          "9. Lewis Hamilton (Ferrari) : 1'23\"550",
          "10. Pierre Gasly (Alpine) : 1'23\"675",
        ],
      },
      {
        type: "p",
        text:
          "Pour Verstappen, qui veut verrouiller la 2e place du championnat, le signal est mitigé. Il reste le plus rapide des non-Mercedes, mais Russell, l'un de ses poursuivants au classement, a été le plus rapide de tous. Chez Ferrari, Leclerc (7e) et Hamilton (9e) passent sans encombre, mais à huit dixièmes et à une seconde du meilleur temps.",
      },
      { type: "h2", text: "Trois équipes perdent leurs deux voitures" },
      {
        type: "p",
        text:
          "En fin de séance, alors qu'on attendait une forte évolution de la piste, les chronos ont peu progressé. Ceux qui comptaient sur leur dernier tour pour s'extraire de la zone rouge en ont fait les frais. Franco Colapinto (Alpine) sauve sa place en 16e position pour 96 millièmes seulement, au détriment de Carlos Sainz.",
      },
      {
        type: "list",
        items: [
          "17. Carlos Sainz (Williams) : 1'24\"370",
          "18. Alexander Albon (Williams) : 1'24\"552",
          "19. Fernando Alonso (Aston Martin) : 1'24\"710",
          "20. Lance Stroll (Aston Martin) : 1'25\"250",
          "21. Valtteri Bottas (Cadillac) : 1'25\"363",
          "22. Sergio Pérez (Cadillac) : 1'25\"799",
        ],
      },
      {
        type: "p",
        text:
          "Williams, Aston Martin et Cadillac occupent donc les trois dernières lignes de la grille. Rien de surprenant pour Aston Martin et Cadillac, en difficulté toute la saison. Pour Williams, c'est un coup dur : Sainz a manqué la Q2 de moins d'un dixième.",
      },
      { type: "h2", text: "Place à la Q2" },
      {
        type: "p",
        text:
          "Les seize pilotes qualifiés se disputent maintenant les dix places pour la Q3, où se jouera la pole position. Sur une piste où l'usure des pneus inquiète Pirelli, la gestion des trains de pneus durant les qualifications pèsera aussi sur la course de demain, à 17h00 (heure française). Résultats de la Q2, de la Q3 et grille de départ sont à suivre en direct sur F1 Actu.",
      },
    ],
  },
  {
    slug: "pirelli-qatar-usure-pneus-alerte",
    category: "Technique",
    title: "Pneus usés à 100 % en 15 tours : l'alerte Pirelli qui peut tout changer dimanche au Qatar",
    lead:
      "Les essais libres de Losail ont réservé une mauvaise surprise à Pirelli : des pneus déjà usés à 100 % par endroits après seulement 15 tours. La limite de 27 tours par train de pneus pourrait être revue avant la course, et la stratégie de dimanche s'annonce plus ouverte que jamais.",
    cover: {
      src: "/articles/pirelli-qatar-usure-pneus.jpg",
      alt: "Trois pneus de Formule 1 à bandes blanche, rouge et jaune devant le tracé du circuit de Losail",
      credit: "Visuel F1 Actu",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-28",
    tags: ["GP du Qatar", "Pirelli", "Pneus", "Stratégie", "Saison 2026"],
    related: {
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Losail a encore frappé. Comme presque chaque année depuis son arrivée au calendrier, le circuit qatari met les pneus à rude épreuve. Après les essais libres de vendredi, Simone Berra, l'ingénieur en chef de Pirelli, n'a pas caché sa surprise : l'usure est plus forte que prévu, et certains pneus ont atteint leurs limites bien avant la fin d'un relais normal.",
      },
      {
        type: "quote",
        text:
          "Nous avons deux zones de forte usure, et nous avons déjà vu des cas d'usure à 100 % pendant les roulages avec beaucoup d'essence, après 15 tours.",
        author: "Simone Berra, ingénieur en chef de Pirelli",
      },
      {
        type: "keyFigures",
        title: "Les pneus au Qatar",
        items: [
          { value: "27", label: "tours maximum par train de pneus" },
          { value: "57", label: "tours de course dimanche" },
          { value: "2", label: "arrêts au stand obligatoires au minimum" },
          { value: "29 psi", label: "pression minimale à l'avant, record de la saison" },
        ],
      },
      { type: "h2", text: "Ce que signifie « 100 % d'usure »" },
      {
        type: "p",
        text:
          "Attention aux raccourcis : cela ne veut pas dire que les pneus entiers étaient détruits. L'usure atteint 100 % à des endroits précis : l'épaule intérieure et l'extrême bord extérieur de la bande de roulement, là où les longues courbes rapides de Losail concentrent les efforts. Dans ces zones, il ne reste alors plus de gomme à user.",
      },
      {
        type: "p",
        text:
          "S'y ajoute le graining, ces petits rouleaux de gomme qui se forment en surface et dégradent l'adhérence. Il touche les trois mélanges apportés par Pirelli : le C1 (dur), le C2 (medium) et le C3 (tendre), soit la gamme la plus dure du manufacturier. Le C1 résiste un peu mieux, mais le C2 et le C3 souffrent d'un graining modéré à fort, ce qui accélère encore l'usure.",
      },
      { type: "h2", text: "La limite de 27 tours sur la sellette" },
      {
        type: "p",
        text:
          "Pour 2026, Pirelli avait fixé à 27 tours la durée maximale d'utilisation de chaque train de pneus, contre 25 l'an dernier. Le manufacturier justifiait cette hausse par des voitures moins lourdes en appui et une structure de pneu renforcée. Le compteur est cumulatif sur tout le week-end : les tours faits en essais et en qualifications comptent, tout comme ceux effectués derrière la voiture de sécurité. Seuls les tours de mise en grille, le tour de formation et le tour de retour après le drapeau à damier sont exclus.",
      },
      {
        type: "p",
        text:
          "Après les constats de vendredi, Pirelli analyse en laboratoire les trains utilisés en essais. Le verdict dépendra de l'intégrité de la structure : « Si nous ne constatons aucun problème d'intégrité, nous garderons les 27 tours », a expliqué Simone Berra. Dans le cas contraire, la limite pourrait être abaissée, ou les pressions minimales relevées.",
      },
      {
        type: "p",
        text:
          "Cette seconde option ne l'enchante pas : avec 29 psi à l'avant, les pressions sont déjà les plus élevées de la saison. Les augmenter encore concentrerait l'usure sur une zone plus étroite du pneu. Des coupures causées par les graviers lors des sorties de piste ont aussi été relevées en profondeur dans la structure, un autre point surveillé de près.",
      },
      { type: "h2", text: "19, 19, 19 : la stratégie idéale selon Pirelli" },
      {
        type: "p",
        text:
          "Avec 57 tours à couvrir et 27 tours maximum par train, au moins deux arrêts sont obligatoires. Mais selon les simulations de Pirelli, l'idéal n'est pas de pousser chaque relais jusqu'à la limite : au-delà d'un certain point, les pneus perdent environ deux dixièmes par tour. La stratégie optimale serait donc trois relais égaux de 19 tours.",
      },
      {
        type: "list",
        items: [
          "Les qualifications comptent : chaque tour fait samedi sur un train réutilisé dimanche réduit d'autant sa durée de vie en course.",
          "Une voiture de sécurité peut tout bouleverser. Sortie tôt, elle pousserait les équipes à s'arrêter dans la foulée, puis encore deux fois : « Un arrêt pour la voiture de sécurité et deux plus tard, au lieu d'un seul », résume Simone Berra.",
          "Le passage par les stands coûte cher à Losail, environ 26,5 secondes : un arrêt mal placé peut ruiner une course.",
          "L'an dernier, McLaren avait été la seule équipe à ne pas s'arrêter sous la voiture de sécurité du 7e tour. Un choix qui lui avait coûté très cher.",
        ],
      },
      { type: "h2", text: "Losail, un casse-tête récurrent" },
      {
        type: "p",
        text:
          "Le circuit n'en est pas à son premier épisode. En 2021, pour la première édition, plusieurs crevaisons avaient marqué la course. En 2023, les vibreurs agressifs entaillaient les flancs : Pirelli avait imposé une limite de 18 tours, et la course s'était jouée sur trois arrêts. Les vibreurs ont depuis été adoucis. Sans limite en 2024, l'usure avait de nouveau dépassé le seuil de confort de Pirelli, d'où le retour d'une limite à 25 tours en 2025, puis 27 cette année.",
      },
      {
        type: "p",
        text:
          "Pour un championnat dont les dernières batailles se jouent à quelques points, cette incertitude tombe mal ou à pic, selon le point de vue. Une décision de Pirelli est attendue avant la course, dimanche à 17h00 (heure française). Suivez toutes les infos du Grand Prix du Qatar en direct sur F1 Actu.",
      },
    ],
  },
  {
    slug: "fia-gel-moteurs-2028-retour-v8-2030",
    category: "Règlement",
    title: "Gel des moteurs en 2028, retour du V8 en 2030 : la FIA fixe le calendrier",
    lead:
      "La FIA a dévoilé les grandes étapes de la transition vers les moteurs V8 attendus en 2030. Le développement des V6 hybrides actuels sera gelé à la mi-2028, et les essais au banc des futurs V8 seront strictement encadrés. Le cadre final doit encore être validé en décembre.",
    cover: {
      src: "/articles/fia-gel-moteurs-v8-2030.jpg",
      alt: "Schéma technique d'un moteur en V, façon plan d'ingénieur",
      credit: "Visuel F1 Actu",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-28",
    tags: ["FIA", "Moteurs", "V8", "Règlement 2030", "Honda", "Mercedes"],
    related: {
      teams: ["mercedes", "ferrari", "redbull", "audi", "aston-martin", "cadillac", "mclaren", "williams", "alpine"],
    },
    body: [
      {
        type: "p",
        text:
          "La Formule 1 n'a pas fini sa première saison avec les nouveaux V6 hybrides qu'elle prépare déjà la suivante. Lors du week-end de Las Vegas, la FIA a annoncé un accord de principe unanime des motoristes pour le retour des V8 en 2030. Cette semaine, Nikolas Tombazis, son directeur des monoplaces, a précisé dans un entretien à Motorsport.com comment la transition sera organisée.",
      },
      {
        type: "keyFigures",
        title: "Les dates clés",
        items: [
          { value: "1er oct. 2027", label: "premiers essais au banc sur un monocylindre V8" },
          { value: "Mi-2028", label: "gel du développement des V6 actuels" },
          { value: "1er juil. 2028", label: "premiers essais du V8 complet au banc" },
          { value: "2030", label: "arrivée des V8 en course" },
        ],
      },
      { type: "h2", text: "Un gel à la mi-2028" },
      {
        type: "p",
        text:
          "Première décision : le développement des moteurs actuels s'arrêtera en cours de saison 2028. Selon Motorsport.com, le gel interviendrait à partir de la 13e manche du championnat, soit autour du 1er juillet. Après cette date, les motoristes ne pourront plus apporter que des évolutions de fiabilité, sans gain de performance.",
      },
      {
        type: "quote",
        text:
          "Nous voulons geler la génération actuelle de moteurs à partir d'un certain point. Ce sera à la mi-2028.",
        author: "Nikolas Tombazis, directeur des monoplaces de la FIA",
      },
      {
        type: "p",
        text:
          "L'objectif est double. D'abord, éviter que les constructeurs financent deux programmes moteurs en parallèle pendant des années. Ensuite, empêcher les motoristes les plus en forme aujourd'hui de prendre de l'avance en basculant tôt sur le V8, pendant que les autres sont encore occupés à combler leur retard sur le V6.",
      },
      {
        type: "quote",
        text:
          "Nous ne voulons pas que quelqu'un soit gelé alors qu'il est loin derrière.",
        author: "Nikolas Tombazis",
      },
      { type: "h2", text: "Honda et Aston Martin dans le viseur" },
      {
        type: "p",
        text:
          "Sans le nommer, la FIA pense notamment à Honda. Le moteur japonais a eu du mal en 2026, et Aston Martin, son équipe partenaire, n'a inscrit que 7 points cette saison. Avec un gel à la mi-2028, Honda dispose de moins de deux ans pour combler son retard, faute de quoi il restera bloqué avec un moteur moins performant jusqu'à la fin de l'ère V6.",
      },
      {
        type: "p",
        text:
          "Pour aider les retardataires, la F1 dispose d'un mécanisme de rattrapage, l'ADUO, qui autorise des développements supplémentaires aux motoristes trop en retrait. Mais son fonctionnement d'ici au gel n'est pas encore tranché. « Nous sommes un peu en retard sur l'ADUO », a reconnu Nikolas Tombazis.",
      },
      { type: "h2", text: "Des essais V8 très encadrés" },
      {
        type: "list",
        items: [
          "Avant le 1er octobre 2027 : aucun essai au banc sur le futur V8, même sur un seul cylindre.",
          "Du 1er octobre 2027 au 1er juillet 2028 : essais autorisés sur un monocylindre uniquement.",
          "À partir du 1er juillet 2028 : essais du V8 complet au banc, au moment même où le développement des V6 s'arrête.",
          "Les nouveaux motoristes sont exemptés de ces restrictions. General Motors pourra ainsi commencer plus tôt son travail de simulation.",
        ],
      },
      { type: "h2", text: "À quoi ressemblera le V8 de 2030" },
      {
        type: "p",
        text:
          "Le futur moteur sera un V8 turbo de 2,1 litres, alimenté en carburants durables, avec une part électrique nettement réduite par rapport aux moteurs actuels. Le turbo était une condition posée par Audi. Six motoristes sont concernés : Mercedes, Ferrari, Red Bull Powertrains, Audi, Honda et General Motors.",
      },
      {
        type: "p",
        text:
          "Autre piste révélée par Autosport : chaque motoriste ne pourrait plus fournir que deux équipes, la sienne comprise. Une mesure qui toucherait surtout Mercedes, qui équipe aujourd'hui McLaren, Williams et Alpine en plus de sa propre écurie : deux de ces trois clients devraient alors trouver un autre fournisseur.",
      },
      { type: "h2", text: "Rendez-vous en décembre" },
      {
        type: "p",
        text:
          "Rien n'est encore gravé dans le marbre. Le cadre réglementaire 2030, gel compris, doit être soumis au Conseil mondial du sport automobile de la FIA, qui se réunira à Shanghai en décembre. Le président de la FIA, Mohammed Ben Sulayem, a salué « une étape importante pour façonner l'avenir de la Formule 1 ».",
      },
      {
        type: "p",
        text:
          "Pour les fans, la promesse est claire : un retour du son des V8 dans quatre saisons. Pour les motoristes, le compte à rebours a commencé, et le temps presse surtout pour ceux qui sont aujourd'hui à la traîne.",
      },
    ],
  },
  {
    slug: "ferrari-leclerc-courtise-aston-martin",
    category: "Coulisses",
    title: "Tensions chez Ferrari : Leclerc courtisé par Aston Martin, la Scuderia garde le silence",
    lead:
      "Une semaine après l'accrochage entre ses deux pilotes à Las Vegas, Ferrari doit gérer une nouvelle rumeur : selon la presse italienne, Aston Martin serait prête à offrir environ 70 millions d'euros par an à Charles Leclerc. Ni la Scuderia, ni le pilote, ni son entourage n'ont réagi.",
    cover: {
      src: "/articles/ferrari-leclerc-aston-martin-rumeurs.jpg",
      alt: "Charles Leclerc en combinaison Ferrari, sur un fond partagé entre le rouge Ferrari et le vert Aston Martin",
      credit: "Visuel F1 Actu",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-28",
    tags: ["Ferrari", "Charles Leclerc", "Lewis Hamilton", "Aston Martin", "Mercato", "Saison 2026"],
    related: {
      drivers: ["charles-leclerc", "lewis-hamilton", "fernando-alonso"],
      teams: ["ferrari", "aston-martin"],
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "L'info vient d'Italie. Selon le quotidien turinois Tuttosport, Nicolas Todt, le manager de Charles Leclerc, aurait pris contact avec Aston Martin. L'écurie de Silverstone verrait dans le Monégasque le successeur idéal de Fernando Alonso, 45 ans, lorsque l'Espagnol prendra sa retraite. À la clé, selon le journal : un salaire de l'ordre de 70 millions d'euros par an, et la perspective de travailler avec Adrian Newey.",
      },
      {
        type: "keyFigures",
        title: "Le dossier en chiffres",
        items: [
          { value: "70 M€", label: "par an, l'offre prêtée à Aston Martin" },
          { value: "2030", label: "fin du contrat de Leclerc chez Ferrari" },
          { value: "7", label: "points pour Aston Martin en 2026" },
          { value: "0", label: "réaction officielle de Ferrari" },
        ],
      },
      { type: "h2", text: "Une rumeur, pas encore un dossier" },
      {
        type: "p",
        text:
          "Il faut garder la tête froide : à ce stade, il s'agit d'une information de presse, que personne n'a confirmée. Leclerc a prolongé son contrat avec Ferrari jusqu'en 2030 et Alonso est engagé chez Aston Martin au moins pour la saison 2027. Un éventuel transfert ne pourrait donc pas intervenir avant 2028, et supposerait une sortie anticipée du contrat avec la Scuderia.",
      },
      {
        type: "p",
        text:
          "Interrogée, Aston Martin s'en est tenue à sa ligne habituelle. Ferrari, Leclerc et Nicolas Todt n'ont fait aucun commentaire.",
      },
      {
        type: "quote",
        text:
          "Nous sommes régulièrement approchés par des pilotes qui souhaitent rejoindre Aston Martin Aramco, mais conformément à notre politique, nous ne commentons pas les rumeurs et les spéculations.",
        author: "Aston Martin",
      },
      {
        type: "p",
        text:
          "Sur le papier, le pari serait audacieux : Aston Martin est avant-dernière du championnat constructeurs avec 7 points, tous marqués par Alonso. Mais l'écurie mise sur le long terme, avec Adrian Newey aux commandes du projet technique, et une offre de ce niveau montre à quel point elle veut un pilote de premier plan.",
      },
      { type: "h2", text: "Las Vegas, la goutte d'eau" },
      {
        type: "p",
        text:
          "La rumeur tombe au pire moment pour Ferrari. Dimanche dernier à Las Vegas, au 38e tour, Leclerc a tenté de dépasser Lewis Hamilton par l'intérieur au virage 7. Contact, tête-à-queue du Britannique : les commissaires ont jugé que Leclerc venait de trop loin et lui ont infligé une pénalité de 10 secondes. Bilan : Hamilton 7e, Leclerc 10e, seulement 7 points pour la Scuderia.",
      },
      {
        type: "p",
        text:
          "Quelques tours plus tôt, Leclerc avait pourtant prévenu à la radio : « Attention à ne pas trop serrer, ça ne va pas bien finir. » Après la course, il a reconnu son erreur au micro de Sky Sports : « Je me suis senti assez gêné pour l'équipe. J'ai probablement sous-estimé ce que Lewis voyait à ce moment-là. »",
      },
      { type: "h2", text: "Vasseur hausse le ton" },
      {
        type: "p",
        text:
          "Si Ferrari se tait sur le dossier Aston Martin, Frédéric Vasseur a été beaucoup plus bavard sur le cas de ses pilotes. Le directeur de l'équipe n'a pas caché sa colère après Las Vegas.",
      },
      {
        type: "quote",
        text:
          "Pour la deuxième fois en trois courses, quelque chose d'inacceptable s'est produit entre nos pilotes, et cela ne peut pas continuer.",
        author: "Frédéric Vasseur, directeur de Ferrari",
      },
      {
        type: "list",
        items: [
          "Sur le fond : « C'est un manque de respect pour l'équipe, pour les sponsors. »",
          "Sur sa discussion avec Leclerc après la course : « Ce n'était pas une discussion, c'est moi qui ai parlé ! »",
          "Sur la suite : « Charles sait qu'il a fait une erreur et il s'est excusé, mais ça ne change pas le résultat. »",
        ],
      },
      {
        type: "p",
        text:
          "Le malaise ne date pas d'hier. Au Mexique, début novembre, les deux pilotes s'étaient déjà disputé la tête dès le premier tour, Hamilton parti de la pole et Leclerc 3e sur la grille. Max Verstappen en avait profité pour s'imposer. Hamilton avait ensuite critiqué l'approche « ça passe ou ça casse » de son équipier, et Vasseur avait réuni ses deux pilotes au Brésil pour crever l'abcès.",
      },
      { type: "h2", text: "À Losail, Hamilton veut calmer le jeu" },
      {
        type: "p",
        text:
          "Ce samedi au Qatar, c'est Hamilton qui a pris la parole. Le septuple champion du monde assure que les deux hommes se sont reparlé sur place et que la situation est moins tendue qu'il n'y paraît.",
      },
      {
        type: "quote",
        text:
          "Charles et moi nous sommes posés un peu plus tôt pour discuter, et je pense qu'à l'avenir, tout peut bien se passer. C'est évidemment intense en coulisses, mais vu de l'extérieur, ça paraît bien plus intense que ça ne l'est vraiment.",
        author: "Lewis Hamilton",
      },
      {
        type: "p",
        text:
          "Il a aussi précisé que les deux pilotes restaient « libres de se battre » en piste. Reste à voir si cette trêve tiendra jusqu'à Abou Dhabi. Ferrari, 2e du championnat constructeurs avec 517 points, a une place à défendre. En essais libres 3, Leclerc a signé le 5e temps et Hamilton le 9e.",
      },
      {
        type: "p",
        text:
          "Quant au dossier Aston Martin, il risque de suivre Leclerc tout l'hiver. Tant que ni Ferrari ni le pilote ne s'exprimeront, la rumeur continuera de grossir. Résultats et classements du Grand Prix du Qatar sont à suivre en direct sur F1 Actu.",
      },
    ],
  },
  {
    slug: "gp-qatar-2026-enjeux",
    category: "Avant-course",
    title: "GP du Qatar : Verstappen vise la 2e place, Red Bull et McLaren au coude-à-coude",
    lead:
      "Le titre est joué, mais l'avant-dernière manche de la saison est loin d'être une formalité. À Losail, Max Verstappen peut verrouiller la place de dauphin, Red Bull et McLaren se battent à 9 points pour le podium des constructeurs, et Ferrari doit répondre après un week-end difficile à Las Vegas.",
    cover: {
      src: "/articles/gp-qatar-2026-enjeux.jpg",
      alt: "Max Verstappen entouré de Lewis Hamilton et Charles Leclerc, sur fond de circuit de Losail de nuit",
      credit: "Visuel F1 Actu",
      social: "/articles/gp-qatar-2026-enjeux-social.jpg",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-27",
    tags: ["GP du Qatar", "Max Verstappen", "Red Bull", "McLaren", "Ferrari", "Saison 2026"],
    related: {
      drivers: ["max-verstappen", "lewis-hamilton", "charles-leclerc", "lando-norris", "george-russell", "kimi-antonelli", "oscar-piastri"],
      teams: ["redbull", "mclaren", "ferrari", "mercedes"],
      circuits: ["doha"],
    },
    body: [
      {
        type: "p",
        text:
          "Avec 402 points et 98 longueurs d'avance alors qu'il n'en reste que 50 à distribuer, Kimi Antonelli est hors d'atteinte : la couronne 2026 lui appartient. Mais derrière le champion, la hiérarchie finale est encore à écrire. Sous les projecteurs de Losail, ce dimanche à 17h00 (heure française), plusieurs batailles peuvent se décider d'un coup, ou repartir de plus belle avant le final d'Abou Dhabi.",
      },
      {
        type: "keyFigures",
        title: "Avant le Grand Prix",
        items: [
          { value: "50", label: "points encore en jeu par pilote" },
          { value: "+37", label: "d'avance pour Verstappen au 2e rang" },
          { value: "9", label: "points entre Red Bull et McLaren" },
          { value: "3", label: "victoires d'affilée de Verstappen au Qatar" },
        ],
      },
      { type: "h2", text: "Verstappen à un pas de la place de dauphin" },
      {
        type: "p",
        text:
          "Vainqueur à Las Vegas dimanche dernier, Max Verstappen arrive au Qatar en confiance. Le Néerlandais compte 304 points, soit 37 de plus que Lewis Hamilton et 40 de plus que le duo George Russell – Lando Norris, à égalité avec 264 unités. Charles Leclerc, à 54 points, ne peut déjà plus le rejoindre.",
      },
      {
        type: "standings",
        title: "Championnat pilotes — la course au 2e rang",
        rows: [
          { position: 2, name: "Max Verstappen", team: "Red Bull", points: 304, color: "#3671C6", highlight: true },
          { position: 3, name: "Lewis Hamilton", team: "Ferrari", points: 267, color: "#E8002D" },
          { position: 4, name: "George Russell", team: "Mercedes", points: 264, color: "#27F4D2" },
          { position: 5, name: "Lando Norris", team: "McLaren", points: 264, color: "#FF8000" },
          { position: 6, name: "Charles Leclerc", team: "Ferrari", points: 250, color: "#E8002D" },
        ],
        note: "Écarts calculés par rapport à Max Verstappen. Kimi Antonelli (402 pts), déjà assuré du titre, n'est pas représenté.",
      },
      {
        type: "p",
        text:
          "Le calcul est simple : s'il quitte Losail avec plus de 25 points d'avance sur chacun de ses poursuivants, la deuxième place sera mathématiquement acquise. Pour garder l'espoir, Hamilton doit marquer au moins 12 points de plus que lui dimanche ; Russell et Norris, au moins 15. Autrement dit, si Verstappen termine juste derrière l'un d'eux, l'affaire est pliée.",
      },
      {
        type: "p",
        text:
          "Et le terrain lui sourit : Verstappen s'est imposé à Losail en 2023, 2024 et 2025. Un tracé rapide et fluide, aux enchaînements de courbes moyennes et rapides, qui a toujours mis en valeur sa capacité à garder un rythme élevé sur la durée.",
      },
      {
        type: "image",
        src: "/circuits/qatar.webp",
        alt: "Tracé du circuit international de Losail",
        caption: "Le circuit international de Losail : 5,419 km, 16 virages et 57 tours au programme dimanche.",
      },
      { type: "h2", text: "Red Bull – McLaren : 9 points pour le podium" },
      {
        type: "p",
        text:
          "Chez les constructeurs, le duel est encore plus serré. Red Bull occupe la troisième place avec 440 points, mais McLaren n'est plus qu'à 9 longueurs (431). À Las Vegas, l'écurie de Woking a réduit l'écart en plaçant Norris et Oscar Piastri sur le podium (33 points), quand Red Bull s'est contentée des 25 points de la victoire.",
      },
      {
        type: "standings",
        title: "Championnat constructeurs",
        gapFrom: "previous",
        rows: [
          { position: 1, name: "Mercedes", team: "Titre assuré", points: 666, color: "#27F4D2" },
          { position: 2, name: "Ferrari", team: "", points: 517, color: "#E8002D" },
          { position: 3, name: "Red Bull Racing", team: "", points: 440, color: "#3671C6", highlight: true },
          { position: 4, name: "McLaren", team: "", points: 431, color: "#FF8000", highlight: true },
        ],
      },
      {
        type: "p",
        text:
          "Tout le problème de Red Bull tient en un chiffre : Verstappen a inscrit 304 des 440 points de l'équipe, près de 70 %. McLaren, à l'inverse, s'appuie sur deux voitures capables de marquer gros chaque dimanche. Sur un week-end où chaque position compte, la performance du second pilote Red Bull pourrait bien faire la différence.",
      },
      {
        type: "quote",
        text:
          "Avec 43 points maximum à prendre par écurie et par course, 9 points d'écart, ce n'est rien : une simple inversion sur la grille suffit à faire basculer le classement.",
      },
      { type: "h2", text: "Leclerc et Hamilton sous surveillance" },
      {
        type: "p",
        text:
          "Côté Ferrari, Las Vegas a laissé un goût amer : Hamilton 7e, Leclerc 10e, seulement 7 points pour la Scuderia. Un faux pas qui oblige les deux hommes à rebondir immédiatement, pour plusieurs raisons.",
      },
      {
        type: "list",
        items: [
          "Hamilton est le mieux placé pour contester la 2e place de Verstappen, mais il doit d'abord défendre son 3e rang : Russell et Norris ne sont qu'à 3 points.",
          "Leclerc, 6e avec 250 points, reste à 17 longueurs du podium du championnat. Une grosse performance à Losail peut le relancer avant Abou Dhabi.",
          "Au classement des constructeurs, Ferrari (517 points) compte 77 points d'avance sur Red Bull. Il en reste 86 à distribuer : la Scuderia sécurise la 2e place si elle ne concède pas 34 points ou plus dimanche.",
          "Enfin, Ferrari n'a encore jamais gagné à Losail. Hamilton, lui, connaît le chemin : il avait remporté la toute première édition du Grand Prix du Qatar, en 2021.",
        ],
      },
      {
        type: "p",
        text:
          "Avec une seule victoire chacun cette saison, les deux pilotes de la Scuderia ont aussi une question d'image à régler. Terminer l'année sur une dynamique positive enverrait un signal fort avant l'intersaison.",
      },
      { type: "h2", text: "Le programme du week-end" },
      {
        type: "list",
        items: [
          "Vendredi 27 novembre : essais libres 1 à 14h30, essais libres 2 à 18h30.",
          "Samedi 28 novembre : essais libres 3 à 15h30, qualifications à 19h00.",
          "Dimanche 29 novembre : départ de la course à 17h00.",
        ],
      },
      {
        type: "p",
        text:
          "Tous les horaires sont donnés en heure française. Résultats, classements mis à jour et programme TV sont à retrouver en direct sur F1 Actu tout au long du week-end.",
      },
    ],
  },
  {
    slug: "kimi-antonelli-anatomie-titre-2026",
    category: "Portrait",
    title: "Kimi Antonelli, anatomie d'un titre : comment l'Italien a dominé la saison 2026",
    lead:
      "Sacré à Mexico à seulement 20 ans, Kimi Antonelli est devenu le plus jeune champion du monde de l'histoire et le premier Italien titré depuis Alberto Ascari en 1953. Victoires, poles, coups durs et moments clés : retour sur une saison hors norme.",
    cover: {
      src: "/articles/kimi-antonelli-anatomie-titre-2026.jpg",
      alt: "Kimi Antonelli au volant de sa Mercedes",
      credit: "Visuel F1 Actu",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-27",
    tags: ["Kimi Antonelli", "Mercedes", "Champion du monde", "Saison 2026"],
    related: {
      drivers: ["kimi-antonelli", "george-russell", "max-verstappen", "lewis-hamilton"],
      teams: ["mercedes"],
      circuits: ["shanghai", "monaco", "monza", "mexico"],
    },
    body: [
      {
        type: "p",
        text:
          "Le 1er novembre, en franchissant la ligne d'arrivée à la 3e place du Grand Prix de Mexico, Kimi Antonelli a fait basculer l'histoire. Avec 119 points d'avance sur Max Verstappen alors qu'il n'en restait plus que 100 à distribuer, le pilote Mercedes ne pouvait plus être rejoint. À 20 ans et 68 jours, il devient le plus jeune champion du monde de Formule 1, pulvérisant le record de Sebastian Vettel (23 ans et 134 jours en 2010) de plus de trois ans.",
      },
      {
        type: "keyFigures",
        title: "Sa saison en chiffres (après 21 Grands Prix)",
        items: [
          { value: "9", label: "victoires en Grand Prix" },
          { value: "16", label: "podiums en 21 courses" },
          { value: "8", label: "pole positions" },
          { value: "402", label: "points au championnat" },
        ],
      },
      { type: "h2", text: "Un départ en trombe : cinq victoires d'affilée" },
      {
        type: "p",
        text:
          "Deuxième en Australie pour l'ouverture de la saison, Antonelli a ensuite enchaîné une série impressionnante : victoires en Chine, au Japon, à Miami, au Canada puis à Monaco. Cinq succès consécutifs, dont quatre depuis la pole position, et le plus souvent avec le meilleur tour en course en prime. Au soir de Monaco, il comptait déjà 156 points, soit 66 de plus que Lewis Hamilton, son premier poursuivant.",
      },
      {
        type: "p",
        text:
          "Dans une saison qui inaugurait une toute nouvelle réglementation technique, Mercedes a visé juste d'entrée. Mais avoir la meilleure voiture ne suffit pas : George Russell, son équipier, disposait du même matériel et ne compte que trois victoires. La différence s'est faite sur la régularité et la capacité d'Antonelli à transformer ses poles en victoires.",
      },
      { type: "h2", text: "Le début d'été, seul vrai passage à vide" },
      {
        type: "p",
        text:
          "Le jeune Italien a pourtant connu un trou d'air. À Barcelone, parti 3e, il abandonne à quelques tours de l'arrivée. Trois semaines plus tard à Silverstone, il signe la pole, remporte le sprint du samedi… puis termine 15e le dimanche, loin des points. Deux zéros en trois courses, de quoi relancer ses adversaires.",
      },
      {
        type: "p",
        text:
          "La réponse est venue à Spa-Francorchamps : pole position et victoire, comme pour refermer la parenthèse. Ce sont d'ailleurs ses deux seules courses hors des points de toute la saison, un chiffre qui dit tout de sa constance.",
      },
      { type: "h2", text: "Monza, le moment de grâce" },
      {
        type: "p",
        text:
          "S'il ne fallait retenir qu'une course, ce serait celle-ci. Qualifié 7e de son Grand Prix national, Antonelli s'élance finalement de la 19e place sur la grille. Une situation qui semblait compromettre ses chances devant les tifosi. Il remonte pourtant tout le peloton et s'impose, avec le meilleur tour en course en bonus.",
      },
      {
        type: "image",
        src: "/circuits/Italie.webp",
        alt: "Tracé de l'Autodromo Nazionale di Monza",
        caption: "Monza : parti 19e, Antonelli y a signé la victoire la plus marquante de sa saison.",
      },
      {
        type: "quote",
        text:
          "Un Italien qui gagne à Monza depuis le fond de grille, avec une Mercedes : il y a des victoires qui valent plus que 25 points.",
      },
      {
        type: "p",
        text:
          "Au soir de Monza, son avance sur Russell est de 66 points. Une semaine plus tard, il gagne encore à Madrid, et la question n'est plus de savoir s'il sera champion, mais quand.",
      },
      { type: "h2", text: "Une fin de saison en gestion" },
      {
        type: "p",
        text:
          "Avec un tel matelas, Antonelli a pu gérer l'automne sans prendre de risques inutiles. Une 5e place à Bakou malgré une qualification ratée (16e), des podiums en Malaisie et à Singapour, puis une neuvième victoire à Austin, depuis la pole. Il ne lui restait plus qu'à conclure, ce qu'il a fait au Mexique avec une 3e place suffisante.",
      },
      {
        type: "standings",
        title: "Championnat pilotes — après le GP de Las Vegas",
        rows: [
          { position: 1, name: "Kimi Antonelli", team: "Mercedes", points: 402, color: "#27F4D2", highlight: true },
          { position: 2, name: "Max Verstappen", team: "Red Bull", points: 304, color: "#3671C6" },
          { position: 3, name: "Lewis Hamilton", team: "Ferrari", points: 267, color: "#E8002D" },
          { position: 4, name: "George Russell", team: "Mercedes", points: 264, color: "#27F4D2" },
          { position: 5, name: "Lando Norris", team: "McLaren", points: 264, color: "#FF8000" },
        ],
        note: "Classement après 21 des 23 manches. Écarts calculés par rapport à Kimi Antonelli.",
      },
      { type: "h2", text: "Les clés d'un sacre" },
      {
        type: "list",
        items: [
          "La vitesse pure : 8 pole positions et 8 meilleurs tours en course, de la Chine au Brésil.",
          "L'efficacité : 9 victoires en 21 courses, soit près d'une sur deux. Sur ses 8 poles, il en a converti 6 en victoire.",
          "La constance : 19 arrivées dans les points sur 21, et 16 podiums. Ses adversaires n'ont jamais pu profiter de ses rares faux pas.",
          "Le mental : après le double zéro de Barcelone et Silverstone, il a répondu par une victoire immédiate à Spa.",
        ],
      },
      { type: "h2", text: "Un titre qui entre dans l'histoire" },
      {
        type: "p",
        text:
          "Né à Bologne le 25 août 2006, Antonelli n'en est qu'à sa deuxième saison en Formule 1. Recruté par Mercedes en 2025 pour remplacer Lewis Hamilton, il a été jugé très tôt, et parfois sévèrement. Deux ans plus tard, il offre à l'Italie son premier titre pilote depuis Alberto Ascari, sacré en 1952 et 1953. Soixante-treize ans d'attente.",
      },
      {
        type: "p",
        text:
          "Il reste deux Grands Prix, au Qatar et à Abou Dhabi, pour enrichir encore ce bilan. Mais l'essentiel est ailleurs : à 20 ans, Kimi Antonelli a déjà tout d'un leader, et la Formule 1 tient peut-être le visage de sa prochaine décennie. Toutes ses statistiques sont à retrouver sur sa fiche pilote, sur F1 Actu.",
      },
    ],
  },
  {
    slug: "calendrier-f1-2027",
    category: "Saison 2027",
    title: "Calendrier F1 2027 : 24 Grands Prix, 10 sprints et le retour du Portugal et de la Turquie",
    lead:
      "La Formule 1 a dévoilé le calendrier de sa saison 2027. Au programme : 24 Grands Prix dans 22 pays, un nombre de sprints qui passe de 6 à 10, une première course sprint à Monaco et deux circuits qui font leur retour. Dates, nouveautés et changements : voici tout ce qu'il faut savoir.",
    cover: {
      src: "/articles/calendrier-f1-2027.jpg",
      alt: "Départ d'un Grand Prix de Formule 1",
      credit: "Visuel F1 Actu",
    },
    author: "La rédaction F1 Actu",
    publishedAt: "2026-11-27",
    tags: ["Calendrier", "Saison 2027", "Sprint", "Monaco", "Portugal", "Turquie"],
    related: {
      circuits: ["sakhir", "djeddah", "monaco", "monza", "madrid", "barcelone", "zandvoort", "doha", "yas-marina"],
    },
    body: [
      {
        type: "p",
        text:
          "À peine la saison 2026 terminée, il faudra déjà penser à la suivante. Le calendrier 2027, validé par le Conseil mondial du sport automobile de la FIA, compte 24 Grands Prix. Il s'ouvrira le 14 mars à Bahreïn et se refermera le 12 décembre à Abou Dhabi. Entre les deux : 22 pays, cinq continents et plusieurs nouveautés de taille.",
      },
      {
        type: "keyFigures",
        title: "La saison 2027 en chiffres",
        items: [
          { value: "24", label: "Grands Prix au programme" },
          { value: "10", label: "week-ends sprint (contre 6 en 2026)" },
          { value: "22", label: "pays visités" },
          { value: "2", label: "retours : Portugal et Turquie" },
        ],
      },
      { type: "h2", text: "Le calendrier complet" },
      {
        type: "list",
        items: [
          "14 mars : Bahreïn (Sakhir), sprint",
          "21 mars : Arabie saoudite (Djeddah)",
          "4 avril : Australie (Melbourne), sprint",
          "11 avril : Japon (Suzuka), sprint",
          "18 avril : Chine (Shanghai)",
          "2 mai : Miami (États-Unis)",
          "23 mai : Canada (Montréal), sprint",
          "6 juin : Monaco, sprint",
          "20 juin : Portugal (Portimão)",
          "4 juillet : Grande-Bretagne (Silverstone), sprint",
          "11 juillet : Autriche (Spielberg)",
          "25 juillet : Belgique (Spa-Francorchamps)",
          "1er août : Hongrie (Budapest)",
          "5 septembre : Italie (Monza), sprint",
          "12 septembre : Espagne (Madrid)",
          "26 septembre : Azerbaïdjan (Bakou)",
          "3 octobre : Turquie (Istanbul), sous réserve d'homologation du circuit",
          "10 octobre : Singapour (Marina Bay)",
          "24 octobre : États-Unis (Austin)",
          "31 octobre : Mexique (Mexico)",
          "7 novembre : Brésil (São Paulo), sprint",
          "20 novembre : Las Vegas (États-Unis), course le samedi",
          "5 décembre : Qatar (Losail), sprint",
          "12 décembre : Abou Dhabi (Yas Marina), sprint",
        ],
      },
      {
        type: "p",
        text:
          "Les dates indiquées sont celles des courses. Les essais hivernaux auront lieu à Bahreïn, du 24 au 27 février, sur une seule session de quatre jours.",
      },
      { type: "h2", text: "Dix sprints, et une première à Monaco" },
      {
        type: "p",
        text:
          "C'est le grand changement de 2027 : le nombre de week-ends sprint passe de six à dix. Cinq circuits accueilleront ce format pour la première fois : Bahreïn, l'Australie, le Japon, Abou Dhabi et, surtout, Monaco. Le Canada, la Grande-Bretagne, l'Italie, le Brésil et le Qatar complètent la liste.",
      },
      {
        type: "p",
        text:
          "Une course sprint dans les rues de la Principauté, où les dépassements sont quasi impossibles, a de quoi surprendre. Elle pourrait au moins donner plus d'importance aux qualifications, déjà décisives à Monaco. Autre conséquence : avec dix sprints, plus de points seront en jeu sur la saison, et la lutte pour le titre pourrait durer plus longtemps.",
      },
      {
        type: "quote",
        text:
          "Nous sommes ravis d'accueillir le Portugal et la Türkiye au championnat et d'étendre les courses sprint à dix épreuves.",
        author: "Stefano Domenicali, PDG de la Formule 1",
      },
      { type: "h2", text: "Ce qui change par rapport à 2026" },
      {
        type: "list",
        items: [
          "Retour du Portugal : le circuit de Portimão retrouve la F1, qu'il n'avait plus accueillie depuis 2021.",
          "Retour de la Turquie : Istanbul Park revient lui aussi pour la première fois depuis 2021, sous réserve de l'homologation du circuit par la FIA.",
          "Départs : Barcelone et Zandvoort ne figurent pas au calendrier 2027. L'Espagne reste représentée par Madrid.",
          "Le Moyen-Orient en ouverture : Bahreïn retrouve sa place traditionnelle de première manche, suivi de Djeddah. En 2026, le Grand Prix de Bahreïn s'était disputé en Malaisie, à Sepang, et l'Arabie saoudite n'avait pas eu lieu.",
          "L'Australie recule à la 3e place du calendrier, après avoir ouvert la saison 2026.",
        ],
      },
      { type: "h2", text: "Les temps forts à cocher" },
      {
        type: "list",
        items: [
          "Le doublé d'ouverture Bahreïn – Arabie saoudite, les 14 et 21 mars.",
          "Le Grand Prix de Monaco et sa toute première course sprint, le week-end du 4 au 6 juin.",
          "La trêve estivale : après la Hongrie le 1er août, cinq semaines de pause avant Monza.",
          "Deux enchaînements de trois courses : Bakou – Istanbul – Singapour fin septembre et début octobre, puis Austin – Mexico – São Paulo fin octobre et début novembre.",
          "Un final au Moyen-Orient : Qatar puis Abou Dhabi, deux week-ends sprint pour décider du titre.",
        ],
      },
      {
        type: "p",
        text:
          "Pour les fans français, la saison européenne se concentrera entre juin et septembre, avec huit Grands Prix entre Monaco et Madrid. Les horaires en heure française et le programme TV de chaque week-end seront à retrouver sur F1 Actu.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

/** Articles liés à une fiche pilote, écurie ou circuit (les plus récents d'abord). */
export function articlesAbout(kind: "drivers" | "teams" | "circuits", slug: string) {
  return articles.filter((a) => a.related?.[kind]?.includes(slug));
}

/** Article d'avant-course (ou autre) rattaché à un circuit : le plus récent. */
export function latestArticleForCircuit(circuitSlug: string) {
  return articlesAbout("circuits", circuitSlug)[0];
}

export function formatArticleDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Temps de lecture estimé (≈ 220 mots/minute). */
export function readingTime(article: Article) {
  const text = article.body
    .map((b) => {
      if (b.type === "list") return b.items.join(" ");
      if (b.type === "keyFigures" || b.type === "standings") return "";
      if (b.type === "image") return b.caption ?? "";
      return b.text;
    })
    .join(" ");
  const words = `${article.lead} ${text}`.split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
