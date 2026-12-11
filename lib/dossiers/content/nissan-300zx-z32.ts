import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 11/11/2026 (Automobile Sportive, Hagerty février 2025, Capcar juillet 2026).
// Les prix sont des estimations de marché, pas une cote officielle.
export const nissan300zxZ32: Dossier = {
  slug: "nissan-300zx-z32-twin-turbo-entretien-pannes-achat",
  category: "modele",
  title: "Nissan 300ZX (Z32) Twin Turbo : l'histoire de la GT japonaise, son entretien et comment bien l'acheter",
  seoTitle: "Nissan 300ZX Z32 Twin Turbo : histoire, pannes, entretien et prix",
  description:
    "La Nissan 300ZX Z32 de 1989 à 2000 : V6 biturbo de 280 ch, quatre roues directrices HICAS, pannes courantes, courroie de distribution, points à vérifier et prix.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-11-11",
  intro:
    "Ligne basse, toit en T, V6 biturbo et quatre roues directrices : à sa sortie, la 300ZX Z32 était l'une des sportives les plus avancées du monde. Rare en France, où seul le biturbo a été vendu, elle reste bien moins chère que ses rivales européennes de l'époque. Sa technique a toutefois un prix à l'entretien. Voici son histoire, ses points faibles et ce qu'il faut vérifier avant d'acheter.",
  cover: { src: "/images/dossiers/nissan-300zx-z32.jpg", alt: "Nissan 300ZX Twin Turbo jaune de 1991 au bord d'une rivière", credit: { label: "Photo : Cjp24 / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Nissan_300ZX_Twin_Turbo,_1991_(1).jpg" } },
  blocks: [
    { type: "h2", id: "histoire", text: "1989 : la Z entre dans l'ère du biturbo" },
    {
      type: "p",
      text: "La Z32 succède à la 300ZX Z31 et apparaît **fin 1989** comme modèle 1990. Selon Automobile Sportive, c'est l'une des premières voitures de série entièrement dessinées sur ordinateur, avec un Cx de **0,32**. Aux États-Unis, la presse l'accueille très bien : selon Hagerty, elle figure six années de suite dans le classement des dix meilleures voitures de Car and Driver.",
    },
    {
      type: "p",
      text: "En France, elle est vendue **374 000 francs en 1991**, uniquement en version biturbo, et disparaît du catalogue en **1996**. Elle reste produite pour le Japon jusqu'en **2000**. Sa descendante, la 350Z, n'arrive qu'en 2002.",
    },
    {
      type: "facts",
      rows: [
        { label: "Production", value: "1989 à 2000 (vendue en France jusqu'en 1996)" },
        { label: "Total", value: "**164 170** exemplaires toutes versions (Automobile Sportive)" },
        { label: "Moteur", value: "V6 VG30DETT de 2 960 cm³, deux turbos Garrett et deux échangeurs" },
        { label: "Puissance fiscale", value: "15 CV" },
      ],
    },

    { type: "h2", id: "versions", text: "Les versions" },
    {
      type: "table",
      head: ["Version", "Moteur", "Puissance", "À savoir"],
      rows: [
        ["Twin Turbo", "V6 3,0 l biturbo", "280 ch (300 ch SAE aux États-Unis)", "La seule vendue en France"],
        ["Atmosphérique", "V6 3,0 l", "222 ch SAE", "Jamais importée en France"],
        ["Deux places à toit en T", "-", "-", "La carrosserie la plus courante"],
        ["2+2", "-", "-", "Empattement allongé, places arrière symboliques"],
        ["Slicktop", "-", "-", "Toit fixe, à partir de 1991, rare"],
        ["Cabriolet", "-", "-", "À partir de 1993, pas vendu en Europe"],
      ],
      caption: "D'après Automobile Sportive et Hagerty. Les puissances SAE américaines ne se comparent pas directement aux chevaux DIN européens.",
    },
    {
      type: "table",
      head: ["Twin Turbo", "Valeur"],
      rows: [
        ["Couple", "375 Nm à 3 600 tr/min"],
        ["Poids", "1 585 kg"],
        ["0 à 100 km/h", "6,5 s"],
        ["Vitesse maxi", "250 km/h"],
        ["Boîtes", "Manuelle 5 vitesses ou automatique 4 vitesses, moins puissante"],
        ["Direction", "Quatre roues directrices Super HICAS, hydraulique jusqu'en 1994 puis électrique"],
      ],
      caption: "Données Automobile Sportive et Hagerty.",
    },

    { type: "h2", id: "entretien", text: "Entretien et pannes courantes" },
    {
      type: "callout",
      tone: "warning",
      text: "**Le compartiment moteur est très encombré** : deux turbos, deux échangeurs et un V6 en long y tiennent à peine. Selon Automobile Sportive, chaque intervention y est longue, donc chère. La **courroie de distribution** se change tous les 7 ans ou environ 96 000 km (60 000 miles selon Hagerty).",
    },
    {
      type: "table",
      head: ["Symptôme ou point", "Cause probable", "Solution"],
      rows: [
        ["Fumée bleue, sifflement, manque de puissance", "Turbos usés par l'âge ou le kilométrage", "Remplacement ou réfection des deux turbos, main-d'œuvre importante"],
        ["Voyant HICAS allumé", "Fuite des durites du système hydraulique (jusqu'en 1994)", "Réparation du circuit ; certains propriétaires le neutralisent"],
        ["Freinage qui vibre", "Étriers avant en aluminium des premières années qui se déforment", "Les étriers en fonte des versions suivantes sont plus durables"],
        ["Eau dans l'habitacle", "Joints du toit en T rétractés, évacuations bouchées", "Joints neufs et nettoyage des évacuations"],
        ["Claquements à l'arrière", "Silentblocs du différentiel ou arbre de transmission", "Remplacement des silentblocs"],
        ["Cuir craquelé, plastiques décolorés", "Vieillissement de l'intérieur", "Réfection, pièces d'origine rares"],
      ],
      caption: "D'après Hagerty et Automobile Sportive. Le moteur et les boîtes sont réputés solides ; les poussoirs hydrauliques ne demandent pas de réglage.",
    },
    {
      type: "p",
      text: "Pour préserver les turbos, Automobile Sportive conseille de **respecter la montée en température**, de laisser tourner le moteur au ralenti quelques instants avant de l'arrêter après un roulage soutenu, et de faire des **vidanges rapprochées**.",
    },

    { type: "h2", id: "achat", text: "Acheter une 300ZX : les points à vérifier" },
    {
      type: "list",
      items: [
        "**Historique** : factures de distribution, de turbos et d'embrayage",
        "**Carrosserie** : Hagerty conseille un mesureur d'épaisseur de peinture, car les réparations après choc mal faites sont fréquentes ; sur les modèles d'avant 1995, un bas de bouclier couleur caisse signale une repeinte (il était gris anthracite d'origine)",
        "**Rouille** : rare sous forme grave, mais surveille bas de caisse, encadrements de portes et vernis des teintes métallisées",
        "**Toit en T** : étanchéité et état des joints",
        "**Modifications** : beaucoup de 300ZX ont été préparées ; une voiture proche de l'origine vaut plus et pose moins de questions",
        "**Boîte** : la manuelle est la plus recherchée ; Hagerty retire 15 % à la valeur d'une automatique",
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: "Les premières 300ZX ont dépassé 30 ans : elles peuvent prétendre à la **carte grise de collection**. Voir notre [guide de la carte grise de collection](/dossiers/carte-grise-collection-conditions-demarches-avantages).",
    },

    { type: "h2", id: "prix", text: "Combien coûte une 300ZX ?" },
    {
      type: "table",
      head: ["Repère", "Prix", "Source"],
      rows: [
        ["Cote en France", "15 000 à 25 000 €", "Capcar, juillet 2026"],
        ["Twin Turbo en excellent état, aux États-Unis", "environ 43 100 $", "Hagerty, février 2025"],
        ["Il y a une dizaine d'années, pour comparaison", "8 000 à 12 000 €", "Automobile Sportive"],
      ],
      caption: "Estimations de marché, pas une cote officielle. Les exemplaires vendus neufs en France sont rares ; beaucoup de 300ZX à vendre sont des imports japonais ou américains.",
    },
    {
      type: "p",
      text: "Suis les annonces sur la [fiche 300ZX (Z32)](/modeles/nissan/300zx-z32) et active l'alerte pour être prévenu.",
    },

    { type: "h2", id: "ressources", text: "Ressources" },
    {
      type: "list",
      items: [
        "À lire aussi : [Nissan 370Z](/dossiers/nissan-370z-v6-fiabilite-pannes-prix-achat), la Z moderne en passe de devenir youngtimer",
        "Les autres japonaises du catalogue : [Skyline GT-R (R32)](/modeles/nissan/skyline-gtr-r32) et [Mazda MX-5 NA](/dossiers/mazda-mx-5-na-histoire-entretien-pannes-achat)",
        "Note la distribution et les vidanges dans [Mon Garage](/garage) : le carnet te prévient avant l'échéance",
      ],
    },
  ],
  sources: [
    { title: "Automobile Sportive – Nissan 300ZX Twin Turbo (Z32)", url: "https://www.automobile-sportive.com/guide/nissan/300zx.php" },
    { title: "Hagerty – Your handy 1990–96 Nissan 300ZX buyer's guide (février 2025)", url: "https://hagerty.com/media/market-trends/hagerty-insider/your-handy-1990-096-nissan-300zx-buyers-guide" },
    { title: "Capcar – Youngtimers japonais JDM (juillet 2026)", url: "https://www.capcar.fr/blog/youngtimers-japonais-jdm" },
  ],
  models: [{ make: "nissan", model: "300zx-z32", label: "Nissan 300ZX (Z32)" }],
};
