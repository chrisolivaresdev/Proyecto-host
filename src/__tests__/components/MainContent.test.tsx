"use client"

import { render, } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest"
import { useAppContext } from "../../context/AppContext"
import { useTranslation } from "react-i18next"
import MainContent from "../../components/MainContent/MainContent"

// Mock de los hooks
vi.mock("../../context/AppContext")
vi.mock("react-i18next")

// Mock de los componentes
vi.mock("../HomePage/HomePage", () => ({
  default: () => <div data-testid="home-page">HomePage Component</div>,
}))

vi.mock("../MicrofrontendLoaderProps/MicrofrontendLoaderProps", () => ({
  default: ({ name, onGoHome, fallbackMessage }: any) => (
    <div data-testid="microfrontend-loader">
      <span data-testid="microfrontend-name">{name}</span>
      <span data-testid="fallback-message">{fallbackMessage}</span>
      <button onClick={onGoHome} data-testid="go-home-btn">
        Go Home
      </button>
    </div>
  ),
}))

// Mock de los imports dinámicos
const mockRickAndMortyModule = { default: "RickAndMortyApp" }
const mockPokemonModule = { default: "PokemonApp" }

vi.mock("rickAndMortyApp/rickAndMortyApp", () => mockRickAndMortyModule)
vi.mock("pokemonApp/pokemonApp", () => mockPokemonModule)

describe("MainContent", () => {
  const mockSetCurrentView = vi.fn()
  const mockT = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()

    // Setup de mocks por defecto
    ;(useAppContext as Mock).mockReturnValue({
      currentView: "home",
      setCurrentView: mockSetCurrentView,
    })
    ;(useTranslation as Mock).mockReturnValue({
      t: mockT,
    })

    mockT.mockImplementation((key: string) => {
      const translations: Record<string, string> = {
        fallbackMessageRickAndMorty: "Error loading Rick and Morty",
        fallbackMessagePokemon: "Error loading Pokemon",
      }
      return translations[key] || key
    })
  })

  describe("Uso de traducciones", () => {
    it("debe usar la función t para obtener el mensaje de fallback de Rick and Morty", () => {
      ;(useAppContext as Mock).mockReturnValue({
        currentView: "rickAndMorty",
        setCurrentView: mockSetCurrentView,
      })

      render(<MainContent />)

      expect(mockT).toHaveBeenCalledWith("fallbackMessageRickAndMorty")
    })

    it("debe usar la función t para obtener el mensaje de fallback de Pokemon", () => {
      ;(useAppContext as Mock).mockReturnValue({
        currentView: "pokemon",
        setCurrentView: mockSetCurrentView,
      })

      render(<MainContent />)

      expect(mockT).toHaveBeenCalledWith("fallbackMessagePokemon")
    })
  })

  describe("Integración con hooks", () => {
    it("debe usar useAppContext correctamente", () => {
      render(<MainContent />)

      expect(useAppContext).toHaveBeenCalled()
    })

    it("debe usar useTranslation correctamente", () => {
      render(<MainContent />)

      expect(useTranslation).toHaveBeenCalled()
    })
  })
})
