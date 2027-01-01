// =============================================================
//  Mini-jeu « Qui parle ? » (séance 14)
//  On écoute une voix, on choisit le bon joueur parmi trois.
// =============================================================

import { joueurs } from "../data/joueurs.js";

const lecteur = document.querySelector("#lecteur");
const zoneChoix = document.querySelector("#choix");
const message = document.querySelector("#message");
const suivant = document.querySelector("#suivant");

let ordre = [];   // les joueurs, dans l'ordre de la partie
let manche = 0;   // la position dans cet ordre
let score = 0;

// Renvoie une copie de la liste, mélangée
function melanger(liste) {
    const reste = [...liste];
    const melange = [];
    while (reste.length > 0) {
        const i = Math.floor(Math.random() * reste.length);
        melange.push(reste[i]);
        reste.splice(i, 1);
    }
    return melange;
}

function afficherScore() {
    document.querySelector("#manche").textContent = `Voix ${manche + 1} sur ${ordre.length}`;
    document.querySelector("#score").textContent = score;
}

// Une partie : chaque voix passe une seule fois
function nouvellePartie() {
    ordre = melanger(joueurs);
    manche = 0;
    score = 0;
    nouvelleManche();
}

function nouvelleManche() {
    const mystere = ordre[manche];
    const autres = melanger(joueurs.filter((j) => j !== mystere)).slice(0, 2);
    const propositions = melanger([mystere, ...autres]);

    lecteur.src = mystere.voix;
    message.textContent = "";
    suivant.hidden = true;
    afficherScore();

    zoneChoix.innerHTML = propositions.map((j) => `
        <button type="button" data-nom="${j.nom}">
            <img src="${j.image}" alt="Photo de ${j.nom}">
            <span>${j.nom}</span>
        </button>`).join("");

    zoneChoix.querySelectorAll("button").forEach((bouton) => {
        bouton.addEventListener("click", () => repondre(bouton));
    });
}

function repondre(bouton) {
    const mystere = ordre[manche];
    lecteur.pause();

    if (bouton.dataset.nom === mystere.nom) {
        score = score + 1;
        message.textContent = `Bonne réponse ! ${mystere.nom}, ${mystere.generation}.`;
    } else {
        bouton.classList.add("faux");
        message.textContent = `Raté ! C'était ${mystere.nom}, ${mystere.generation}.`;
    }

    // On bloque les réponses et on montre la bonne
    zoneChoix.querySelectorAll("button").forEach((b) => {
        b.disabled = true;
        if (b.dataset.nom === mystere.nom) {
            b.classList.add("juste");
        }
    });

    afficherScore();

    if (manche === ordre.length - 1) {
        message.textContent += ` Partie terminée : ${score} sur ${ordre.length}.`;
        suivant.textContent = "Rejouer";
    } else {
        suivant.textContent = "Voix suivante";
    }
    suivant.hidden = false;
    suivant.focus(); // au clavier, on continue sans chercher le bouton
}

suivant.addEventListener("click", () => {
    if (manche === ordre.length - 1) {
        nouvellePartie();
    } else {
        manche = manche + 1;
        nouvelleManche();
    }
    lecteur.focus();
});

nouvellePartie();
