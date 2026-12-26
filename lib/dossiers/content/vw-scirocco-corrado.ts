import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 26/12/2026 (Volkswagen Newsroom, volkswagen.fr, Auto Bild, Auto Świat, mobile.de, Wikipedia,
// Hagerty UK, Autocar, Classic & Sports Car, Classics World, corradog60.co.uk, Motor1 FR, LeParking).
// Les prix sont des prix affichés, pas des prix de vente.
export const vwSciroccoCorrado: Dossier = {
  slug: "vw-scirocco-corrado-coupes-karmann-histoire-achat",
  category: "modele",
  title: "VW Scirocco et Corrado : les coupés Karmann, du GTI au VR6, et comment bien les acheter",
  seoTitle: "VW Scirocco I, II et Corrado G60, VR6 : histoire, moteurs, pannes et prix",
  description:
    "Les coupés Volkswagen construits par Karmann à Osnabrück : Scirocco I de Giugiaro, Scirocco II GTX et 16V, Corrado 16V, G60 et VR6. Histoire, moteurs, points à vérifier et prix en 2026.",
  publishedAt: "2026-12-26",
  updatedAt: "2026-12-26",
  intro:
    "Pendant plus de vingt ans, les coupés Volkswagen ont été dessinés pour faire rêver à partir de la mécanique de la Golf, et construits par Karmann à Osnabrück. La Scirocco de Giugiaro a ouvert la voie en 1974, la Scirocco II l'a démocratisée, et la Corrado l'a emmenée vers le haut de gamme avec le compresseur G60 puis le VR6. Voici leur histoire et ce qu'il faut vérifier avant d'en acheter une.",
  cover: {
    src: "/images/volkswagen-corrado.jpg",
    alt: "Avant d'une Volkswagen Corrado 16V noire",
  },
  blocks: [
    { type: "h2", id: "scirocco-1", text: "Scirocco I : le coupé sorti avant la Golf" },
    {
      type: "p",
      text: "Giorgetto Giugiaro dessine à la fois la Golf et un coupé sur la même base, mais Volkswagen n'a pas les moyens de produire les deux. Le coupé est donc construit et financé par **Karmann**, qui fabriquait déjà la Karmann Ghia. La Scirocco, du nom d'un vent du désert, est présentée en 1974, quelques mois avant la Golf. C'est un succès : **504 153 exemplaires** jusqu'en 1981.",
    },
    {
      type: "p",
      text: "Les versions de pointe (TS, puis GLi et GTI avec le 1.6 à injection de 110 ch) en font l'une des premières sportives populaires de la marque. Les premières, avec leurs pare-chocs en métal et leurs lignes très tendues, sont aujourd'hui les plus recherchées.",
    },

    { type: "h2", id: "scirocco-2", text: "Scirocco II : plus longue, et jusqu'au 16 soupapes" },
    {
      type: "p",
      text: "La Scirocco II arrive en mars 1981, plus longue et plus fluide, avec un aileron en travers de la lunette arrière. Elle reçoit les moteurs de la Golf GTI, dont le 1.8 de la **GTX** puis le **16 soupapes** de 139 ch. Elle reste au catalogue bien après l'arrivée de la Corrado, comme modèle plus abordable, jusqu'au **7 septembre 1992**, après **291 497 exemplaires**.",
    },
    {
      type: "facts",
      rows: [
        { label: "Constructeur", value: "Karmann, à Osnabrück (Allemagne), pour Volkswagen" },
        { label: "Scirocco I", value: "1974-1981, **504 153** exemplaires" },
        { label: "Scirocco II", value: "1981-1992, **291 497** exemplaires" },
        { label: "Corrado", value: "1988-1995, **97 521** exemplaires" },
      ],
    },

    { type: "h2", id: "corrado", text: "Corrado : la montée en gamme" },
    {
      type: "p",
      text: "La Corrado, dessinée par Herbert Schäfer sur la base de la Golf II, devait remplacer la Scirocco. Trop chère à produire, elle a finalement été placée au-dessus. Lancée en 1988 avec le **G60** de 160 ch, un 1.8 à compresseur G-Lader, elle coûtait alors presque deux fois le prix de la Scirocco la moins chère. Elle étrennait aussi le premier **aileron arrière actif** de Volkswagen, qui se lève vers 100 km/h et se rabat sous 25 km/h.",
    },
    {
      type: "table",
      head: ["Version", "Moteur", "Puissance", "Années"],
      rows: [
        ["Corrado 16V", "4 cylindres 1.8 16 soupapes", "136 ch", "1989-1992"],
        ["Corrado G60", "4 cylindres 1.8 à compresseur G-Lader", "160 ch", "1988-1993"],
        ["Corrado 2.0 16V", "4 cylindres 2.0 16 soupapes", "136 ch", "1992-1995"],
        ["Corrado VR6", "V6 étroit VR6 de 2,9 l", "190 ch", "1992-1995"],
      ],
      caption: "Puissances européennes. Aux États-Unis, la VR6 était un 2,8 l (SLC).",
    },
    {
      type: "p",
      text: "Avec le **VR6**, la Corrado devient la vraie sportive qu'elle promettait : un six-cylindres compact, souple et sonore, qui en fait l'une des tractions les plus efficaces de son époque. C'est aujourd'hui la version la plus recherchée.",
    },

    { type: "h2", id: "verifier", text: "Les points à vérifier" },
    {
      type: "callout",
      tone: "warning",
      text: "**Le compresseur G-Lader de la G60** est le point n°1. Il s'use si les vidanges ont été espacées ou faites avec une huile de mauvaise qualité. On compte en général une réfection vers 80 000 km. De l'huile dans la durite de l'échangeur, une pression de suralimentation faible ou une fumée bleue trahissent des joints fatigués. Une réfection coûte de 350 à 600 £ au Royaume-Uni : demandez les factures.",
    },
    {
      type: "list",
      items: [
        "**Corrado VR6** : moteur robuste d'origine, mais vérifiez qu'il n'a pas été préparé. Écoutez la chaîne de distribution au démarrage : elle peut lâcher vers 160 000 km.",
        "**Corrado 16V** : ralenti instable lié à la vanne de stabilisation du ralenti.",
        "**Rouille sur la Corrado** : ailes avant, bas de caisse, bac à batterie (qui retient l'eau), entourages de pare-brise et de lunette, et autour du logo Corrado sur le panneau arrière. L'absence de l'autocollant Volkswagen sur ce panneau peut trahir une réparation après accident.",
        "**Aileron actif, toit ouvrant, poignées de portes et phares** de la Corrado : vérifiez que l'aileron se lève avec l'interrupteur, que le toit fonctionne. Les phares, médiocres d'origine, sont rares et chers à remplacer.",
        "**Boîte de vitesses** : la première et la seconde doivent passer sans craquer, même à froid.",
        "**Rouille sur la Scirocco** : passages de roues, bas de caisse, plancher, baie de pare-brise et hayon. Les Scirocco I et II ont été beaucoup modifiées : une voiture d'origine vaut nettement plus.",
      ],
    },

    { type: "h2", id: "choisir", text: "Laquelle choisir ?" },
    {
      type: "p",
      text: "La **Scirocco I** est la plus belle pour beaucoup, et la plus recherchée des deux Scirocco. La **Scirocco II**, en GTX ou 16V, est la porte d'entrée la plus abordable vers un coupé Volkswagen sportif. Côté Corrado, la **16V** est la plus simple à entretenir, la **G60** la plus typée, avec son compresseur et son histoire, et la **VR6** la plus performante et la plus cotée.",
    },

    { type: "h2", id: "prix", text: "Quel budget ?" },
    {
      type: "p",
      text: "Sur les annonces en France et en Europe en 2026, une **Corrado G60** ou **16V** en état correct s'affiche le plus souvent entre **10 000 et 19 000 €**, et une **VR6** en bel état entre **15 000 et plus de 30 000 €** pour les exemplaires d'origine et peu kilométrés. Les Scirocco restent nettement moins chères, la Scirocco II en tête. Comparez avec les annonces [VW Corrado](/modeles/volkswagen/corrado#annonces) et [VW Scirocco](/modeles/volkswagen/scirocco#annonces) du site.",
    },
    {
      type: "p",
      text: "Pour les sportives Volkswagen de la même famille, lisez nos dossiers sur la [Golf I](/dossiers/volkswagen-golf-1-histoire-gti-achat) et la [Golf II GTI et G60](/dossiers/volkswagen-golf-2-gti-8s-16s-g60-achat).",
    },
  ],
  sources: [
    { title: "Volkswagen Newsroom — Scirocco I, II et III", url: "https://www.volkswagen-newsroom.com/en/scirocco-3615" },
    { title: "Volkswagen France — Scirocco, une icône de génération", url: "https://www.volkswagen.fr/fr/magazine/gammes/scirocco-icone-generation.html" },
    { title: "Auto Bild — VW Scirocco II White Cat", url: "https://www.autobild.de/klassik/artikel/vw-scirocco-ii-white-cat-951723.html" },
    { title: "Auto Bild — VW Corrado, Kaufberatung G60 und VR6", url: "https://www.autobild.de/artikel/vw-corrado-klassiker-kaufberatung-g60-g-lader-vr6-sechszylinder-16898533.html" },
    { title: "Auto Świat — VW Scirocco I contre ses successeurs", url: "https://www.auto-swiat.pl/klasyki/youngtimer/volkswagen-scirocco-i-kontra-nastepcy/fk079sq" },
    { title: "Wikipedia (EN) — Volkswagen Corrado", url: "https://en.wikipedia.org/wiki/Volkswagen_Corrado" },
    { title: "Hagerty UK — Buying guide Volkswagen Corrado", url: "https://www.hagerty.co.uk/articles/buying-guide-volkswagen-corrado/" },
    { title: "Autocar — Used buying guide Volkswagen Corrado", url: "https://www.autocar.co.uk/node/116719" },
    { title: "Classic & Sports Car — Buyer's guide Volkswagen Corrado", url: "https://classicandsportscar.com/node/50839" },
    { title: "Corrado G60 UK — Buyer's guide", url: "https://www.corradog60.co.uk/buyers-guide.php" },
    { title: "Motor1 — Guide d'achat Volkswagen Corrado", url: "https://fr.motor1.com/features/299200/guide-achat-volkswagen-corrado/" },
    { title: "LeParking — Volkswagen Corrado VR6 d'occasion", url: "https://www.leparking.fr/voiture-occasion/volkswagen-corrado-vr6.html" },
  ],
  models: [
    { make: "volkswagen", model: "scirocco", label: "VW Scirocco" },
    { make: "volkswagen", model: "corrado", label: "VW Corrado" },
  ],
};
