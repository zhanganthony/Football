// =============================================================
//  New Era — point d'entrée de l'application
//  Chargé en module ES : <script type="module" src="js/main.js">
// =============================================================

import { evenements } from "../data/evenements.js";
import { Evenement } from "./Evenement.js";
import "./jeu.js"; // le mini-jeu « Qui parle ? »

// Séance 3 : transformer chaque donnée en objet Evenement
const programme = evenements.map(
    (d) => new Evenement(d.id, d.titre, d.type, d.jour, d.heureDebut, d.duree, d.scene, d.artiste, d.description)
);

// Les choix du visiteur, gardés en mémoire
let jourChoisi = "tout";
let motCherche = "";

// Afficher les cartes et le compteur
function afficher(liste) {
    const zone = document.querySelector("#programme");
    zone.innerHTML = liste.map((ev) => ev.carte()).join(""); // pas de virgule entre les cartes

    // Combien reste-t-il d'événements à afficher ?
    const compteur = document.querySelector("#compteur");
    if (liste.length === 0) {
        compteur.textContent = "Aucun événement ne correspond à votre recherche.";
    } else if (liste.length === 1) {
        compteur.textContent = "1 événement trouvé.";
    } else {
        compteur.textContent = `${liste.length} événements trouvés.`;
    }
}

// Montrer quel bouton est actif (séance 8)
function activer(bouton) {
    document.querySelectorAll(".filtres button").forEach((b) => {
        b.classList.remove("actif");
        b.setAttribute("aria-pressed", "false");
    });
    bouton.classList.add("actif");
    bouton.setAttribute("aria-pressed", "true");
}

// Appliquer le jour ET le mot cherché, puis afficher (séance 10)
function mettreAJour() {
    let liste = programme;
    if (jourChoisi !== "tout") {
        liste = liste.filter((ev) => ev.jour === jourChoisi);
    }
    liste = liste.filter((ev) => ev.titre.toLowerCase().includes(motCherche));
    afficher(liste);
}

// Les boutons de jour : un seul écouteur pour les quatre
document.querySelectorAll(".filtres button").forEach((bouton) => {
    bouton.addEventListener("click", () => {
        jourChoisi = bouton.dataset.jour;
        activer(bouton);
        mettreAJour();
    });
});

// La recherche par titre
const recherche = document.querySelector("#recherche");
recherche.addEventListener("input", () => {
    motCherche = recherche.value.toLowerCase(); // en minuscules pour ignorer les majuscules
    mettreAJour();
});

// Le tri
const tri = document.querySelector("#tri");
tri.addEventListener("change", () => {
    if (tri.value === "nom") {
        programme.sort((a, b) => a.titre.localeCompare(b.titre));
    } else if (tri.value === "duree") {
        programme.sort((a, b) => a.duree - b.duree);
    } else {
        programme.sort((a, b) => a.id - b.id);
    }
    mettreAJour();
});

// Au chargement : tout le programme
mettreAJour(); // en cas où le tri par défaut n'est pas l'ordre d'origine