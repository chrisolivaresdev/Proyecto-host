import type React from "react"
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { ThemeProvider, createTheme } from "@mui/material/styles"
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary"

const theme = createTheme()

const ThrowError = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error("Test error")
  }
  return <div>No error</div>
}

const renderWithTheme = (component: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{component}</ThemeProvider>)
}

describe("ErrorBoundary", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {})
  })

  it("Debería representar a los niños cuando no hay ningún error", () => {
    renderWithTheme(
      <ErrorBoundary>
        <ThrowError shouldThrow={false} />
      </ErrorBoundary>,
    )

    expect(screen.getByText("No error")).toBeInTheDocument()
  })

  it("Debería generar una reserva cuando haya un error", () => {
    const fallback = <div>Error occurred</div>

    renderWithTheme(
      <ErrorBoundary fallback={fallback}>
        <ThrowError shouldThrow={true} />
      </ErrorBoundary>,
    )

    expect(screen.getByText("Error occurred")).toBeInTheDocument()
  })

  it("Debería representar a los niños sin respaldo cuando no hay error", () => {
    renderWithTheme(
      <ErrorBoundary>
        <div>Working component</div>
      </ErrorBoundary>,
    )

    expect(screen.getByText("Working component")).toBeInTheDocument()
  })
})
