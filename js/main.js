

import {
    validerNom,
    validerNomScientifique,
    validerCategorie,
    validerQuantite,
    validerPrix,
    validerImage
} from "./validation.js";

import {
    sauvegarderPlantes
} from "./storage.js";

import {
    obtenirPlantes
} from "./plants.js";

import {
    rechercherPlantes,
    trierPlantes
} from "./search.js";

import {
    calculerKPI,
    afficherPlantes
} from "./ui.js";

import { initialiserMeteo } from "./weather.js";

import {
    ajouterPlante,
    modifierPlante,
    supprimerPlante
} from "./crud.js";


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

const plantsLoading = document.querySelector("#plantsLoading");
const plantsError = document.querySelector("#plantsError");
const emptyState = document.querySelector("#emptyState");

const searchPlant = document.querySelector("#searchPlant");
const categoryFilter = document.querySelector("#categoryFilter");
const sortPlants = document.querySelector("#sortPlants");

let plants = [];
let plantToDelete = null;
let plantToEdit = null;


// Ouvrir le formulaire de modification
function ouvrirModification(plant) {
    plantToEdit = plant;

    document.querySelector("#editName").value = plant.name;
    document.querySelector("#editScientificName").value = plant.scientificName;
    document.querySelector("#editCategory").value = plant.category;
    document.querySelector("#editQuantity").value = plant.quantity;
    document.querySelector("#editPrice").value = plant.price;

    editModal.classList.remove("hidden");
}

function actualiserAffichage() {
    const recherche = searchPlant.value.trim().toLowerCase();
    const categorie = categoryFilter.value;
    const tri = sortPlants.value;

    let resultats = rechercherPlantes(plants, recherche, categorie);

    resultats = trierPlantes(resultats, tri);

    afficherPlantes(
        resultats,
        plantsContainer,
        template,
        emptyState,
        ouvrirModification,
        ouvrirSuppression
    );
}


// Ouvrir la confirmation de suppression
function ouvrirSuppression(plant) {
    plantToDelete = plant.id;
    deleteModal.classList.remove("hidden");
}

// Recherche pendant la frappe
searchPlant.addEventListener("input", actualiserAffichage);

// Filtrer par catégorie
categoryFilter.addEventListener("change", actualiserAffichage);

// Trier les plantes
sortPlants.addEventListener("change", actualiserAffichage);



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

if (!validerNom(nouveauNom)) {
    nameError.textContent = "Le nom doit contenir au moins 2 lettres.";
    return;
}

if (!validerNomScientifique(nouveauScientificName)) {
    scientificNameError.textContent = "Le nom scientifique doit contenir entre 2 et 50 caractères.";
    return;
}

if (!validerCategorie(nouvelleCategorie)) {
    categoryError.textContent = "La catégorie doit contenir entre 2 et 30 caractères.";
    return;
}

const quantityInput = document.querySelector("#addQuantity");

if (!validerQuantite(nouvelleQuantite, quantityInput.value)) {
    quantityError.textContent = "La quantité doit être un nombre entier positif ou égal à 0.";
    return;
}

const priceInput = document.querySelector("#addPrice");

if (!validerPrix(nouveauPrix, priceInput.value)) {
    priceError.textContent = "Le prix doit être supérieur à 0.";
    return;
}

const fichier = addImage.files[0];

if (!validerImage(fichier)) {
    imageError.textContent = "Veuillez choisir une image valide.";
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

    ajouterPlante(plants, nouvellePlante);

    sauvegarderPlantes(plants);
    actualiserAffichage();
    calculerKPI(plants, totalReferences, totalUnits, totalValeur);

    addForm.reset()
    addModal.classList.add("hidden")
    }
    lecteur.readAsDataURL(fichier)
})




editForm.addEventListener("submit", function(e){
e.preventDefault();

console.log("Formulaire envoyé !");

const nouveauNom = document.querySelector("#editName").value;
const nouveauScientificName = document.querySelector("#editScientificName").value;
const nouveauCategory = document.querySelector("#editCategory").value;
const nouveauQuantity = Number(document.querySelector("#editQuantity").value);
const nouveauPrice = Number(document.querySelector("#editPrice").value);


modifierPlante(plantToEdit, {
    name: nouveauNom,
    scientificName: nouveauScientificName,
    category: nouveauCategory,
    quantity: nouveauQuantity,
    price: nouveauPrice
});
    sauvegarderPlantes(plants);

    actualiserAffichage();
    calculerKPI(plants, totalReferences, totalUnits, totalValeur);

    editModal.classList.add("hidden")
    plantToEdit = null;
})

cancelEdit.addEventListener("click", function() {
    editModal.classList.add("hidden")
    plantToEdit = null
})

// Charger les plantes
async function chargerPlantes() {
    plantsLoading.classList.remove("hidden");
    plantsError.classList.add("hidden");
    emptyState.classList.add("hidden");

    try {
        plants = await obtenirPlantes();

        actualiserAffichage();
        calculerKPI(plants, totalReferences, totalUnits, totalValeur);

    } catch (error) {
        console.log("Erreur :", error.message);

        plantsError.textContent = "Erreur lors du chargement des plantes.";
        plantsError.classList.remove("hidden");

    } finally {
        plantsLoading.classList.add("hidden");
    }
}

chargerPlantes();

// Annuler la suppression
cancelDelete.addEventListener("click", function() {
    deleteModal.classList.add("hidden");
    plantToDelete = null;
});

// Confirmer la suppression
confirmDelete.addEventListener("click", function() {
plants = supprimerPlante(plants, plantToDelete);

    sauvegarderPlantes(plants);
    actualiserAffichage();
    calculerKPI(plants, totalReferences, totalUnits, totalValeur);

    deleteModal.classList.add("hidden");
    plantToDelete = null;
});

initialiserMeteo();