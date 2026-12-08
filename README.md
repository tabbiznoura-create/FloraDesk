# 🌿 FloraDesk — Gestion de pépinière et météo agricole

## 1. Présentation

**FloraDesk** est une application web permettant de gérer l'inventaire d'une pépinière et de consulter les conditions météorologiques de différentes villes marocaines.

L'application facilite le suivi des plantes, la gestion du stock et la consultation des informations météo afin d'aider à la prise de décision pour l'entretien des plantes.

Les données initiales des plantes sont chargées depuis un fichier JSON, tandis que les données météorologiques sont récupérées à partir de l'API Open-Meteo.
## 2. Fonctionnalités

### US-01 — Interface utilisateur

- Création d'un tableau de bord responsive.
- Organisation de l'application avec une barre latérale de navigation.
- Affichage des différentes sections : tableau de bord, météo et inventaire.
- Adaptation de l'interface aux différentes tailles d'écran.

### US-02 — Chargement et affichage des plantes

- Récupération des plantes depuis `plants.json`.
- Affichage des plantes sous forme de cartes.
- Présentation du nom, du nom scientifique, de la catégorie, de la quantité et du prix.
- Affichage de la photo de chaque plante.

### US-03 — Ajout d'une plante

- Ajout d'une plante à travers un formulaire.
- Validation des champs avec des expressions régulières (Regex) et des conditions.
- Vérification du nom, du nom scientifique, de la catégorie, de la quantité et du prix.
- Possibilité d'ajouter une photo.
- Affichage des messages d'erreur sous les champs concernés.
- Génération d'un identifiant pour chaque nouvelle plante.

### US-04 — Modification d'une plante

- Ouverture d'un formulaire prérempli.
- Modification des informations d'une plante.
- Mise à jour de l'inventaire sans recharger la page.

### US-05 — Suppression d'une plante

- Suppression d'une plante après confirmation.
- Possibilité d'annuler la suppression.
- Actualisation automatique de l'inventaire après suppression.

### US-06 — Tableau de bord et stock critique

- Affichage du nombre total de références.
- Calcul de la quantité totale en stock avec `reduce`.
- Calcul de la valeur totale du stock en DH.
- Mise à jour automatique des indicateurs après chaque ajout, modification ou suppression.
- Affichage d'un badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.

### US-07 — Recherche, filtrage et tri

- Recherche par nom commun ou nom scientifique.
- Recherche pendant la saisie.
- Filtrage des plantes par catégorie.
- Tri par nom A-Z et Z-A.
- Tri par prix croissant et décroissant.
- Tri par quantité en stock.
- Affichage d'un message lorsqu'aucun résultat ne correspond à la recherche.

### US-08 — Météo agricole

- Sélection d'une ville marocaine.
- Récupération des coordonnées géographiques de la ville.
- Affichage de la température.
- Affichage de la vitesse du vent.
- Affichage des précipitations.
- Affichage de conseils agricoles selon les conditions météorologiques.
- Affichage d'un loader pendant le chargement.
- Gestion des erreurs avec `try/catch`.
- Affichage d'un message si la ville est introuvable ou si la connexion Internet est indisponible.

### Bonus — Sauvegarde avec localStorage

- Sauvegarde automatique des modifications de l'inventaire.
- Conservation de la dernière ville sélectionnée.
- Récupération des données sauvegardées après le rechargement de la page.

## 3. API utilisée

FloraDesk utilise l'API **Open-Meteo** pour récupérer les données météorologiques des villes marocaines.

### API de géolocalisation

`https://geocoding-api.open-meteo.com/v1/search`

Cette API permet de rechercher une ville et de récupérer ses coordonnées géographiques (latitude et longitude).

### API météo

`https://api.open-meteo.com/v1/forecast`

Cette API permet de récupérer les conditions météorologiques à partir des coordonnées de la ville :

- Température.
- Vitesse du vent.
- Précipitations.

**Remarque :** Open-Meteo est utilisé sans clé API pour les requêtes effectuées par cette application.

## 4. Technologies utilisées

- **HTML5** — Structure de l'application.
- **Tailwind CSS** — Mise en forme et responsive design.
- **JavaScript Vanilla (ES6+)** — Gestion des fonctionnalités et des interactions.
- **Fetch API** — Communication avec les API.
- **Open-Meteo** — Données météorologiques et géolocalisation.
- **LocalStorage** — Sauvegarde des données dans le navigateur.
- **Lucide Icons** — Icônes de l'interface.

### Concepts JavaScript utilisés

- Modules JavaScript (`import` / `export`).
- Fonctions et événements.
- Manipulation du DOM.
- `forEach`, `filter`, `reduce` et `sort`.
- `async/await` et `try/catch`.
- Expressions régulières (Regex).
- `localStorage`.

## 5. Structure du projet

```text
FloraDesk/
│
├── index.html
├── README.md
├── .gitignore
│
└── js/
    ├── main.js
    ├── api.js
    ├── validation.js
    ├── storage.js
    ├── search.js
    ├── ui.js
    ├── weather.js
    ├── plants.js
    ├── crud.js
    └── plants.json
```

## 6. Captures d'écran

![Acceuil](assets/screenshots/accueill.png)

![Dashboard](assets/screenshots/dashboard.png)

![Météo](assets/screenshots/meteo.png)

![Inventaire](assets/screenshots/inventaire.png)

## 7. Installation et lancement

### 1. Cloner le repository

```bash
git clone https://github.com/tabbiznoura-create/FloraDesk.git
```

### 2. Accéder au dossier

```bash
cd FloraDesk
```

### 3. Lancer l'application

Ouvrir le fichier `index.html` avec l'extension **Live Server** de Visual Studio Code.

## 8. Liens du projet

- **Repository GitHub :** https://github.com/tabbiznoura-create/FloraDesk
- **Application en ligne :** https://tabbiznoura-create.github.io/FloraDesk/
- **Présentation du projet :** https://canva.link/043rbw9pyds4a3n
- **Github project :** https://github.com/users/tabbiznoura-create/projects/7


## 9. Réalisation

Projet réalisé individuellement dans le cadre de la formation **YouCode — 2026/2027**.