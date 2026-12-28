import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 28/12/2026 (Michelin et Continental sur l'âge des pneus, gammes Michelin Collection et Pirelli Collezione).
// Lien 123pneus.fr = lien affilié Awin (programme 7235, clickref dossier-pneus), signalé en fin de dossier.
const PNEUS123 = "https://www.awin1.com/cread.php?awinmid=7235&awinaffid=3200408&clickref=dossier-pneus&ued=https%3A%2F%2Fwww.123pneus.fr%2F";

export const pneusYoungtimer: Dossier = {
  slug: "pneus-youngtimer-age-dimensions-choix",
  category: "pratique",
  title: "Quels pneus pour un youngtimer ? Âge, dimensions et bons choix",
  seoTitle: "Pneus de youngtimer : âge, dimensions d'origine et bons choix",
  description:
    "Un youngtimer roule peu, ses pneus vieillissent avant de s'user. Comment lire leur âge, retrouver la bonne dimension et choisir entre pneus modernes et gammes d'époque.",
  publishedAt: "2026-12-28",
  updatedAt: "2026-12-28",
  intro:
    "Sur un youngtimer, les pneus sont souvent l'élément le plus négligé : la voiture sort quelques week-ends par an, les sculptures sont encore profondes, alors on les garde. Mauvaise idée. Un pneu vieillit même quand il ne roule pas, et une gomme de quinze ans n'a plus grand-chose à voir avec ce qu'elle était neuve, surtout sous la pluie. Voici comment savoir où en sont les vôtres, retrouver la bonne dimension et choisir les bons pneus.",
  blocks: [
    { type: "h2", id: "age", text: "Le vrai ennemi : l'âge, pas l'usure" },
    {
      type: "p",
      text: "Un pneu se dégrade avec le temps, même immobile : la gomme durcit, perd son adhérence et finit par se craqueler. Sur une voiture qui fait 2 000 km par an, les pneus seront trop vieux **bien avant** d'atteindre les témoins d'usure.",
    },
    {
      type: "p",
      text: "Les manufacturiers donnent la même règle : Michelin conseille de faire contrôler un pneu chaque année à partir de 5 ans et de le remplacer par précaution au bout de 10 ans après sa fabrication, et Continental recommande aussi de remplacer tous les pneus de plus de 10 ans, roue de secours comprise.",
    },
    {
      type: "facts",
      rows: [
        { label: "Moins de 5 ans", value: "Surveillance normale" },
        { label: "5 à 10 ans", value: "Contrôle par un professionnel chaque année" },
        { label: "Plus de 10 ans", value: "Remplacement recommandé, même avec de la gomme" },
        { label: "Profondeur minimale", value: "1,6 mm (témoins d'usure)" },
      ],
    },

    { type: "h2", id: "dot", text: "Lire la date de fabrication : le code DOT" },
    {
      type: "p",
      text: "La date est moulée sur le flanc, après le marquage **DOT** : ce sont les **quatre derniers chiffres**. Les deux premiers donnent la semaine, les deux derniers l'année. « 2318 » veut dire 23e semaine de 2018.",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Un code à trois chiffres seulement (« 239 » par exemple) date d'avant 2000 : ce pneu a plus de 25 ans et doit être changé. Pensez aussi à regarder la roue de secours, souvent d'origine sur nos voitures.",
    },
    {
      type: "p",
      text: "À l'achat d'un youngtimer, vérifiez les quatre pneus : des pneus récents sont un vrai argument, des pneus de plus de 10 ans sont à déduire du prix, au même titre qu'une courroie de distribution à faire.",
    },

    { type: "h2", id: "dimension", text: "Retrouver la bonne dimension" },
    {
      type: "p",
      text: "La dimension se lit sur le flanc, sous la forme **185/60 R14 82H** : largeur en millimètres, hauteur du flanc en pourcentage de la largeur, diamètre de la jante en pouces, puis indices de charge et de vitesse. Les dimensions d'origine figurent aussi dans le carnet d'entretien et souvent sur une étiquette (montant de portière, trappe à carburant).",
    },
    {
      type: "list",
      items: [
        "**Restez sur une dimension d'origine** du modèle : c'est elle qui donne le comportement voulu par le constructeur, et le compteur reste juste.",
        "**Respectez au moins l'indice de charge et l'indice de vitesse d'origine** : vous pouvez monter plus haut, jamais plus bas.",
        "**Méfiez-vous des jantes d'un autre modèle ou d'une autre finition** : la dimension qui va avec n'est pas forcément prévue pour votre voiture.",
      ],
    },

    { type: "h3", text: "Le cas des jantes TRX en millimètres" },
    {
      type: "p",
      text: "Certaines voitures des années 70 et 80 ont des jantes Michelin TRX, dont le diamètre s'exprime en millimètres (340, 365, 390 ou 415) et non en pouces. **Seuls des pneus TRX s'y montent.** Michelin les fabrique toujours dans sa gamme Collection, par exemple en 190/65 R390 ou 220/55 R390. Beaucoup de propriétaires préfèrent aussi passer à des jantes en pouces d'un modèle proche, pour avoir plus de choix de pneus.",
    },

    { type: "h2", id: "moderne-ou-epoque", text: "Pneus modernes ou gammes d'époque ?" },
    {
      type: "p",
      text: "Pour la plupart des youngtimers des années 80, 90 et 2000, les dimensions d'origine existent encore en pneus modernes : c'est le choix le plus simple et le plus sûr pour rouler régulièrement, avec un freinage sur le mouillé bien meilleur que les gommes d'époque.",
    },
    {
      type: "p",
      text: "Pour les voitures plus anciennes, ou si vous tenez à l'aspect d'origine, les grands manufacturiers ont des gammes dédiées : **Michelin Collection** (XWX, TRX, MXV…) et **Pirelli Collezione** (Cinturato CN36, P7, P Zero…), qui reprennent les dessins d'époque avec des gommes actuelles. Elles coûtent nettement plus cher : comptez de 150 à près de 400 € le pneu en Michelin Collection selon le modèle.",
    },
    {
      type: "table",
      head: ["Usage", "Notre conseil"],
      rows: [
        ["Youngtimer qui roule souvent, toute l'année", "Pneus modernes de qualité, dans une dimension d'origine"],
        ["Voiture de week-end, look d'époque recherché", "Gamme Collection ou Collezione si la dimension existe"],
        ["Jantes TRX", "Michelin TRX Collection, ou jantes en pouces d'un modèle proche"],
        ["Voiture stockée l'hiver", "Gonfler un peu plus et rouler de temps en temps, ou poser sur chandelles"],
      ],
    },

    { type: "h2", id: "acheter", text: "Où acheter et faire monter ses pneus" },
    {
      type: "p",
      text: "Pour les dimensions courantes, les sites spécialisés sont souvent bien moins chers qu'un garage, et on peut se faire livrer directement chez un garage partenaire qui s'occupe du montage. Cherchez par dimension plutôt que par modèle de voiture : les bases de données des sites connaissent mal les youngtimers, alors que la dimension lue sur le flanc ne trompe pas.",
    },
    {
      type: "p",
      text: `👉 [Chercher des pneus par dimension sur 123pneus.fr](${PNEUS123})`,
    },
    {
      type: "callout",
      tone: "info",
      text: "Au montage, demandez des pneus de fabrication récente (moins d'un an) et vérifiez le code DOT avant de partir : un pneu « neuf » peut avoir dormi plusieurs années en stock.",
    },

    { type: "h2", id: "transparence", text: "Transparence" },
    {
      type: "p",
      text: "Le lien vers 123pneus.fr est un lien affilié : si vous achetez après avoir cliqué, Youngtimer Garage touche une petite commission, sans surcoût pour vous. Ça nous aide à faire vivre le site, et ça ne change rien à nos conseils.",
    },
  ],
  sources: [
    { title: "Michelin : combien de temps dure un pneu ?", url: "https://africa.michelin.com/fr/auto/conseil/changer-pneus/combien-dure-un-pneu" },
    { title: "Continental : âge des pneus", url: "https://www.continental-tires.com/be/fr/tire-knowledge/tire-age/" },
    { title: "Allopneus : comment connaître la date de fabrication d'un pneu", url: "https://www.allopneus.com/conseils-pneus/auto/entretien-pneus/determiner-age-pneu.php" },
    { title: "Allopneus : Michelin TRX (gamme Collection)", url: "https://www.allopneus.com/modele/pneu-auto/michelin/collection/trx/357382d40ef2466c12235e6b40199bdd" },
    { title: "Pirelli : gamme Collezione pour voitures classiques", url: "https://www.pirelli.com/tyres/en-ww/car/collection" },
  ],
  models: [],
};
