import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 13/12/2026 (Mercedes-Benz, Motor1 DE et FR, Caradisiac, automobile-sportive, MB Club UK,
// Hagerty UK, Auto Bild, Classic.com). Le partage 500 E / E 500 de la production n'est publié nulle part ;
// le nombre d'E 500 Limited varie selon les sources (500 ou 951) ; les prix sont des ordres de grandeur.
export const mercedes500eW124: Dossier = {
  slug: "mercedes-500e-e500-w124-histoire-porsche-achat",
  category: "modele",
  title: "Mercedes 500 E / E 500 (W124) : la berline assemblée par Porsche, et comment bien l'acheter",
  seoTitle: "Mercedes 500 E / E 500 W124 : histoire, Porsche, pannes et prix",
  description:
    "La Mercedes 500 E puis E 500 (W124) de 1990 à 1995 : V8 de 326 ch, assemblage chez Porsche, E 500 Limited et E 60 AMG, faisceau moteur, points à vérifier et prix en 2026.",
  publishedAt: "2026-12-13",
  updatedAt: "2026-12-13",
  intro:
    "Une W124 d'apparence sage, des ailes à peine élargies, et sous le capot le V8 de la SL 500 : la 500 E est la berline de père de famille qui roule à 250 km/h. Assemblée en partie par Porsche, produite à un peu plus de 10 000 exemplaires, elle est devenue l'une des Mercedes youngtimer les plus recherchées. Voici son histoire, ses versions et ce qu'il faut vérifier avant d'acheter.",
  blocks: [
    { type: "h2", id: "porsche", text: "Une Mercedes construite chez Porsche" },
    {
      type: "p",
      text: "À la fin des années 1980, les ingénieurs de Mercedes sont occupés par la nouvelle Classe S. La marque confie donc à **Porsche** le développement d'une W124 à moteur V8, le « Projekt 2758 ». Les ailes élargies ne passent pas sur la chaîne de Sindelfingen, et Porsche a de la capacité libre : c'est lui qui assemblera les voitures, dans son atelier Rössle-Bau de Zuffenhausen, celui de la 959.",
    },
    {
      type: "p",
      text: "Chaque voiture fait la navette entre les deux usines : emboutissage à Sindelfingen, caisse assemblée à Zuffenhausen, peinture à Sindelfingen, moteur et finition chez Porsche, puis contrôle et livraison chez Mercedes. Il faut **18 jours** par voiture.",
    },
    {
      type: "facts",
      rows: [
        { label: "Présentation", value: "Mondial de l'automobile de Paris, octobre 1990 ; ventes à partir du printemps 1991" },
        { label: "Nom", value: "**500 E** jusqu'en 1993, puis **E 500** après le restylage" },
        { label: "Fin de production", value: "Avril 1995" },
        { label: "Production", value: "**10 479** exemplaires au total, E 60 AMG comprises (chiffre Mercedes)" },
        { label: "Prix neuve", value: "568 700 F en France en 1992" },
      ],
    },

    { type: "h2", id: "technique", text: "Le V8 M119 et un châssis revu" },
    {
      type: "p",
      text: "Le moteur est le **M119**, un V8 de 4 973 cm³ à 32 soupapes repris de la SL 500 : **326 ch** et 480 Nm au lancement, puis 320 ch et 470 Nm à partir d'octobre 1992. Il est associé à une **boîte automatique à 4 rapports**. La vitesse est bridée à 250 km/h, et le 0 à 100 km/h se fait en 6 secondes environ (5,9 à 6,5 s selon les sources). La voiture pèse environ 1 700 kg.",
    },
    {
      type: "list",
      items: [
        "Voies élargies de 37 mm à l'avant et 38 mm à l'arrière, d'où les ailes gonflées",
        "Suspension abaissée, correcteur d'assiette hydraulique à l'arrière, nombreuses pièces de la SL 500",
        "Freins à étriers 4 pistons et disques de 300 mm à l'avant, puis de **320 mm à partir de 1993**",
        "Antipatinage ASR de série, qu'on ne peut pas désactiver",
        "Pneus 255/55 ZR16",
      ],
    },

    { type: "h2", id: "versions", text: "500 E, E 500, Limited et E 60 AMG" },
    {
      type: "table",
      head: ["Version", "Années", "Particularités"],
      rows: [
        ["500 E", "1990-1993", "Première face avant, 326 ch puis 320 ch à partir d'octobre 1992"],
        ["E 500", "1993-1995", "Restylage : capot, calandre, feux et coffre nouveaux, baguettes couleur carrosserie, freins de 320 mm"],
        ["E 500 Limited", "1994-1995", "Noire ou argent, jantes façon 190 E Evo II, cuir bicolore, boiseries spécifiques ; 500 ou 951 exemplaires selon les sources"],
        ["E 60 AMG", "1993-1994", "V8 6.0 de 375 ch, environ 45 exemplaires, cote environ trois fois supérieure"],
      ],
      caption: "Sources : Mercedes-Benz, Motor1, automobile-sportive, Hagerty UK.",
    },
    {
      type: "p",
      text: "Toutes les versions sont rattachées à la [fiche Mercedes 500E](/modeles/mercedes-benz/500e) du catalogue. Pour une Mercedes sportive plus abordable de la même époque, lisez aussi notre dossier sur la [Mercedes 190 E (W201)](/dossiers/mercedes-190e-w201-histoire-moteurs-achat).",
    },

    { type: "h2", id: "verifier", text: "Les points à vérifier" },
    {
      type: "callout",
      tone: "warning",
      text: "**Le faisceau moteur est le point n°1.** Sur les Mercedes de 1992 à 1996, l'isolant des câbles est biodégradable et se désagrège avec la chaleur du moteur, avec des risques de panne et même d'incendie. Inspectez les connecteurs des capteurs, et prévoyez le remplacement des faisceaux supérieur et inférieur (environ 1 200 £ chez un spécialiste au Royaume-Uni) s'il n'a pas été fait.",
    },
    {
      type: "list",
      items: [
        "**Chaîne de distribution** : la chaîne double casse rarement, mais ses patins en plastique durcissent avec la chaleur et peuvent casser. Un bruit de chaîne au démarrage impose une intervention immédiate. Au-delà de 240 000 km environ, chaîne, tendeur et patins sont à remplacer.",
        "**Correcteur d'assiette arrière** : des sphères fatiguées donnent une suspension sautillante (environ 600 £ à remplacer).",
        "**Corrosion** : ailes avant, passages de roue, bas de portes, bords de coffre, berceaux, **points de levage**, planchers et sous le bocal de lave-glace. Une aile neuve spécifique coûte plus de 1 200 £.",
        "**Boîte automatique** : passages doux et sans à-coups. Vidange avec filtre tous les 65 000 km environ.",
        "**Suspension** : triangles inférieurs avant, rotules arrière et bras du train multibras arrière, chers à remplacer.",
        "**Refroidissement et climatisation** : viscocoupleur, radiateur, pompe à eau, condenseur de climatisation qui fuit.",
        "**Consommation** : comptez 17 à 20 l/100 km en usage réel.",
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: "Faites inspecter la voiture par un spécialiste Mercedes, et demandez les factures du faisceau et de la distribution : ce sont les deux postes qui font varier le prix de plusieurs milliers d'euros.",
    },

    { type: "h2", id: "prix", text: "Quel budget ?" },
    {
      type: "p",
      text: "La cote a fortement monté. Selon Auto Bild (juillet 2026), la plupart des annonces en Europe commencent désormais vers **50 000 €**, contre environ 30 000 € il y a cinq ans. Motor1 France situe une 500 E ou E 500 courante à **40 000 € au moins**, et une E 500 Limited autour de **60 000 €**. Les exemplaires exceptionnels dépassent 90 000 € en France, et Hagerty UK place une très belle voiture autour de 60 000 £. Comparez avec les [annonces Mercedes 500E](/modeles/mercedes-benz/500e#annonces) avant de vous décider.",
    },
  ],
  sources: [
    { title: "Mercedes-Benz — 500 E (jalons de la marque)", url: "https://www.mercedes-benz.com/en/innovation/milestones/mercedes-benz-500-e/" },
    { title: "Motor1 (DE) — Mercedes 500 E W 124", url: "https://de.motor1.com/news/408651/mercedes-500-e-w-124/" },
    { title: "Motor1 (FR) — Mercedes E 500 Limited", url: "https://fr.motor1.com/news/792111/mercedes-e-500-limited-dernier-exemplaire-musee-usine/" },
    { title: "Caradisiac — Mercedes E 500 W124, éloge de la discrétion", url: "https://www.caradisiac.com/Mercedes-E-500-serie-W124-eloge-de-la-discretion-46202.htm" },
    { title: "Automobile-sportive — Mercedes 500 E", url: "https://www.automobile-sportive.com/guide/mercedes/500e.php" },
    { title: "MB Club UK — W124 E500 / 500E buyer's guide", url: "https://forums.mbclub.co.uk/threads/mercedes-w124-e500-500e-buyers-guide.220984/" },
    { title: "Hagerty UK — Buyer's guide Mercedes W124", url: "https://www.hagerty.co.uk/articles/buyers-guide-mercedes-w124/" },
    { title: "Auto Bild — Mercedes 500 E W 124 d'occasion", url: "https://www.autobild.de/artikel/mercedes-benz-500-e-w-124-gebrauchtwagen-oldtimer-limousine-preis-selten-28682079.html" },
  ],
  models: [{ make: "mercedes-benz", model: "500e", label: "Mercedes-Benz 500E (W124)" }],
};
