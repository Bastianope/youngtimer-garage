import type { Dossier } from "@/lib/dossiers/types";

// Recherche du 30/12/2026 : dates relevées sur les sites des organisateurs ou des offices de tourisme.
// « À confirmer » = l'organisateur n'avait pas encore publié ses dates 2027. À revoir chaque mois.
const TRAVELDIRECTO = "https://www.traveldirecto.com/fr";

export const calendrierRallyes2027: Dossier = {
  slug: "calendrier-rallyes-rassemblements-2027",
  category: "rallyes",
  title: "Calendrier 2027 des rallyes, salons et rassemblements de voitures anciennes",
  seoTitle: "Calendrier 2027 des rallyes et rassemblements de voitures anciennes",
  description:
    "Toutes les dates 2027 des grands rallyes historiques, salons et rassemblements de voitures anciennes en France : Rétromobile, Tour Auto, Le Mans Classic, Époqu'Auto…",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  intro:
    "Les dates 2027 des grands rendez-vous de la voiture ancienne et du youngtimer en France, mois par mois : rallyes historiques, salons, courses sur circuit et grandes balades. Chaque date a été vérifiée auprès de l'organisateur ou d'une source officielle ; quand elle n'est pas encore publiée, elle est marquée « à confirmer ». Pour les rendez-vous mensuels près de chez toi, consulte aussi la [carte des rassemblements](/explorer).",
  blocks: [
    { type: "h2", id: "hiver", text: "Janvier à mars 2027" },
    {
      type: "table",
      head: ["Dates", "Événement", "Lieu", "Type", "Pour le public"],
      rows: [
        ["Dim. 10 janvier", "Traversée de Paris hivernale (27e)", "Château de Vincennes → Paris, 41 km", "Balade", "Gratuit depuis les trottoirs"],
        ["27 janvier → 3 février", "Rallye Monte-Carlo Historique (29e)", "Plusieurs départs dont Reims → Monaco", "Rallye de régularité", "Bord de route"],
        ["3 → 7 février", "Rétromobile", "Paris Expo Porte de Versailles", "Salon", "23 € en ligne"],
        ["Février, à confirmer", "Rallye Neige et Glace", "Malbuisson (Doubs) et Jura", "Rallye de régularité", "Bord de route"],
        ["13 → 14 mars", "Salon champenois du véhicule de collection (39e)", "Parc des expositions de Reims", "Salon", "Payant"],
        ["26 → 28 mars", "Motor Passion", "Avignon Parc Expo", "Salon", "Payant"],
      ],
    },
    {
      type: "p",
      text: "La saison démarre par la **Traversée de Paris hivernale** : environ 700 véhicules de plus de trente ans traversent la capitale d'est en ouest au petit matin. Fin janvier, le **Monte-Carlo Historique** fait converger vers Monaco les modèles ayant couru le Monte-Carlo, avec un départ français à Reims. Tout savoir sur ce rallye dans notre dossier sur les [grands rallyes 2027](/dossiers/grands-rallyes-voitures-de-collection-2027). Tu montes à **Rétromobile** ? Horaires, billets et prix du trajet depuis ta ville sont dans notre guide du [week-end Rétromobile](/dossiers/week-end-retromobile-2027-paris).",
    },

    { type: "h2", id: "printemps", text: "Avril à juin 2027" },
    {
      type: "table",
      head: ["Dates", "Événement", "Lieu", "Type", "Pour le public"],
      rows: [
        ["Avril, à confirmer", "Youngtimers Days", "Autodrome de Linas-Montlhéry (91)", "Festival youngtimers", "Payant"],
        ["18 → 24 avril", "Tour Auto (36e)", "Paris Expo (18-19 avril) → Cannes", "Rallye historique", "Exposition à Paris, villes étapes"],
        ["23 → 25 avril", "Grand Prix de France Historique", "Circuit de Dijon-Prenois (21)", "Courses historiques", "Payant"],
        ["24 → 25 avril", "Classic Days (18e)", "Circuit de Nevers Magny-Cours (58)", "Festival", "Payant"],
        ["15 → 16 mai", "Grand Prix des Légendes", "Circuit Paul Ricard, Le Castellet (83)", "Festival", "Payant"],
        ["22 → 27 mai", "Rallye des Princesses Richard Mille", "Paris → Sud de la France", "Rallye de régularité", "Villes étapes, bord de route"],
        ["4 → 6 juin", "Grand Prix de l'Âge d'Or", "Circuit de Dijon-Prenois (21)", "Courses historiques", "Payant"],
        ["17 → 19 juin", "Coupe des Alpes (38e)", "Départ d'Évian, grands cols des Alpes", "Rallye historique", "Bord de route"],
      ],
    },
    {
      type: "p",
      text: "Le printemps est la saison la plus chargée. Les **Youngtimers Days** de Montlhéry sont le rendez-vous des voitures des années 1990 et 2000. Le **Tour Auto** part de Paris pour Cannes, avec l'exposition des voitures engagées à la Porte de Versailles les 18 et 19 avril : l'occasion de voir de près quelque 240 voitures de course historiques, sans être engagé.",
    },

    { type: "h2", id: "ete", text: "Juillet à septembre 2027" },
    {
      type: "table",
      head: ["Dates", "Événement", "Lieu", "Type", "Pour le public"],
      rows: [
        ["1er → 4 juillet", "Le Mans Classic (25 ans)", "Circuit des 24 Heures du Mans (72)", "Courses historiques", "Billetterie ouverte"],
        ["Juillet, à confirmer", "Traversée de Paris estivale", "Château de Vincennes → Paris", "Balade", "Gratuit depuis les trottoirs"],
        ["27 → 29 août", "Dix Mille Tours du Castellet", "Circuit Paul Ricard, Le Castellet (83)", "Courses historiques", "Payant"],
      ],
    },
    {
      type: "p",
      text: "**Le Mans Classic** fête ses 25 ans sur le grand circuit des 24 Heures, avec des plateaux de 1923 à 1984 et le retour des voitures d'avant-guerre. L'épreuve redevient biennale après 2027 : la suivante aura lieu en 2029.",
    },

    { type: "h2", id: "automne", text: "Octobre à décembre 2027" },
    {
      type: "table",
      head: ["Dates", "Événement", "Lieu", "Type", "Pour le public"],
      rows: [
        ["Octobre, à confirmer", "Tour de Corse Historique (27e)", "Corse", "Rallye historique", "Bord de route, villages étapes"],
        ["Octobre, à confirmer", "Coupes Auto Légende", "Autodrome de Linas-Montlhéry (91)", "Rassemblement", "Payant"],
        ["Octobre, à confirmer", "Automédon", "Paris-Le Bourget (93)", "Salon", "Payant"],
        ["5 → 7 novembre", "Époqu'Auto (48e)", "Eurexpo Lyon, Chassieu (69)", "Salon", "Payant"],
      ],
    },
    {
      type: "p",
      text: "Le **Tour de Corse Historique** 2027 ouvre ses inscriptions le 16 janvier ; en 2026, sa régularité acceptait les voitures jusqu'à 1996, une vraie porte d'entrée pour les youngtimers. La saison se termine à Lyon avec **Époqu'Auto**, l'un des plus grands salons d'Europe.",
    },

    { type: "h2", id: "absents", text: "Pas d'édition en 2027" },
    {
      type: "list",
      items: [
        "**Grand Prix de Monaco Historique** : il a lieu tous les deux ans, prochaine édition en 2028.",
        "**Chantilly Arts & Élégance** : concours biennal, dernière édition en septembre 2026.",
      ],
    },

    { type: "h2", id: "y-aller", text: "Comment y aller" },
    {
      type: "p",
      text: `Circuits, salons et départs de rallye attirent beaucoup de monde le même week-end : réserve tôt ton train ou partage la route. Pour comparer le train, le bus, le covoiturage et le coût réel de ta voiture porte à porte, utilise le comparateur de notre site partenaire [TravelDirecto](${TRAVELDIRECTO}).`,
    },
    {
      type: "callout",
      tone: "warning",
      text: "Les dates évoluent : vérifie toujours le site de l'organisateur avant de réserver. Ce calendrier est mis à jour au fil des annonces, et les dates « à confirmer » seront complétées dès leur publication.",
    },
  ],
  sources: [
    { title: "MotorsActu : 27e Traversée de Paris hivernale, 10 janvier 2027", url: "https://motorsactu.com/27e-traversee-de-paris-hivernale-10-janvier-2027-poetes-700-vehicules/" },
    { title: "Automobile Club de Monaco : Rallye Monte-Carlo Historique", url: "https://acm.mc/en/epreuves/rallye-monte-carlo-historique/" },
    { title: "Paris je t'aime : Rétromobile 2027", url: "https://parisjetaime.com/eng/convention/event/salon-retromobile-e1920" },
    { title: "LesVoitures.fr : Salon champenois du véhicule de collection 2027", url: "https://lesvoitures.fr/agenda/salon-champenois-du-vehicule-de-collection-2027/" },
    { title: "Avignon Tourisme : Motor Passion 2027", url: "https://avignon-tourisme.com/en/offres/motor-passion-avignon-en-4324035/" },
    { title: "LesVoitures.fr : parcours du Tour Auto 2027", url: "https://lesvoitures.fr/tour-auto-decouvrez-le-parcours-2027-en-video/amp/" },
    { title: "Racecar.com : calendrier Motor Racing Legends 2027", url: "https://www.racecar.com/news/104260/motorsport/motor-racing-legends-2027-calendar-unveiled" },
    { title: "LesVoitures.fr : Classic Days 2027", url: "https://lesvoitures.fr/agenda/classic-days-2027/" },
    { title: "LesVoitures.fr : festivals 2027", url: "https://lesvoitures.fr/agenda/festivals/" },
    { title: "LesVoitures.fr : Grand Prix de l'Âge d'Or 2027", url: "https://lesvoitures.fr/agenda/grand-prix-de-l-age-d-or-2027/" },
    { title: "LesVoitures.fr : Coupe des Alpes 2027", url: "https://lesvoitures.fr/agenda/coupe-des-alpes-2027/" },
    { title: "Le Mans Classic : site officiel", url: "https://www.lemansclassic.com/en/" },
    { title: "LesVoitures.fr : Le Mans Classic, retour au format biennal", url: "https://lesvoitures.fr/le-mans-classic-2027-circuit-24-heures-du-mans/" },
    { title: "LesVoitures.fr : Dix Mille Tours du Castellet 2027", url: "https://lesvoitures.fr/agenda/dix-mille-tours-du-castellet-2027/" },
    { title: "Corse Net Infos : Tour de Corse Historique 2027", url: "https://www.corsenetinfos.corsica/Tour-de-Corse-Historique-2027-les-voitures-des-annees-1990-pourront-jouer-la-victoire_a94363.html" },
    { title: "L'argus : dates d'Époqu'Auto 2027", url: "https://www.largus.fr/actualite-automobile/epoquauto-2026-nouveau-record-de-frequentation-et-dates-de-ledition-2027-40017020.html" },
    { title: "Automobile Club de Monaco : Grand Prix de Monaco Historique", url: "https://acm.mc/en/epreuves/grand-prix-de-monaco-historique" },
  ],
  models: [],
};
