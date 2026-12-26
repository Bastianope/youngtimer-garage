import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 25/12/2026 (Wikipedia EN, BMW Group Classic, BMW M, Classic & Sports Car, Classics World,
// BMWBlog, Parkers, Drive-My, Caradisiac, L'argus, Classic Trader, AutoUncle, Classic.com). Les chiffres de
// production des Z4 M diffèrent entre BMW (5 387 M Roadster, 4 581 M Coupé) et d'autres sources
// (5 070 et 4 275) ; les prix sont des prix affichés, pas des prix de vente.
export const bmwZ4E85: Dossier = {
  slug: "bmw-z4-e85-e86-histoire-z4-m-achat",
  category: "modele",
  title: "BMW Z4 E85 / E86 : roadster, Coupé et Z4 M, l'histoire et comment bien l'acheter",
  seoTitle: "BMW Z4 E85 / E86 et Z4 M : histoire, moteurs, pannes et prix",
  description:
    "La BMW Z4 de première génération (2002-2008) : roadster E85, Coupé E86, moteurs M54 et N52, Z4 M à moteur de M3 E46, direction électrique, capote, points à vérifier et prix en 2026.",
  publishedAt: "2026-12-25",
  updatedAt: "2026-12-25",
  intro:
    "Après la Z3 rétro, BMW change de ton : la Z4 E85 arrive en 2002 avec des lignes tendues et anguleuses, une caisse bien plus rigide et des six-cylindres jusqu'à 3 litres. Quatre ans plus tard viennent le Coupé E86 et les Z4 M, équipées du moteur de la M3 E46. Les versions courantes restent abordables, tandis que les Z4 M, et surtout le M Coupé, sont déjà recherchées. Voici leur histoire et ce qu'il faut vérifier avant d'acheter.",
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/BMW_Z4_M_Coupe_%289682972010%29.jpg/1280px-BMW_Z4_M_Coupe_%289682972010%29.jpg",
    alt: "BMW Z4 M Coupé (E86)",
    caption: "BMW Z4 M Coupé (E86).",
    credit: { label: "Photo : FotoSleuth, CC BY 2.0, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:BMW_Z4_M_Coupe_(9682972010).jpg" },
  },
  blocks: [
    { type: "h2", id: "histoire", text: "Une rupture avec la Z3" },
    {
      type: "p",
      text: "La Z4 est présentée au **Mondial de l'automobile de Paris en 2002** et arrive en France en mars 2003. Comme la [Z3](/dossiers/bmw-z3-roadster-coupe-m-histoire-achat), elle est fabriquée uniquement à **Spartanburg**, aux États-Unis. Son dessin, signé du Danois Anders Warming sous la direction de Chris Bangle, tranche avec la Z3 : capot interminable, surfaces creusées, porte-à-faux très courts.",
    },
    {
      type: "p",
      text: "Elle est plus grande, et surtout beaucoup plus rigide que la Z3. C'est aussi la **première BMW à direction assistée électrique**. Les versions courantes ont des pneus run-flat, sans roue de secours, et la capote électrique s'ouvre en une dizaine de secondes, sans aucun crochet à manipuler.",
    },
    {
      type: "facts",
      rows: [
        { label: "Codes", value: "**E85** (roadster) et **E86** (coupé)" },
        { label: "Production", value: "Fin 2002 – fin 2008, à Spartanburg (États-Unis)" },
        { label: "Restylage", value: "Début 2006 : nouveaux phares et feux, moteurs N52, arrivée du Coupé et des Z4 M" },
        { label: "Production totale", value: "Environ **198 000** exemplaires, dont environ 17 100 coupés" },
        { label: "Rigidité en torsion", value: "32 000 Nm/degré pour le Coupé, contre 14 500 pour le roadster" },
        { label: "Remplaçante", value: "Z4 E89 à toit rigide escamotable (2009) ; le Coupé n'a pas eu de successeur" },
      ],
    },

    { type: "h2", id: "moteurs", text: "Les moteurs vendus en Europe" },
    {
      type: "table",
      head: ["Version", "Moteur", "Puissance", "Années"],
      rows: [
        ["2.0i", "4 cylindres N46", "150 ch", "2005-2008"],
        ["2.2i", "6 cylindres M54", "170 ch", "2003-2005"],
        ["2.5i", "6 cylindres M54 puis N52", "192 ch puis 177 ch", "2003-2008"],
        ["2.5si", "6 cylindres N52", "218 ch", "2006-2008"],
        ["3.0i", "6 cylindres M54 puis N52", "231 ch puis 218 ch", "2003-2008"],
        ["3.0si (roadster et Coupé)", "6 cylindres N52", "265 ch", "2006-2008"],
        ["Z4 M (roadster et Coupé)", "6 cylindres S54 de 3,2 l", "343 ch", "2006-2008"],
      ],
      caption: "Source : Wikipedia. Le Coupé n'existe qu'en 3.0si et en Z4 M.",
    },
    {
      type: "p",
      text: "Avant 2006, le haut de gamme est la **3.0i à moteur M54** de 231 ch, une valeur sûre. Après le restylage, la **3.0si** de 265 ch, avec le N52 en partie en magnésium, devient la version la plus vive hors M. Boîte manuelle 6 rapports sur tous les modèles après 2006, et boîte automatique 6 rapports en option.",
    },

    { type: "h2", id: "z4m", text: "Les Z4 M : le moteur de la M3 E46" },
    {
      type: "p",
      text: "La **Z4 M** reçoit le six-cylindres **S54** de la M3 E46 : 3,2 litres, papillons individuels, 343 ch et un régime maximal de 8 000 tr/min. Elle n'existe qu'en boîte manuelle 6 rapports, avec un différentiel autobloquant M, des freins de M3, des pneus classiques (pas de run-flat) et une **direction hydraulique**, plus directe que la direction électrique des autres Z4. Le 0 à 100 km/h prend environ 5 secondes.",
    },
    {
      type: "p",
      text: "BMW annonce **5 387 Z4 M Roadster** et **4 581 Z4 M Coupé** (d'autres sources donnent 5 070 et 4 275). Le M Coupé a servi de base à la Z4 M Coupé GT3 de compétition. C'est aujourd'hui la Z4 la plus recherchée.",
    },

    { type: "h2", id: "verifier", text: "Les points à vérifier" },
    {
      type: "callout",
      tone: "warning",
      text: "**La direction électrique** des Z4 non M est le premier point à contrôler. Le moteur d'assistance est intégré à la colonne : en cas de panne, la direction devient très lourde, un voyant s'allume et la puissance du moteur peut être réduite. La pièce neuve coûte environ 2 600 £ au Royaume-Uni, hors pose et codage. Essayez la voiture à l'arrêt et en manœuvre, volant braqué à fond.",
    },
    {
      type: "list",
      items: [
        "**Capote** : vérifiez qu'elle s'ouvre et se ferme sans à-coups. Sur le roadster, le moteur de capote est logé dans une cavité qui peut se remplir d'eau si les évacuations sont bouchées, ce qui finit par le griller. Contrôlez aussi les fuites hydrauliques du mécanisme et l'état de la toile.",
        "**Moteurs M54 (avant 2006)** : consommation d'huile à kilométrage élevé, reniflard (CCV), joints VANOS, valve DISA et joint du support de filtre à huile qui fuit.",
        "**Moteurs N52 (après 2006)** : pompe à eau électrique et thermostat qui lâchent souvent vers 100 000 miles, et réchauffeur du reniflard concerné par des rappels.",
        "**Z4 M (S54)** : coussinets de bielles et VANOS, comme sur la M3 E46. Demandez les factures ; un remplacement préventif des coussinets est un vrai plus.",
        "**Trains roulants** : géométrie, silentblocs, et pneus run-flat qui rendent le confort sec. Beaucoup de propriétaires passent en pneus classiques, avec une bombe anti-crevaison.",
        "**Carrosserie** : la corrosion est rare sur la Z4. Méfiez-vous plutôt des traces d'accident sur ces voitures souvent menées vite.",
      ],
    },

    { type: "h2", id: "choisir", text: "Quelle Z4 choisir ?" },
    {
      type: "p",
      text: "Pour la balade, une **2.5i ou 3.0i** de la première série est confortable et ne coûte pas cher. Pour le plaisir de conduite, visez une **3.0si**, idéalement en **Coupé**, plus rigide et plus rare (environ 12 800 exemplaires). La **Z4 M**, roadster ou Coupé, est la version de collection, celle dont la cote progresse le plus.",
    },

    { type: "h2", id: "prix", text: "Quel budget ?" },
    {
      type: "p",
      text: "D'après les annonces en France en 2026, une **Z4 2.2i, 2.5i ou 3.0i** s'affiche le plus souvent entre **12 000 et 20 000 €**. Un **Coupé 3.0si** se trouve entre **21 000 et 30 000 €**. Les **Z4 M** s'affichent généralement entre **35 000 et 65 000 €** : par exemple autour de 44 000 € pour un M Roadster français suivi et de 50 000 € pour un M Coupé en excellent état. Comparez avec les [annonces BMW Z4](/modeles/bmw/z4#annonces) du site.",
    },
    {
      type: "p",
      text: "Pour une sportive japonaise de la même génération, lisez aussi notre dossier sur la [Nissan 370Z](/dossiers/nissan-370z-v6-fiabilite-pannes-prix-achat), et pour la BMW à moteur S54, notre [guide d'achat des BMW E38 et E46](/dossiers/guide-achat-bmw-e38-e46).",
    },
  ],
  sources: [
    { title: "Wikipedia (EN) — BMW Z4 (E85)", url: "https://en.wikipedia.org/wiki/BMW_Z4_(E85)" },
    { title: "BMW Group Classic — BMW Z4 (E85/E86)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1307-1.bmw-z4-e85-e86.html" },
    { title: "BMW Group Classic — BMW Z4 M Coupé (E86)", url: "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-1187-1.bmw-z4-m-coupe-e86.html" },
    { title: "BMW M — BMW Z4 M Coupé E86", url: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-z4-m-coupe-e86.html" },
    { title: "Classic & Sports Car — Buyer's guide BMW Z4", url: "https://www.classicandsportscar.com/node/49452" },
    { title: "BMWBlog — BMW Z4 E86 3.0si Coupé buyer's guide", url: "https://www.bmwblog.com/2023/08/22/bmw-z4-e86-3-0si-coupe-buyers-guide/" },
    { title: "Parkers — Used BMW Z4 Roadster (2003)", url: "https://parkers.co.uk/bmw/z4/roadster-2003/used-review" },
    { title: "Drive-My — Buying guide BMW Z4 E85/E86", url: "https://www.drives.today/posts/49/buyers-guide/bmw-z4-e85e86/richard-dredge.html" },
    { title: "Caradisiac — BMW Z4 E86 Coupé", url: "https://www.caradisiac.com/BMW-Z-40455.htm" },
    { title: "Classic Trader — BMW Z4 à vendre", url: "https://www.classic-trader.com/fr/voitures/recherche/bmw/z4" },
    { title: "AutoUncle — BMW Z4 coupé d'occasion", url: "https://www.autouncle.fr/fr/voitures-occasion/BMW/Z4/b-coupe" },
  ],
  models: [{ make: "bmw", model: "z4", label: "BMW Z4 (E85/E86)" }],
};
