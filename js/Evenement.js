//  Classe Evenement : le "moule" de chaque événement du festival//

export class Evenement {
    constructor (id, titre, type, jour, heurDebut, duree, scene, artiste, description ){
        this.id = id;
        this.titre = titre;
        this.type = type;
        this.jour = jour;
        this.heureDebut = heurDebut;
        this.duree = duree;
        this.scene = scene;
        this.artiste = artiste;
        this.description = description;
    }


//Calculer l'heure de fin de l'événement à partir de l'heure de début et de la durée//
 heureFin() {
    const heures = Number(this.heureDebut.slice(0, 2));
    const minutes = Number(this.heureDebut.slice(3, 5));
    const total = heures * 60 + minutes + this.duree;

    let h = Math.floor(total / 60) % 24;
    let m = total % 60;
    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;
    return h + ":" + m;
    
}

// Partie Carte Générer le HTML //

carte() {
    return `
    <li class="carte" data-jour="${this.jour}">
    <p class="carte-jour">${this.jour}</p>
    <h3>${this.titre}</h3>
    <p class="carte-horaire">${this.heureDebut} - ${this.heureFin()} . ${this.duree} min</p>
    <p class="carte-lieu">${this.scene} . ${this.artiste}</p>
    </li>`;
}
}





    