import { recupererPlantes } from "./storage.js";

// Récupérer les plantes
export async function obtenirPlantes() {
    await new Promise(resolve => setTimeout(resolve, 2000));

    const response = await fetch("./js/plants.json");

    if (!response.ok) {
        throw new Error("Erreur de chargement");
    }

    const data = await response.json();

    const plantesSauvegardees = recupererPlantes();

    if (plantesSauvegardees !== null) {
        return plantesSauvegardees;
    } else {
        return data.plants;
    }
}