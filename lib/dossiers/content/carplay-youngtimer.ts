import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 25/12/2026 (fiche produit Ottoscreen AI et FAQ Ottocast, test Techaeris juin 2026).
// Lien Ottocast = lien affilié Awin (clickref dossier-carplay), signalé en fin de dossier.
const OTTOCAST = "https://www.awin1.com/cread.php?awinmid=96499&awinaffid=3200408&clickref=dossier-carplay&ued=https%3A%2F%2Fwww.ottocast.com%2F";

export const carplayYoungtimer: Dossier = {
  slug: "carplay-android-auto-youngtimer-sans-modifier",
  category: "pratique",
  title: "CarPlay et Android Auto dans un youngtimer, sans toucher au tableau de bord",
  seoTitle: "CarPlay dans un youngtimer : la solution sans modifier la voiture",
  description:
    "GPS, musique et appels dans une voiture des années 80, 90 ou 2000 : ce qui marche, ce qui ne marche pas, et comment garder l'autoradio d'origine.",
  publishedAt: "2026-12-25",
  updatedAt: "2026-12-25",
  intro:
    "On aime nos youngtimers pour leur caractère, beaucoup moins pour leur autoradio cassette ou leur lecteur CD qui saute sur les pavés. Le téléphone posé sur le siège passager pour suivre le GPS, ce n'est ni pratique ni très sûr. Bonne nouvelle : on peut aujourd'hui avoir CarPlay ou Android Auto dans une 205, une Golf 2 ou une BMW E36, sans découper la planche de bord ni jeter l'autoradio d'origine. Voici ce qui marche vraiment.",
  blocks: [
    { type: "h2", id: "adaptateurs", text: "Les adaptateurs CarPlay sans fil : pas pour nos voitures" },
    {
      type: "p",
      text: "En cherchant « CarPlay sans fil », vous tomberez d'abord sur de petits boîtiers à brancher en USB. Attention : ils sont conçus pour les voitures **déjà équipées de CarPlay ou d'Android Auto filaire d'usine**, en général à partir de 2016. Ils transforment une connexion filaire existante en connexion sans fil, rien de plus.",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Dans un youngtimer, sans écran tactile ni CarPlay d'origine, ces boîtiers ne serviront à rien. Le test est simple : si rien ne s'affiche quand vous branchez votre téléphone en USB, ils ne sont pas compatibles.",
    },

    { type: "h2", id: "ecran-autonome", text: "La vraie solution : l'écran CarPlay autonome" },
    {
      type: "p",
      text: "La solution adaptée à nos voitures, c'est **l'écran CarPlay autonome** : un écran tactile qui se fixe sur le tableau de bord ou le pare-brise et se connecte sans fil au téléphone. Il affiche CarPlay ou Android Auto comme sur une voiture récente : GPS (Waze, Google Maps, Plans), musique (Spotify, Deezer), appels et messages à la voix.",
    },
    {
      type: "p",
      text: "L'**Ottoscreen AI d'Ottocast** en est un bon exemple, présenté par la marque comme un écran « plug-and-play » conçu pour n'importe quelle voiture :",
    },
    {
      type: "facts",
      rows: [
        { label: "Écran", value: "11,4 pouces, format large" },
        { label: "Connexion", value: "CarPlay et Android Auto sans fil" },
        { label: "Compatibilité", value: "Toute voiture, même sans écran ni CarPlay d'origine" },
        { label: "Son", value: "AUX, Bluetooth, émetteur FM ou haut-parleurs intégrés" },
        { label: "Options", value: "Caméra de recul, bras de fixation long" },
        { label: "Amovible", value: "Oui, il passe d'une voiture à l'autre" },
      ],
    },
    {
      type: "p",
      text: `👉 [Voir l'Ottoscreen AI et les autres écrans Ottocast](${OTTOCAST})`,
    },

    { type: "h2", id: "son", text: "Comment faire passer le son dans les haut-parleurs" },
    {
      type: "p",
      text: "C'est la vraie question sur un youngtimer, car l'écran ne remplace pas l'autoradio : il s'y ajoute. Selon ce qu'il y a dans votre voiture :",
    },
    {
      type: "list",
      items: [
        "**Votre autoradio a une prise AUX (jack 3,5 mm)** : la meilleure option. Un câble entre l'écran et l'autoradio, et le son est parfait. Beaucoup d'autoradios de la fin des années 90 et des années 2000 en ont une, parfois à l'arrière",
        "**Votre autoradio a le Bluetooth** : l'écran s'y connecte sans câble",
        "**Autoradio d'origine sans AUX** (cassette, premier lecteur CD) : l'écran intègre un **émetteur FM**. On règle la radio sur une fréquence libre et le son passe par l'autoradio d'époque, qui reste intact",
        "En dépannage, l'écran a aussi ses propres haut-parleurs",
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: "**Notre conseil pour une voiture d'origine** : gardez l'autoradio d'époque, c'est un vrai plus à la revente, et passez le son par l'entrée AUX s'il en a une, sinon par l'émetteur FM.",
    },

    { type: "h2", id: "fixation", text: "Où le fixer dans l'habitacle" },
    {
      type: "list",
      items: [
        "**Ventouse sur le pare-brise** : aucune trace sur la planche de bord, la solution la plus respectueuse de l'intérieur d'origine",
        "**Support sur la planche de bord** : plus stable, mais évitez l'adhésif sur les plastiques anciens, qui se marquent ou craquellent au soleil",
        "**Bras long** : utile sur les planches de bord profondes (BMW E30 et E36, Mercedes W124…)",
      ],
    },
    {
      type: "p",
      text: "Faites passer le câble d'alimentation discrètement le long de la console jusqu'à l'allume-cigare, sans le coincer dans les garnitures. Et placez l'écran pour qu'il ne masque ni la route ni les compteurs.",
    },

    { type: "h2", id: "2-din", text: "Et l'autoradio 2-DIN tactile ?" },
    {
      type: "p",
      text: "Autre solution : remplacer l'autoradio par un poste CarPlay 2-DIN. Le rendu est plus intégré, mais l'emplacement d'origine de la plupart des youngtimers est au format 1-DIN : il faut alors **découper ou modifier la console**. C'est irréversible, et ça fait perdre de la valeur à une voiture qu'on veut garder d'origine. Pour une future voiture de collection, l'écran amovible reste le meilleur compromis.",
    },

    { type: "h2", id: "resume", text: "En résumé" },
    {
      type: "table",
      head: ["Solution", "Pour un youngtimer ?", "Modifie la voiture ?"],
      rows: [
        ["Adaptateur CarPlay sans fil", "Non : CarPlay d'usine nécessaire", "Non"],
        ["Écran CarPlay autonome", "Oui", "Non, amovible"],
        ["Autoradio 2-DIN CarPlay", "Possible", "Oui, souvent irréversible"],
      ],
    },
    {
      type: "p",
      text: `Pour profiter du GPS et de votre musique en gardant votre youngtimer d'origine, l'écran autonome est la solution la plus simple. 👉 [Découvrir les écrans CarPlay Ottocast](${OTTOCAST})`,
    },
    {
      type: "callout",
      tone: "info",
      text: "Ce dossier contient des liens affiliés : si vous achetez via ces liens, Youngtimer Garage touche une petite commission, sans surcoût pour vous. Cela nous aide à faire vivre le site.",
    },
  ],
  sources: [
    { title: "Ottocast – Ottoscreen AI, fiche produit et FAQ de compatibilité", url: "https://www.ottocast.com/en-cn/products/ottoscreen-ai" },
    { title: "Techaeris – Ottocast Ottoscreen AI Review (juin 2026)", url: "https://techaeris.com/2026/06/10/ottocast-ottoscreen-ai-review/" },
  ],
  models: [],
};
