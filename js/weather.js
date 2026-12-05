import {
    obtenirCoordonnees,
    obtenirMeteo
} from "./api.js";

import {
    sauvegarderVille,
    recupererVille
} from "./storage.js";


export function initialiserMeteo() {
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

        sauvegarderVille(nomVille);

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

            afficherConseil(meteo, careAdvice);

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


    const villeSauvegardee = recupererVille();

    if (villeSauvegardee) {
        villeSelect.value = villeSauvegardee;
        villeSelect.dispatchEvent(new Event("change"));
    }
}


function afficherConseil(meteo, careAdvice) {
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