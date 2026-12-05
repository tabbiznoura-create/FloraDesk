// Ajouter une plante
export function ajouterPlante(plants, nouvellePlante) {
    plants.push(nouvellePlante);
    return plants;
}

// Modifier une plante
export function modifierPlante(plant, nouvellesDonnees) {
    plant.name = nouvellesDonnees.name;
    plant.scientificName = nouvellesDonnees.scientificName;
    plant.category = nouvellesDonnees.category;
    plant.quantity = nouvellesDonnees.quantity;
    plant.price = nouvellesDonnees.price;

    return plant;
}

// Supprimer une plante
export function supprimerPlante(plants, id) {
    const nouvellesPlantes = plants.filter(function(plant) {
        return plant.id !== id;
    });

    return nouvellesPlantes;
}