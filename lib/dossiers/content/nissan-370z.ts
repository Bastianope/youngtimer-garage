import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 11/11/2026 (Automobile Sportive, Motor1 juillet et septembre 2020, What Car?,
// RPM, 8020 Automotive, annonces L'argus). Les prix sont des annonces, pas une cote officielle.
export const nissan370z: Dossier = {
  slug: "nissan-370z-v6-fiabilite-pannes-prix-achat",
  category: "modele",
  title: "Nissan 370Z : fiabilité, pannes connues et comment bien acheter le futur youngtimer",
  seoTitle: "Nissan 370Z : fiabilité, problèmes connus, Nismo et prix d'occasion",
  description:
    "La Nissan 370Z de 2009 à 2020 : V6 3.7 de 328 à 344 ch, Nismo et Roadster, pannes connues (joints de galerie d'huile, émetteur d'embrayage), entretien et prix.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-11-11",
  intro:
    "Dernier coupé Z vendu en France, la 370Z a quitté le catalogue en 2020, chassée par un malus de 20 000 €. Son successeur n'a jamais été importé en Europe. Un V6 atmosphérique de 3,7 litres, une propulsion et une boîte manuelle : la recette devient rare, et la 370Z prend doucement le chemin du youngtimer. Voici ses versions, ses pannes connues et ce qu'il faut vérifier avant d'acheter.",
  cover: { src: "/images/dossiers/nissan-370z.jpg", alt: "Nissan 370Z grise vue de trois quarts avant", credit: { label: "Photo : M 93 / Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Nissan_370Z_front_20100718.jpg" } },
  blocks: [
    { type: "h2", id: "histoire", text: "2009 : la Z passe à 3,7 litres" },
    {
      type: "p",
      text: "La 370Z remplace la 350Z en **2009**. Elle conserve la plateforme de sa devancière, mais devient plus courte et plus rigide, et son V6 passe de 3,5 à **3,7 litres**. Elle étrenne une fonction alors inédite, le **SynchroRev Match**, qui donne automatiquement le coup de gaz au rétrogradage sur la boîte manuelle. Le Roadster suit en 2010.",
    },
    {
      type: "p",
      text: "Vendue **40 900 €** à son lancement en France, elle reste au catalogue onze ans. En 2020, ses 274 g de CO₂/km lui valent le **malus maximal de 20 000 €**, soit 59 % de son prix de base selon Motor1. Nissan la retire de la vente en **juillet 2020**, quelques semaines après le Roadster. En septembre 2020, Nissan annonce que la nouvelle Z ne sera pas vendue en Europe.",
    },
    {
      type: "facts",
      rows: [
        { label: "Commercialisation en France", value: "Avril 2009 à juillet 2020" },
        { label: "Moteur", value: "V6 VQ37VHR de 3 696 cm³, distribution variable VVEL, atmosphérique" },
        { label: "Boîtes", value: "Manuelle 6 vitesses avec SynchroRev Match ou automatique 7 vitesses" },
        { label: "Puissance fiscale", value: "23 CV" },
      ],
    },

    { type: "h2", id: "versions", text: "Quelle version choisir ?" },
    {
      type: "table",
      head: ["Version", "Puissance", "Couple", "À savoir"],
      rows: [
        ["Coupé (2009)", "331 ch", "366 Nm", "Puissance de lancement"],
        ["Coupé (fin de carrière)", "328 ch", "363 Nm", "Normes antipollution plus sévères"],
        ["Roadster", "328 à 331 ch", "363 à 366 Nm", "Capote électrique, retiré en 2020"],
        ["Nismo", "344 ch", "371 Nm", "Châssis, aérodynamique et échappement revus"],
        ["Édition Nürburgring", "331 ch", "366 Nm", "80 exemplaires pour l'Europe, jaune uniquement"],
      ],
      caption: "D'après Automobile Sportive (2009) et Motor1 (2020).",
    },
    {
      type: "p",
      text: "Le coupé en **boîte manuelle** est la version la plus recherchée et celle qui a le plus de chances de prendre de la valeur. Selon Automobile Sportive, il pèse **1 496 kg**, passe de 0 à 100 km/h en **5,3 s** et atteint 250 km/h, vitesse bridée. La **Nismo** est la plus désirable, mais aussi la plus rare.",
    },

    { type: "h2", id: "entretien", text: "Entretien et pannes courantes" },
    {
      type: "callout",
      tone: "warning",
      text: "**Le point à connaître : les joints de galerie d'huile.** Sur les moteurs jusqu'à 2012, ces joints du carter de distribution peuvent lâcher d'un coup, avec une chute brutale de la pression d'huile. Selon 8020 Automotive, il faut couper le moteur immédiatement et faire remorquer la voiture, car rouler même quelques secondes peut détruire le moteur. Le remplacement préventif, avec des joints révisés, coûte **1 600 à 3 500 $** aux États-Unis.",
    },
    {
      type: "table",
      head: ["Symptôme", "Cause probable", "Solution"],
      rows: [
        ["Voyant de pression d'huile, mode dégradé, codes P0011 et P0021", "Joints de galerie d'huile (jusqu'à 2012)", "Arrêt immédiat, remplacement des joints"],
        ["Niveau d'huile qui baisse entre deux vidanges", "Consommation d'huile, plus fréquente à fort kilométrage", "Contrôle régulier du niveau ; la chaîne de distribution n'aime pas manquer d'huile"],
        ["Pédale d'embrayage dure ou qui reste au plancher", "Émetteur ou récepteur d'embrayage défaillant", "Remplacement, souvent avec une version améliorée"],
        ["La voiture refuse de démarrer, volant bloqué", "Antivol de direction électronique (surtout 2009 à 2011)", "Remplacement du module ; méfiance si un fusible a simplement été retiré"],
        ["Surchauffe, fuite de liquide de refroidissement", "Pompe à eau, usure vers 160 000 km", "Remplacement, à faire sans attendre"],
        ["Raté d'allumage, bruit de ferraille à l'échappement", "Catalyseurs colmatés après des surchauffes", "Diagnostic ; garder le refroidissement en parfait état"],
        ["Boîte bruyante au ralenti, en première", "Caractéristique connue de la boîte manuelle", "Normal dans une certaine mesure, à faire écouter si excessif"],
        ["Hayon qui ne s'ouvre plus ou ne tient plus", "Mécanisme d'ouverture et vérins fragiles", "Remplacement du mécanisme ou des vérins"],
      ],
      caption: "D'après 8020 Automotive, What Car? et RPM. RPM juge la fiabilité générale très bonne et l'entretien raisonnable.",
    },
    {
      type: "table",
      head: ["Entretien", "Intervalle"],
      rows: [
        ["Bougies", "5 ans ou environ 87 000 km"],
        ["Huile de boîte et de différentiel", "3 ans ou environ 58 000 km"],
        ["Distribution", "Par chaîne, sans remplacement périodique"],
      ],
      caption: "Intervalles cités par What Car? pour le marché britannique (54 000 et 36 000 miles). Le carnet d'entretien Nissan de la voiture fait foi.",
    },

    { type: "h2", id: "achat", text: "Acheter une 370Z : les points à vérifier" },
    {
      type: "list",
      items: [
        "**Joints de galerie d'huile** : sur une voiture jusqu'à 2012, demande la facture du remplacement",
        "**Antivol de direction** : vérifie qu'il a été remplacé et qu'aucun fusible n'a été retiré pour le neutraliser",
        "**Embrayage** : pédale ferme et progressive, aucun patinage",
        "**Usure des pneus** : une usure irrégulière trahit une géométrie déréglée ou un choc",
        "**Modifications** : beaucoup de 370Z ont été préparées ou ont roulé sur circuit ; privilégie une voiture d'origine et demande les factures des travaux",
        "**Hayon** : il doit s'ouvrir et rester ouvert",
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: "**Attention aux frais d'immatriculation.** Avec 23 CV fiscaux, la carte grise coûte cher dans la plupart des régions. Et une 370Z importée d'occasion, immatriculée pour la première fois en France, paie le malus, réduit selon son âge. Fais la simulation avant d'acheter à l'étranger.",
    },

    { type: "h2", id: "prix", text: "Combien coûte une 370Z ?" },
    {
      type: "table",
      head: ["Années", "Kilométrage", "Prix demandés"],
      rows: [
        ["2009 à 2011", "70 000 à 150 000 km", "environ 25 000 à 32 000 €"],
        ["2014 à 2016", "90 000 à 105 000 km", "environ 28 500 à 40 000 €"],
        ["2017 et 2018", "20 000 à 30 000 km", "environ 37 000 à 51 000 €"],
      ],
      caption: "Annonces affichées sur L'argus, consultées le 11 novembre 2026. Ce sont des prix demandés, pas des prix de vente. Les Nismo et les éditions limitées se négocient au-dessus.",
    },
    {
      type: "p",
      text: "Les prix tiennent bien pour une voiture de cet âge, signe que la 370Z s'installe parmi les futurs collectors. Suis le marché sur la [fiche 370Z](/modeles/nissan/370z), avec l'alerte pour être prévenu d'une nouvelle annonce.",
    },

    { type: "h2", id: "ressources", text: "Ressources" },
    {
      type: "list",
      items: [
        "À lire aussi : [Nissan 300ZX (Z32) Twin Turbo](/dossiers/nissan-300zx-z32-twin-turbo-entretien-pannes-achat), l'ancêtre youngtimer de la 370Z",
        "Note l'entretien de ta 370Z dans [Mon Garage](/garage) : le carnet calcule les prochaines échéances",
      ],
    },
  ],
  sources: [
    { title: "Automobile Sportive – Essai Nissan 370Z (2009)", url: "https://www.automobile-sportive.com/guide/nissan/370z.php" },
    { title: "Motor1 – Nissan retire le 370Z de son catalogue français (juillet 2020)", url: "https://fr.motor1.com/news/435160/nissan-370z-france-fin/" },
    { title: "Motor1 – La nouvelle Nissan Z ne viendra pas en Europe (septembre 2020)", url: "https://fr.motor1.com/news/444263/nissan-z-commercialisation-prix-france-europe/" },
    { title: "What Car? – Used Nissan 370Z 2009-2020 reliability", url: "https://whatcar.com/nissan/370z/coupe/used-review/n24316/advice" },
    { title: "RPM – Véhicules d'occasion : Nissan 370Z de 2009 à 2020", url: "https://rpmweb.ca/actualites-et-chroniques/chroniques/vehicules-occasion/vehicules-doccasion-nissan-370z-de-2009-a-2020" },
    { title: "8020 Automotive – Nissan VQ37VHR engine problems", url: "https://8020automotive.com/nissan-vq37vhr-engine-problems/" },
    { title: "L'argus – Nissan 370Z I (Z34)", url: "https://www.largus.fr/Nissan_370z_I-Z34.html" },
  ],
  models: [{ make: "nissan", model: "370z", label: "Nissan 370Z" }],
};
