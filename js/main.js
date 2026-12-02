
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

let plants = [];
let plantToDelete = null;
let plantToEdit = null;
let imageData = "";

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

addForm.addEventListener("submit", function(e){
    e.preventDefault
    const nouveauNom = document.querySelector("#addName").value;
    const nouveauScientificName = document.querySelector("#addScientificName").value;
    const nouvelleCategorie = document.querySelector("#addCategory").value;
    const nouvelleQuantite = Number(document.querySelector("#addQuantity").value);
    const nouveauPrix = Number(document.querySelector("#addPrice").value);

    const fichier = addImage.files[0]

    if (!fichier) {
        console.log("Choisis une photo")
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

    addForm.reset()
    addModal.classList.add("hidden")
    }
    lecteur.readAsDataURL(fichier)
})

editForm.addEventListener("submit", function(e){
e.preventDefault()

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

    deleteModal.classList.add("hidden");
    plantToDelete = null;
});
