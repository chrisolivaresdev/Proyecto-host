import type React from "react"
import { useAppContext } from "../../context/AppContext"
import HomePage from "../HomePage/HomePage"
import MicrofrontendLoader from "../MicrofrontendLoaderProps/MicrofrontendLoaderProps"
import { useTranslation } from "react-i18next"

const MainContent: React.FC = () => {
  const { currentView, setCurrentView } = useAppContext()
  
  const { t } = useTranslation()

  const handleGoHome = () => {
    setCurrentView("home")
  }

  // Funciones de carga de microfrontends con manejo de errores
  const loadRickAndMortyApp = async () => {
    try {

      // @ts-ignore
      const module = await import("rickAndMortyApp/rickAndMortyApp")
      return module
    } catch (error) {
      console.error("Error loading Rick and Morty microfrontend:", error)
      throw new Error("No se pudo cargar el módulo Rick and Morty")
    }
  }

  const loadPokemonApp = async () => {
    try {
      // @ts-ignore
      const module = await import("pokemonApp/pokemonApp")
      return module
    } catch (error) {
      console.error("Error loading Pokemon microfrontend:", error)
      throw new Error("No se pudo cargar el módulo Pokemon")
    }
  }

  switch (currentView) {
    case "home":
      return <HomePage />

    case "rickAndMorty":
      return (
        <div className="animated fadeIn">
          <MicrofrontendLoader
            name="Rick and Morty"
            loader={loadRickAndMortyApp}
            onGoHome={handleGoHome}
            fallbackMessage={t("fallbackMessageRickAndMorty")}
          />
        </div>
      )

    case "pokemon":
      return (
        <div className="animated fadeIn">
          <MicrofrontendLoader
            name="Pokemon"
            loader={loadPokemonApp}
            onGoHome={handleGoHome}
            fallbackMessage={t("fallbackMessagePokemon")}
          />
        </div>
        
      )

    default:
      return <HomePage />
  }
}

export default MainContent
