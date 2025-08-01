import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach } from "vitest"
import type React from "react"
import MicrofrontendLoader from "../../components/MicrofrontendLoaderProps/MicrofrontendLoaderProps"
import { ComponentType } from "react"

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        loading: "Loading",
        goToStart: "Go to Start",
        notAvailable: "not available",
      }
      return translations[key] || key
    },
  }),
}))

// Mock lucide-react
vi.mock("lucide-react", () => ({
  Home: () => <div data-testid="home-icon">Home Icon</div>,
}))

// Mock ErrorBoundary
vi.mock("../ErrorBoundary/ErrorBoundary", () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

describe("MicrofrontendLoader", () => {
  const mockOnGoHome = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("Representa la carga de reserva inicialmente", () => {
   const mockLoader: () => Promise<{ default: ComponentType<any> }> = () =>
  Promise.resolve({
    default: () => <div>Mock Microfrontend</div>
  });


    render(<MicrofrontendLoader name="TestMicrofrontend" loader={mockLoader} onGoHome={mockOnGoHome} />)

    expect(screen.getByText("Loading TestMicrofrontend...")).toBeInTheDocument()
    expect(screen.getByRole("progressbar")).toBeInTheDocument()
  })

  it("Representa el botón de ir a casa y llama a onGoHome cuando se hace clic.", async () => {
    const TestComponent = () => <div>Test Content</div>
    const mockLoader = () => Promise.resolve({ default: TestComponent })

    render(<MicrofrontendLoader name="TestMicrofrontend" loader={mockLoader} onGoHome={mockOnGoHome} />)

    await waitFor(() => {
      expect(screen.getByText("Test Content")).toBeInTheDocument()
    })

    // Find and click the go home button
    const goHomeButton = screen.getByText("Go to Start")
    expect(goHomeButton).toBeInTheDocument()

    fireEvent.click(goHomeButton)
    expect(mockOnGoHome).toHaveBeenCalledTimes(1)
  })

  it("muestra el icono de inicio en el botón", async () => {
    const TestComponent = () => <div>Test Content</div>
    const mockLoader = () => Promise.resolve({ default: TestComponent })

    render(<MicrofrontendLoader name="TestMicrofrontend" loader={mockLoader} onGoHome={mockOnGoHome} />)

    await waitFor(() => {
      expect(screen.getByText("Test Content")).toBeInTheDocument()
    })

    expect(screen.getByTestId("home-icon")).toBeInTheDocument()
  })

  it("utiliza el nombre de microfrontend correcto al cargar el mensaje", () => {
    const mockLoader: () => Promise<{ default: ComponentType<any> }> = () =>
  Promise.resolve({
    default: () => <div>Mock Microfrontend</div>
  });

    render(<MicrofrontendLoader name="MyCustomMicrofrontend" loader={mockLoader} onGoHome={mockOnGoHome} />)

    expect(screen.getByText("Loading MyCustomMicrofrontend...")).toBeInTheDocument()
  })

  it("Representa el componente con accesorios", async () => {
    const TestComponent = ({ testProp }: { testProp: string }) => <div>Component with prop: {testProp}</div>
    const mockLoader = () => Promise.resolve({ default: TestComponent })

    render(<MicrofrontendLoader name="TestMicrofrontend" loader={mockLoader} onGoHome={mockOnGoHome} />)

    await waitFor(() => {
      expect(screen.getByText(/Component with prop:/)).toBeInTheDocument()
    })
  })
})
