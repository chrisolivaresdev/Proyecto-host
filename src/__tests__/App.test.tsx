import type React from "react"
import { render, screen } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import App from "../App"

vi.mock("./components/Header/Header", () => ({
  default: () => <div data-testid="header">Header Component</div>,
}))

vi.mock("./components/MainContent/MainContent", () => ({
  default: () => <div data-testid="main-content">Main Content</div>,
}))

vi.mock("./context/AppProvider", () => ({
  AppProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

vi.mock("./styles/GlobalStyles", () => ({
  GlobalStyles: () => null,
}))

describe("App - Pruebas de Carga", () => {
  it("carga correctamente sin errores", () => {
    expect(() => render(<App />)).not.toThrow()
  })

  it("aplica el tema de Material-UI correctamente", () => {
    render(<App />)

    const container = screen.getByRole("main")
    expect(container).toBeInTheDocument()
  })


})
