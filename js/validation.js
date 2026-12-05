export function validerNom(nom) {
    const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
    return nameRegex.test(nom.trim());
}

export function validerNomScientifique(nom) {
    const scientificNameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;
    return scientificNameRegex.test(nom.trim());
}

export function validerCategorie(categorie) {
    const categoryRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
    return categoryRegex.test(categorie.trim());
}

export function validerQuantite(quantite, valeur) {
    return valeur.trim() !== "" &&
        Number.isInteger(quantite) &&
        quantite >= 0;
}

export function validerPrix(prix, valeur) {
    return valeur.trim() !== "" &&
        Number.isFinite(prix) &&
        prix > 0;
}

export function validerImage(fichier) {
    return fichier && fichier.type.startsWith("image/");
}