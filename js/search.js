// Recherche et filtrage des plantes
export function rechercherPlantes(plants, recherche, categorie) {
    const resultats = plants.filter(function(plant) {
        const nom = plant.name.toLowerCase();
        const nomScientifique = plant.scientificName.toLowerCase();

        const correspondRecherche =
            nom.includes(recherche) ||
            nomScientifique.includes(recherche);

        const correspondCategorie =
            categorie === "all" ||
            plant.category === categorie;

        return correspondRecherche && correspondCategorie;
    });

    return resultats;
}

// Tri des plantes
export function trierPlantes(plants, tri) {
    const resultats = [...plants];

    resultats.sort(function(a, b) {
        if (tri === "name-asc") {
            return a.name.localeCompare(b.name);
        }

        if (tri === "name-desc") {
            return b.name.localeCompare(a.name);
        }

        if (tri === "prix-asc") {
            return Number(a.price) - Number(b.price);
        }

        if (tri === "prix-desc") {
            return Number(b.price) - Number(a.price);
        }

        if (tri === "stock") {
            return Number(a.quantity) - Number(b.quantity);
        }

        return 0;
    });

    return resultats;
}

export function sauvegarderPlantes(plants) {
    localStorage.setItem("floradesk-plants", JSON.stringify(plants));
}

export function sauvegarderVille(ville) {
    localStorage.setItem("floradesk-ville", ville);
}

export function recupererVille() {
    return localStorage.getItem("floradesk-ville");
}