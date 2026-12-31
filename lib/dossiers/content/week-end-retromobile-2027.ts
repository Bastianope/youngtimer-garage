import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 31/12/2026 : horaires et tarifs sur la FAQ officielle de Rétromobile (mise à jour d'octobre 2026),
// trajets calculés avec le comparateur TravelDirecto (aller le 5 février, retour le 7 février 2027, 2 voyageurs).
const TRAVELDIRECTO = "https://www.traveldirecto.com/fr";

export const weekEndRetromobile2027: Dossier = {
  slug: "week-end-retromobile-2027-paris",
  category: "rallyes",
  title: "Rétromobile 2027 : organiser son week-end à Paris (horaires, billets, trajet)",
  seoTitle: "Rétromobile 2027 : horaires, billets et venir à Paris en train",
  description:
    "Rétromobile du 3 au 7 février 2027 à Paris : horaires, prix des billets, accès à la Porte de Versailles, prix du trajet depuis 8 grandes villes et ventes aux enchères de la semaine.",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  intro:
    "Rétromobile, le grand salon parisien de la voiture de collection, ouvre du mercredi 3 au dimanche 7 février 2027 à Paris Expo Porte de Versailles. Pour beaucoup de passionnés de province, c'est l'occasion d'un week-end à Paris : salon le vendredi ou le samedi, ventes aux enchères dans la semaine, et pourquoi pas le match du Tournoi des Six Nations le samedi soir. Voici tout ce qu'il faut savoir pour l'organiser, du billet au trajet.",
  blocks: [
    { type: "h2", id: "essentiel", text: "L'essentiel" },
    {
      type: "facts",
      rows: [
        { label: "Dates", value: "Du mercredi 3 au dimanche 7 février 2027" },
        { label: "Lieu", value: "Paris Expo Porte de Versailles, halls 4 et 7" },
        { label: "Billet journée", value: "23 € en ligne, 25 € sur place" },
        { label: "Enfants", value: "Gratuit jusqu'à 11 ans avec un adulte, 12 € de 12 à 15 ans (sur place)" },
        { label: "Nocturne", value: "Vendredi 5 février jusqu'à 22 h" },
      ],
    },
    {
      type: "p",
      text: "Le hall 4 est consacré aux constructeurs en 2027. Le hall 6 accueille l'Ultimate Supercar Garage, qui demande un billet combiné. Une soirée de prévisualisation a lieu la veille, le mardi 2 février de 18 h à 23 h, à 120 €.",
    },

    { type: "h2", id: "horaires", text: "Horaires 2027" },
    {
      type: "table",
      head: ["Jour", "Horaires"],
      rows: [
        ["Mercredi 3 février", "10 h → 19 h"],
        ["Jeudi 4 février", "10 h → 20 h 30"],
        ["Vendredi 5 février", "10 h → 22 h (nocturne)"],
        ["Samedi 6 février", "10 h → 20 h 30"],
        ["Dimanche 7 février", "10 h → 20 h"],
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: "La nocturne du vendredi est le bon plan des provinciaux : arrivée en train dans l'après-midi, salon jusqu'à 22 h, et le samedi reste libre pour les ventes, un musée ou le match.",
    },

    { type: "h2", id: "billets", text: "Billets et tarifs" },
    {
      type: "list",
      items: [
        "**Adulte** : 23 € en ligne pendant le salon, 25 € aux caisses. Le prix en prévente, avant le 3 février, s'affiche au moment de la réservation.",
        "**12 à 15 ans** : 12 €, aux caisses uniquement, sur justificatif.",
        "**Moins de 12 ans** accompagnés d'un adulte : gratuit.",
        "**Personnes en situation de handicap** : 17 € sur présentation de la carte, aux caisses du hall 4 uniquement.",
        "**Groupes de 10 personnes et plus, CE** : 17 € par personne.",
      ],
    },

    { type: "h2", id: "acces", text: "Accès au salon" },
    {
      type: "p",
      text: "Paris Expo Porte de Versailles est desservi par la **ligne 12 du métro** (station Porte de Versailles) et par les **tramways T2 et T3a**. En voiture, les parkings 6 et 7 sont les plus proches du salon, mais comptez 51,70 € la journée : venir en train et finir en métro revient souvent moins cher. L'accès pour les personnes à mobilité réduite se fait par le pavillon 1, porte V.",
    },

    { type: "h2", id: "venir-a-paris", text: "Venir à Paris : train, covoiturage ou voiture ?" },
    {
      type: "table",
      caption: "Aller le vendredi 5, retour le dimanche 7 février 2027. Train : prix le plus bas par personne et par trajet simple. Covoiturage : estimation par personne, aller-retour. Voiture : carburant et péages, aller-retour, pour toute la voiture, hors parking.",
      head: ["Depuis", "Train dès", "Covoiturage A/R", "Voiture A/R", "Route"],
      rows: [
        ["Lille", "15 €", "32 €", "86 €", "2 h 25"],
        ["Rennes", "10 €", "50 €", "142 €", "3 h 35"],
        ["Nantes", "10 €", "54 €", "161 €", "3 h 40"],
        ["Lyon", "16 €", "66 €", "195 €", "4 h 40"],
        ["Strasbourg", "16 €", "68 €", "203 €", "4 h 50"],
        ["Bordeaux", "10 €", "82 €", "249 €", "5 h 40"],
        ["Toulouse", "15 €", "94 €", "236 €", "6 h 30"],
        ["Marseille", "19 €", "110 €", "325 €", "7 h 50"],
      ],
    },
    {
      type: "p",
      text: `Le train est presque toujours le moins cher, surtout pour une personne seule : aux prix d'appel des OUIGO, TGV INOUI et Intercités, une journée de parking à la Porte de Versailles coûte plus qu'un aller-retour. À quatre dans une voiture, la route redevient intéressante depuis les villes proches comme Lille. Les petits prix partent vite pour ce week-end chargé : réservez tôt. Pour comparer depuis ta ville, porte à porte et à tes dates, utilise le comparateur de notre site partenaire [TravelDirecto](${TRAVELDIRECTO}).`,
    },

    { type: "h2", id: "encheres", text: "Les ventes aux enchères de la semaine" },
    {
      type: "p",
      text: "La semaine de Rétromobile est aussi celle des grandes ventes parisiennes de voitures de collection. Les expositions des lots sont souvent ouvertes au public : une façon de voir de près des voitures rares, sans enchérir.",
    },
    {
      type: "table",
      head: ["Date", "Vente", "Lieu"],
      rows: [
        ["Mer. 3 février", "Broad Arrow : The Paris Auction (11 h 30)", "The Peninsula Paris, avenue Kléber"],
        ["Mer. 3 février", "RM Sotheby's : The Paris Auction", "Paris"],
        ["Ven. 5 février", "Artcurial Motorcars : collection Thierry Dehaeck", "Artcurial, rond-point des Champs-Élysées"],
        ["Ven. 5 février", "Bonhams|Cars : La Vente de Paris", "Grand Palais"],
      ],
    },
    {
      type: "p",
      text: "Chez Artcurial, la collection Thierry Dehaeck compte une soixantaine de voitures, dont des Citroën SM et des DS cabriolets Chapron, et l'exposition publique est ouverte du 3 au 5 février. Toutes ces ventes sont aussi sur notre [carte des rassemblements](/explorer).",
    },

    { type: "h2", id: "samedi", text: "Samedi 6 février : Six Nations au Stade de France" },
    {
      type: "p",
      text: "Le même samedi, le XV de France ouvre son Tournoi des Six Nations contre le pays de Galles au Stade de France, à 17 h 40. Bonne nouvelle pour ceux qui veulent faire les deux ; moins bonne pour les autres : trains et hôtels parisiens seront très demandés ce week-end-là. Réservez le plus tôt possible.",
    },

    { type: "h2", id: "suite", text: "Et après Rétromobile ?" },
    {
      type: "p",
      text: "La saison continue avec le Salon champenois de Reims, Motor Passion à Avignon, puis le Tour Auto au départ de Paris en avril. Toutes les dates sont dans notre [calendrier 2027 des rallyes et rassemblements](/dossiers/calendrier-rallyes-rassemblements-2027).",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Horaires et tarifs publiés par l'organisateur en octobre 2026, prix des trajets relevés le 31 décembre 2026 : ils peuvent évoluer. Vérifie le site officiel de Rétromobile avant de réserver.",
    },
  ],
  sources: [
    { title: "Rétromobile : informations pratiques et FAQ", url: "https://www.retromobile.com/en/pratical-info/faq" },
    { title: "Paris je t'aime : Rétromobile", url: "https://parisjetaime.com/eng/event/retromobile-e116" },
    { title: "Broad Arrow : The Paris Auction 2027", url: "https://www.broadarrowauctions.com/events/event/The%20Paris%20Auction%202027" },
    { title: "The Classic Valuer : RM Sotheby's Paris, février 2027", url: "https://www.theclassicvaluer.com/auction-summary/rm-sothebys-paris-feb-2027-4fc7d5" },
    { title: "Artcurial : collection Thierry Dehaeck", url: "https://www.artcurial.com/en/articles/thierry-deheack-collection" },
    { title: "Journal of Antiques : Bonhams|Cars, la Vente de Paris", url: "https://journalofantiques.com/?p=84560" },
    { title: "Selectra : calendrier du Tournoi des Six Nations 2027", url: "https://selectra.info/telecom/actualites/marche/six-nations-2027-france-televisions-matchs" },
    { title: "TravelDirecto : comparateur de trajets", url: TRAVELDIRECTO },
  ],
  models: [],
};
