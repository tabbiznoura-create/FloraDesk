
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
    function afficherPlantes(listePlantes = plants) {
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

function actualiserAffichage() {

    const recherche = searchPlant.value.trim().toLowerCase();
    const categorie = categoryFilter.value;

    console.log("Catégorie choisie:", categorie);


    
    const tri = sortPlants.value;
    console.log("La fonction fonctionne");
console.log("Plants:", plants);
console.log("Recherche:", recherche);

    // Recherche et filtre
    let resultats = plants.filter(function(plant) {

        const nom = plant.name.toLowerCase();
        const nomScientifique = plant.scientificName.toLowerCase();

        const correspondRecherche =
            nom.includes(recherche) ||
            nomScientifique.includes(recherche);

        const correspondCategorie =
            categorie === "all" ||
            plant.category === categorie;
            if (plant.name.toLowerCase().includes("jas")) {
    console.log("Jasmin trouvé:", plant);
}

        return correspondRecherche && correspondCategorie;
    });

    // Tri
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

    });

    // Afficher les résultats
    afficherPlantes(resultats);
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
    actualiserAffichage();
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

    actualiserAffichage();
    calculerKPI();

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
        await new Promise(resolve => setTimeout(resolve, 2000));
        const response = await fetch("./js/plants.json");

        if (!response.ok) {
            throw new Error("Erreur de chargement");
        }

        const data = await response.json();

        const plantesSauvegardees = localStorage.getItem("floradesk-plants");

        if (plantesSauvegardees !== null) {
            plants = JSON.parse(plantesSauvegardees);
        } else {
            plants = data.plants;
        }

        actualiserAffichage();
        calculerKPI();

    } catch (error) {
        console.log("Erreur :", error.message);
        plantsError.textContent = "Erreur : vous êtes hors connexion. Les données sauvegardées sont affichées.";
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
    plants = plants.filter(function(plant) {
        return plant.id !== plantToDelete;




        console.log("Catégorie plante :", plant.category);
        console.log("Catégorie choisie :", categorie);



    });

    localStorage.setItem("floradesk-plants", JSON.stringify(plants));

    actualiserAffichage();
    calculerKPI();

    deleteModal.classList.add("hidden");
    plantToDelete = null;
});

// API de la météo

const careAdvice = document.querySelector("#careAdvice");

const temperature = document.querySelector("#Temperature");
const windSpeed = document.querySelector("#windSpeed");
const precipitation = document.querySelector("#precipitation");

const villeChoisie = document.querySelector("#VilleChoisie");

const weatherLoading = document.querySelector("#weatherLoading");
const weatherError = document.querySelector("#weatherError");

const villeSelect = document.querySelector("#ville");

villeSelect.addEventListener("change", async function() {
    const nomVille = villeSelect.value;

    if (nomVille === "") {
        return;
    }

    localStorage.setItem("floradesk-ville", nomVille);

    weatherLoading.classList.remove("hidden");
    weatherError.classList.add("hidden");

    try {
        const ville = await obtenirCoordonnees(nomVille);

        const meteo = await obtenirMeteo(
            ville.latitude,
            ville.longitude
        );

        temperature.textContent = meteo.temperature_2m + " °C";
        windSpeed.textContent = meteo.wind_speed_10m + " km/h";
        precipitation.textContent = meteo.precipitation + " mm";
        villeChoisie.textContent = ville.name;

        afficherConseil(meteo);

    } catch (error) {
        console.log(error.message);

        if (error.message === "Ville introuvable") {
            weatherError.textContent = "Ville introuvable. Veuillez choisir une autre ville.";
        } else if (!navigator.onLine) {
            weatherError.textContent = "Vous êtes hors connexion. Vérifiez votre connexion Internet.";
        } else {
            weatherError.textContent = "Erreur lors du chargement de la météo.";
        }

        weatherError.classList.remove("hidden");

    } finally {
        weatherLoading.classList.add("hidden");
    }
});



const villeSauvegardee = localStorage.getItem("floradesk-ville");

if (villeSauvegardee) {
    villeSelect.value = villeSauvegardee;
    villeSelect.dispatchEvent(new Event("change"));
}



async function obtenirCoordonnees(nomVille) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nomVille)}&count=1&language=fr&countryCode=MA`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Erreur lors de la recherche de la ville");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable");
    }

    return data.results[0];
}

async function obtenirMeteo(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Impossible de charger la météo");
    }

    const data = await response.json();

    return data.current;
}

function afficherConseil(meteo) {
    let conseil = "";

    if (meteo.precipitation > 0) {
        conseil = "Risque de pluie : réduisez l'arrosage extérieur.";
    } else if (meteo.temperature_2m >= 30) {
        conseil = "Forte chaleur : arrosez les plantes tôt le matin.";
    } else if (meteo.wind_speed_10m >= 30) {
        conseil = "Vent fort : protégez les plantes fragiles.";
    } else {
        conseil = "Conditions favorables : continuez l'entretien habituel.";
    }

    careAdvice.textContent = conseil;
}

