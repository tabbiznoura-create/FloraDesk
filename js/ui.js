// Vérifier les plantes avec un stock critique
export function verifierStockCritique(plants) {
    const plantesCritiques = plants.filter(function(plant) {
        return plant.quantity <= 5;
    });

    return plantesCritiques;
}

// Calculer les indicateurs KPI
export function calculerKPI(plants, totalReferences, totalUnits, totalValeur) {
    const nombreReferences = plants.length;

    const quantiteTotale = plants.reduce(function(total, plant) {
        return total + Number(plant.quantity);
    }, 0);

    const valeurTotale = plants.reduce(function(total, plant) {
        return total + Number((plant.quantity * plant.price));
    }, 0);

    totalReferences.textContent = nombreReferences;
    totalUnits.textContent = quantiteTotale;
    totalValeur.textContent = valeurTotale.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
}) + " DH";
}


// Afficher les plantes
export function afficherPlantes(
    listePlantes,
    plantsContainer,
    template,
    emptyState,
    modifierPlante,
    supprimerPlante
) {
    plantsContainer.replaceChildren();

    emptyState.classList.add("hidden");

    if (listePlantes.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }

    listePlantes.forEach(function(plant) {
        const copie = template.content.cloneNode(true);

        copie.querySelector(".plantImage").src = plant.image;
        copie.querySelector(".plantename").textContent = plant.name;
        copie.querySelector(".plantSientificName").textContent = plant.scientificName;
        copie.querySelector(".plantCategory").textContent = plant.category;
        copie.querySelector(".plantQuantity").textContent = plant.quantity;
        copie.querySelector(".plantPrice").textContent = plant.price;

        const scientificName = copie.querySelector(".plantSientificName");
        const quantity = copie.querySelector(".plantQuantity");

        if (plant.quantity <= 5) {
            scientificName.textContent = "Stock critique";
            scientificName.classList.remove("bg-green-100", "text-green-700");
            scientificName.classList.add("bg-red-100", "text-red-700");

            quantity.classList.add("text-red-600");
        }

        const editBtn = copie.querySelector(".editBtn");
        const deleteBtn = copie.querySelector(".deleteBtn");

        editBtn.addEventListener("click", function() {
            modifierPlante(plant);
        });

        deleteBtn.addEventListener("click", function() {
            supprimerPlante(plant);
        });

        plantsContainer.append(copie);
    });

    lucide.createIcons();
}