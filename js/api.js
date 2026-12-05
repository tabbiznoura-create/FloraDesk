export async function obtenirCoordonnees(nomVille) {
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

export async function obtenirMeteo(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Impossible de charger la météo");
    }

    const data = await response.json();

    return data.current;
}