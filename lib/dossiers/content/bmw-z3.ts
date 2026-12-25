import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 25/12/2026 (Wikipedia EN, BMW Group Classic, Auto Express, Classics World, Sports Car Market,
// AutoScout24, auto motor und sport, L'argus, Classic Trader, AutoUncle, Caradisiac). Les chiffres de
// production varient selon les sources ; les prix sont des prix affichés, pas des prix de vente.
export const bmwZ3: Dossier = {
  slug: "bmw-z3-roadster-coupe-m-histoire-achat",
  category: "modele",
  title: "BMW Z3 : le roadster de James Bond, du 1.8 au M Coupé, et comment bien l'acheter",
  seoTitle: "BMW Z3 Roadster, Coupé et M : histoire, moteurs, pannes et prix",
  description:
    "La BMW Z3 de 1995 à 2002 : GoldenEye, moteurs 4 et 6 cylindres, Coupé « shooting brake », Z3 M Roadster et M Coupé, berceau arrière fragile, points à vérifier et prix en 2026.",
  publishedAt: "2026-12-25",
  updatedAt: "2026-12-25",
  intro:
    "Un long capot, des ouïes chromées sur les ailes, un habitacle à deux places : la Z3 a ramené BMW sur le terrain du petit roadster, face à la Mazda MX-5. Lancée par un film de James Bond, produite à près de 300 000 exemplaires aux États-Unis, elle reste l'un des cabriolets propulsion les plus accessibles des années 1990. Ses versions M, et surtout l'étrange M Coupé, sont devenues des pièces de collection.",
  cover: {
    src: "/images/bmw-z3.jpg",
    alt: "Aile avant et jante d'une BMW Z3 roadster bleue",
  },
  blocks: [
    { type: "h2", id: "histoire", text: "Un roadster lancé par James Bond" },
    {
      type: "p",
      text: "La Z3 est la première BMW fabriquée aux États-Unis, dans l'usine de **Spartanburg** (Caroline du Sud). La production démarre en septembre 1995, avec des moteurs 4 cylindres. Avant même sa sortie, elle apparaît dans **GoldenEye** (1995) : BMW prête deux prototypes bleus pour le tournage, sans contrepartie financière. L'opération fait connaître la voiture dans le monde entier, et les premiers clients acceptent jusqu'à un an d'attente.",
    },
    {
      type: "p",
      text: "Techniquement, la Z3 reprend beaucoup de pièces de la Série 3 : train avant de la E36 et train arrière à bras tirés de l'ancienne E30. Le dessin est de Joji Nagashima.",
    },
    {
      type: "facts",
      rows: [
        { label: "Production", value: "Septembre 1995 – juin 2002, à Spartanburg (États-Unis)" },
        { label: "Codes", value: "**E36/7** (roadster) et **E36/8** (coupé)" },
        { label: "Arrivée en France", value: "Début 1996, d'abord en 4 cylindres" },
        { label: "Production totale", value: "Environ **297 000** exemplaires, dont environ 17 800 coupés (chiffres à prendre avec prudence)" },
        { label: "Remplaçante", value: "[BMW Z4 (E85)](/dossiers/bmw-z4-e85-e86-histoire-z4-m-achat), lancée fin 2002" },
      ],
    },

    { type: "h2", id: "moteurs", text: "Les moteurs vendus en Europe" },
    {
      type: "table",
      head: ["Version", "Moteur", "Puissance", "Années"],
      rows: [
        ["1.8", "4 cylindres M43", "116 puis 118 ch", "1995-2000"],
        ["1.9", "4 cylindres 16 soupapes M44", "140 ch", "1995-1999"],
        ["1.9i", "4 cylindres M43", "118 ch", "2000-2002"],
        ["2.0", "6 cylindres M52", "150 ch", "1999-2000"],
        ["2.2i", "6 cylindres M54", "170 ch", "2000-2002"],
        ["2.8", "6 cylindres M52", "192-193 ch", "1996-2000"],
        ["3.0i", "6 cylindres M54", "231 ch", "2000-2002"],
        ["M Roadster / M Coupé", "6 cylindres S50 (M3 E36)", "321 ch", "1997-2000"],
        ["M Roadster / M Coupé", "6 cylindres S54 (M3 E46)", "325 ch", "2001-2002"],
      ],
      caption: "Sources : Wikipedia, AutoScout24. Aux États-Unis, les Z3 M ont eu un moteur S52 de 243 ch jusqu'en 2000.",
    },
    {
      type: "p",
      text: "Le restylage d'avril 1999 apporte de nouveaux feux arrière en L, une voie arrière élargie sur les 6 cylindres, une nouvelle console et le contrôle de stabilité DSC. Les M n'en profitent pas, mais reçoivent le moteur S54 en 2001.",
    },

    { type: "h2", id: "coupe-m", text: "Le Coupé et les versions M" },
    {
      type: "p",
      text: "Le **Z3 Coupé**, présenté à Francfort en 1997, est un ovni : un toit prolongé jusqu'à l'arrière, façon break de chasse, qui lui vaut le surnom de « chaussure de clown » dans les pays anglophones. Il rigidifie nettement la caisse et offre un vrai coffre. Il n'a existé qu'en 6 cylindres (2.8 puis 3.0i) et en M.",
    },
    {
      type: "p",
      text: "Les **Z3 M Roadster et M Coupé** reçoivent le six-cylindres de la M3, des ailes arrière élargies, quatre sorties d'échappement et un différentiel autobloquant. Environ **21 600** exemplaires ont été construits, dont **6 291 M Coupé** seulement selon BMW. Les M Coupé à moteur S54 (2001-2002) sont les plus rares : un peu plus de 1 100 exemplaires pour tous les marchés.",
    },

    { type: "h2", id: "verifier", text: "Les points à vérifier" },
    {
      type: "callout",
      tone: "warning",
      text: "**Le berceau arrière est le point n°1.** Les points d'ancrage du berceau et du différentiel sur la caisse peuvent se fissurer, surtout sur les 6 cylindres et les M menés durement. Regardez le plancher du coffre (points de soudure qui sautent) et, sous la voiture, la zone où le différentiel est fixé. La réparation consiste à souder des plaques de renfort, et coûte de 1 000 à 4 000 $ selon les sources américaines. Une voiture déjà renforcée avec factures est un plus.",
    },
    {
      type: "list",
      items: [
        "**Refroidissement** : vase d'expansion en plastique qui jaunit et se fend, pompe à eau à turbine plastique, durites durcies. Un ensemble refait est une bonne nouvelle, car une surchauffe peut abîmer la culasse des 6 cylindres.",
        "**Corrosion** : autour de la serrure du coffre, aux pieds de rétroviseurs, aux ancrages du différentiel et du berceau, et sur les bas de caisse et ailes arrière.",
        "**Suspension arrière** : silentblocs des bras tirés et coupelles d'amortisseurs arrière usés (bruits, voiture qui flotte).",
        "**VANOS** sur les 6 cylindres : bruit de cliquetis et perte de couple en bas régime si les joints sont fatigués.",
        "**Capote** : toile, lunette arrière en plastique (souvent jaunie ou fendue sur les premières), étanchéité. La capote électrique était en option.",
        "**Lève-vitres** et petites pannes électriques, sans gravité mais fréquentes.",
      ],
    },

    { type: "h2", id: "choisir", text: "Quelle Z3 choisir ?" },
    {
      type: "p",
      text: "Pour se balader au soleil, une **1.9 ou 2.0** suffit et coûte peu à l'entretien. La **2.8 et la 3.0i** offrent la sonorité et la souplesse du six-cylindres BMW pour un budget encore raisonnable : c'est le meilleur compromis. Le **Coupé 2.8 ou 3.0i** est plus rare et plus rigide, et sa cote progresse. Les **M** sont des voitures de collectionneur, à acheter avec un historique complet.",
    },

    { type: "h2", id: "prix", text: "Quel budget ?" },
    {
      type: "p",
      text: "Les prix affichés en France en 2026 donnent des ordres de grandeur : une **1.9 ou 2.0** entre **10 000 et 14 000 €**, une **2.8 ou 3.0i roadster** entre **15 000 et 20 000 €** (jusqu'à 35 000 € pour un 3.0i de première main exceptionnel), un **Coupé 2.8** entre **18 000 et 30 000 €**. Les **Z3 M Roadster** s'affichent entre **35 000 et 55 000 €**, et les **M Coupé** autour de **55 000 à 66 000 €**. Comparez avec les [annonces BMW Z3](/modeles/bmw/z3#annonces) du site.",
    },
    {
      type: "p",
      text: "Pour un roadster japonais de la même époque, lisez aussi notre dossier sur la [Mazda MX-5 NA](/dossiers/mazda-mx-5-na-histoire-entretien-pannes-achat), et pour l'autre BMW de collection des années 1990, celui sur la [BMW Série 8 (E31)](/dossiers/bmw-serie-8-e31-v12-v8-entretien-pannes-achat).",
    },
  ],
  sources: [
    { title: "Wikipedia (EN) — BMW Z3", url: "https://en.wikipedia.org/wiki/BMW_Z3" },
    { title: "Wikipedia (EN) — BMW M Coupé and Roadster", url: "https://en.wikipedia.org/wiki/BMW_Z4_M" },
    { title: "BMW M — BMW Z4 M Coupé (E86), chiffres de production des M", url: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-z4-m-coupe-e86.html" },
    { title: "Auto Express — BMW Z3 buying guide (1996-2002)", url: "https://www.autoexpress.co.uk/bmw/104942/bmw-z3-buying-guide-and-review-1996-2002" },
    { title: "Classics World — BMW Z3 buyer's guide", url: "https://classicsworld.co.uk/guides/bmw-z3-buyers-guide" },
    { title: "Sports Car Market — The last affordable manual BMW", url: "https://www.sportscarmarket.com/columns/profiles/affordable-classics/the-last-affordable-manual-bmw" },
    { title: "auto motor und sport — BMW Z3 Kaufberatung", url: "https://www.auto-motor-und-sport.de/oldtimer/bmw-z3-roadster-coupe-1996-2002/" },
    { title: "AutoScout24 — Gebrauchtwagentest BMW Z3", url: "https://www.autoscout24.at/informieren/testberichte/bmw/z3/gebrauchtwagentest-bmw-z3-1996-2002/" },
    { title: "Classic Trader — BMW Z3 à vendre", url: "https://www.classic-trader.com/fr/voitures/recherche/bmw/z3" },
    { title: "AutoUncle — Cote BMW Z3 M", url: "https://www.autouncle.fr/fr/voitures-occasion/BMW/Z3%20M" },
  ],
  models: [{ make: "bmw", model: "z3", label: "BMW Z3" }],
};
