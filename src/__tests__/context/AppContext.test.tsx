"use client"

import { useState } from "react"

import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import type React from "react"
import { AppProvider, useAppContext, type ViewType } from "../../context/AppContext"

const TestComponent: React.FC = () => {
  const { currentView, setCurrentView } = useAppContext()

  return (
    <div>
      <div data-testid="current-view">{currentView}</div>
      <button onClick={() => setCurrentView("rickAndMorty")}>Set Rick and Morty</button>
      <button onClick={() => setCurrentView("pokemon")}>Set Pokemon</button>
      <button onClick={() => setCurrentView("home")}>Set Home</button>
    </div>
  )
}

const ComponentWithoutProvider: React.FC = () => {
  const { currentView } = useAppContext()
  return <div>{currentView}</div>
}

describe("AppContext", () => {
  it("Proporciona la vista actual predeterminada como 'inicio'", () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>,
    )

    expect(screen.getByTestId("current-view")).toHaveTextContent("home")
  })

  it("actualiza currentView cuando se llama a setCurrentView", () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>,
    )

    expect(screen.getByTestId("current-view")).toHaveTextContent("home")

    fireEvent.click(screen.getByText("Set Rick and Morty"))
    expect(screen.getByTestId("current-view")).toHaveTextContent("rickAndMorty")

    fireEvent.click(screen.getByText("Set Pokemon"))
    expect(screen.getByTestId("current-view")).toHaveTextContent("pokemon")

    fireEvent.click(screen.getByText("Set Home"))
    expect(screen.getByTestId("current-view")).toHaveTextContent("home")
  })

  it("Permite múltiples cambios de vista en secuencia", () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>,
    )

    const currentViewElement = screen.getByTestId("current-view")

    fireEvent.click(screen.getByText("Set Rick and Morty"))
    expect(currentViewElement).toHaveTextContent("rickAndMorty")

    fireEvent.click(screen.getByText("Set Pokemon"))
    expect(currentViewElement).toHaveTextContent("pokemon")

    fireEvent.click(screen.getByText("Set Rick and Morty"))
    expect(currentViewElement).toHaveTextContent("rickAndMorty")

    fireEvent.click(screen.getByText("Set Home"))
    expect(currentViewElement).toHaveTextContent("home")
  })

  it("genera un error cuando se usa useAppContext sin AppProvider", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {})

    expect(() => {
      render(<ComponentWithoutProvider />)
    }).toThrow("useAppContext must be used within an AppProvider")

    consoleSpy.mockRestore()
  })

  it("Proporciona el mismo valor de contexto a varios niños", () => {
    const ChildOne: React.FC = () => {
      const { currentView } = useAppContext()
      return <div data-testid="child-one">{currentView}</div>
    }

    const ChildTwo: React.FC = () => {
      const { currentView, setCurrentView } = useAppContext()
      return (
        <div>
          <div data-testid="child-two">{currentView}</div>
          <button onClick={() => setCurrentView("pokemon")}>Change from Child Two</button>
        </div>
      )
    }

    render(
      <AppProvider>
        <ChildOne />
        <ChildTwo />
      </AppProvider>,
    )

    expect(screen.getByTestId("child-one")).toHaveTextContent("home")
    expect(screen.getByTestId("child-two")).toHaveTextContent("home")

    fireEvent.click(screen.getByText("Change from Child Two"))

    expect(screen.getByTestId("child-one")).toHaveTextContent("pokemon")
    expect(screen.getByTestId("child-two")).toHaveTextContent("pokemon")
  })

  it("Mantiene el estado entre repeticiones de renderizados", () => {
    const ParentComponent: React.FC = () => {
      const [rerenderTrigger, setRerenderTrigger] = useState(0)

      return (
        <AppProvider>
          <div>
            <TestComponent />
            <button onClick={() => setRerenderTrigger((prev) => prev + 1)}>Force Rerender ({rerenderTrigger})</button>
          </div>
        </AppProvider>
      )
    }

    render(<ParentComponent />)

    fireEvent.click(screen.getByText("Set Rick and Morty"))
    expect(screen.getByTestId("current-view")).toHaveTextContent("rickAndMorty")

    fireEvent.click(screen.getByText(/Force Rerender/))

    expect(screen.getByTestId("current-view")).toHaveTextContent("rickAndMorty")
  })

  it("acepta todos los valores de ViewType válidos", () => {
    const AllViewsComponent: React.FC = () => {
      const { currentView, setCurrentView } = useAppContext()

      const views: ViewType[] = ["home", "rickAndMorty", "pokemon"]

      return (
        <div>
          <div data-testid="current-view">{currentView}</div>
          {views.map((view) => (
            <button key={view} onClick={() => setCurrentView(view)}>
              Set {view}
            </button>
          ))}
        </div>
      )
    }

    render(
      <AppProvider>
        <AllViewsComponent />
      </AppProvider>,
    )

    const currentViewElement = screen.getByTestId("current-view")

    fireEvent.click(screen.getByText("Set home"))
    expect(currentViewElement).toHaveTextContent("home")

    fireEvent.click(screen.getByText("Set rickAndMorty"))
    expect(currentViewElement).toHaveTextContent("rickAndMorty")

    fireEvent.click(screen.getByText("Set pokemon"))
    expect(currentViewElement).toHaveTextContent("pokemon")
  })
})
