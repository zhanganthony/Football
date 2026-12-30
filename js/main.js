// =============================================================
//  Festi'JS — point d'entrée de l'application
//  Chargé en module ES : <script type="module" src="js/main.js">
//  => on peut utiliser import / export, et le code est en mode strict.
// =============================================================

// À partir de la séance 3 :
 import { evenements } from "../data/evenements.js";
 import { Evenement } from "./Evenement.js";

// TODO séance 3 : instancier le modèle objet

const programme = evenements.map(
    (d) => new Evenement(d.id, d.titre, d.type, d.jour, d.heureDebut, d.duree, d.scene, d.artiste, d.description)
);

// TODO séance 7 : générer la programmation dans le DOM
function afficher(liste) {
    const zone= document.querySelector("#programme");
    zone.innerHTML = liste.map((ev) => ev.carte()).join(""); // pas de virgule entre les cartes//
}

afficher(programme);


// Séance 8 : filtrer les événements par jour

const tout = document.querySelector("#tout");
tout.addEventListener("click", () => {
    afficher(programme);
    activer(tout);
});

const vendredi = document.querySelector("#vendredi");
vendredi.addEventListener("click", () => {
    afficher(programme.filter((ev) => ev.jour === "vendredi"));
    activer(vendredi);
});

const samedi = document.querySelector("#samedi");
samedi.addEventListener("click", () => {
    afficher(programme.filter((ev) => ev.jour === "samedi"));
    activer(samedi);
});

const dimanche = document.querySelector("#dimanche");
dimanche.addEventListener("click", () => {
    afficher(programme.filter((ev) => ev.jour === "dimanche"));
    activer(dimanche);
});

activer(tout);

// Montrer quel bouton est actif (séance 8)

function activer(bouton) {
    document.querySelectorAll(".filtres button").forEach((b) => {
        b.classList.remove("actif");
        b.setAttribute("aria-pressed", "false");
    });
    bouton.classList.add("actif");
    bouton.setAttribute("aria-pressed", "true");
}