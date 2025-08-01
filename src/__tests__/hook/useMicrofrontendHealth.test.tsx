"use client"

import { renderHook, waitFor } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { useMicrofrontendHealth } from "../../hook/useMicrofrontendHealth"

vi.mock("rickAndMortyApp/rickAndMortyApp", () => ({
  default: () => "Rick and Morty App Component",
}))

vi.mock("pokemonApp/pokemonApp", () => ({
  default: () => "Pokemon App Component",
}))

const mockConsoleWarn = vi.spyOn(console, "warn").mockImplementation(() => {})

describe("useMicrofrontendHealth", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    mockConsoleWarn.mockClear()
  })

  it("Se inicializa con el estado predeterminado (todos los microfrontends disponibles)", () => {
    const { result } = renderHook(() => useMicrofrontendHealth())

    expect(result.current.status).toEqual({
      rickAndMorty: true,
      pokemon: true,
    })
  })

  it("proporciona función de actualización", () => {
    const { result } = renderHook(() => useMicrofrontendHealth())

    expect(typeof result.current.refresh).toBe("function")
  })

  it("Comprueba el estado del microfrontend al montarlo cuando ambos están disponibles", async () => {
    const { result } = renderHook(() => useMicrofrontendHealth())

    await waitFor(
      () => {
        expect(result.current.status).toEqual({
          rickAndMorty: true,
          pokemon: true,
        })
      },
      { timeout: 1000 },
    )
  })

  it("actualiza el estado cuando se llama a actualizar", async () => {
    const { result } = renderHook(() => useMicrofrontendHealth())

    await waitFor(() => {
      expect(result.current.status.rickAndMorty).toBe(true)
      expect(result.current.status.pokemon).toBe(true)
    })

    await result.current.refresh()

    expect(result.current.status).toEqual({
      rickAndMorty: true,
      pokemon: true,
    })
  })

  it("Mantiene la estructura de estado durante todo el ciclo de vida", async () => {
    const { result } = renderHook(() => useMicrofrontendHealth())

    expect(result.current.status).toHaveProperty("rickAndMorty")
    expect(result.current.status).toHaveProperty("pokemon")
    expect(typeof result.current.status.rickAndMorty).toBe("boolean")
    expect(typeof result.current.status.pokemon).toBe("boolean")

    await result.current.refresh()

    await waitFor(() => {
      expect(result.current.status).toHaveProperty("rickAndMorty")
      expect(result.current.status).toHaveProperty("pokemon")
      expect(typeof result.current.status.rickAndMorty).toBe("boolean")
      expect(typeof result.current.status.pokemon).toBe("boolean")
    })
  })

  it("maneja múltiples llamadas de actualización", async () => {
    const { result } = renderHook(() => useMicrofrontendHealth())

    await waitFor(() => {
      expect(result.current.status.rickAndMorty).toBe(true)
    })

    await result.current.refresh()
    await result.current.refresh()
    await result.current.refresh()

    expect(result.current.status).toEqual({
      rickAndMorty: true,
      pokemon: true,
    })
  })

  it("Proporciona una API consistente durante todo el ciclo de vida del componente", async () => {
    const { result, rerender } = renderHook(() => useMicrofrontendHealth())

    await waitFor(() => {
      expect(result.current.status.rickAndMorty).toBe(true)
    })


    rerender()

    expect(typeof result.current.refresh).toBe("function")
    expect(result.current.status).toHaveProperty("rickAndMorty")
    expect(result.current.status).toHaveProperty("pokemon")
  })

  it("Maneja llamadas de actualización simultáneas con elegancia", async () => {
    const { result } = renderHook(() => useMicrofrontendHealth())

    await waitFor(() => {
      expect(result.current.status.rickAndMorty).toBe(true)
    })

    const refreshPromises = [result.current.refresh(), result.current.refresh(), result.current.refresh()]

    await Promise.all(refreshPromises)

    expect(result.current.status).toEqual({
      rickAndMorty: true,
      pokemon: true,
    })
  })

  it("Mantiene la consistencia del estado durante actualizaciones rápidas", async () => {
    const { result } = renderHook(() => useMicrofrontendHealth())

    await waitFor(() => {
      expect(result.current.status.rickAndMorty).toBe(true)
    })

    for (let i = 0; i < 5; i++) {
      await result.current.refresh()
    }

    expect(result.current.status).toEqual({
      rickAndMorty: true,
      pokemon: true,
    })
  })
})
