import type React from "react"
import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import { ThemeProvider, createTheme } from "@mui/material/styles"
import Header from "../../components/Header/Header"

const mockChangeLanguage = vi.fn()
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        title: "Microfrontend App",
        language: "Language",
      }
      return translations[key] || key
    },
    i18n: {
      language: "en",
      changeLanguage: mockChangeLanguage,
    },
  }),
}))

vi.mock("js-cookie", () => ({
  default: {
    set: vi.fn(),
  },
}))

const theme = createTheme()

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>)
}

describe("Header", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("mostrar el título de la aplicación", () => {
    renderWithTheme(<Header />)
    expect(screen.getByText("Microfrontend App")).toBeInTheDocument()
  })

})
