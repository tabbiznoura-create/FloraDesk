
const plantsContainer = document.querySelector("#plantsContainer");
const template = document.querySelector("#plantTemplate");

const deleteModal = document.querySelector("#deleteModal");
const cancelDelete = document.querySelector("#cancelDelete");
const confirmDelete = document.querySelector("#confirmDelete");

const editModal = document.querySelector("#editModal");
const editForm = document.querySelector("#editForm");
const cancelEdit = document.querySelector("#cancelEdit");

const addModal = document.querySelector("#addModal");
const addForm = document.querySelector("#addForm");
const cancelAdd = document.querySelector("#cancelAdd");
const addImage = document.querySelector("#addImage");

const totalReferences = document.querySelector("#totalReferences");
const totalUnits = document.querySelector("#totalUnits");
const totalValeur = document.querySelector("#totalValeur");

let plants = [];
let plantToDelete = null;
let plantToEdit = null;
let imageData = "";

function verifierStockCritique() {
    const plantesCritiques = plants.filter(function(plant) {
        return plant.quantity <= 5;
    });

    return plantesCritiques;
}

function calculerKPI() {
    const nombreReferences = plants.length;

    const quantiteTotale = plants.reduce(function(total, plant) {
        return total + plant.quantity;
    }, 0);

    const valeurTotale = plants.reduce(function(total, plant) {
        return total + (plant.quantity * plant.price);
    }, 0);

    totalReferences.textContent = nombreReferences;
    totalUnits.textContent = quantiteTotale;
    totalValeur.textContent = valeurTotale.toFixed(2) + " DH";
}

// Afficher les plantes
function afficherPlantes() {
    plantsContainer.replaceChildren();

    plants.forEach(function(plant) {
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

        deleteBtn.addEventListener("click", function() {
            plantToDelete = plant.id;
            deleteModal.classList.remove("hidden");
        });


        editBtn.addEventListener("click", function() {
            plantToEdit = plant;

            document.querySelector("#editName").value = plant.name
            document.querySelector("#editScientificName").value = plant.scientificName
            document.querySelector("#editCategory").value = plant.category
            document.querySelector("#editQuantity").value = plant.quantity
            document.querySelector("#editPrice").value = plant.price

            editModal.classList.remove("hidden")
        });


        plantsContainer.append(copie);
    });

    lucide.createIcons();
}

const addPlantBtn = document.querySelector("#addPlantBtn");

addPlantBtn.addEventListener("click", function() {
    addModal.classList.remove("hidden");
});

cancelAdd.addEventListener("click", function() {
    addModal.classList.add("hidden");
    addForm.reset();
});
const nameError = document.querySelector("#nameError");
const scientificNameError = document.querySelector("#scientificNameError");
const categoryError = document.querySelector("#categoryError");
const quantityError = document.querySelector("#quantityError");
const priceError = document.querySelector("#priceError");
const imageError = document.querySelector("#imageError");

addForm.addEventListener("submit", function(e){
    e.preventDefault()
    const nouveauNom = document.querySelector("#addName").value;
    const nouveauScientificName = document.querySelector("#addScientificName").value;
    const nouvelleCategorie = document.querySelector("#addCategory").value;
    const nouvelleQuantite = Number(document.querySelector("#addQuantity").value);
    const nouveauPrix = Number(document.querySelector("#addPrice").value);

    nameError.textContent = "";
    scientificNameError.textContent = "";
    categoryError.textContent = "";
    quantityError.textContent = "";
    priceError.textContent = "";
    imageError.textContent = "";

    const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;

if(!nameRegex.test(nouveauNom.trim())) {
    nameError.textContent = "Le nom doit contenir au moins 2 lettres."
    return
}

    const scientificNameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;

    if (!scientificNameRegex.test(nouveauScientificName.trim())) {
        scientificNameError.textContent = "Le nom scientifique doit contenir entre   2 et 50 caractères."
        return
    }

    const categoryRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;

    if (!categoryRegex.test(nouvelleCategorie.trim())) {
    categoryError.textContent = "La catégorie doit contenir entre 2 et 30 caractères.";
    return;
    }

    const quantityInput = document.querySelector("#addQuantity");

    if (quantityInput.value.trim() === "" || !Number.isInteger(nouvelleQuantite) || nouvelleQuantite < 0) {
    quantityError.textContent = "La quantité doit être un nombre entier positif ou égal à 0.";
    return;
    }

    const priceInput = document.querySelector("#addPrice");

    if (priceInput.value.trim() === "" || !Number.isFinite(nouveauPrix) || nouveauPrix <= 0) {
    priceError.textContent = "Le prix doit être supérieur à 0.";
    return;
    }

    const fichier = addImage.files[0];

    if (!fichier) {
    imageError.textContent = "Veuillez choisir une photo.";
    return;
    }

   if (!fichier.type.startsWith("image/")) {
    imageError.textContent = "Veuillez choisir un fichier image valide.";
    return;
    }

    const lecteur = new FileReader()

    lecteur.onload = function() {
 
    const nouvellePlante = {
    id: Date.now(),
    name: nouveauNom,
    scientificName: nouveauScientificName,
    category: nouvelleCategorie,
    quantity: nouvelleQuantite,
    price: nouveauPrix,
    image: lecteur.result
    };

    plants.push(nouvellePlante)

    localStorage.setItem("floradesk-plants", JSON.stringify(plants))
    afficherPlantes()
    calculerKPI();

    addForm.reset()
    addModal.classList.add("hidden")
    }
    lecteur.readAsDataURL(fichier)
})




editForm.addEventListener("submit", function(e){
e.preventDefault();

const nouveauNom = document.querySelector("#editName").value;
const nouveauScientificName = document.querySelector("#editScientificName").value;
const nouveauCategory = document.querySelector("#editCategory").value;
const nouveauQuantity = Number(document.querySelector("#editQuantity").value);
const nouveauPrice = Number(document.querySelector("#editPrice").value);

    plantToEdit.name = nouveauNom;
    plantToEdit.scientificName = nouveauScientificName;
    plantToEdit.category = nouveauCategory;
    plantToEdit.quantity = nouveauQuantity;
    plantToEdit.price = nouveauPrice;

    localStorage.setItem("floradesk-plants", JSON.stringify(plants))

    afficherPlantes()
    calculerKPI();

    editModal.classList.add("hidden")
    plantToEdit = null;
})

cancelEdit.addEventListener("click", function() {
    editModal.classList.add("hidden")
    plantToEdit = null
})

// Charger les plantes
fetch("./js/plants.json")
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Erreur de chargement");
        }

        return response.json();
    })
    .then(function(data) {
        const plantesSauvegardees = localStorage.getItem("floradesk-plants");

        if (plantesSauvegardees) {
            plants = JSON.parse(plantesSauvegardees);
        } else {
            plants = data.plants;
        }

        afficherPlantes();
        calculerKPI();
    })
    .catch(function(error) {
        console.log("Erreur :", error);
        plantsContainer.textContent = "Impossible de charger les plantes.";
    });

// Annuler la suppression
cancelDelete.addEventListener("click", function() {
    deleteModal.classList.add("hidden");
    plantToDelete = null;
});

// Confirmer la suppression
confirmDelete.addEventListener("click", function() {
    plants = plants.filter(function(plant) {
        return plant.id !== plantToDelete;
    });

    localStorage.setItem("floradesk-plants", JSON.stringify(plants));

    afficherPlantes();
    calculerKPI();

    deleteModal.classList.add("hidden");
    plantToDelete = null;
});
