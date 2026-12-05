// Sauvegarder les plantes
export function sauvegarderPlantes(plants) {
    localStorage.setItem("floradesk-plants", JSON.stringify(plants));
}

// Récupérer les plantes
export function recupererPlantes() {
    const plantesSauvegardees = localStorage.getItem("floradesk-plants");

    if (plantesSauvegardees !== null) {
        return JSON.parse(plantesSauvegardees);
    }

    return null;
}

// Sauvegarder la ville
export function sauvegarderVille(ville) {
    localStorage.setItem("floradesk-ville", ville);
}

// Récupérer la ville
export function recupererVille() {
    return localStorage.getItem("floradesk-ville");
}