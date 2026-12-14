// =============================================================
//  Données du festival — remplies à partir de la séance 3.
//  Format imposé : ne changez PAS les noms de propriétés,
//  tout le projet (filtres, tri, planning, blind test) s'appuie dessus.
// =============================================================

export const evenements = [
  {
     id: 1,
     titre: "Coup d'envoi New Era",
     type: "concert",        // "concert" | "atelier"
     jour: "vendredi",       // vendredi | samedi | dimanche
     heureDebut: "18:00",    // format 24 h, toujours sur 5 caractères
     duree: 60,              // en minutes
     scene: "Grande scène",
     artiste: "Fanfare des supporters",
     description: "Ouverture du festival",
   },

   {
    id: 2,
    titre: "Légende d'avant",
    type: "concert",
    jour: "vendredi",
    heureDebut: "19:30",
    duree: 90,
    scene: "Ecran géant",
    artiste: "Projection documentaire",
    description:"Un petit retour en arrière",
   },

   {
    id: 3,
    titre: "DJ set des hymnes",
    type: "concert",
    jour: "vendredi",
    heureDebut: "22:00",
    duree: 120,
    scene: "Grande scène",
    artiste: "Capitaine seleçao",
    description: "Les musiques des stades remixées pour finir la première soirée.",
  },

  // ---------- SAMEDI ----------
  {
    id: 4,
    titre: "Du 4-4-2 au pressing moderne",
    type: "atelier",
    jour: "samedi",
    heureDebut: "10:00",
    duree: 90,
    scene: "Salle tactique",
    artiste: "Luis Enrique",
    description: "Comment les systèmes de jeu ont changé, expliqué au tableau et sur le terrain.",
  },

   {
    id: 5,
    titre: "Lire un match comme un analyste",
    type: "atelier",
    jour: "samedi",
    heureDebut: "11:30",
    duree: 45,
    scene: "Salle tactique",
    artiste: "Pepe Guardiola",
    description: "Données, heatmaps et vidéo : ce que les clubs regardent aujourd'hui.",
  },

   {
    id: 6,
    titre: "Le n°10 d'hier, le milieu d'aujourd'hui",
    type: "concert",
    jour: "samedi",
    heureDebut: "15:00",
    duree: 60,
    scene: "Scène des légendes",
    artiste: "Zinedine Zidane",
    description: "Deux générations racontent comment le poste a changé.",
  },

  {
    id: 7,
    titre: "Match de gala : anciens contre nouvelle génération",
    type: "concert",
    jour: "samedi",
    heureDebut: "21:00",
    duree: 120,
    scene: "Terrain principal",
    artiste: "Légendes et jeunes talents",
    description: "Le match qui oppose deux époques du football.",
  },

  // ---------- DIMANCHE ----------
  {
    id: 8,
    titre: "Tournoi à 5",
    type: "atelier",
    jour: "dimanche",
    heureDebut: "10:00",
    duree: 240,
    scene: "Terrain annexe",
    artiste: "Équipes du public",
    description: "Inscris ton équipe et joue toute la matinée.",
  },

  {
    id: 9,
    titre: "Blind test des hymnes",
    type: "atelier",
    jour: "dimanche",
    heureDebut: "15:00",
    duree: 50,
    scene: "Scène des légendes",
    artiste: "BENAISSA Zinedine & ZHANG Anthony",
    description: "Reconnais l'hymne du championnat en quelques secondes.",
  },

   {
    id: 10,
    titre: "Concert de clôture",
    type: "concert",
    jour: "dimanche",
    heureDebut: "18:00",
    duree: 90,
    scene: "Grande scène",
    artiste: "Vegedream et d'autres artistes encore!",
    description: "La dernière soirée du festival.",
  },

];

