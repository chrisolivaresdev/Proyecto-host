import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import Cookies from "js-cookie"

const resources = {
  en: {
    translation: {
      title: "Microfrontends Character Explorer",
      subtitle: "Explore characters from different universes",
      rickAndMorty: "Rick and Morty Characters",
      pokemon: "Pokemon Characters",
      language: "Language",
      loading: "Loading...",
      error: "Error loading content",
      backToHome: "Back to Home",
      descriptionRickAndMorty: "Explore the multiverse with Rick and Morty characters",
      descriptionPokemon: "Discover amazing Pokemon creatures and their abilities",
      fallbackMessagePokemon: "The Pokemon application is currently unavailable. Please try again later or return to the home page",
      fallbackMessageRickAndMorty: "The Rick and Morty application is currently unavailable",
      notAvailable:"Not available",
      goToStart: "Go to Start",
      avalaible: "Avalaible",
    },
  },
  es: {
    translation: {
      title: "Explorador de Personajes Microfrontends",
      subtitle: "Explora personajes de diferentes universos",
      rickAndMorty: "Personajes de Rick y Morty",
      pokemon: "Personajes Pokemon",
      language: "Idioma",
      loading: "Cargando...",
      error: "Error al cargar el contenido",
      backToHome: "Volver al Inicio",
      descriptionRickAndMorty: "Explora el multiverso con los personajes de Rick y Morty",
      descriptionPokemon :"Descubre increíbles criaturas Pokémon y sus habilidades",
      fallbackMessagePokemon: "La aplicación de Pokemon no está disponible. Puedes intentar más tarde o volver al inicio",
      fallbackMessageRickAndMorty: "La aplicación de Rick and Morty no está disponible. Puedes intentar más tarde o volver al inicio",
      notAvailable:"No disponible",
      goToStart: "Ir al inicio",
      avalaible: "Disponible",
    },
  },
}

  Cookies.set("lang", 'en', { expires: 7 }); 

i18n.use(initReactI18next).init({
  resources,
  lng: Cookies.get("lang") || "en",
  fallbackLng: Cookies.get("lang") || "en",
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
