import type React from "react"
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { ThemeProvider, createTheme } from "@mui/material/styles"
import { AppProvider } from "../../context/AppContext"
import HomePage from "../../components/HomePage/HomePage"

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        title: "Microfrontend App",
        subtitle: "Welcome to our application",
        rickAndMorty: "Rick and Morty",
        pokemon: "Pokemon",
        descriptionRickAndMorty: "Explore Rick and Morty characters",
        descriptionPokemon: "Discover Pokemon world",
        avalaible: "Available",
        notAvailable: "Not Available",
      }
      return translations[key] || key
    },
  }),
}))

vi.mock("../../hook/useMicrofrontendHealth", () => ({
  useMicrofrontendHealth: () => ({
    status: {
      rickAndMorty: true,
      pokemon: true,
    },
  }),
}))

const theme = createTheme()

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      <AppProvider>{component}</AppProvider>
    </ThemeProvider>,
  )
}

describe("HomePage", () => {
  it("mostrar el título y el subtítulo", () => {
    renderWithProviders(<HomePage />)

    expect(screen.getByText("Microfrontend App")).toBeInTheDocument()
    expect(screen.getByText("Welcome to our application")).toBeInTheDocument()
  })


  it("mostrar los chips de estado disponibles", () => {
    renderWithProviders(<HomePage />)

    const availableChips = screen.getAllByText("Available")
    expect(availableChips).toHaveLength(2)
  })

  it("Botones en los que se pueda hacer clic.", () => {
    renderWithProviders(<HomePage />)

    const rickAndMortyButton = screen.getAllByText("Rick and Morty")[1] 
    const pokemonButton = screen.getAllByText("Pokemon")[1]

    expect(rickAndMortyButton).toBeInTheDocument()
    expect(pokemonButton).toBeInTheDocument()
  })
})
