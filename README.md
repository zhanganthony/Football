# Nouveau Jeu — festival du football d'aujourd'hui

> Projet festival · BUT 2 MMI · Programmation événementielle

## Le binôme

| Prénom NOM | Identifiant Git | Groupe |
|------------|-----------------|--------|
| Anthony ZHANG | zhanganthony | Dev Web |
| Zinedine BENAISSA | zinedinebenaissa270-spec | Dev Web |

### Répartition du travail

_Qui tient quels fichiers ? À revoir toutes les 3-4 séances, en échangeant les rôles._

- **ZHANG Anthony** → structure HTML et styles (`index.html`, `css/style.css`)
- **BENAISSA Zinedine** → données et JavaScript (`data/evenements.js`, `js/`)

## Le festival

- **Thème :** le football et ce qui l'a transformé ces dernières années
- **En une phrase :** trois jours pour découvrir comment la VAR, les datas, le foot féminin et les nouvelles compétitions ont changé le football.
- **Blind test envisagé :** audio — reconnaître l'hymne ou la musique d'intro d'un championnat ou d'une compétition (Ligue 1, Premier League, Liga, Ligue des champions…). Extraits courts, 5 à 8 secondes.

## Lancer le projet

Le site utilise des modules JavaScript : il doit passer par un serveur local, pas par un double-clic sur `index.html`.

- avec Laragon : placer le dossier dans `www`, puis ouvrir `http://localhost/<chemin-du-dossier>`
- ou avec l'extension Live Server de VS Code : clic droit sur `index.html` → *Open with Live Server*

## Arborescence

```
index.html          page d'accueil
css/style.css       styles (mobile first)
js/main.js          point d'entrée JavaScript (module ES)
data/evenements.js  les données du festival
assets/             images, sons, vidéos
```

## Journal de bord

Une ligne par séance. L'historique Git dit *qui* a fait *quoi* ; le journal dit *pourquoi*, et où vous en êtes.

| Séance | Ce qu'on a fait | Ce qui bloque |
|--------|-----------------|---------------|
| 1 | Création du dépôt, constitution du binôme, choix du thème football | — |
| 2 | Choix du nom « Nouveau Jeu », README complété, répartition des rôles | Le projet n'a pas avancé depuis la séance 1 : données, JS et CSS à rattraper |
